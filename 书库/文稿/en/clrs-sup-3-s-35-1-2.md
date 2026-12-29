# Solution to Exercise 35.1-2

Source page 407 · [中文](../zh/clrs-sup-3-s-35-1-2.md) · [目录](../目录.md)

[Question](clrs-35-1.md#b21)

<a id="b0"></a>

In order to prove that the set of edges A picked in line 4 of `APPROX-VERTEX-COVER` forms a maximal matching in G, we will first show that A forms a matching.

<a id="b1"></a>

A matching M is a subset of E such that no two edges in M share a common vertex. When an edge (u, v) is picked from E′ in line 4, all edges incident on u or v are removed from E′. Therefore, edges in A cannot share a common vertex, and A is a matching.

<a id="b2"></a>

A maximal matching is a matching that cannot be extended. Assume for sake of contradiction that when we exit the <strong>while</strong> loop of lines 3–6 and are done adding edges to A, there is another edge (x, y) ∈ E that we could have added to extend the matching A. If we could extend A, then (x, y) does not share endpoints with any edges in A. Then we have (x, y) ∈ E′, but also E′ = ∅, and so we have reached a contradiction. Therefore, A must be a maximal matching.
