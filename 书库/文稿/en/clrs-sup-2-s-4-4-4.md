# Solution to Exercise 4.4-4

Source pages 90–91 · [中文](../zh/clrs-sup-2-s-4-4-4.md) · [目录](../目录.md)

[Question](clrs-4-4.md#b48)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

$$
T(n) = T(\alpha n) + T((1 - \alpha )n) + cn
$$

<a id="b2"></a>

We saw the solution to the recurrence T(n) = T(n/3) + T(2n/3) + cn in the text. This recurrence can be similarly solved.

<a id="b3"></a>

Without loss of generality, let α ≥ 1 − α, so that 0 &lt; 1 − α ≤ 1/2 and 1/2 ≤ α &lt; 1.

<a id="b4"></a>

![Diagram from Solution to Exercise 4.4-4](../../assets/supfig/c142.svg)

<a id="b5"></a>

The recursion tree is full for log<sub>1/(1−α)</sub> n levels, each contributing cn, so we guess Ω(n log<sub>1/(1−α)</sub> n) = Ω(n lg n). It has log<sub>1/α</sub> n levels, each contributing ≤ cn, so we guess O(n log<sub>1/α</sub> n) = O(n lg n).

<a id="b6"></a>

Now we show that T(n) = Θ(n lg n) by substitution. To prove the upper bound, we need to show that T(n) ≤ dn lg n for a suitable constant d &gt; 0:

<a id="b7"></a>

$$
\begin{aligned}T(n)&=T(\alpha n)+T((1-\alpha)n)+cn\\&\le d\alpha n\lg(\alpha n)+d(1-\alpha)n\lg((1-\alpha)n)+cn\\&=d\alpha n\lg\alpha+d\alpha n\lg n+d(1-\alpha)n\lg(1-\alpha)+d(1-\alpha)n\lg n+cn\\&=dn\lg n+dn(\alpha\lg\alpha+(1-\alpha)\lg(1-\alpha))+cn\\&\le dn\lg n,\end{aligned}
$$

<a id="b8"></a>

if dn(α lg α + (1 − α) lg(1 − α)) + cn ≤ 0. This condition is equivalent to

<a id="b9"></a>

$$
d(\alpha  \lg  \alpha  + (1 - \alpha ) \lg (1 - \alpha )) \le  -c.
$$

<a id="b10"></a>

Since 1/2 ≤ α &lt; 1 and 0 &lt; 1 − α ≤ 1/2, we have that lg α &lt; 0 and lg(1 − α) &lt; 0. Thus, α lg α + (1 − α) lg(1 − α) &lt; 0, so that when we multiply both sides of the inequality by this factor, we need to reverse the inequality:

<a id="b11"></a>

$$
d\ge\frac{-c}{\alpha\lg\alpha+(1-\alpha)\lg(1-\alpha)}
$$

<a id="b12"></a>

or

<a id="b13"></a>

$$
d\ge\frac{c}{-\alpha\lg\alpha+{}-(1-\alpha)\lg(1-\alpha)}.
$$

<a id="b14"></a>

The fraction on the right-hand side is a positive constant, and so it suffices to pick any value of d that is greater than or equal to this fraction.

<a id="b15"></a>

To prove the lower bound, we need to show that T(n) ≥ dn lg n for a suitable constant d &gt; 0. We can use the same proof as for the upper bound, substituting ≥ for ≤, and we get the requirement that

<a id="b16"></a>

$$
0<d\le\frac{c}{-\alpha\lg\alpha-(1-\alpha)\lg(1-\alpha)}.
$$

<a id="b17"></a>

Therefore, T(n) = Θ(n lg n).
