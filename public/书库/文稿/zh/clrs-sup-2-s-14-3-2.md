# 练习 14.3-2 解答

原版第 353 页 · [English](../en/clrs-sup-2-s-14-3-2.md) · [目录](../目录.md)

[原题](clrs-14-3.md#b64)

<a id="b0"></a>

![Diagram from Solution to Exercise 14.3-2](../../assets/supfig/c163.svg)

<a id="b1"></a>

考察 `MERGE-SORT` 的递归树可以发现，子问题之间没有重叠，所求解的每个问题都只出现一次。因此，使用记忆化不会减少工作量，也就无法加快 `MERGE-SORT` 的运行速度。一般而言，好的分治算法对每个子问题只考虑一次，因此使用记忆化无法使其加速。
