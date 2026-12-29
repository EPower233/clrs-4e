# 练习 7.2-4 解答

原版第 162 页 · [English](../en/clrs-sup-2-s-7-2-4.md) · [目录](../目录.md)

[原题](clrs-7-2.md#b29)

<a id="b0"></a>

在最好情况下，`QUICKSORT` 的运行时间为 Θ(n lg n)。对于银行支票的情形，假设平均而言，每张支票与其在有序序列中的正确位置相距不超过 k 个位置，其中 k 是常数。那么，在 `INSERTION-SORT` 中，数组元素总共至多移动 kn 次。`INSERTION-SORT` 第 5–7 行的 <strong>while</strong> 循环每次迭代都将一个元素移动一个位置，因此该循环的总迭代次数至多为 kn。由于 k 是常数，这种情况下 `INSERTION-SORT` 的运行时间为 Θ(n)，优于 `QUICKSORT`。
