# Solution to Exercise 20.2-5

Source page 504 · [中文](../zh/clrs-sup-2-s-20-2-5.md) · [目录](../目录.md)

[Question](clrs-20-2.md#b70)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The correctness proof for the BFS algorithm shows that u.d = δ(s, u), and the algorithm doesn’t assume that the adjacency lists are in any particular order.

<a id="b2"></a>

In [Figure 20.3](clrs-20-2.md#b18), if t precedes x in <em>Adj</em>\[w\], we can get the breadth-first tree shown in the figure. But if x precedes t in <em>Adj</em>\[w\] and u precedes y in <em>Adj</em>\[x\], we can get edge (x, u) in the breadth-first tree.
