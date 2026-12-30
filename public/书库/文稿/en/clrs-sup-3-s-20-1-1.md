# Solution to Exercise 20.1-1

Source page 276 · [中文](../zh/clrs-sup-3-s-20-1-1.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b19)

<a id="b0"></a>

It takes Θ(V + E) time to compute either the in-degree of every vertex or the out-degree of every vertex. For the out-degrees, just count the length of each adjacency list. For the in-degrees, do the following:

<a id="b1"></a>

```
for each vertex u ∈ G.V
  u.in-degree = 0
for each vertex u ∈ G.V
  for each vertex v in G.Adj[u]
    v.in-degree = v.in-degree + 1
```

<a id="b2"></a>

When this code completes, the <em>in</em>-<em>degree</em> attribute of each vertex has that vertex’s in-degree. The code runs in Θ(V + E) time.
