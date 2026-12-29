# Solution to Problem 35-4

Source pages 737–738 · [中文](../zh/clrs-sup-2-s-35-4.md) · [目录](../目录.md)

[Question](clrs-35-problems.md#b16)

<a id="b0"></a>

<strong><em>a.</em></strong> Consider a path of four vertices: G = (V, E), with V = {a, b, c, d} and E = {(a, b), (b, c), (c, d)}. The set {(b, c)} is a maximal matching, while {(a, b), (c, d)} is a maximum matching.

<a id="b1"></a>

<strong><em>b.</em></strong> The following procedure returns a maximal matching in G.

<a id="b2"></a>

```
MAXIMAL-MATCHING(G)
  M = ∅
  for each vertex v ∈ G.V
    v.matched = FALSE
  for each edge (u, v) ∈ G.E
    if v.matched == FALSE and u.matched == FALSE
      M = M ∪ {(u, v)}
      v.matched = TRUE
      u.matched = TRUE
  return M
```

<a id="b3"></a>

The final set M is a maximal matching because for every edge e′ ∉ M, the set M ∪ {e′} is not a matching.

<a id="b4"></a>

In order for the running time to be O(E), we must have |V | = O(E), which is the case because G is connected. Then, since the algorithm does a constant amount of work per each edge and each vertex, and G is connected, its running time is O(V + E) = O(E).

<a id="b5"></a>

<strong><em>c.</em></strong> A vertex cover C must cover each edge in the maximum (or any) matching M. That is, C must contain one endpoint from each edge in M, so that the number of vertices in C must be at least the number of edges in M. More vertices may be necessary to cover the edges not in M, so we have shown a lower bound.

<a id="b6"></a>

<strong><em>d.</em></strong> This induced subgraph—let’s call it I —has no edges, consisting only of isolated vertices.

<a id="b7"></a>

Assume for sake of contradiction that I had an edge e. Then, we could have added e to M to form a matching which is a proper superset of M, thus contradicting the maximality of M.

<a id="b8"></a>

<strong><em>e.</em></strong> From part (d), each edge in the graph G is incident to some vertex in T. Therefore, T is a vertex cover for G.

<a id="b9"></a>

Since no two edges in M share an endpoint and T contains two vertices for each edge in M, the size of T is |T | = 2 |M |.

<a id="b10"></a>

<strong><em>f.</em></strong> Suppose the greedy algorithm in part (b) finds a maximal matching M′. Then by part (e), a vertex cover for G has size 2 |M′|. Now, let M<sup>∗</sup> be a maximum matching for G. By part (c), we have 2 |M′| ≥ |M<sup>∗</sup>|, and so the greedy algorithm in part (b) is a 2-approximation algorithm for finding a maximum matching.
