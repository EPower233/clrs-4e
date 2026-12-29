# Solution to Exercise 7.2-1

Source page 161 · [中文](../zh/clrs-sup-2-s-7-2-1.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b26)

<a id="b0"></a>

To show that T(n) = O(n<sup>2</sup>), denote by c the constant hidden in the Θ(n) term. Guess that T(n) ≤ dn<sup>2</sup> for a constant d to be chosen. We have

<a id="b1"></a>

$$
\begin{aligned}T(n)&\le T(n-1)+cn\\&\le d(n-1)^{2}+cn\\&=dn^{2}-2dn+d+cn.\end{aligned}
$$

<a id="b2"></a>

This last quantity is less than or equal to dn<sup>2</sup> if −2dn + d + cn ≤ 0, which is equivalent to d ≥ cn/(2n − 1). This last inequality holds for all n ≥ 1 and d ≥ c.

<a id="b3"></a>

For the lower bound, use the same c as for the upper bound, and guess that T(n) ≥ dn<sup>2</sup> for a constant d to be chosen. Changing ≤ to ≥ above yields T(n) ≥ dn<sup>2</sup> if d ≤ cn/(2n − 1), which holds for all n ≥ 1 and d ≤ c/2.

<a id="b4"></a>

Thus, T(n) = Θ(n<sup>2</sup>).
