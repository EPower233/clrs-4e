# Solution to Exercise 20.3-9

Source pages 509–511 · [中文](../zh/clrs-sup-2-s-20-3-9.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b69)

<a id="b0"></a>

For a directed graph, the DFS procedure does not need to change, but `DFS-VISIT` does:

<a id="b1"></a>

```
DFS-VISIT(G, u)
  time = time + 1  // white vertex u has just been discovered
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u] // explore each edge (u, v)
    if v.color == WHITE
      v.π = u
      print (u, v) “is a tree edge”
      DFS-VISIT(G, v)
    elseif v.color == GRAY
      print (u, v) “is a back edge”
    elseif u.d < v.d  // v.color is black
      print (u, v) “is a forward edge”
    else print (u, v) “is a cross edge”
  time = time + 1
  u.f = time
  u.color = BLACK  // blacken u; it is finished
```

<a id="b2"></a>

The procedure discerns between the two cases when v.color is `BLACK` by using [Exercise 20.3-5](clrs-20-3.md#b62) to compare discovery times of vertices u and v.

<a id="b3"></a>

For an undirected graph, if vertex v is white when exploring edge (u, v), the result is the same as for a directed graph: (u, v) is a tree edge. If v is gray, then by [Theorem 20.10](clrs-20-3.md#b50), (u, v) is either a back edge or is a tree edge originally explored while visiting v’s neighbors. Unfortunately, the discovery times u.d and v.d do not contain enough information to discern the difference between tree and back edges. Instead, we need to mark each edge to indicate whether it has already been visited. If (u, v) has already been visited, then do not print it out a second time. The DFS procedure needs to initialize all edges as unvisited.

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
  time = time + 1  // white vertex u has just been discovered
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u] // explore each edge (u, v)
    if v.color == WHITE
      v.π = u
      print (u, v) “is a tree edge”
      (u, v).visited = TRUE
      DFS-VISIT(G, v)
    elseif (u, v).visited == FALSE
      print (u, v) “is a back edge”
  time = time + 1
  u.f = time
  u.color = BLACK  // blacken u; it is finished
```
