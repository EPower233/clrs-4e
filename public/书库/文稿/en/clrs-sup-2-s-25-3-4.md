# Solution to Exercise 25.3-4

Source page 660 · [中文](../zh/clrs-sup-2-s-25-3-4.md) · [目录](../目录.md)

[Question](clrs-25-3.md#b98)

<a id="b0"></a>

The only way that a vertex l ∈ L is discovered is either by being a root of the breadth-first search, so that it is unmatched, or by having an edge (r, l) in the matching entering it. If the latter, its only entering edge in G<sub>M, h</sub> is (r, l) and l will be discovered only when searching the neighbors of r (and l will be r’s only neighbor in the search).
