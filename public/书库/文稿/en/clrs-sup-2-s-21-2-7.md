# Solution to Exercise 21.2-7

Source pages 539–540 · [中文](../zh/clrs-sup-2-s-21-2-7.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b36)

<a id="b0"></a>

If the edge weights are uniformly distributed over \[0, 1), then by using `BUCKET-SORT` ([Section 8.4](clrs-8-4.md)) with |E| buckets, the <em>expected</em> sorting time in Kruskal’s algorithm goes down to O(E), giving a total expected running time of

<a id="b1"></a>

$$
O(E+V+E\alpha(V))=O(E\alpha(V)).
$$

<a id="b2"></a>

If we use b buckets to maintain the min-priority queue in Prim’s algorithm, then when the min-priority queue contains |V | vertices, the expected bucket occupancy is |V | /b, so that the expected time to find the vertex with the minimum key is O(b + |V | /b) (O(b) to scan for a nonempty bucket and O(|V | /b) expected time to find the minimum key in the first nonempty bucket). This quantity is minimized when $b=\sqrt{V}$, giving $O(\sqrt{V})$. As Prim’s algorithm progresses, however, the key of each vertex monotonically decreases, so that vertices move to lower-indexed buckets. Then again, the vertices extracted from the min-priority queue tend to come from lower-indexed buckets as well. If we just use $O(\sqrt{V})$ as the expected time for `EXTRACT-MIN`, then the expected time for `MST-PRIM` becomes $O(V\sqrt{V}+E)$, which beats Kruskal’s algorithm if $|E|=O(V\sqrt{V})$.
