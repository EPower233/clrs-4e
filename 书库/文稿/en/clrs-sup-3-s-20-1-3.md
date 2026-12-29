# Solution to Exercise 20.1-3

Source page 277 · [中文](../zh/clrs-sup-3-s-20-1-3.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b21)

<a id="b0"></a>

```
TRANSPOSE-ADJACENCY-LIST(G)
  allocate G^{T}.Adj with |G.V| entries, each an empty linked list
  for each vertex u ∈ G.V
    for each vertex v in G.Adj[u]
      add edge (v, u) to the linked list in G^{T}.Adj[v]
  return G^{T}
```

<a id="b1"></a>

This procedure runs in Θ(V + E) time because each edge is examined once and its reverse is added to a linked list once.

<a id="b2"></a>

```
TRANSPOSE-ADJACENCY-MATRIX(G)
  n = |G.V|
  allocate an n × n adjacency matrix G^{T} = (g^{T}_{ij})
  for i = 1 to n
    for j = 1 to n
      g^{T}_{ji} = g_{ij}
  return G^{T}
```

<a id="b3"></a>

This procedure runs in Θ(V<sup>2</sup>) time because it examines and writes each of n<sup>2</sup> entries once.
