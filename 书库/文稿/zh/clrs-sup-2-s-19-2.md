# 思考题 19-2 解答

原版第 481–483 页 · [English](../en/clrs-sup-2-s-19-2.md) · [目录](../目录.md)

[原题](clrs-19-problems.md#b11)

<a id="b0"></a>

a. 用 n 表示结点数，令 n = (m + 1)/3，从而 m = 3n − 1。首先执行 n 次操作 `MAKE-TREE`(v<sub>1</sub>)、`MAKE-TREE`(v<sub>2</sub>)、…、`MAKE-TREE`(v<sub>n</sub>)。然后依次执行 n − 1 次 `GRAFT` 操作 `GRAFT`(v<sub>1</sub>, v<sub>2</sub>)、`GRAFT`(v<sub>2</sub>, v<sub>3</sub>)、…、`GRAFT`(v<sub>n−1</sub>, v<sub>n</sub>)。这一序列生成一棵不相交集合树，它是由 n 个结点构成的一条线性链，以 v<sub>n</sub> 为根，v<sub>1</sub> 为唯一的叶结点。然后反复执行 `FIND-DEPTH`(v<sub>1</sub>)，共 n 次。操作总次数为 n + (n − 1) + n = 3n − 1 = m。

<a id="b1"></a>

每次 `MAKE-TREE` 和 `GRAFT` 操作均花费 O(1) 时间。每次 `FIND-DEPTH` 操作必须沿着一条包含 n 个结点的查找路径前进，因此这 n 次 `FIND-DEPTH` 操作中每次都要花费 Θ(n) 时间。总时间为

<a id="b2"></a>

$$
\begin{aligned}n\cdot\Theta(n)+(2n-1)\cdot O(1)&=\Theta(n^2)\\&=\Theta(m^2).\end{aligned}
$$

<a id="b3"></a>

b. `MAKE-TREE` 与 `MAKE-SET` 类似，只是还要将 d 的值设为 0。

<a id="b4"></a>

```
MAKE-TREE(v)
  v.p = v
  v.rank = 0
  v.d = 0
```

<a id="b5"></a>

将 v.d 设为 0 是正确的，因为只包含一个结点的不相交集合树中，该结点的深度为 0，而 v 的查找路径上的深度之和仅含 v.d 一项。

<a id="b6"></a>

c. `FIND-DEPTH` 将调用过程 `FIND-ROOT`。

<a id="b7"></a>

```
FIND-ROOT(v)
  if v.p ≠ v.p.p
    y = v.p
    v.p = FIND-ROOT(y)
    v.d = v.d + y.d
  return v.p
```

<a id="b8"></a>

```
FIND-DEPTH(v)
  FIND-ROOT(v)  // 无须保存返回值
  if v == v.p
    return v.d
  else return v.d + v.p.d
```

<a id="b9"></a>

`FIND-ROOT` 执行路径压缩，并沿从 v 出发的查找路径更新伪距离。它与第 530 页的 `FIND-SET` 类似，但有三处改动。第一，当 v 是不相交集合森林中的根或根的孩子时（当且仅当 v.p = v.p.p 时满足这两个条件之一），过程无须递归，直接返回 v.p 即可。第二，递归时将指针 v.p 保存到一个新变量 y 中。第三，递归时更新 v.d，把查找路径上那些在路径压缩后不再是 v 的真祖先的结点的 d 值都加到它上面。这些结点恰好是 v 除根以外的所有真祖先。因此，只要在 `FIND-ROOT` 调用开始时 v 既不是根也不是根的孩子，就要将 y.d 加到 v.d 上。注意，如果 y 也既不是根又不是根的孩子，那么在更新 v.d 之前，y.d 就已经更新过了。

<a id="b10"></a>

`FIND-DEPTH` 首先调用 `FIND-ROOT`，执行路径压缩并更新伪距离。之后，从 v 出发的查找路径要么只有 v（若 v 是根），要么只有 v 和 v.p（若 v 不是根，则在路径压缩后它是根的孩子）。在前一种情况下，v 的深度就是 v.d，在后一种情况下，深度为 v.d + v.p.d。

<a id="b11"></a>

d. 我们将 `UNION` 和 `LINK` 结合起来实现 `GRAFT`。

<a id="b12"></a>

```
GRAFT(r, v)
  r′ = FIND-ROOT(r)
  v′ = FIND-ROOT(v)
  z = FIND-DEPTH(v)
  if r′.rank > v′.rank
    v′.p = r′
    r′.d = r′.d + z + 1
    v′.d = v′.d − r′.d
  else r′.p = v′
    r′.d = r′.d + z + 1 − v′.d
    if r′.rank == v′.rank
      v′.rank = v′.rank + 1
```

<a id="b13"></a>

该过程的工作方式如下。首先，分别对 r 和 v 调用 `FIND-ROOT`，在不相交集合森林中找出它们各自所在树的根 r′ 和 v′。由 (c) 可知，这些 `FIND-ROOT` 调用还会执行路径压缩，并更新从 r 和 v 出发的查找路径上的伪距离。然后过程调用 `FIND-DEPTH`(v)，把 v 的深度保存到变量 z 中。（由于刚刚压缩过 v 的查找路径，这次调用 `FIND-DEPTH` 只需 O(1) 时间。）接着模拟 `LINK` 的操作，将秩较小的根（r′ 或 v′）作为秩较大的根的孩子。若秩相等，就让 r′ 成为 v′ 的孩子。

<a id="b14"></a>

若 v′ 的秩较小，则 r 所在树中每个结点的深度都要增加 v 的深度再加 1（因为 r 将成为 v 的孩子）。改变一棵不相交集合树的根的伪距离，就会改变该树中所有结点计算所得的深度。因此，将 z + 1 加到 r′.d 上，就能完成对 r 所在不相交集合树中所有结点的更新。由于在不相交集合森林中 v′ 将成为 r′ 的孩子，以 v′ 为根的不相交集合树中各个结点计算所得的深度也随之增加了 r′.d。然而，这些深度本不该改变。因此，过程从 v′.d 中减去 r′.d，使 v′ 成为 r′ 的孩子之后的和 v′.d + r′.d，等于 v′ 成为 r′ 的孩子之前的 v′.d。

<a id="b15"></a>

另一方面，若 r′ 的秩较小或两个秩相等，则在不相交集合森林中，r′ 成为 v′ 的孩子。此时 v′ 仍是不相交集合森林中的根，v′.d 保持不变。不过，过程需要更新 r′.d，使 r′ 成为 v′ 的孩子之后，r 所在不相交集合树中每个结点的深度都增加 z + 1。过程将 z + 1 加到 r′.d 上，同时还要减去 v′.d，因为刚刚把 r′ 变为 v′ 的孩子。最后，若 r′ 和 v′ 的秩相等，就像 `LINK` 过程中那样，将 v′ 的秩加 1。

<a id="b16"></a>

e. `MAKE-TREE`、`FIND-DEPTH` 和 `GRAFT` 的渐近运行时间分别与 `MAKE-SET`、`FIND-SET` 和 `UNION` 的相同。因此，由 m 次操作组成、其中有 n 次 `MAKE-TREE` 操作的序列，在最坏情况下需要 Θ(m α(n)) 时间。
