# 练习 10.3-2 解答

原版第 135 页 · [English](../en/clrs-sup-3-s-10-3-2.md) · [目录](../目录.md)

[原题](clrs-10-3.md#b19)

<a id="b0"></a>

递归地对树进行中序遍历。初始调用从 T.root 开始。

<a id="b1"></a>

```
PRINT-BINARY-TREE(x)
  if x ≠ NIL
    PRINT-BINARY-TREE(x.left-child)
    print x.key
    PRINT-BINARY-TREE(x.right-child)
```
