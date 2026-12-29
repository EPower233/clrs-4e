# 练习 12.2-3 解答

原版第 283 页 · [English](../en/clrs-sup-2-s-12-2-3.md) · [目录](../目录.md)

[原题](clrs-12-2.md#b32)

<a id="b0"></a>

```
TREE-PREDECESSOR(x)
  if x.left ≠ NIL
    return TREE-MAXIMUM(x.left)
  else y = x.p
    while y ≠ NIL and x == y.left
      x = y
      y = y.p
    return y
```
