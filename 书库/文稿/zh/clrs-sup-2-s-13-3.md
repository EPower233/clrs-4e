# 思考题 13-3 解答

原版第 318–321 页 · [English](../en/clrs-sup-2-s-13-3.md) · [目录](../目录.md)

[原题](clrs-13-problems.md#b20)

<a id="b0"></a>

a. 设 N(h) 为高度为 h 的 AVL 树的最少结点数。我们将对 h 用归纳法证明 N(h) ≥ F<sub>h</sub>。

<a id="b1"></a>

基本情况为 h = 0 和 h = 1。高度为 0 的树只有一个根，因此 N(0) = 1 &gt; 0 = F<sub>0</sub>。高度为 1 的树至少有两个结点，因此

<a id="b2"></a>

$$
N(1) = 2 > 1 = F_{1} .
$$

<a id="b3"></a>

在归纳步骤中，高度为 h 的 AVL 树的根有两个孩子。一个孩子的高度为 h − 1，另一个的高度至少为 h − 2。由归纳假设，N(h − 1) ≥ F<sub>h−1</sub> 且 N(h − 2) ≥ F<sub>h−2</sub>。因此，N(h) ≥ N(h − 1) + N(h − 2) ≥ F<sub>h−1</sub> + F<sub>h−2</sub> = F<sub>h</sub>。根据 N(h) 的定义，对任何有 n 个结点、高度为 h 的 AVL 树，都有 N(h) ≤ n，从而 n ≥ F<sub>h</sub>。

<a id="b4"></a>

由于 $F_h\ge\varphi^h/\sqrt{5}$，我们有 $n\ge\varphi^h/\sqrt{5}$，或等价地，$h\le\log_\varphi\sqrt{5}n$。由式（3.19），h = O(lg n)。

<a id="b5"></a>

b. 按照提示，我们用旋转来平衡子树的高度。属性 h 应满足 x.h = 1 + max {x.left.h, x.right.h}。按照这一规则，空子树的 h 属性为 −1，于是叶结点满足 h = 0。

<a id="b6"></a>

为说明各种可能性，我们只考察 x.left.h = x.right.h + 2 的情形。x.right.h = x.left.h + 2 的情形与此对称。在图中，k 表示某些子树的高度，其他高度也用 k 来表示。共有两种可能。令 y = x.left。第一种可能是 y.left.h = y.right.h + 1。对 x 执行一次右旋即可恢复 AVL 性质。

<a id="b7"></a>

![Diagram from Solution to Problem 13-3](../../assets/supfig/c161.svg)

<a id="b8"></a>

另一种可能是 y.right.h = y.left.h + 1。先对 y 执行一次左旋，再对 x 执行一次右旋，即可恢复 AVL 性质。

<a id="b9"></a>

![Diagram from Solution to Problem 13-3](../../assets/supfig/c162.svg)

<a id="b10"></a>

下面给出 `BALANCE` 过程。它假设如果 x.left.h 和 x.right.h 相差超过 1，二者就相差 2。它还假设根的父结点为 `NIL`。该过程返回一个指针，指向原来以 x 为根的子树现在的根。

<a id="b11"></a>

```
BALANCE(x)
  if |x.left.h − x.right.h| > 1
    if x.left.h > x.right.h
      y = x.left
      if y.right.h > y.left.h
        RIGHT-ROTATE(x)
        x.h = x.h − 1
        y.h = y.h + 1
        return y
      else w = y.right
        LEFT-ROTATE(y)
        RIGHT-ROTATE(x)
        x.h = x.h − 2
        y.h = y.h − 1
        w.h = w.h + 1
        return w
    else y = x.right
      if y.left.h > y.right.h
        LEFT-ROTATE(x)
        x.h = x.h − 1
        y.h = y.h + 1
        return y
      else w = y.left
        RIGHT-ROTATE(y)
        LEFT-ROTATE(x)
        x.h = x.h − 2
        y.h = y.h − 1
        w.h = w.h + 1
        return w
  else return x  // 以 x 为根的子树没有改变
```

<a id="b12"></a>

调用一次 `BALANCE` 需要 O(1) 时间，执行 O(1) 次旋转。

<a id="b13"></a>

c. `AVL-INSERT` 的伪代码如下：

<a id="b14"></a>

```
AVL-INSERT(T, z)
  TREE-INSERT(T, z)
  x = z.p
  if x.h == 0
    x.h = 1
    repeat
      x = x.p
      subtree-height = x.h
      x = BALANCE(x)
    until x == NIL or subtree-height == x.h
```

<a id="b15"></a>

该过程通过 `TREE-INSERT` 插入 z 后，把 x 设为 z 的父结点。调用 `TREE-INSERT` 之前，x 要么是叶结点，要么只有一个孩子。若 x 原来有一个孩子，则其高度原先必为 1，添加 z 作为 x 的另一个孩子不会改变 x 的高度。由于 x 的高度不变，这棵树仍是 AVL 树。

<a id="b16"></a>

不过，如果 x 原来是叶结点，它的高度就会从 0 增至 1。如果 x 没有兄弟结点，则缺失的兄弟结点的高度为 −1，此时 x 的父结点的两个孩子的高度相差 2。我们需要对 x 的父结点运行 `BALANCE`。如果这次执行 `BALANCE` 没有改变 x 的父结点的高度，就可以结束。否则，就必须沿树向上走一层。如此不断上移，直到某个结点的高度不再改变，或者已对根运行过 `BALANCE`。

<a id="b17"></a>

d. 由于树高为 O(lg n)，每次调用 `BALANCE` 需要 O(1) 时间并执行 O(1) 次旋转，因此调用一次 `AVL-INSERT` 需要 O(lg n) 时间，并执行 O(lg n) 次旋转。
