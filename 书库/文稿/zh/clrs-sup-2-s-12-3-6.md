# 练习 12.3-6 解答

原版第 287–289 页 · [English](../en/clrs-sup-2-s-12-3-6.md) · [目录](../目录.md)

[原题](clrs-12-3.md#b36)

<a id="b0"></a>

用 succ 属性代替 p 属性时，`TREE-SEARCH`、`TREE-MINIMUM` 和 `TREE-MAXIMUM` 的伪代码不变，但本章其余所有过程的伪代码都必须更新。由于许多过程需要访问二叉搜索树的根，我们将它作为一个参数传入。

<a id="b1"></a>

`TREE-SUCCESSOR` 很容易实现。我们把二叉搜索树 T 也作为参数，只是为了与接下来要对 `TREE-PREDECESSOR` 做的修改保持一致。

<a id="b2"></a>

```
TREE-SUCCESSOR(T, x)
  return x.succ
```

<a id="b3"></a>

过程 `TREE-PARENT` 返回二叉搜索树 T 中结点 x 的父结点，取代了 p 属性。`TREE-PARENT` 模仿查找过程，跟踪当前正在检查的结点的父结点。注意，该过程要求所有键互不相同，以保证查找 x 时方向始终正确。

<a id="b4"></a>

```
TREE-PARENT(T, x)
  y = T.root
  parent = NIL
  while y ≠ x
    parent = y
    if x.key < y.key
      y = y.left
    else y = y.right
  return parent
```

<a id="b5"></a>

通常，`TREE-PREDECESSOR` 需要找到某个结点的父结点。不过，要保持 O(h) 的时间界，就不能在 `TREE-PREDECESSOR` 中反复调用 `TREE-PARENT`，因为每次调用 `TREE-PARENT` 都可能沿树向下遍历。因此，需要在不调用 `TREE-PARENT` 的情况下实现 `TREE-PREDECESSOR`。若 x 的左子树非空，直接返回该子树中最右边的结点。否则，从根开始查找 x，跟踪当前检查的结点 y 以及 y 的父结点 z。一旦 y 和 x 是同一个结点，或 y 变为 `NIL`，就返回 z。与 `TREE-PARENT` 一样，这个过程要求所有键互不相同，以保证查找 x 时方向始终正确。

<a id="b6"></a>

```
TREE-PREDECESSOR(T, x)
  if x.left ≠ NIL
    return TREE-MAXIMUM(x.left)
  else y = T.root
    z = NIL
    while y ≠ NIL and y ≠ x
      if x.key < y.key
        y = y.left
      else z = y
        y = y.right
    return z
```

<a id="b7"></a>

现在有了 `TREE-PREDECESSOR`，就能写出 `TREE-INSERT`。

<a id="b8"></a>

```
TREE-INSERT(T, z)
  y = NIL
  x = T.root
  while x ≠ NIL
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  if y == NIL
    T.root = z
  elseif z.key < y.key
    w = TREE-PREDECESSOR(T, y)
    if w ≠ NIL
      w.succ = y
    z.succ = y
    y.left = z
  else z.succ = y.succ
    y.succ = z
    y.right = z
```

<a id="b9"></a>

与正文中的 `TREE-INSERT` 相比，这一版本省去了对 z.p 的赋值，但必须正确维护 succ 属性。新结点 z 成为结点 y 的孩子。若 z 成为 y 的左孩子，则 y 应为 z 的后继。代码还需找出 y 的前驱 w，并将 w 的后继设为 z。若 z 成为 y 的右孩子，情况就简单些。只需将 z 的后继设为 y 的后继，再让 y 的后继变为 z。

<a id="b10"></a>

过程 `TRANSPLANT` 用调用 `TREE-PARENT` 所返回的结点代替 p 属性的值。

<a id="b11"></a>

```
TRANSPLANT(T, u, v)
  z = TREE-PARENT(T, u)
  if z == NIL
    T.root = v
  elseif u == z.left
    z.left = v
  else z.right = v
```

<a id="b12"></a>

最后，`TREE-DELETE` 省去了对 p 属性的引用，同时将待删结点 z 的前驱的后继设为 z 的后继。

<a id="b13"></a>

```
TREE-DELETE(T, z)
  x = TREE-PREDECESSOR(T, z)
  if x ≠ NIL
    x.succ = z.succ
  if z.left == NIL
    TRANSPLANT(T, z, z.right)
  elseif z.right == NIL
    TRANSPLANT(T, z, z.left)
  else y = TREE-MINIMUM(z.right)
    if y ≠ z.right
      TRANSPLANT(T, y, y.right)
      y.right = z.right
    TRANSPLANT(T, z, y)
    y.left = z.left
```

<a id="b14"></a>

由于每次调用 `TREE-PREDECESSOR` 和 `TREE-PARENT` 都需要 O(h) 时间，`TREE-INSERT` 和 `TREE-DELETE` 也都需要 O(h) 时间。
