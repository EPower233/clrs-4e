# Solution to Exercise 5.2-6

Source pages 117–118 · [中文](../zh/clrs-sup-2-s-5-2-6.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b45)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let X<sub>ij</sub> be an indicator random variable for the event where the pair A\[i\], A\[j\] for i &lt; j is inverted, i.e., A\[i\] &gt; A\[j\]. More precisely, we define X<sub>ij</sub> = I {A\[i\] &gt; A\[j\]} for 1 ≤ i &lt; j ≤ n. We have Pr {X<sub>ij</sub> = 1} = 1/2, because given two distinct random numbers, the probability that the first is bigger than the second is 1/2. By [Lemma 5.1](clrs-5-2.md#b7), E \[X<sub>ij</sub>\] = 1/2.

<a id="b2"></a>

Let X be the the random variable denoting the total number of inverted pairs in the array, so that

<a id="b3"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b4"></a>

We want the expected number of inverted pairs, so we take the expectation of both sides of the above equation to obtain

<a id="b5"></a>

$$
\mathrm E[X]=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^nX_{ij}\right].
$$

<a id="b6"></a>

We use linearity of expectation to get

<a id="b7"></a>

$$
\mathrm E[X]=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^nX_{ij}\right]
$$

<a id="b8"></a>

$$
\begin{aligned}&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm E[X_{ij}]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac{1}{2}\\&=\binom n2\frac12\\&=\frac{n(n-1)}2\cdot\frac12\\&=\frac{n(n-1)}4.\end{aligned}
$$

<a id="b9"></a>

Thus the expected number of inverted pairs is n(n − 1)/4.
