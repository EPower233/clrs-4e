# Solution to Exercise 23.2-9

Source page 346 · [中文](../zh/clrs-sup-3-s-23-2-9.md) · [目录](../目录.md)

[Question](clrs-23-2.md#b51)

<a id="b0"></a><a id="b1"></a>

Start by computing the component graph G<sup>SCC</sup> = (V<sup>SCC</sup>, E<sup>SCC</sup>), which takes Θ(V + E) time. While computing the component graph, keep track of which vertices are in each strongly connected component by making a linked list of vertices for each component. Because G<sup>SCC</sup> is a directed acyclic graph, we can compute its transitive closure G<sup>SCC∗</sup> in f(|V<sup>SCC</sup>|, |E<sup>SCC</sup>|) time, which is O(f(|V |, |E|)) since |V<sup>SCC</sup>| ≤ |V | and |E<sup>SCC</sup>| ≤ |E|.

<a id="b2"></a>

The edges in E<sup>∗</sup> are the ordered pairs of vertices (u, v) such that either

<a id="b3"></a>

- u and v are in the same strongly connected component, or

<a id="b4"></a>

- u is in the strongly connected component represented in G<sup>SCC</sup> by u′, v is in the strongly connected component represented in G<sup>SCC</sup> by v′, and the edge (u′, v′) is in G<sup>SCC∗</sup>.

<a id="b5"></a>

To compute the edges in E<sup>∗</sup>, therefore, first add all pairs of vertices that are in the same strongly connected component of G. Then, for each edge (u′, v′) in G<sup>SCC∗</sup>, find all pairs of vertices for which the first vertex is in the strongly connected component for u′ and the second vertex is in the strongly connected component for v′, and add each pair into E<sup>∗</sup>. There are |E<sup>∗</sup>| such edges, and so this step takes Θ(E<sup>∗</sup>) time.

<a id="b6"></a>

The total time, therefore, is O((V + E) + f(|V |, |E|) + E<sup>∗</sup>). Since the transitive closure of a directed graph must have at least as many edges as the graph, we have |E<sup>∗</sup>| ≥ |E|, and so the running time is O(f(|V |, |E|) + V + E<sup>∗</sup>).
