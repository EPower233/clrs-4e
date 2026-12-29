# Solution to Exercise 8.1-2

Source page 178 · [中文](../zh/clrs-sup-2-s-8-1-2.md) · [目录](../目录.md)

[Question](clrs-8-1.md#b20)

<a id="b0"></a>

For either the upper bound or lower bound, start by observing that

<a id="b1"></a>

$$
\begin{aligned}\lg(n!)&=\lg\left(\prod_{k=1}^{n}k\right)\\&=\sum_{k=1}^{n}\lg k.\end{aligned}
$$

<a id="b2"></a>

For the lower bound of Ω(n lg n):

<a id="b3"></a>

$$
\begin{aligned}\lg(n!)&=\sum_{k=1}^n\lg k\\ &\ge\sum_{k=\left\lceil \frac{n}{2}\right\rceil}^n\lg k\\ &\ge\left\lfloor\frac n2\right\rfloor\lg\left\lceil\frac n2\right\rceil\\ &\ge\left(\frac n2-1\right)\lg\frac n2\\ &=\left(\frac n2-1\right)(\lg n-1)\\ &=\frac{n\lg n}2-\frac n2-\lg n+1\\ &=\Omega(n\lg n).\end{aligned}
$$

<a id="b4"></a>

For the upper bound of O(n lg n):

<a id="b5"></a>

$$
\begin{aligned}\lg(n!)&=\sum_{k=1}^{n}\lg k\\&\le\sum_{k=1}^{n}\lg n\\&=n\lg n.\end{aligned}
$$
