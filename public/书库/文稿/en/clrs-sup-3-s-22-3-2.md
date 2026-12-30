# Solution to Exercise 22.3-2

Source pages 321–322 · [中文](../zh/clrs-sup-3-s-22-3-2.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b31)

<a id="b0"></a>

Dijkstra’s algorithm produces an incorrect answer for z.d in this graph:

<a id="b1"></a>

![Diagram from Solution to Exercise 22.3-2](../../assets/supfig/c186.svg)

<a id="b2"></a>

Because edge (y, z) is relaxed when y.d = 1, before y.d gets its ultimate value of 0, z.d gets the value 2 instead of the correct value, 1.

<a id="b3"></a><a id="b4"></a>

The proof of [Theorem 22.6](clrs-22-3.md#b10) fails because with negative edge weights, we could have δ(s, y) &gt; δ(s, u) so that we do not get the key inequality $\delta(s,y)\le\delta(s,u)\le u.d\le y.d$.
