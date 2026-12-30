# Solution to Problem 21-1

Source pages 313–315 · [中文](../zh/clrs-sup-3-s-21-1.md) · [目录](../目录.md)

[Question](clrs-21-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> To see that the minimum spanning tree is unique, observe that since the graph is connected and all edge weights are distinct, then there is a unique light edge crossing every cut. By [Exercise 21.1-6](clrs-21-1.md#b37), the minimum spanning tree is unique.

<a id="b1"></a>

To see that the second-best minimum spanning tree need not be unique, here is a weighted, undirected graph with a unique minimum spanning tree of weight 7 and two second-best minimum spanning trees of weight 8:

<a id="b2"></a>

![Diagram from Solution to Problem 21-1](../../assets/supfig/c185.svg)

<a id="b3"></a>

<strong><em>b.</em></strong> Since any spanning tree has exactly |V | − 1 edges, any second-best minimum spanning tree must have at least one edge that is not in the (best) minimum spanning tree. If a second-best minimum spanning tree has exactly one edge, say (x, y), that is not in the minimum spanning tree, then it has the same set of edges as the minimum spanning tree, except that (x, y) replaces some edge, say (u, v), of the minimum spanning tree. In this case, T′ = T − {(u, v)} ∪ {(x, y)}, as we wished to show.

<a id="b4"></a>

Thus, all we need to show is that by replacing two or more edges of the minimum spanning tree, we cannot obtain a second-best minimum spanning tree. Let T be the minimum spanning tree of G, and suppose that there exists a second-best minimum spanning tree T′ that differs from T by two or more edges. There are at least two edges in T − T′, and let (u, v) be the edge in T − T′ with minimum weight. If we were to add (u, v) to T′, we would get a cycle c. This cycle contains some edge (x, y) in T′ − T (since otherwise, T would contain a cycle).

<a id="b5"></a>

We claim that w(x, y) &gt; w(u, v). We prove this claim by contradiction, so let us assume that w(x, y) &lt; w(u, v). (Recall the assumption that edge weights are distinct, so that we do not have to concern ourselves with w(x, y) = w(u, v).) If we add (x, y) to T, we get a cycle c′, which contains some edge (u′, v′) in T − T′ (since otherwise, T′ would contain a cycle). Therefore, the set of edges T′′ = T − {(u′, v′)} ∪ {(x, y)} forms a spanning tree, and we must also have w(u′, v′) &lt; w(x, y), since otherwise T′′ would be a spanning tree with weight less than w(T). Thus, w(u′, v′) &lt; w(x, y) &lt; w(u, v), which contradicts our choice of (u, v) as the edge in T − T′ of minimum weight.

<a id="b6"></a>

Since the edges (u, v) and (x, y) would be on a common cycle c if we were to add (u, v) to T′, the set of edges T′ − {(x, y)} ∪ {(u, v)} is a spanning tree, and its weight is less than w(T′). Moreover, it differs from T (because it differs from T′ by only one edge). Thus, we have formed a spanning tree whose weight is less than w(T′) but is not T. Hence, T′ was not a second-best minimum spanning tree.

<a id="b7"></a>

<strong><em>c.</em></strong> We can fill in max\[u, v\] for all u, v ∈ V in O(V<sup>2</sup>) time by simply doing a search from each vertex u, having restricted the edges visited to those of the spanning tree T. It doesn’t matter what kind of search we do: breadth-first, depth-first, or any other kind.

<a id="b8"></a>

We’ll give pseudocode for both breadth-first and depth-first approaches. Each approach differs from the pseudocode given in [Chapter 20](clrs-20.md) in that we don’t need to compute d or f values, and we’ll use the <em>max</em> table itself to record whether a vertex has been visited in a given search. In particular, max\[u, v\] = `NIL` if and only if u = v or we have not yet visited vertex v in a search from vertex u. Note also that since we’re visiting via edges in a spanning tree of an undirected graph, we are guaranteed that the search from each vertex u—whether breadth-first or depth-first—will visit all vertices. There will be no need to “restart” the search as is done in the DFS procedure of [Section 20.3](clrs-20-3.md). Our pseudocode assumes that the adjacency list of each vertex consists only of edges in the spanning tree T.

<a id="b9"></a>

Here’s the breadth-first search approach:

<a id="b10"></a>

```
BFS-FILL-MAX(G, T, w)
  let max be a new table with an entry max[u, v] for each u, v ∈ G.V
  for each vertex u ∈ G.V
    for each vertex v ∈ G.V
      max[u, v] = NIL
    Q = ∅
    ENQUEUE(Q, u)
    while Q ≠ ∅
      x = DEQUEUE(Q)
      for each vertex v in G.Adj[x]
        if max[u, v] == NIL and v ≠ u
          if x == u or w(x, v) > w(max[u, x])
            max[u, v] = (x, v)
          else max[u, v] = max[u, x]
          ENQUEUE(Q, v)
  return max
```

<a id="b11"></a>

Here’s the depth-first search approach:

<a id="b12"></a>

```
DFS-FILL-MAX(G, T, w)
  let max be a new table with an entry max[u, v] for each u, v ∈ G.V
  for each vertex u ∈ G.V
    for each vertex v ∈ G.V
      max[u, v] = NIL
    DFS-FILL-MAX-VISIT(G, u, u, max)
  return max
```

<a id="b13"></a>

```
DFS-FILL-MAX-VISIT(G, u, x, max)
  for each vertex v in G.Adj[x]
    if max[u, v] == NIL and v ≠ u
      if x == u or w(x, v) > w(max[u, x])
        max[u, v] = (x, v)
      else max[u, v] = max[u, x]
      DFS-FILL-MAX-VISIT(G, u, v, max)
```

<a id="b14"></a>

For either approach, we are filling in |V | rows of the <em>max</em> table. Since the number of edges in the spanning tree is |V | − 1, each row takes O(V) time to fill in. Thus, the total time to fill in the <em>max</em> table is O(V<sup>2</sup>).

<a id="b15"></a>

<strong><em>d.</em></strong> In part (b), we established that we can find a second-best minimum spanning tree by replacing just one edge of the minimum spanning tree T by some edge (u, v) not in T. As we know, if we create spanning tree T′ by replacing edge (x, y) ∈ T by edge $(u,v)\notin T$, then w(T′) = w(T) − w(x, y) + w(u, v). For a given edge (u, v), the edge (x, y) ∈ T that minimizes w(T′) is the edge of maximum weight on the unique path between u and v in T. If we have already computed the <em>max</em> table from part (c) based on T, then the identity of this edge is precisely what is stored in max\[u, v\]. All we have to do is determine an edge $(u,v)\notin T$ for which w(u, v) − w(max\[u, v\]) is minimum.

<a id="b16"></a>

Thus, our algorithm to find a second-best minimum spanning tree goes as follows:

<a id="b17"></a>

1\. Compute the minimum spanning tree T. Time: O(E + V lg V), using Prim’s algorithm with a Fibonacci-heap implementation of the min-priority queue. Since |E| &lt; |V |<sup>2</sup>, this running time is O(V<sup>2</sup>).

<a id="b18"></a>

2\. Given the minimum spanning tree T, compute the <em>max</em> table, as in part (c). Time: O(V<sup>2</sup>).

<a id="b19"></a>

3\. Find an edge $(u,v)\notin T$ that minimizes w(u, v) − w(max\[u, v\]). Time: O(E), which is O(V<sup>2</sup>).

<a id="b20"></a>

4\. Having found an edge (u, v) in step 3, return T′ = T − {max\[u, v\]} ∪ {(u, v)} as a second-best minimum spanning tree.

<a id="b21"></a>

The total time is O(V<sup>2</sup>).
