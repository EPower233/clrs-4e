# 练习 30.2-7 解答

原版第 395–396 页 · [English](../en/clrs-sup-3-s-30-2-7.md) · [目录](../目录.md)

[原题](clrs-30-2.md#b97)

<a id="b0"></a>

由提示可知，多项式 P(x) 在 z<sub>j</sub> 处有零点，当且仅当 P(x) 是 (x − z<sub>j</sub>) 的倍式。因此，令 P(x) = (x − z<sub>0</sub>)(x − z<sub>1</sub>) ⋯(x − z<sub>n−1</sub>)。

<a id="b1"></a>

为在 O(n lg<sup>2</sup> n) 时间内完成这些乘法，可采用分治法。

<a id="b2"></a>

在每个递归步骤中，将形如 (x − z<sub>0</sub>)(x − z<sub>1</sub>) ⋯(x − z<sub>n−1</sub>) 的输入分为两半，递归求出每一半的乘积。合并时，用 FFT 乘法在 Θ(n lg n) 时间内将这两半相乘。输出是以系数形式表示的多项式。

<a id="b3"></a>

这种方法的运行时间满足递归式 T(n) = 2T(n/2) + Θ(n lg n)，由主定理的情况 2 解得运行时间为 O(n lg<sup>2</sup> n)。
