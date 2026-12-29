# Solution to Exercise 17.1-5

Source page 453 · [中文](../zh/clrs-sup-2-s-17-1-5.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b42)

<a id="b0"></a>

Given an element x in an n-node order-statistic tree T and a natural number i, the following procedure retrieves the ith successor of x in the linear order of T:

<a id="b1"></a>

```
OS-SUCCESSOR(T, x, i)
  return OS-SELECT(T.root, OS-RANK(T, x) + i)
```

<a id="b2"></a>

Since `OS-RANK` and `OS-SELECT` each take O(lg n) time, so does the procedure `OS-SUCCESSOR`.
