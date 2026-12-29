# Solution to Exercise 20.1-4

Source page 499 · [中文](../zh/clrs-sup-2-s-20-1-4.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b22)

<a id="b0"></a>

To convert a multigraph G = (V, E) represented by adjacency list to an undirected graph G′ = (V, E′) with no self-loops, start by creating a list L of all edges (u, v) ∈ E. Then sort L using radix sort. Go through the sorted list L, and the first time encountering edge (u, v) such that u ≠ v, add edge (u, v) to G′.Adj\[u\].

<a id="b1"></a>

Radix sort requires 2 passes of counting sort, each taking O(V + E) time: list L contains |E| edges, and the vertices in each edge are integers in the range 1 to |V |. The remainder of the algorithm takes O(V + E) time as well.
