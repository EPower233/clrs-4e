# Solution to Exercise 35.1-1

Source page 735 · [中文](../zh/clrs-sup-2-s-35-1-1.md) · [目录](../目录.md)

[Question](clrs-35-1.md#b20)

<a id="b0"></a>

Consider a graph with two vertices and one edge: G = ({u, v}, {(u, v)}). An optimal vertex cover would consist of one vertex, either {u} or {v}. However, `APPROX-VERTEX-COVER` will always return the vertex cover {u, v}, which is suboptimal.
