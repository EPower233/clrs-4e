# Solution to Exercise 16.3-1

Source page 432 · [中文](../zh/clrs-sup-2-s-16-3-1.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b36)

<a id="b0"></a>

Set Φ′(D<sub>i</sub>) = Φ(D<sub>i</sub>) − Φ(D<sub>0</sub>). Since Φ(D<sub>i</sub>) ≥ Φ(D<sub>0</sub>), we have Φ′(D<sub>i</sub>) = Φ(D<sub>i</sub>) − Φ(D<sub>0</sub>) ≥ 0. The amortized cost of the ith operation using Φ′ is

<a id="b1"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi'(D_i)-\Phi'(D_{i-1})\\ &=c_i+(\Phi(D_i)-\Phi(D_0))-(\Phi(D_{i-1})-\Phi(D_0))\\ &=c_i+\Phi(D_i)-\Phi(D_{i-1}),\end{aligned}
$$

<a id="b2"></a>

which is the amortized cost using Φ.
