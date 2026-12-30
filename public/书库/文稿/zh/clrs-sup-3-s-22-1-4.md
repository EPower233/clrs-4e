# 练习 22.1-4 解答

原版第 319 页 · [English](../en/clrs-sup-3-s-22-1-4.md) · [目录](../目录.md)

[原题](clrs-22-1.md#b32)

<a id="b0"></a>

如果第 5–7 行的 <strong>for</strong> 循环返回 `FALSE`，那是因为边 (u, v) 位于一个从源点可达的负权环上。将这个循环改为建立一张表，列出已知位于这种负权环上的顶点，取消返回 `FALSE` 的操作。建好这张表后，可以运行一个类似深度优先搜索的过程，找出从表中顶点可达的所有顶点。无须维护发现时间和完成时间，只用顶点颜色（白色和黑色，无须灰色）记录顶点是否访问过。

<a id="b1"></a>

```
BELLMAN-FORD-NEGATIVE-INFINITY(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  for i = 1 to |G.V| − 1
    for each edge (u, v) ∈ G.E
      RELAX(u, v, w)
  create an empty linked list L of vertices
  for each edge (u, v) ∈ G.E
    if v.d > u.d + w(u, v)
      LIST-PREPEND(L, u)
  for each vertex u ∈ G.V
    u.color = WHITE
  for each vertex u in list L
    if u.color == WHITE
      DFS-VISIT′(G, u)
```

<a id="b2"></a>

```
DFS-VISIT′(G, u)
  u.d = −∞
  for each vertex v in G.Adj[u]
    if v.color == WHITE
      DFS-VISIT′(G, v)
  u.color = BLACK
```
