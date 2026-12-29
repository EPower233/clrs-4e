# Solution to Exercise 15.2-7

Source page 226 · [中文](../zh/clrs-sup-3-s-15-2-7.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b40)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Sort A and B into monotonically decreasing order.

<a id="b2"></a>

Here’s a proof that this method yields an optimal solution. Consider any indices i and j such that i &lt; j, and consider the terms $a_{i}^{b_{i}}$ and $a_{j}^{b_{j}}$. We want to show that it is no worse to include these terms in the payoff than to include $a_{i}^{b_{j}}$ and $a_{j}^{b_{i}}$, i.e., that $a_{i}^{b_{i}}a_{j}^{b_{j}}\ge a_{i}^{b_{j}}a_{j}^{b_{i}}$. Since A and B are sorted into monotonically decreasing order and i &lt; j, we have a<sub>i</sub> ≥ a<sub>j</sub> and b<sub>i</sub> ≥ b<sub>j</sub>. Since a<sub>i</sub> and a<sub>j</sub> are positive and b<sub>i</sub> − b<sub>j</sub> is nonnegative, we have $a_{i}^{b_{i}-b_{j}}\ge a_{j}^{b_{i}-b_{j}}$. Multiplying both sides by $a_{i}^{b_{j}}a_{j}^{b_{j}}$ yields $a_{i}^{b_{i}}a_{j}^{b_{j}}\ge a_{i}^{b_{j}}a_{j}^{b_{i}}$.

<a id="b3"></a>

Since the order of multiplication doesn’t matter, sorting A and B into monotonically increasing order works as well.
