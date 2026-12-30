# 练习 22.3-4 解答

原版第 563 页 · [English](../en/clrs-sup-2-s-22-3-4.md) · [目录](../目录.md)

[原题](clrs-22-3.md#b35)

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
