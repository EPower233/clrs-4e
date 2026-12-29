# 练习 10.3-4 解答

原版第 135–136 页 · [English](../en/clrs-sup-3-s-10-3-4.md) · [目录](../目录.md)

[原题](clrs-10-3.md#b21)

<a id="b0"></a>

初始调用从 T.root 开始。

<a id="b1"></a>

```
PRINT-UNBOUNDED-DEGREE-TREE(x)
  if x ≠ NIL
    print x.key
    PRINT-UNBOUNDED-DEGREE-TREE(x.left-child)
    PRINT-UNBOUNDED-DEGREE-TREE(x.right-sibling)
```
