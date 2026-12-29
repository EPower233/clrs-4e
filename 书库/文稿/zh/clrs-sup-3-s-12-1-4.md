# 练习 12.1-4 解答

原版第 152–153 页 · [English](../en/clrs-sup-3-s-12-1-4.md) · [目录](../目录.md)

[原题](clrs-12-1.md#b21)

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
