# 练习 17.1-5 解答

原版第 251 页 · [English](../en/clrs-sup-3-s-17-1-5.md) · [目录](../目录.md)

[原题](clrs-17-1.md#b42)

<a id="b0"></a>

给定一棵含 n 个结点的顺序统计树 T 中的元素 x 和一个自然数 i，以下过程按 T 的线性次序找出 x 的第 i 个后继：

<a id="b1"></a>

```
OS-SUCCESSOR(T, x, i)
  return OS-SELECT(T.root, OS-RANK(T, x) + i)
```

<a id="b2"></a>

由于 `OS-RANK` 和 `OS-SELECT` 都需要 O(lg n) 时间，过程 `OS-SUCCESSOR` 也需要这么多时间。
