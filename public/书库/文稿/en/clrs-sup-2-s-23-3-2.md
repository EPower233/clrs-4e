# Solution to Exercise 23.3-2

Source page 595 · [中文](../zh/clrs-sup-2-s-23-3-2.md) · [目录](../目录.md)

[Question](clrs-23-3.md#b31)

<a id="b0"></a>

Adding the new vertex s ensures that the shortest-path weights computed by the Bellman-Ford algorithm are all finite. That way, each value h(v) is finite, and so all the reweighted edge weights ŵ(u, v) are well defined.
