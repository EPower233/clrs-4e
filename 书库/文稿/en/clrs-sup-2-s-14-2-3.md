# Solution to Exercise 14.2-3

Source pages 349–350 · [中文](../zh/clrs-sup-2-s-14-2-3.md) · [目录](../目录.md)

[Question](clrs-14-2.md#b53)

<a id="b0"></a>

We show that P(n) ≥ 2<sup>n−2</sup> for all n ≥ 1. The base cases are n = 1, 2, 3, 4, where we have P(1) = 1 &gt; 2<sup>−1</sup>, P(2) = 1 = 2<sup>0</sup>, P(3) = 2 = 2<sup>1</sup>, and P(4) = 5 &gt; 2<sup>2</sup>. For the inductive step, n ≥ 5, and we assume that P(k) ≥ 2<sup>k −2</sup> for all 1 ≤ k &lt; n. Then

<a id="b1"></a><a id="b2"></a>

$$
\begin{aligned}P(n)&=\sum_{k=1}^{n-1}P(k)P(n-k)\\&\ge\sum_{k=1}^{n-1}2^{k-2}\cdot2^{n-k-2}\\&=\sum^{n-1}_{k=1}2^{n-4}\end{aligned}
$$

<a id="b3"></a>

$$
\ge4\cdot2^{n-4}
$$

(because n ≥ 5)

<a id="b4"></a>

$$
= 2^{n-2}.
$$
