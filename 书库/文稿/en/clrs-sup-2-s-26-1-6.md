# Solution to Exercise 26.1-6

Source page 664 · [中文](../zh/clrs-sup-2-s-26-1-6.md) · [目录](../目录.md)

[Question](clrs-26-1.md#b132)

<a id="b0"></a>

By the work law for P = 4, we have 80 = T<sub>4</sub> ≥ T<sub>1</sub>/4, or T<sub>1</sub> ≤ 320. By the span law for P = 64, we have T<sub>∞</sub> ≤ T<sub>64</sub> = 10. Now we will use inequality (26.5) from [Exercise 26.1-4](clrs-26-1.md#b129) to derive a contradiction. For P = 10, we have

<a id="b1"></a>

$$
\begin{aligned}42&=T_{10}\\&\le\frac{320-T_\infty}{10}+T_\infty\\&=32+\frac{9}{10}T_\infty\end{aligned}
$$

<a id="b2"></a>

or, equivalently,

<a id="b3"></a>

$$
\begin{aligned}T_\infty&\ge\frac{10}{9}\cdot10\\&>10,\end{aligned}
$$

<a id="b4"></a>

which contradicts T<sub>∞</sub> ≤ 10.

<a id="b5"></a>

Therefore, the running times reported by the professor are suspicious.
