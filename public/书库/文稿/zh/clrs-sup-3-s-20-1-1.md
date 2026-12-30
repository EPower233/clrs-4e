# 练习 20.1-1 解答

原版第 276 页 · [English](../en/clrs-sup-3-s-20-1-1.md) · [目录](../目录.md)

[原题](clrs-20-1.md#b19)

<a id="b0"></a>

计算所有顶点的入度或所有顶点的出度都需要 Θ(V + E) 时间。计算出度时，只需统计每个邻接表的长度。计算入度时，按如下方式处理。

<a id="b1"></a>

```
for each vertex u ∈ G.V
  u.in-degree = 0
for each vertex u ∈ G.V
  for each vertex v in G.Adj[u]
    v.in-degree = v.in-degree + 1
```

<a id="b2"></a>

这段代码执行完毕时，每个顶点的 in-degree 属性就包含该顶点的入度。代码的运行时间为 Θ(V + E)。
