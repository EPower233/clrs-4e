# Solution to Exercise 21.1-2

Source page 305 · [中文](../zh/clrs-sup-3-s-21-1-2.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b33)

<a id="b0"></a>

Using the graph of [Figure 21.1](clrs-21.md#b5), and let S = {a, b, c, h, i}, V − S = {d, e, f, g}, and A = {(a, b), (b, c), (c, i)}, so that the cut (S, V − S) respects A. Edges (c, d), (c, f), (h, g), and (i, g) all cross the cut, with edge (h, g) the light edge for this cut. Yet, edges (c, d) and (c, f) are in the minimum spanning tree, so that they are safe for A, but are not light edges for this cut.
