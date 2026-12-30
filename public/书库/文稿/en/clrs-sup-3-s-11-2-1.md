# Solution to Exercise 11.2-1

Source pages 141–142 · [中文](../zh/clrs-sup-3-s-11-2-1.md) · [目录](../目录.md)

[Question](clrs-11-2.md#b55)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

For each pair of keys k, l, where k ≠ l, define the indicator random variable X<sub>kl</sub> = I {h(k) = h(l)}. Since we assume independent uniform hashing, Pr {X<sub>kl</sub> = 1} = Pr {h(k) = h(l)} = 1/m, and so E \[X<sub>kl</sub>\] = 1/m.

<a id="b2"></a>

Now define the random variable Y to be the total number of collisions, so that $Y=\sum_{k\ne l}X_{kl}$. The expected number of collisions is

<a id="b3"></a>

$$
\begin{aligned}\mathrm{E}[Y]&=\mathrm{E}\left[\sum_{k\ne l}X_{kl}\right]\\ &=\sum_{k\ne l}\mathrm{E}[X_{kl}]\qquad\text{(linearity of expectation)}\\ &=\binom n2\frac1m\\ &=\frac{n(n-1)}2\cdot\frac1m\\ &=\frac{n(n-1)}{2m}.\end{aligned}
$$
