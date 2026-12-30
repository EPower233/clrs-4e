# Solution to Exercise 25.3-2

Source page 660 · [中文](../zh/clrs-sup-2-s-25-3-2.md) · [目录](../目录.md)

[Question](clrs-25-3.md#b96)

<a id="b0"></a>

We’ll show something much stronger: that in a general undirected graph (i.e., not necessarily bipartite), any maximal matching (not necessarily the greedy matching) is at least half the size of a maximum matching.

<a id="b1"></a>

Let M be a maximal matching and M<sup>∗</sup> be a maximum matching. Every edge e ∈ M<sup>∗</sup> must have at least one of its endpoints matched in M, for otherwise we could add e into M, which means that M was not maximal. Since every edge in M matches two vertices, the number of vertices matched in M is at least as large as the number of edges in M<sup>∗</sup>, or 2 |M | ≥ |M<sup>∗</sup>|. Dividing both sides by 2 gives

<a id="b2"></a>

$$
|M | \ge \frac{|M^{∗}|}{2} .
$$
