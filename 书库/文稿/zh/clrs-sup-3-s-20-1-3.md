# 练习 20.1-3 解答

原版第 277 页 · [English](../en/clrs-sup-3-s-20-1-3.md) · [目录](../目录.md)

[原题](clrs-20-1.md#b21)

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

该过程的运行时间为 Θ(V + E)，因为每条边都只检查一次，其反向边也只加入链表一次。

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

该过程的运行时间为 Θ(V<sup>2</sup>)，因为它对 n<sup>2</sup> 个表项中的每一项都检查一次并写入一次。
