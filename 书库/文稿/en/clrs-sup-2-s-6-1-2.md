# Solution to Exercise 6.1-2

Source page 137 · [中文](../zh/clrs-sup-2-s-6-1-2.md) · [目录](../目录.md)

[Question](clrs-6-1.md#b20)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Given an n-element heap of height h, we know from [Exercise 6.1-1](clrs-6-1.md#b19) that

<a id="b2"></a>

$$
2^{h} \le  n \le  2^{h+1} - 1 < 2^{h+1}.
$$

<a id="b3"></a>

Thus, h ≤ lg n &lt; h + 1. Since h is an integer, h = ⌊lg n⌋ (by definition of ⌊⌋).
