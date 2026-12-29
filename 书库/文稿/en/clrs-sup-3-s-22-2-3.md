# Solution to Exercise 22.2-3

Source pages 320–321 · [中文](../zh/clrs-sup-3-s-22-2-3.md) · [目录](../目录.md)

[Question](clrs-22-2.md#b18)

<a id="b0"></a>

Instead of modifying the `DAG-SHORTEST-PATHS` procedure, we’ll modify the structure of the graph so that we can run `DAG-SHORTEST-PATHS` on it. In fact, we’ll give two ways to transform a PERT chart G = (V, E) with weights on vertices to a PERT chart G′ = (V′, E′) with weights on edges. In each way, we’ll have that |V′| ≤ 2 |V | and |E′| ≤ |V | + |E|. We can then run on G′ the same algorithm to find a longest path through a dag as is given in [Section 22.2](clrs-22-2.md) of the text.

<a id="b1"></a>

The first way transforms each vertex v ∈ V into two vertices v′ and v′′ in V′. All edges in E that enter v enter v′ in E′, and all edges in E that leave v leave v′′ in E′. In other words, if (u, v) ∈ E, then (u′′, v′) ∈ E′. All such edges have weight 0. We also put edges (v′, v′′) into E′ for all vertices v ∈ V, and these edges are given the weight of the corresponding vertex v in G. Thus, |V′| = 2 |V |, |E′| = |V | + |E|, and the edge weight of each path in G′ equals the vertex weight of the corresponding path in G.

<a id="b2"></a>

The second way leaves vertices in V alone, but adds one new source vertex s to V′, so that V′ = V ∪ {s}. All edges of E are in E′, and E′ also includes an edge (s, v) for every vertex v ∈ V that has in-degree 0 in G. Thus, the only vertex with in-degree 0 in G′ is the new source s. The weight of edge (u, v) ∈ E′ is the weight of vertex v in G. In other words, the weight of each entering edge in G′ is the weight of the vertex it enters in G. In effect, we have “pushed back” the weight of each vertex onto the edges that enter it. Here, |V′| = |V | + 1, |E′| ≤ |V | + |E| (since no more than |V | vertices have in-degree 0 in G), and again the edge weight of each path in G′ equals the vertex weight of the corresponding path in G.
