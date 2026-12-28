# Solution to Exercise 4.4-3

Source page 43 · [中文](../zh/clrs-sup-3-s-4-4-3.md) · [目录](../目录.md)

<a id="b0"></a>

To show by substitution that T(n) = Ω(n lg n), we guess that T(n) ≥ dn lg n, where d &gt; 0 is a constant that we will choose. Let c &gt; 0 be the constant in the Θ(n) term of the recurrence, so that we have

<a id="b1"></a>

$$
\begin{aligned}T(n)&=T(n/3)+T(2n/3)+cn\\&\ge(dn/3)\lg(n/3)+(2dn/3)\lg(2n/3)+cn\\&=(dn/3)\lg n-(dn/3)\lg 3+(2dn/3)\lg n+(2dn/3)\lg(2/3)+cn\\&=dn\lg n-(dn/3)\lg 3+(2dn/3)\lg(2/3)+cn\\&\ge dn\lg n\end{aligned}
$$

<a id="b2"></a>

if −(dn/3) lg 3 + (2dn/3) lg(2/3) + cn ≥ 0. This requirement is equivalent to d ≤ c/((1/3) lg 3 − (2/3) lg(2/3)). Since the denominator on the right-hand side is positive, we can choose such a d &gt; 0. Therefore, T(n) = Ω(n lg n). Since the text showed that T(n) = O(n lg n), we have that T(n) = Θ(n lg n).
