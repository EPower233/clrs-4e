# Solution to Exercise 22.3-6

Source page 564 · [中文](../zh/clrs-sup-2-s-22-3-6.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b37)

<a id="b0"></a>

Consider this graph:

<a id="b1"></a>

![Diagram from Solution to Exercise 22.3-6](../../assets/supfig/c187.svg)

<a id="b2"></a>

Dijkstra’s algorithm could relax edges in the order (s, y), (s, x), (y, z), (x, y). The graph has two shortest paths from s to z: ⟨s, x, y, z⟩ and ⟨s, y, z⟩, both with weight 0. The edges on the shortest path ⟨s, x, y, z⟩ are relaxed out of order, because (x, y) is relaxed after (y, z).
