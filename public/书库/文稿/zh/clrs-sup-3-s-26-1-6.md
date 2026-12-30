# 练习 26.1-6 解答

原版第 381 页 · [English](../en/clrs-sup-3-s-26-1-6.md) · [目录](../目录.md)

[原题](clrs-26-1.md#b132)

<a id="b0"></a>

当 P = 4 时，根据工作量定律，有 80 = T<sub>4</sub> ≥ T<sub>1</sub>/4，即 T<sub>1</sub> ≤ 320。当 P = 64 时，根据跨度定律，有 T<sub>∞</sub> ≤ T<sub>64</sub> = 10。现在利用[练习 26.1-4](clrs-26-1.md#b129) 中的不等式（26.5）导出矛盾。当 P = 10 时，有

<a id="b1"></a>

$$
\begin{aligned}42&=T_{10}\\&\le\frac{320-T_\infty}{10}+T_\infty\\&=32+\frac{9}{10}T_\infty\end{aligned}
$$

<a id="b2"></a>

或者，等价地，

<a id="b3"></a>

$$
\begin{aligned}T_\infty&\ge\frac{10}{9}\cdot10\\&>10,\end{aligned}
$$

<a id="b4"></a>

这与 T<sub>∞</sub> ≤ 10 矛盾。

<a id="b5"></a>

因此，教授报告的运行时间值得怀疑。
