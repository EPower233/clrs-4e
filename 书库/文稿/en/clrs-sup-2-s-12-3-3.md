# Solution to Exercise 12.3-3

Source page 286 · [中文](../zh/clrs-sup-2-s-12-3-3.md) · [目录](../目录.md)

[Question](clrs-12-3.md#b33)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Here’s the algorithm:

<a id="b2"></a>

```
TREE-SORT(A)
  let T be an empty binary search tree
  for i = 1 to n
    TREE-INSERT(T, A[i])
  INORDER-TREE-WALK(T.root)
```

<a id="b3"></a>

Worst case: Θ(n<sup>2</sup>), which occurs when a linear chain of nodes results from the repeated `TREE-INSERT` operations.

<a id="b4"></a>

Best case: Θ(n lg n), which occurs when a binary tree of height Θ(lg n) results from the repeated `TREE-INSERT` operations.
