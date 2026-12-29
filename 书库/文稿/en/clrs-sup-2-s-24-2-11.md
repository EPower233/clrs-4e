# Solution to Exercise 24.2-11

Source pages 619–620 · [中文](../zh/clrs-sup-2-s-24-2-11.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b146)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

For any two vertices u and v in G, we can define a flow network G<sub>uv</sub> consisting of the directed version of G with s = u, t = v, and all edge capacities set to 1. Because a flow network may not have antiparallel edges, for each edge in G, one of the directed edges in G<sub>uv</sub> must be broken into two edges, with a new vertex added. Therefore, G<sub>uv</sub> has |V | + |E| vertices and 3 |E| edges, so that it has O(V + E) vertices and O(E) edges, as required. Set all capacities in G<sub>uv</sub> to be 1 so that the number of edges of G crossing a cut equals the capacity of the cut in G<sub>uv</sub>. Let f<sub>uv</sub> denote a maximum flow in G<sub>uv</sub>.

<a id="b2"></a>

We claim that the edge connectivity k equals min {|f<sub>uv</sub>|: v ∈ V − {u}} for any vertex u ∈ V. We’ll show below that this claim holds. Assuming that it holds, we can find k as follows:

<a id="b3"></a>

```
EDGE-CONNECTIVITY(G)
  k = ∞
  select any vertex u ∈ G.V
  for each vertex v ∈ G.V − {u}
    set up the flow network G_{uv} as described above
    find the maximum flow f_{uv} on G_{uv}
    k = min {k, |f_{uv}|}
  return k
```

<a id="b4"></a>

The claim follows from the max-flow min-cut theorem and how we chose capacities so that the capacity of a cut is the number of edges crossing it. We prove that k = min {|f<sub>uv</sub>|: v ∈ V − {u}}, for any u ∈ V by showing separately that k is at least this minimum and that k is at most this minimum.

<a id="b5"></a>

- Proof that k ≥ min {|f<sub>uv</sub>|: v ∈ V − {u}}:

<a id="b6"></a><a id="b7"></a>

Let m = min {|f<sub>uv</sub>|: v ∈ V − {u}}. Suppose we remove only m − 1 edges from G. For any vertex v, by the max-flow min-cut theorem, u and v are still connected. (The max flow from u to v is at least m, hence any cut separating u from v has capacity at least m, which means at least m edges cross any such cut. Thus at least one edge is left crossing the cut when we remove m − 1 edges.) Thus every vertex is connected to u, which implies that the graph is still connected. So at least m edges must be removed to disconnect the graph—i.e., k ≥ min {|f<sub>uv</sub>|: v ∈ V − {u}}.

<a id="b8"></a>

- Proof that k ≤ min {|f<sub>uv</sub>|: v ∈ V − {u}}:

<a id="b9"></a>

Consider a vertex v with the minimum |f<sub>uv</sub>|. By the max-flow min-cut theorem, there is a cut of capacity |f<sub>uv</sub>| separating u and v. Since all edge capacities are 1, exactly |f<sub>uv</sub>| edges cross this cut. If these edges are removed, there is no path from u to v, and so our graph becomes disconnected. Hence

<a id="b10"></a>

$$
k \le  \min  \{ |f_{uv}|: v \in  V - \{ u\} \} .
$$

<a id="b11"></a>

- Thus, the claim that k = min {|f<sub>uv</sub>|: v ∈ V − {u}}, for any u ∈ V is true.
