# 练习 20.3-9 解答

原版第 287–289 页 · [English](../en/clrs-sup-3-s-20-3-9.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b69)

<a id="b0"></a>

对于有向图，无须改动 DFS 过程，但需要修改 `DFS-VISIT`：

<a id="b1"></a>

```
DFS-VISIT(G, u)
  time = time + 1  // 刚刚发现了白色顶点 u
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u] // 探索每条边 (u, v)
    if v.color == WHITE
      v.π = u
      print (u, v) “is a tree edge”
      DFS-VISIT(G, v)
    elseif v.color == GRAY
      print (u, v) “is a back edge”
    elseif u.d < v.d  // v.color 为黑色
      print (u, v) “is a forward edge”
    else print (u, v) “is a cross edge”
  time = time + 1
  u.f = time
  u.color = BLACK  // 将 u 涂黑，它已完成
```

<a id="b2"></a>

当 v.color 为 `BLACK` 时，该过程利用[练习 20.3-5](clrs-20-3.md#b62) 的结果，通过比较顶点 u 和 v 的发现时间来区分两种情况。

<a id="b3"></a>

对于无向图，若探索边 (u, v) 时顶点 v 为白色，则结果与有向图相同，(u, v) 是树边。若 v 为灰色，则由[定理 20.10](clrs-20-3.md#b50)，(u, v) 要么是回边，要么是先前访问 v 的邻接顶点时已探索过的树边。遗憾的是，发现时间 u.d 和 v.d 提供的信息不足以区分树边和回边。我们需要为每条边添加标记，指明是否已访问过它。若 (u, v) 已经访问过，就不再重复输出。DFS 过程需要将所有边都初始化为未访问状态。

<a id="b4"></a>

```
DFS(G)
  for each vertex u ∈ G.V
    u.color = WHITE
    u.π = NIL
    for each vertex v in G.Adj[u]
      (u, v).visited = FALSE
  time = 0
  for each vertex u ∈ G.V
    if u.color == WHITE
      DFS-VISIT(G, u)
```

<a id="b5"></a>

```
DFS-VISIT(G, u)
  time = time + 1  // 刚刚发现了白色顶点 u
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u] // 探索每条边 (u, v)
    if v.color == WHITE
      v.π = u
      print (u, v) “is a tree edge”
      (u, v).visited = TRUE
      DFS-VISIT(G, v)
    elseif (u, v).visited == FALSE
      print (u, v) “is a back edge”
  time = time + 1
  u.f = time
  u.color = BLACK  // 将 u 涂黑，它已完成
```
