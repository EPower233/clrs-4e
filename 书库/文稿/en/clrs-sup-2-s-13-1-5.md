# Solution to Exercise 13.1-5

Source pages 306–307 · [中文](../zh/clrs-sup-2-s-13-1-5.md) · [目录](../目录.md)

[Question](clrs-13-1.md#b28)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

In the longest path, at least every other node is black. In the shortest path, at most every node is black. Since the two paths contain equal numbers of black nodes, the length of the longest path is at most twice the length of the shortest path.

<a id="b2"></a>

We can say this more precisely, as follows:

<a id="b3"></a>

Since every path contains bh(x) black nodes, even the shortest path from x to a descendant leaf has length at least bh(x). By definition, the longest path from x to a descendant leaf has length height(x). Since the longest path has bh(x) black nodes and at least half the nodes on the longest path are black (by property 4), bh(x) ≥ height(x)/2, so that

<a id="b4"></a>

length of longest path = height(x) ≤ 2 ⋅ bh(x) ≤ twice length of shortest path .
