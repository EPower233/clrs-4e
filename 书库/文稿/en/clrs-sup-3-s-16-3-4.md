# Solution to Exercise 16.3-4

Source page 242 · [中文](../zh/clrs-sup-3-s-16-3-4.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b39)

<a id="b0"></a>

Starting with

<a id="b1"></a>

$$
\sum^{n}_{i=1}\hat{c}_{i}=\sum^{n}_{i=1}(c_{i}+\Phi(D_{i})-\Phi(D_{i-1})),
$$

<a id="b2"></a>

subtracting Φ(D<sub>i</sub>) − Φ(D<sub>i −1</sub>) from both sides gives

<a id="b3"></a>

$$
\begin{aligned}\sum_{i=1}^n c_i&=\sum_{i=1}^n(\hat c_i+\Phi(D_{i-1})-\Phi(D_i))\\&=\sum_{i=1}^n\hat c_i+\Phi(D_0)-\Phi(D_n)\quad\text{(telescoping sum)}\end{aligned}
$$

> 校注　消去相邻势能项后，本式与下一式中摊还代价的求和下限仍应为 i = 1，初始势能应记为 Φ(D₀)。本页已据此改排。

<a id="b4"></a>

$$
=\sum^{n}_{i=1}\hat{c}_{i}+s_{0}-s_{n}
$$

(Φ(D<sub>i</sub>) equals number of objects in the stack)

<a id="b5"></a>

$$
\le2n+s_0-s_n\qquad(\hat{c}_i\le2).
$$
