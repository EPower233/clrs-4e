# Solution to Exercise 22.5-3

Source page 329 · [中文](../zh/clrs-sup-3-s-22-5-3.md) · [目录](../目录.md)

[Question](clrs-22-5.md#b66)

<a id="b0"></a>

If δ(s, u) = ∞, then δ(s, v) ≤ δ(s, u), so that δ(s, v) ≤ δ(s, u) + w(u, v). If δ(s, v) = ∞, then δ(s, u) must also equal ∞, because otherwise there would be a path s ⇝ u → v and δ(s, v) would be finite.

<a id="b1"></a><a id="b2"></a>

If δ(s, u) = −∞, then δ(s, u) + w(u, v) = −∞, so that there is a path s ⇝ u → v with weight −∞. If δ(s, v) = −∞, then δ(s, v) ≤ δ(s, u), so that $\delta(s,v)\le\delta(s,u)+w(u,v)$.
