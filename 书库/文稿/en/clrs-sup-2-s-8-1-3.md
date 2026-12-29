# Solution to Exercise 8.1-3

Source page 179 · [中文](../zh/clrs-sup-2-s-8-1-3.md) · [目录](../目录.md)

[Question](clrs-8-1.md#b21)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

If the sort runs in linear time for m input permutations, then the height h of the portion of the decision tree consisting of the m corresponding leaves and their ancestors is linear.

<a id="b2"></a>

Use the same argument as in the proof of [Theorem 8.1](clrs-8-1.md#b9) to show that this is impossible for m = n!/2, n!/n, or n!/2<sup>n</sup>.

<a id="b3"></a>

We have 2<sup>h</sup> ≥ m, which gives us h ≥ lg m. For all the possible values of m given here, lg m = Ω(n lg n), hence h = Ω(n lg n).

<a id="b4"></a>

In particular, using equation (3.25):

<a id="b5"></a>

$$
\begin{aligned}\lg\frac{n!}{2}&=\lg n!-1\ge n\lg n-n\lg e-1,\\ \lg\frac{n!}{n}&=\lg n!-\lg n\ge n\lg n-n\lg e-\lg n,\\ \lg\frac{n!}{2^n}&=\lg n!-n\ge n\lg n-n\lg e-n.\end{aligned}
$$
