# Solution to Problem 14-1

Source pages 191–194 · [中文](../zh/clrs-sup-3-s-14-1.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b0)

<a id="b0"></a>

We will make use of the optimal substructure property of longest paths in <em>acyclic</em> graphs. Let u be some vertex of the graph. If u = t, then the longest path from u to t has zero weight. If u ≠ t, let p be a longest path from u to t. Path p has at least two vertices. Let v be the second vertex on the path. Let p′ be the subpath of p from v to t (p′ might be a zero-length path). That is, the path p looks like

<a id="b1"></a>

$$
u → v^{p'}⇝ t .
$$

<a id="b2"></a>

We claim that p′ is a longest path from v to t.

<a id="b3"></a><a id="b4"></a>

To prove the claim, we use a cut-and-paste argument. If p′ were not a longest path, then there exists a longer path p′′ from v to t. We could cut out p′ and paste in p′′ to produce a path u → v<sup>p</sup>′′⇝ t which is longer than p, thus contradicting the assumption that p is a longest path from u to t.

<a id="b5"></a>

It is important to note that the graph is <em>acyclic</em>. Because the graph is acyclic, path p′′ cannot include the vertex u, for otherwise there would be a cycle of the form u → v ⇝ u in the graph. Thus, we can indeed use p′′ to construct a longer path. The acyclicity requirement ensures that by pasting in path p′′, the overall path is still a <em>simple</em> path (there is no cycle in the path). This difference between the cyclic and the acyclic case allows us to use dynamic programming to solve the acyclic case.

<a id="b6"></a>

Let dist\[u\] denote the weight of a longest path from u to t. The optimal substructure property allows us to write a recurrence for dist\[u\] as

<a id="b7"></a>

$$
\mathit{dist}[u]=\begin{cases}0&\text{if }u=t,\\\max\{w(u,v)+\mathit{dist}[v]:(u,v)\in E\}&\text{otherwise}.\end{cases}
$$

<a id="b8"></a>

This recurrence allows us to construct the following procedure:

<a id="b9"></a>

```
LONGEST-PATH-AUX(G, u, t, dist, next)
  if u == t
    dist[u] = 0
    return (dist, next)
  elseif next[u] ≠ NIL
    return (dist, next)
  else for each vertex v ∈ G.Adj[u]
      (dist, next) = LONGEST-PATH-AUX(G, v, t, dist, next)
      if w(u, v) + dist[v] > dist[u]
        dist[u] = w(u, v) + dist[v]
        next[u] = v
  return (dist, next)
```

<a id="b10"></a>

(See [Section 20.1](clrs-20-1.md) for an explanation of the notation G.Adj\[u\].)

<a id="b11"></a>

`LONGEST-PATH-AUX` is a memoized, recursive procedure, which returns the tuple (dist, next). The array <em>dist</em> is the memoized array that holds the solution to subproblems. That is, after the procedure returns, dist\[u\] will hold the weight of a longest path from u to t. The array <em>next</em> serves two purposes:

<a id="b12"></a>

- It holds information necessary for printing out an actual path. Specifically, if u is a vertex on the longest path that the procedure found, then next\[u\] is the next vertex on the path.

<a id="b13"></a>

- The value in next\[u\] is used to check whether the current subproblem has been solved earlier. A `non-NIL` value indicates that this subproblem has been solved earlier.

<a id="b14"></a>

The first <strong>if</strong> condition checks for the base case u = t. The second <strong>if</strong> condition checks whether the current subproblem has already been solved. The <strong>for</strong> loop iterates over each adjacent edge (u, v) and updates the longest distance in dist\[u\].

<a id="b15"></a>

What is the running time of `LONGEST-PATH-AUX`? Each subproblem represented by a vertex u is solved at most once due to the memoization. For each vertex, its adjacent edges are examined. Thus, each edge is examined at most once, and the overall running time is O(E). ([Section 20.1](clrs-20-1.md) discusses how to achieve O(E) time by representing the graph with adjacency lists.)

<a id="b16"></a>

The `PRINT-PATH` procedure prints out the vertices in the path using information stored in the <em>next</em> array:

<a id="b17"></a>

```
PRINT-PATH(s, t, next)
  u = s
  print u
  while u ≠ t
    print next[u]
    u = next[u]
```

<a id="b18"></a>

The `LONGEST-PATH-MAIN` procedure is the main driver. It creates and initializes the <em>dist</em> and the <em>next</em> arrays. It then calls `LONGEST-PATH-AUX` to find a path and `PRINT-PATH` to print out the actual path.

<a id="b19"></a>

```
LONGEST-PATH-MAIN(G, s, t)
  n = |G.V|
  let dist[1 : n] and next[1 : n] be new arrays
  for i = 1 to n
    dist[i] = −∞
    next[i] = NIL
  (dist, next) = LONGEST-PATH-AUX(G, s, t, dist, next)
  if dist[s] == −∞
    print “No path exists”
  else print “The weight of the longest path is ” dist[s]
    PRINT-PATH(s, t, next)
```

<a id="b20"></a>

Initializating the <em>dist</em> and <em>next</em> arrays takes O(V) time. Thus, the overall running time of `LONGEST-PATH-MAIN` is O(V + E).

<a id="b21"></a>

### Alternative solution

<a id="b22"></a>

We can also solve the problem using a bottom-up aproach. To do so, we need to ensure that we solve “smaller” subproblems before we solve “larger” ones. In our case, we can use a topological sort (see [Section 20.4](clrs-20-4.md)) to obtain a bottom-up procedure, imposing the required ordering on the vertices in Θ(V + E) time.

<a id="b23"></a>

```
LONGEST-PATH-BOTTOM-UP(G, s, t)
  let dist[1 : n] and next[1 : n] be new arrays
  topologically sort the vertices of G
  for i = 1 to |G.V|
    dist[i] = −∞
  dist[s] = 0
  for each u in topological order, starting from s
    for each edge (u, v) ∈ G.Adj[u]
      if dist[u] + w(u, v) > dist[v]
        dist[v] = dist[u] + w(u, v)
        next[u] = v
  print “The longest distance is ” dist[t]
  PRINT-PATH(s, t, next)
```

<a id="b24"></a>

The running time of `LONGEST-PATH-BOTTOM-UP` is Θ(V + E).
