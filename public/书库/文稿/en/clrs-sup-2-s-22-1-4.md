# Solution to Exercise 22.1-4

Source page 560 · [中文](../zh/clrs-sup-2-s-22-1-4.md) · [目录](../目录.md)

[Question](clrs-22-1.md#b32)

<a id="b0"></a>

If the <strong>for</strong> loop of lines 5–7 returns `FALSE`, it is because edge (u, v) is on a negative-weight cycle that is reachable from the source. Instead of returning `FALSE`, this loop builds a list of vertices known to be on such a negative-weight cycle. Once this list is built, we can run a DFS-like procedure to find all vertices reachable from vertices in this list. Instead of maintaining discovery and finishing times, we just use vertex colors (white and black, no need for gray) to keep track of whether a vertex has been visited.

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
