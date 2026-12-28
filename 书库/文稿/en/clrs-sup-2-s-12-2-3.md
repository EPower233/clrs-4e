# Solution to Exercise 12.2-3

Source page 283 · [中文](../zh/clrs-sup-2-s-12-2-3.md) · [目录](../目录.md)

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
