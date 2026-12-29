# Solution to Exercise 10.3-4

Source pages 135–136 · [中文](../zh/clrs-sup-3-s-10-3-4.md) · [目录](../目录.md)

[Question](clrs-10-3.md#b21)

<a id="b0"></a>

The initial call is at T.root.

<a id="b1"></a>

```
PRINT-UNBOUNDED-DEGREE-TREE(x)
  if x ≠ NIL
    print x.key
    PRINT-UNBOUNDED-DEGREE-TREE(x.left-child)
    PRINT-UNBOUNDED-DEGREE-TREE(x.right-sibling)
```
