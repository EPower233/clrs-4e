# 练习 14.5-3 解答

原版第 191 页 · [English](../en/clrs-sup-3-s-14-5-3.md) · [目录](../目录.md)

[原题](clrs-14-5.md#b48)

<a id="b0"></a>

在第 9 行直接计算 w(i, j) 完全不会改变运行时间。第 10～14 行最内层的 <strong>for</strong> 循环本来就从 i 运行到 j，因此，将第 9 行改成两个分别从 i 到 j 和从 i − 1 到 j 的 <strong>for</strong> 循环，不会改变 `OPTIMAL-BST` 的渐近运行时间。
