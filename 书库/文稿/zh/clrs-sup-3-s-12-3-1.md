# 练习 12.3-1 解答

原版第 156–157 页 · [English](../en/clrs-sup-3-s-12-3-1.md) · [目录](../目录.md)

[原题](clrs-12-3.md#b31)

<a id="b0"></a>

```
RECURSIVE-TREE-INSERT(T, z)
  if T.root == NIL
    T.root = z
    z.p = NIL
  else SUBTREE-INSERT(T.root, z)
```

<a id="b1"></a>

```
SUBTREE-INSERT(x, z)
  if z.key < x.key
    if x.left == NIL
      x.left = z
      z.p = x
    else SUBTREE-INSERT(x.left, z)
  else
    if x.right == NIL
      x.right = z
      z.p = x
    else SUBTREE-INSERT(x.right, z)
```
