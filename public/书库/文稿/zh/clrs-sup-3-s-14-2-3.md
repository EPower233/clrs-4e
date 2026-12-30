# 练习 14.2-3 解答

原版第 183–184 页 · [English](../en/clrs-sup-3-s-14-2-3.md) · [目录](../目录.md)

[原题](clrs-14-2.md#b53)

<a id="b0"></a>

我们证明，对所有 n ≥ 1 都有 P(n) ≥ 2<sup>n−2</sup>。基本情况为 n = 1, 2, 3, 4，此时有 P(1) = 1 &gt; 2<sup>−1</sup>、P(2) = 1 = 2<sup>0</sup>、P(3) = 2 = 2<sup>1</sup> 和 P(4) = 5 &gt; 2<sup>2</sup>。在归纳步骤中，n ≥ 5，假设对所有 1 ≤ k &lt; n 都有 P(k) ≥ 2<sup>k −2</sup>。于是

<a id="b1"></a><a id="b2"></a>

$$
\begin{aligned}P(n)&=\sum_{k=1}^{n-1}P(k)P(n-k)\\&\ge\sum_{k=1}^{n-1}2^{k-2}\cdot2^{n-k-2}\\&=\sum^{n-1}_{k=1}2^{n-4}\end{aligned}
$$

<a id="b3"></a>

$$
\ge4\cdot2^{n-4}
$$

（因为 n ≥ 5）

<a id="b4"></a>

$$
= 2^{n-2}.
$$
