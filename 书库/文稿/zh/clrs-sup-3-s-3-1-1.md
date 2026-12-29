# 练习 3.1-1 解答

原版第 24 页 · [English](../en/clrs-sup-3-s-3-1-1.md) · [目录](../目录.md)

[原题](clrs-3-1.md#b23)

<a id="b0"></a>

如果输入规模 n 不是 3 的整数倍，就将数组 A 划分为三段，使最左段和中间段各有 ⌊n/3⌋ 个位置，最右段有 n − 2 ⌊n/3⌋ &gt; ⌊n/3⌋ 个位置。沿用书中的论证方法，但考虑最大的 ⌊n/3⌋ 个值最初位于最左段的输入。每个这样的值都必须一次移动一个位置，经过中间的 ⌊n/3⌋ 个位置，才能到达最右段中的最终位置。因此，`INSERTION-SORT` 第 6 行的总执行次数至少为

<a id="b1"></a>

$$
\left\lfloor\frac{n}{3}\right\rfloor\cdot\left\lfloor\frac{n}{3}\right\rfloor>\left(\frac{n}{3}-1\right)\left(\frac{n}{3}-1\right)
$$

（由式 (3.2)）

<a id="b2"></a>

$$
\begin{aligned}&=\frac{n^{2}}{9}-\frac{2n}{3}+1\\&=\Omega(n^{2}).\end{aligned}
$$
