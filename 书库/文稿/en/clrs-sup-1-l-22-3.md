# Single-source shortest paths in a directed acyclic graph

Source page 244 · [中文](../zh/clrs-sup-1-l-22-3.md) · [目录](../目录.md)

[Textbook](clrs-22-2.md#b0)

<a id="b0"></a>

Since a dag, we’re guaranteed no negative-weight cycles.

<a id="b1"></a>

```
DAG-SHORTEST-PATHS(G, w, s)
  topologically sort the vertices of G
  INITIALIZE-SINGLE-SOURCE(G, s)
  for each vertex u ∈ G.V, taken in topologically sorted order
    for each vertex v in G.Adj[u]
      RELAX(u, v, w)
```

<a id="b2"></a>

#### Example

<a id="b3"></a>

![Diagram from Single-source shortest paths in a directed acyclic graph](../../assets/supfig/c105.svg)

<a id="b4"></a>

#### Time

<a id="b5"></a>

$$
\Theta (V + E) .
$$

<a id="b6"></a>

#### Correctness

<a id="b7"></a>

Because vertices are processed in topologically sorted order, edges of <em>any</em> path must be relaxed in order of appearance in the path. ⇒ Edges on any shortest path are relaxed in order. ⇒ By path-relaxation property, correct. ∎
