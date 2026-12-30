# Solution to Exercise 10.3-2

Source page 135 · [中文](../zh/clrs-sup-3-s-10-3-2.md) · [目录](../目录.md)

[Question](clrs-10-3.md#b19)

<a id="b0"></a>

Perform a recursive inorder tree traversal. The initial call is at T.root.

<a id="b1"></a>

```
PRINT-BINARY-TREE(x)
  if x ≠ NIL
    PRINT-BINARY-TREE(x.left-child)
    print x.key
    PRINT-BINARY-TREE(x.right-child)
```
