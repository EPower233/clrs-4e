# 有向无环图中的单源最短路径

原版第 553 页 · [English](../en/clrs-sup-2-l-22-3.md) · [目录](../目录.md)

[教材](clrs-22-2.md#b0)

<a id="b0"></a>

由于图是有向无环图，所以一定没有负权环。

<a id="b1"></a>

```
DAG-SHORTEST-PATHS(G, w, s)
  topologically sort the vertices of G
  INITIALIZE-SINGLE-SOURCE(G, s)
  for each vertex u ∈ G.V, taken in topologically sorted order
    for each vertex v in G.Adj[u]
      RELAX(u, v, w)
```

<a id="b2"></a>

#### 例

<a id="b3"></a>

![Diagram from Single-source shortest paths in a directed acyclic graph](../../assets/supfig/c105.svg)

<a id="b4"></a>

#### 时间

<a id="b5"></a>

$$
\Theta (V + E) .
$$

<a id="b6"></a>

#### 正确性

<a id="b7"></a>

由于按拓扑排序的次序处理顶点，任意一条路径上的边必定按它们在路径中出现的次序得到松弛。⇒ 任意最短路径上的边都按顺序得到松弛。⇒ 根据路径松弛性质，算法正确。∎
