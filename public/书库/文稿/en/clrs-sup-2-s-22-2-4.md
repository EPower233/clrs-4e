# Solution to Exercise 22.2-4

Source page 562 · [中文](../zh/clrs-sup-2-s-22-2-4.md) · [目录](../目录.md)

[Question](clrs-22-2.md#b19)

<a id="b0"></a>

To count all the paths in a dag, first topologically sort the dag. Let’s add a vertex attribute u.paths to count the paths that start at vertex u. If we have the values of v.paths for all vertices v that are adjacent to vertex u, then we can compute

<a id="b1"></a>

$$
u.\mathit{paths}=1+\sum_{(u,v)\in E}v.\mathit{paths}.
$$

<a id="b2"></a>

The 1 in the formula comes from the 0-length path from u to itself, and the summation comes from all the paths that are reachable from vertex u. To compute the values of the <em>paths</em> attribute, process the vertices in reverse topologically sorted order. Once all the <em>paths</em> attributes have been computed, sum them up to get the total number of paths in the dag.

<a id="b3"></a>

Here is pseudocode:

<a id="b4"></a>

```
COUNT-PATHS(G)
  topologically sort G
  for each vertex u ∈ G.V, taken in the reverse of topologically sorted order
    u.paths = 1
    for each vertex v in G.Adj[u]
      u.paths = u.paths + v.paths
  total-paths = 0
  for each vertex u ∈ G.V
    total-paths = total-paths + u.paths
  return total-paths
```

<a id="b5"></a>

This procedure takes Θ(V + E) time: Θ(V + E) time to topologically sort G, Θ(V + E) time to compute the <em>paths</em> attributes for all vertices, and Θ(V) time to sum the <em>paths</em> values.
