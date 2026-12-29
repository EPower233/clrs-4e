# Solution to Exercise 11.4-3

Source page 266 · [中文](../zh/clrs-sup-2-s-11-4-3.md) · [目录](../目录.md)

[Question](clrs-11-4.md#b60)

<a id="b0"></a>

By [Theorem 11.6](clrs-11-4.md#b35), the expected number of probes in an unsuccessful search is at most 1/(1 − α). This quantity equals 4 when α = 3/4, and it equals 8 when

<a id="b1"></a>

$$
\alpha = \frac{7}{8} .
$$

<a id="b2"></a>

[Theorem 11.8](clrs-11-4.md#b50) bounds the expected number of probes in a successful search by (1/α) ln(1/(1 − α)). This quantity equals 1.8483… when α = 3/4, and it equals

<a id="b3"></a>

$$
2.376\ldots\quad\text{when }\alpha=\frac78.
$$
