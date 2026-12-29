# Solution to Exercise 12.2-2

Source page 153 · [中文](../zh/clrs-sup-3-s-12-2-2.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b31)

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
