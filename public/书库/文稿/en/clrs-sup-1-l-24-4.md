# Maximum bipartite matching

Source pages 267–268 · [中文](../zh/clrs-sup-1-l-24-4.md) · [目录](../目录.md)

[Textbook](clrs-24-3.md#b0)

<a id="b0"></a>

Example of a problem that can be solved by turning it into a flow problem.

<a id="b1"></a>

G = (V, E) (undirected) is <strong><em>bipartite</em></strong> if there is a partition of the vertices V = L∪R such that all edges in E go between L and R.

<a id="b2"></a>

A <strong><em>matching</em></strong> is a subset of edges M ⊆ E such that for all v ∈ V, ≤ 1 edge of M is incident on v. (Vertex v is <strong><em>matched</em></strong> if an edge of M is incident on it; otherwise <strong><em>unmatched</em></strong>).

<a id="b3"></a>

<strong><em>Maximum matching</em></strong>: a matching of maximum cardinality. (M is a maximum matching if |M | ≥ |M′| for all matchings M′.)

<a id="b4"></a>

![Diagram from Maximum bipartite matching](../../assets/supfig/c114.svg)

<a id="b5"></a>

> \[Edges in matchings are drawn with heavy lines.\]

<a id="b6"></a>

#### Problem

<a id="b7"></a>

Given a bipartite graph (with the partition), find a maximum matching.

<a id="b8"></a>

#### Application

<a id="b9"></a>

Matching planes to routes.

<a id="b10"></a>

- L = set of planes.

<a id="b11"></a>

- R = set of routes.

<a id="b12"></a>

- (u, v) ∈ E if plane u can fly route v.

<a id="b13"></a>

- Want maximum # of routes to be served by planes.

<a id="b14"></a>

Given G, define flow network G′ = (V′, E′).

<a id="b15"></a>

- V′ = V ∪ {s, t}.

<a id="b16"></a>

- E′ = {(s, u): u ∈ L} ∪ {(u, v): (u, v) ∈ E} ∪ {(v, t): v ∈ R}.

<a id="b17"></a>

- c(u, v) = 1 for all (u, v) ∈ E′.

<a id="b18"></a>

![Diagram from Maximum bipartite matching](../../assets/supfig/c115.svg)

<a id="b19"></a>

Each vertex in V has ≥ 1 incident edge ⇒ |E| ≥ |V | /2.

<a id="b20"></a>

Therefore, |E| ≤ |E′| = |E| + |V | ≤ 3 |E|.

<a id="b21"></a>

Therefore, |E′| = Θ(E).

<a id="b22"></a>

Find a max flow in G′. Textbook shows that it will have integer values for all (u, v).

<a id="b23"></a>

Use edges (u, v) such that u ∈ L and v ∈ R that carry flow of 1 in matching.

<a id="b24"></a>

Textbook proves that this method produces a maximum matching.

<a id="b25"></a>

> \[The next chapter, [Chapter 25](clrs-25.md), has a better algorithm (Hopcroft-Karp) to find a maximum matching, as well as other algorithms based on bipartite matchings.\]
