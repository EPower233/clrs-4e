# Solution to Exercise 14.1-1

Source page 180 · [中文](../zh/clrs-sup-3-s-14-1-1.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b65)

<a id="b0"></a>

We can verify that T(n) = 2<sup>n</sup> is a solution to the given recurrence by the substitution method. We note that for n = 0, the formula is true since 2<sup>0</sup> = 1. For n &gt; 0, substituting into the recurrence and using the formula for summing a geometric series yields

<a id="b1"></a>

$$
\begin{aligned}T(n)&=1+\sum_{j=0}^{n-1}2^j\\&=1+(2^n-1)\\&=2^n.\end{aligned}
$$
