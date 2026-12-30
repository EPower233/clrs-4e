# Solution to Exercise 23.3-6

Source page 347 · [中文](../zh/clrs-sup-3-s-23-3-6.md) · [目录](../目录.md)

[Question](clrs-23-3.md#b35)

<a id="b0"></a>

Let G = (V, E), where V = {s, u}, E = {(u, s)}, and w(u, s) = 0. There is only one edge, and it enters s. Running Bellman-Ford from s gives h(s) = δ(s, s) = 0 and h(u) = δ(s, u) = ∞. Reweighting produces ŵ(u, s) = 0 + ∞ − 0 = ∞.

<a id="b1"></a>

The procedure computes δ̂(u, s) = ∞, so that d<sub>us</sub> = ∞ + 0 − ∞ ≠ 0. Since δ(u, s) = 0, the result is incorrect.

<a id="b2"></a>

If the graph G is strongly connected, then h(v) = δ(s, v) &lt; ∞ for all vertices v ∈ V. Thus, the triangle inequality says that h(v) ≤ h(u) + w(u, v) for all edges (u, v) ∈ E, and so ŵ(u, v) = w(u, v) + h(u) − h(v) ≥ 0. Moreover, all edge weights ŵ(u, v) used in [Lemma 23.1](clrs-23-3.md#b7) are finite, and so the lemma holds. Therefore, the conditions required in order to use Johnson’s algorithm hold: that reweighting does not change shortest paths, and that all edge weights ŵ(u, v) are nonnegative. Again relying on G being strongly connected, δ̂(u, v) &lt; ∞ for all edges (u, v) ∈ E, which means that d<sub>uv</sub> =δ̂(u, v) + h(v) − h(u) is finite and correct.
