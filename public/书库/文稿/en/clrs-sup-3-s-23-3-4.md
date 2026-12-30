# Solution to Exercise 23.3-4

Source pages 346–347 · [中文](../zh/clrs-sup-3-s-23-3-4.md) · [目录](../目录.md)

[Question](clrs-23-3.md#b33)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

It changes shortest paths. Consider the following graph. V = {s, x, y, z}, and there are 4 edges: w(s, x) = 2, w(x, y) = 2, w(s, y) = 5, and w(s, z) = −10.

<a id="b2"></a>

So we’d add 10 to every weight to make ŵ. With w, the shortest path from s to y is s → x → y, with weight 4. With ŵ, the shortest path from s to y is s → y, with weight 15. (The path s → x → y has weight 24.) The problem is that by just adding the same amount to every edge, you penalize paths with more edges, even if their weights are low.
