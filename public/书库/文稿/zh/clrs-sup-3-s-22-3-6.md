# 练习 22.3-6 解答

原版第 323 页 · [English](../en/clrs-sup-3-s-22-3-6.md) · [目录](../目录.md)

[原题](clrs-22-3.md#b37)

<a id="b0"></a>

考虑下面的图。

<a id="b1"></a>

![Diagram from Solution to Exercise 22.3-6](../../assets/supfig/c187.svg)

<a id="b2"></a>

Dijkstra 算法可能按 (s, y), (s, x), (y, z), (x, y) 的顺序松弛各条边。图中有两条从 s 到 z 的最短路径，分别为 ⟨s, x, y, z⟩ 和 ⟨s, y, z⟩，权重均为 0。最短路径 ⟨s, x, y, z⟩ 上各条边的松弛次序与路径次序不符，因为 (x, y) 在 (y, z) 之后才被松弛。
