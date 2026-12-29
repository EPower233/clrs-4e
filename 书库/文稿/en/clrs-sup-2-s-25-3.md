# Solution to Problem 25-3

Source pages 662–663 · [中文](../zh/clrs-sup-2-s-25-3.md) · [目录](../目录.md)

[Question](clrs-25-problems.md#b13)

<a id="b0"></a>

<strong><em>a.</em></strong> Just add 0-weight edges where there is no edge.

<a id="b1"></a>

<strong><em>b.</em></strong> \[This solution is related to the solution to [Exercise 25.3-7](clrs-25-3.md#b101).\]

<a id="b2"></a>

Let W be the minimum weight of any edge. If (l, r) ∉ E, add edge (l, r) with weight W − 1.

<a id="b3"></a>

<strong><em>c.</em></strong> We are given an undirected graph G = (V, E). We assume that a cycle in a cycle cover can consist of just one vertex so that a cycle cover in G includes every vertex.

<a id="b4"></a>

Form a bipartite graph G′ = (V′, E′) with V′ = L ∪ R, L = {u<sub>L</sub>: u ∈ V}, and R = {u<sub>R</sub>: u ∈ V}, so that |L| = |R| = |V |. Make G′ be a complete bipartite graph, so that E′ = {(u<sub>L</sub>, v<sub>R</sub>): u<sub>L</sub> ∈ L and v<sub>R</sub> ∈ R}. Define the weights of edges in E′ by

<a id="b5"></a>

$$
w(u_L,v_R)=\begin{cases}w(u,v)&\text{if }(u,v)\in E,\\0&\text{if }(u,v)\notin E\text{ and }u=v,\\-\infty&\text{if }(u,v)\notin E\text{ and }u\ne v.\end{cases}
$$

<a id="b6"></a>

We claim that given a cycle cover C in G, we can find a perfect matching M<sup>∗</sup> in G′ that includes no edges with weight −∞. To see why, consider each cycle in C. It is either a single vertex or a cycle containing multiple vertices. If the cycle is a single vertex (u, u) then put the edge (u<sub>L</sub>, u<sub>R</sub>) into M<sup>∗</sup>. Otherwise, trace out the cycle. For every edge (u, v) in the cycle, put the edge (u<sub>L</sub>, v<sub>R</sub>) into M<sup>∗</sup>. Since every vertex in V is in some cycle in C, every vertex u has one edge in the cycle cover entering it and one edge in the cycle cover leaving it, which means that u<sub>R</sub> is matched because of the entering edge and u<sub>L</sub> is matched because of the leaving edge. Therefore, M<sup>∗</sup> is a perfect matching in G′. It corresponds to only edges in G or to single-vertex cycles, and hence M<sup>∗</sup> contains no edges with weight −∞.

<a id="b7"></a>

Now we claim that given a maximum-weight perfect matching M<sup>∗</sup> in G′, we can find a maximum-weight cycle cover C in G. We have already shown that since G contains a cycle cover, G′ has a perfect matching with no edges of weight −∞. Thus, M<sup>∗</sup> has no such edges.

<a id="b8"></a>

Consider a vertex u ∈ V. It has corresponding vertices u<sub>L</sub> and u<sub>R</sub> in V′. Since the matching M<sup>∗</sup> is perfect, both u<sub>L</sub> and u<sub>R</sub> have an incident edge. If they have the same incident edge, that is, (u<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>, then the single-vertex cycle containing u is in C. Otherwise, u<sub>L</sub> is matched with some vertex v<sub>R</sub> ≠ u<sub>R</sub> and u<sub>R</sub> is matched with some vertex v<sub>L</sub> ≠ u<sub>L</sub>.

<a id="b9"></a>

Now consider the subgraph Ĝ = (V̂,Ê) of G, where

<a id="b10"></a>

$$
\begin{aligned}\hat{V}&=\{u\in V:(u_L,u_R)\notin M^\ast\},\\\hat{E}&=\left\{(u,v):u,v\in\hat{V}\text{ and }(u_L,v_R)\in M^\ast\right\}.\end{aligned}
$$

<a id="b11"></a>

Every vertex u in Ĝ has exactly one entering edge ((v, u) where (v<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>) and exactly one leaving edge ((u, v) where (u<sub>L</sub>, v<sub>R</sub>) ∈ M<sup>∗</sup>). Since every vertex in Ĝ has exactly one entering edge and exactly one leaving edge, Ĝ is a union of disjoint cycles. That is, Ĝ plus the single-vertex cycles {u: (u<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>} forms a cycle cover of G.

<a id="b12"></a>

Finally, we claim that the cycle cover C given by the maximum-weight perfect matching M<sup>∗</sup> in G′ is a maximum-weight cycle cover. Suppose that G contains some cycle cover C′ such that w(C′) &gt; w(C). As we’ve seen, we can create a perfect matching M′<sup>∗</sup> in G′ from C′. The weight of a cycle cover in G is just the sum of the weights of the edges in the corresponding perfect matching in G′. Thus, if w(C′) &gt; w(C), then M′<sup>∗</sup> would have a higher weight than M<sup>∗</sup>, contradicting the assumption that M<sup>∗</sup> is a maximum-weight perfect matching.

<a id="b13"></a>

Therefore, running the Hungarian algorithm on G′ and translating the resulting maximum-weight matching to a cycle in G finds a maximum-weight cycle cover.
