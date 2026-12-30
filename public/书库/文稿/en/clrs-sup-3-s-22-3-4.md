# Solution to Exercise 22.3-4

Source page 322 · [中文](../zh/clrs-sup-3-s-22-3-4.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b35)

<a id="b0"></a>

```
DIJKSTRA(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  S = ∅
  Q = ∅
  INSERT(Q, s)
  while Q ≠ ∅
    u = EXTRACT-MIN(Q)
    S = S ∪ {u}
    for each vertex v in G.Adj[u]
      if v.d == ∞
        INSERT(Q, v)
      RELAX(u, v, w)
      if the call of RELAX decreased v.d
        DECREASE-KEY(Q, v, v.d)
```
