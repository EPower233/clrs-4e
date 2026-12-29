# 练习 22.2-4 解答

原版第 562 页 · [English](../en/clrs-sup-2-s-22-2-4.md) · [目录](../目录.md)

[原题](clrs-22-2.md#b19)

<a id="b0"></a>

要统计有向无环图中的所有路径，先对该图做拓扑排序。增加一个顶点属性 u.paths，记录从顶点 u 出发的路径条数。若已知所有与顶点 u 邻接的顶点 v 的 v.paths 值，就可以计算

<a id="b1"></a>

$$
u.\mathit{paths}=1+\sum_{(u,v)\in E}v.\mathit{paths}.
$$

<a id="b2"></a>

公式中的 1 来自从 u 到它自身的长度为 0 的路径，求和项来自从顶点 u 出发所能到达的全部路径。要计算 paths 属性的值，按拓扑排序的逆序处理所有顶点。算出全部 paths 属性后，将它们相加即可得到该有向无环图中的路径总数。

<a id="b3"></a>

伪代码如下。

<a id="b4"></a>

```
COUNT-PATHS(G)
  topologically sort G
  for each vertex u ∈ G.V, taken in the reverse of topologically sorted order
    u.paths = 1
    for each vertex v in G.Adj[u]
      u.paths = u.paths + v.paths
  total-paths = 0
  for each vertex u ∈ G.V
    total-paths = total-paths + u.paths
  return total-paths
```

<a id="b5"></a>

该过程需要 Θ(V + E) 时间。其中，对 G 进行拓扑排序需要 Θ(V + E) 时间，计算所有顶点的 paths 属性需要 Θ(V + E) 时间，将各个 paths 值求和需要 Θ(V) 时间。
