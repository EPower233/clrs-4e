# Solution to Exercise 19.4-7

Source page 480 · [中文](../zh/clrs-sup-2-s-19-4-7.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b125)

<a id="b0"></a>

First, α′(2<sup>2047</sup> − 1) = min {k: A<sub>k</sub>(1) ≥ 2047} = 3, and 2<sup>2047</sup> − 1 ≫ 10<sup>80</sup>.

<a id="b1"></a>

Second, we need that 0 ≤ level(x) ≤ α′(n) for all nonroots x with x.rank ≥ 1. With this definition of α′(n), we have A<sub>α</sub>′<sub>(n)</sub>(x.rank) ≥ A<sub>α</sub>′<sub>(n)</sub>(1) ≥ lg(n + 1) &gt; lg n ≥ x.p.rank. The rest of the proof goes through with α′(n) replacing α(n).
