# Solution to Exercise 4.2-1

Source page 35 · [中文](../zh/clrs-sup-3-s-4-2-1.md) · [目录](../目录.md)

[Question](clrs-4-2.md#b37)

<a id="b0"></a>

Assume that C is initialized to all zeros.

<a id="b1"></a>

First, compute S<sub>1</sub>, …, S<sub>10</sub>:

<a id="b2"></a>

$$
\begin{array}{lclclcl}S_{1}&=&B_{12}-B_{22}&=&8-2&=&6,\\S_{2}&=&A_{11}+A_{12}&=&1+3&=&4,\\S_{3}&=&A_{21}+A_{22}&=&7+5&=&12,\\S_{4}&=&B_{21}-B_{11}&=&4-6&=&-2,\\S_{5}&=&A_{11}+A_{22}&=&1+5&=&6,\\S_{6}&=&B_{11}+B_{22}&=&6+2&=&8,\\S_{7}&=&A_{12}-A_{22}&=&3-5&=&-2,\\S_{8}&=&B_{21}+B_{22}&=&4+2&=&6,\\S_{9}&=&A_{11}-A_{21}&=&1-7&=&-6,\\S_{10}&=&B_{11}+B_{12}&=&6+8&=&14.\end{array}
$$

<a id="b3"></a>

Next, compute P<sub>1</sub>, …, P<sub>7</sub>:

<a id="b4"></a>

$$
\begin{array}{lclclcl}P_{1}&=&A_{11}\cdot S_{1}&=&1\cdot 6&=&6,\\P_{2}&=&S_{2}\cdot B_{22}&=&4\cdot 2&=&8,\\P_{3}&=&S_{3}\cdot B_{11}&=&12\cdot 6&=&72,\\P_{4}&=&A_{22}\cdot S_{4}&=&5\cdot -2&=&-10,\\P_{5}&=&S_{5}\cdot S_{6}&=&6\cdot 8&=&48,\\P_{6}&=&S_{7}\cdot S_{8}&=&-2\cdot 6&=&-12,\\P_{7}&=&S_{9}\cdot S_{10}&=&-6\cdot 14&=&-84.\end{array}
$$

<a id="b5"></a>

Finally, compute C<sub>11</sub>, C<sub>12</sub>, C<sub>21</sub>, C<sub>22</sub>:

<a id="b6"></a>

$$
\begin{aligned}&\begin{array}{lclclcl}C_{11}&=&P_{5}+P_{4}-P_{2}+P_{6}&=&48+(-10)-8+(-12)&=&18,\\C_{12}&=&P_{1}+P_{2}&=&6+8&=&14,\\C_{21}&=&P_{3}+P_{4}&=&72+(-10)&=&62,\\C_{22}&=&P_{5}+P_{1}-P_{3}-P_{7}&=&48+6-72-(-84)&=&66.\end{array}\\&\text{The result is }C=\begin{bmatrix}18&14\\62&66\end{bmatrix}.\end{aligned}
$$

> 校注　计算 C₁₁ 时，代入数值的一步漏了 −P₂ 和 +P₆ 两项。完整计算为 48 + (−10) − 8 + (−12) = 18。本页已据此改排。
