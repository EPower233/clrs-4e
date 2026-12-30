# 练习 16.3-1 解答

原版第 239 页 · [English](../en/clrs-sup-3-s-16-3-1.md) · [目录](../目录.md)

[原题](clrs-16-3.md#b36)

<a id="b0"></a>

令 Φ′(D<sub>i</sub>) = Φ(D<sub>i</sub>) − Φ(D<sub>0</sub>)。由于 Φ(D<sub>i</sub>) ≥ Φ(D<sub>0</sub>)，有 Φ′(D<sub>i</sub>) = Φ(D<sub>i</sub>) − Φ(D<sub>0</sub>) ≥ 0。采用 Φ′ 时，第 i 次操作的摊还代价为

<a id="b1"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi'(D_i)-\Phi'(D_{i-1})\\ &=c_i+(\Phi(D_i)-\Phi(D_0))-(\Phi(D_{i-1})-\Phi(D_0))\\ &=c_i+\Phi(D_i)-\Phi(D_{i-1}),\end{aligned}
$$

<a id="b2"></a>

这正是采用 Φ 时的摊还代价。
