# Solution to Exercise 22.3-12

Source page 567 · [中文](../zh/clrs-sup-2-s-22-3-12.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b43)

<a id="b0"></a>

Implement the priority queue as an array B\[0:(|V | − 1)C\], where B\[i\] is a bucket containing all vertices v such that (i − 1)C ≤ v.d ≤ iC, plus a bucket for vertices v such that v.d = ∞. Each bucket can just maintain its vertices in a linked list.

<a id="b1"></a>

The key idea is to modify the `EXTRACT-MIN` operation so that it returns any vertex u in the lowest-indexed nonempty bucket. Vertex u might not have the lowest d value of all vertices in V − S, but the algorithm still produces the correct shortest paths. To see why, let’s think about the proof of [Theorem 22.6](clrs-22-3.md#b10) when there is a path from s to u. We denoted by y the first vertex in V − S that is on a shortest path from s to u. Although there could be vertices in V − S with d values smaller than u.d, we claim that none of them are on a shortest path from s to u. If this claim holds, then y = u, and the edge (x, u) was relaxed when y’s predecessor x was added to S, so that u.d = δ(s, u).

<a id="b2"></a>

To see why the claim is true, since all edge weights are at least C, if such a vertex y ≠ u exists, then since there is at least one edge of weight at least C between y and u on the shortest path from s, we must have δ(s, y) ≤ δ(s, u) − C. But then if vertex u is in bucket B\[i\], vertex y would have to be in bucket B\[j\] for some j &lt; i, and vertex u would not have been chosen by the (pseudo) `EXTRACT-MIN` call.

<a id="b3"></a>

As in [Exercise 22.3-9](clrs-22-3.md#b40), the running time is O(W V + E), where W = 2C. Since C is a constant, the running time comes to O(V + E).
