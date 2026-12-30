# 练习 20.3-12 解答

原版第 290–291 页 · [English](../en/clrs-sup-3-s-20-3-12.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b72)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

以下伪代码对 DFS 和 `DFS-VISIT` 过程做了修改，以便为各顶点的 cc 属性赋值。

<a id="b2"></a>

```
DFS(G)
  for each vertex u ∈ G.V
    u.color = WHITE
    u.π = NIL
  time = 0
  counter = 0
  for each vertex u ∈ G.V
    if u.color == WHITE
      counter = counter + 1
      DFS-VISIT(G, u, counter)
```

<a id="b3"></a>

```
DFS-VISIT(G, u, counter)
  u.cc = counter  // 标记该顶点
  time = time + 1
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u]
    if v.color == WHITE
      v.π = u
      DFS-VISIT(G, v, counter)
  time = time + 1
  u.f = time
  u.color = BLACK
```

<a id="b4"></a>

这个版本的 DFS 每次调用 `DFS-VISIT` 在深度优先森林中生成一棵新树时，都将一个计数器加 1。`DFS-VISIT` 访问并加入这棵树的所有顶点都用同一个计数器值作标记。因此，u.cc = v.cc 当且仅当 u 和 v 是在 DFS 对 `DFS-VISIT` 的同一次调用中被访问的，而计数器的最终值就是 DFS 调用 `DFS-VISIT` 的次数。此外，由于每个顶点最终都会被访问，每个顶点也就都有了标记。

<a id="b5"></a>

因此，只需证明 DFS 每次调用 `DFS-VISIT` 访问的顶点恰好构成 G 的一个连通分量。

<a id="b6"></a>

- 同一个连通分量中的所有顶点都在 DFS 对 `DFS-VISIT` 的同一次调用中被访问：

<a id="b7"></a>

设 u 是 `DFS-VISIT` 在分量 C 中访问的第一个顶点。由于顶点只有在被访问时才会变成非白色，因此以 u 为参数调用 `DFS-VISIT` 时，C 中的所有顶点都是白色的。由白色路径定理，C 中的所有顶点都成为森林中 u 的后代，这意味着在 `DFS-VISIT` 返回 DFS 之前，C 中的所有顶点都已被访问（通过递归调用 `DFS-VISIT`）。

<a id="b8"></a>

- DFS 每次调用 `DFS-VISIT` 访问的所有顶点都在同一个连通分量中：

<a id="b9"></a>

若两个顶点是在 DFS 对 `DFS-VISIT` 的同一次调用中被访问的，它们就在同一个连通分量中，因为访问顶点的唯一方式是沿 G 中的路径前进（从某个顶点出发，沿邻接表中找到的边前进）。
