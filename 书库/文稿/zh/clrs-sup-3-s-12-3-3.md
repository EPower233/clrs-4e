# 练习 12.3-3 解答

原版第 157 页 · [English](../en/clrs-sup-3-s-12-3-3.md) · [目录](../目录.md)

[原题](clrs-12-3.md#b33)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

算法如下。

<a id="b2"></a>

```
TREE-SORT(A)
  let T be an empty binary search tree
  for i = 1 to n
    TREE-INSERT(T, A[i])
  INORDER-TREE-WALK(T.root)
```

<a id="b3"></a>

最坏情况为 Θ(n<sup>2</sup>)，出现在反复执行 `TREE-INSERT` 操作得到一条由结点组成的线性链时。

<a id="b4"></a>

最佳情况为 Θ(n lg n)，出现在反复执行 `TREE-INSERT` 操作得到一棵高度为 Θ(lg n) 的二叉树时。
