# Solution to Exercise 25.3-7

Source page 378 · [中文](../zh/clrs-sup-3-s-25-3-7.md) · [目录](../目录.md)

[Question](clrs-25-3.md#b101)

<a id="b0"></a>

Without loss of generality, let k = |L| − |R| &gt; 0 and let W be the minimum edge weight. Create k dummy vertices in L, and give every edge incident on a dummy vertex a weight of W − 1. That way, it’s always better to match a vertex in R with a non-dummy vertex in L than with a dummy vertex.
