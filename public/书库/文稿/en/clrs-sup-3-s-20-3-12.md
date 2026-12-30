# Solution to Exercise 20.3-12

Source pages 290–291 · [中文](../zh/clrs-sup-3-s-20-3-12.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b72)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The following pseudocode modifies the DFS and `DFS-VISIT` procedures to assign values to the <em>cc</em> attributes of vertices.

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
  u.cc = counter  // label the vertex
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

This DFS increments a counter each time `DFS-VISIT` is called to grow a new tree in the DFS forest. Every vertex visited (and added to the tree) by `DFS-VISIT` is labeled with that same counter value. Thus u.cc = v.cc if and only if u and v are visited in the same call to `DFS-VISIT` from DFS, and the final value of the counter is the number of calls that were made to `DFS-VISIT` by DFS. Also, since every vertex is visited eventually, every vertex is labeled.

<a id="b5"></a>

Thus all we need to show is that the vertices visited by each call to `DFS-VISIT` from DFS are exactly the vertices in one connected component of G.

<a id="b6"></a>

- All vertices in a connected component are visited by one call to `DFS-VISIT` from DFS:

<a id="b7"></a>

Let u be the first vertex in component C visited by `DFS-VISIT`. Since a vertex becomes non-white only when it is visited, all vertices in C are white when `DFS-VISIT` is called for u. Thus, by the white-path theorem, all vertices in C become descendants of u in the forest, which means that all vertices in C are visited (by recursive calls to `DFS-VISIT`) before `DFS-VISIT` returns to DFS.

<a id="b8"></a>

- All vertices visited by one call to `DFS-VISIT` from DFS are in the same connected component:

<a id="b9"></a>

If two vertices are visited in the same call to `DFS-VISIT` from DFS, they are in the same connected component, because vertices are visited only by following paths in G (by following edges found in adjacency lists, starting from some vertex).
