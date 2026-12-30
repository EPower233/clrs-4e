# Solution to Problem 20-1

Source pages 299–300 · [中文](../zh/clrs-sup-3-s-20-1.md) · [目录](../目录.md)

[Question](clrs-20-problems.md#b0)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> 1. Suppose (u, v) is a back edge or a forward edge in a BFS of an undirected graph. Without loss of generality, let u be a proper ancestor of v in the breadth-first tree. Since all edges of u are explored before exploring any edges of any of u’s descendants, edge (u, v) must be explored when exploring from u. But then (u, v) must be a tree edge.

<a id="b2"></a>

2\. In BFS, an edge (u, v) is a tree edge when the procedure sets v.π = u. But that occurs only when the procedure also sets v.d = u.d + 1. Since neither u.d nor v.d ever changes thereafter, we have v.d = u.d + 1 when BFS completes.

<a id="b3"></a>

3\. Consider a cross edge (u, v) where, without loss of generality, u is visited before v. When the edges incident on u are explored, vertex v must already be on the queue, for otherwise (u, v) would be a tree edge. Because v is on the queue, we have v.d ≤ u.d + 1 by [Lemma 20.3](clrs-20-2.md#b37). By [Corollary 20.4](clrs-20-2.md#b43), we have v.d ≥ u.d. Thus, either v.d = u.d or v.d = u.d + 1.

<a id="b4"></a>

<strong><em>b.</em></strong> 1. Suppose (u, v) is a forward edge. Then it would have been explored while exploring from u, and it would have been a tree edge.

<a id="b5"></a>

2\. Same as for undirected graphs.

<a id="b6"></a>

3\. For any edge (u, v), regardless of whether it’s a cross edge, we cannot have v.d &gt; u.d + 1, since the BFS visits v at the latest when it explores edge (u, v). Thus, v.d ≤ u.d + 1.

<a id="b7"></a>

4\. Clearly, v.d ≥ 0 for all vertices v. For a back edge (u, v), v is an ancestor of u in the breadth-first tree, which means that v.d ≤ u.d. (Note that since self-loops are considered to be back edges, we could have u = v.)
