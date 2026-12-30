# 练习 13.4-9 解答

原版第 171–173 页 · [English](../en/clrs-sup-3-s-13-4-9.md) · [目录](../目录.md)

[原题](clrs-13-4.md#b49)

<a id="b0"></a>

假设已经修改了过程 `TREE-MINIMUM` 和 `TREE-SEARCH`，使其用 T.nil 代替 `NIL`。

<a id="b1"></a>

首先修改[第 12.2 节](clrs-12-2.md)的 `TREE-SUCCESSOR` 过程，用它在红黑树 T 中查找结点 x 的后继，但把查找范围限制在以结点 r 为根的子树中。

<a id="b2"></a>

```
SUBTREE-SUCCESSOR(T, r, x)
  if x.right ≠ T.nil
    return TREE-MINIMUM(x.right)
  y = x.p
  while y ≠ r.p and x == y.right
    x = y
    y = y.p
  if y == r.p
    return T.nil
  else return y
```

<a id="b3"></a>

假设以结点 r 为根的子树中含有键为 a 和 b 的结点，那么在子树中查找就能找到键为 a 的结点。然后反复调用 `SUBTREE-SUCCESSOR`，找出键在区间 \[a, b\] 内的结点，直到子树中不再有可访问的结点，或找到键等于 b 的结点。也可以先查找 b，然后调用 `SUBTREE-PREDECESSOR`，该过程与 `SUBTREE-SUCCESSOR` 类似。下面给出 `RB-ENUMERATE`，假设键 a 和 b 都出现在以结点 r 为根的子树中。

<a id="b4"></a>

```
RB-ENUMERATE(T, r, a, b)
  x = TREE-SEARCH(r, a)
  while x ≠ T.nil and x.key ≤ b
    print x.key
    x = SUBTREE-SUCCESSOR(T, r, x)
```

<a id="b5"></a>

需要判断 x ≠ T.nil，以应对 b 恰好是以 r 为根的子树中的最大键的情况。

<a id="b6"></a>

如果不假设 a 和 b 都作为键出现在以结点 r 为根的子树中，那么 `RB-ENUMERATE` 必须处理 a 出现在子树中和 a 没有出现在子树中这两种情况。若没有结点的键为 a，就在以 r 为根的子树中插入一个键为 a 的临时结点 z，从 z 的后继开始反复调用 `SUBTREE-SUCCESSOR`，最后删除结点 z。插入过程 RB-`SUBTREE-INSERT` 与 `RB-INSERT` 类似，只是它从结点 r 开始，且不调用 `RB-INSERT-FIXUP`，因为临时结点 z 反正要被删除。

<a id="b7"></a>

```
RB-SUBTREE-INSERT(T, r, z)
  y = T.nil
  x = r
  while x ≠ T.nil
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y
  if y == T.nil
    T.root = z
  elseif z.key < y.key
    y.left = z
  else y.right = z
  z.left = T.nil
  z.right = T.nil
  z.color = RED
```

<a id="b8"></a>

根据这些思路，得到下面这个适用范围更广的 `RB-ENUMERATE` 版本。

<a id="b9"></a>

```
RB-ENUMERATE(T, r, a, b)
  y = TREE-SEARCH(r, a)
  if y == T.nil
    allocate a new node z
    z.key = a
    RB-SUBTREE-INSERT(T, r, z)
    x = SUBTREE-SUCCESSOR(T, r, z)
  else x = y
  while x ≠ T.nil and x.key ≤ b
    print x.key
    x = SUBTREE-SUCCESSOR(T, r, x)
  if y == T.nil
    RB-DELETE(T, z)
```

<a id="b10"></a>

为说明 `RB-ENUMERATE` 的运行时间为 O(m + lg n)，注意在红黑树中查找键为 a 的结点需要 O(lg n) 时间，插入和删除临时结点 z 所用的时间也一样。第二版 `RB-ENUMERATE` 的 <strong>while</strong> 循环至多调用 m + 1 次 `SUBTREE-SUCCESSOR`，因为找到第一个键大于 b 的结点时循环就会停止，若 b 是以 r 为根的子树中的最大键，则找到 T.nil 时停止。根据[练习 12.2-8](clrs-12-2.md#b37)，在红黑树中连续调用 m + 1 次 `SUBTREE-SUCCESSOR` 需要 O(m + lg n) 时间。

<a id="b11"></a>

（该练习问的是 `TREE-SUCCESSOR`，但 `SUBTREE-SUCCESSOR` 的上界也一样。）第一版 `RB-ENUMERATE` 调用 m 次 `SUBTREE-SUCCESSOR`，因为第一个打印出的键由 `TREE-SEARCH` 找到，无须调用 `SUBTREE-SUCCESSOR`。因此，两个版本的 RB-`ENUMERATE` 的运行时间都是 O(m + lg n)。
