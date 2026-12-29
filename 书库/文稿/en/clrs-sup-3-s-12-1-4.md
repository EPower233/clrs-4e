# Solution to Exercise 12.1-4

Source pages 152–153 · [中文](../zh/clrs-sup-3-s-12-1-4.md) · [目录](../目录.md)

[Question](clrs-12-1.md#b21)

<a id="b0"></a>

```
PREORDER-TREE-WALK(x)
  if x ≠ NIL
    print x.key
    PREORDER-TREE-WALK(x.left)
    PREORDER-TREE-WALK(x.right)
```

<a id="b1"></a>

```
POSTORDER-TREE-WALK(x)
  if x ≠ NIL
    POSTORDER-TREE-WALK(x.left)
    POSTORDER-TREE-WALK(x.right)
    print x.key
```
