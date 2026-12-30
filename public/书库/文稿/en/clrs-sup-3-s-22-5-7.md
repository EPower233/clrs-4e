# Solution to Exercise 22.5-7

Source page 330 · [中文](../zh/clrs-sup-3-s-22-5-7.md) · [目录](../目录.md)

[Question](clrs-22-5.md#b70)

<a id="b0"></a>

Suppose we have a shortest-paths tree G<sub>π</sub>. Relax edges in G<sub>π</sub> according to the order in which a BFS would visit them. Then we are guaranteed that the edges along each shortest path are relaxed in order. By the path-relaxation property, we would then have v.d = δ(s, v) for all v ∈ V. Since G<sub>π</sub> contains at most |V | − 1 edges, only |V | − 1 edges need to be relaxed to obtain v.d = δ(s, v) for all v ∈ V.
