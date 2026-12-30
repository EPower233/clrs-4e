# 练习 10.3-5 解答

原版第 236 页 · [English](../en/clrs-sup-2-s-10-3-5.md) · [目录](../目录.md)

[原题](clrs-10-3.md#b22)

<a id="b0"></a>

基本思路是用指针 x 指向当前访问的结点，另用指针 y 指向上一个访问的结点。访问 x 时，如果是从 x 的父结点来的，能向左走就向左走，否则能向右走就向右走，若都不能则走向 x 的父结点。如果是从 x 的左孩子来的，能向右走就向右走，否则走向 x 的父结点。如果是从 x 的右孩子来的，就走向 x 的父结点。不要走向值为 `NIL` 的孩子，这样当 x 为 `NIL` 时，它就必定是根的父结点，此时所有结点都已访问过。以下是按前序打印各个键的伪代码。

<a id="b1"></a>

```
PRINT-BINARY-TREE-CONSTANT-EXTRA-SPACE(T)
  x = T.root
  y = NIL
  while x ≠ NIL
    z = x  // 保存 x，以便下次迭代时赋给 y
    if x.p == y
      print x.key  // 从父结点来
      if x.left ≠ NIL
        x = x.left
      elseif x.right ≠ NIL
        x = x.right
      else x = x.p
    elseif x.left == y and x.right ≠ NIL
      x = x.right  // 从左孩子来
    else x = x.p  // 从右孩子来
    y = z  // 保存在 z 中的 x 将成为下一次迭代的前一个结点
```
