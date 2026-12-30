# 练习 11.2-1 解答

原版第 261–262 页 · [English](../en/clrs-sup-2-s-11-2-1.md) · [目录](../目录.md)

[原题](clrs-11-2.md#b55)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

对于每一对满足 k ≠ l 的键 k, l，定义指示器随机变量 X<sub>kl</sub> = I{h(k) = h(l)}。由于我们假设散列是独立均匀的，故 Pr {X<sub>kl</sub> = 1} = Pr {h(k) = h(l)} = 1/m，从而 E\[X<sub>kl</sub>\] = 1/m。

<a id="b2"></a>

现在定义随机变量 Y 为冲突总数，于是 $Y=\sum_{k\ne l}X_{kl}$。期望冲突次数为

<a id="b3"></a>

$$
\begin{aligned}\mathrm{E}[Y]&=\mathrm{E}\left[\sum_{k\ne l}X_{kl}\right]\\ &=\sum_{k\ne l}\mathrm{E}[X_{kl}]\qquad\text{（期望的线性性质）}\\ &=\binom n2\frac1m\\ &=\frac{n(n-1)}2\cdot\frac1m\\ &=\frac{n(n-1)}{2m}.\end{aligned}
$$
