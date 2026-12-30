# 练习 13.2-1 解答

原版第 166 页 · [English](../en/clrs-sup-3-s-13-2-1.md) · [目录](../目录.md)

[原题](clrs-13-2.md#b7)

<a id="b0"></a>

```
RIGHT-ROTATE(T, x)
  y = x.left
  x.left = y.right  // 将 y 的右子树变成 x 的左子树
  if y.right ≠ T.nil  // 如果 y 的右子树非空……
    y.right.p = x  // ……则 x 成为这棵子树的根的父结点
  y.p = x.p  // x 的父结点成为 y 的父结点
  if x.p == T.nil  // 如果 x 原来是根……
    T.root = y  // ……则 y 成为根
  elseif x == x.p.right // 否则，如果 x 原来是右孩子……
    x.p.right = y  // ……那么 y 就成为右孩子
  else x.p.left = y  // 否则，x 原来是左孩子，现在 y 成为左孩子
  y.right = x  // 让 x 成为 y 的右孩子
  x.p = y
```
