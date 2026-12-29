# 练习 12.2-2 解答

原版第 153 页 · [English](../en/clrs-sup-3-s-12-2-2.md) · [目录](../目录.md)

[原题](clrs-12-2.md#b31)

<a id="b0"></a>

```
RECURSIVE-TREE-MINIMUM(x)
  if x.left == NIL
    return x
  else return RECURSIVE-TREE-MINIMUM(x.left)
```

<a id="b1"></a>

```
RECURSIVE-TREE-MAXIMUM(x)
  if x.right == NIL
    return x
  else return RECURSIVE-TREE-MAXIMUM(x.right)
```
