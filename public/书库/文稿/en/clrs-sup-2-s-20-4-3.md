# Solution to Exercise 20.4-3

Source page 515 · [中文](../zh/clrs-sup-2-s-20-4-3.md) · [目录](../目录.md)

[Question](clrs-20-4.md#b20)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

An undirected graph is acyclic (i.e., a forest) if and only if a DFS yields no back edges.

<a id="b2"></a>

- If there’s a back edge, there’s a cycle.

<a id="b3"></a>

- If there’s no back edge, then by [Theorem 20.10](clrs-20-3.md#b50), there are only tree edges. Hence, the graph is acyclic.

<a id="b4"></a>

Thus, to determine whether an undirected graph contains a cycle, run DFS and classify the edges: if any edge is a back edge, there’s a cycle.

<a id="b5"></a>

- Time: O(V). Not O(V + E): Once |V | distinct edges have been seen, at least one of them must be a back edge because (by [Theorem B.2](clrs-b-5.md#b4) on page 1169) in an acyclic (undirected) forest, |E| ≤ |V | − 1.
