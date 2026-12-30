# Breadth-first search

Source pages 219–222 · [中文](../zh/clrs-sup-1-l-20-2.md) · [目录](../目录.md)

[Textbook](clrs-20-2.md#b0)

<a id="b0"></a>

<strong>Input:</strong> Graph G = (V, E), either directed or undirected, and <strong><em>source vertex</em></strong> s ∈ V.

<a id="b1"></a>

### Output:

<a id="b2"></a>

- v.d = distance (smallest # of edges) from s to v, for all v ∈ V.

<a id="b3"></a>

- v.π is v’s <strong><em>predecessor</em></strong> on a shortest path (smallest # of edges) from s. (u, v) is last edge on shortest path s ⇝ v. <strong><em>Predecessor subgraph</em></strong> contains edges (u, v) such that v.π = u. The predecessor subgraph forms a tree, called the <strong><em>breadth-first tree</em></strong>.

<a id="b4"></a>

Later, we’ll see a generalization of breadth-first search, with edge weights. For now, we’ll keep it simple.

<a id="b5"></a>

> \[Omitting colors of vertices. Used in book to reason about the algorithm.\]

<a id="b6"></a>

#### Intuition

<a id="b7"></a>

Breadth-first search expands the frontier between discovered and undiscovered vertices uniformly across the breath of the frontier.

<a id="b8"></a>

Discovers vertices in waves, starting from s.

<a id="b9"></a>

- First visits all vertices 1 edge from s.

<a id="b10"></a>

- From there, visits all vertices 2 edges from s.

<a id="b11"></a>

- Etc.

<a id="b12"></a>

Use FIFO queue Q to maintain wavefront.

<a id="b13"></a>

- v ∈ Q if and only if wave has visited v but has not come out of v yet.

<a id="b14"></a>

- Q contains vertices at a distance k, and possibly some vertices at a distance k + 1. Therefore, at any time Q contains portions of two consecutive waves.

<a id="b15"></a>

```
BFS(V, E, s)
  for each vertex u ∈ V − {s}
    u.d = ∞
    u.π = NIL
  s.d = 0
  Q = ∅
  ENQUEUE(Q, s)
  while Q ≠ ∅
    u = DEQUEUE(Q)
    for each vertex v in G.Adj[u] // search the neighbors of u
      if v.d == ∞  // is v being discovered now?
        v.d = u.d + 1
        v.π = u
        ENQUEUE(Q, v)  // v is now on the frontier
    // u is now behind the frontier.
```

<a id="b16"></a>

> \[In the book, the test for whether v is being newly discovered uses the colors. Checking whether v.d is finite or infinite works just as well, since once v is discovered it gets a finite d value. Can also check for whether v.π equals `NIL`.\]

<a id="b17"></a>

#### Example

<a id="b18"></a>

BFS on an undirected graph: \[There is a more detailed, colorized example in book. Go through this example, showing how vertices are discovered and Q is updated\].

<a id="b19"></a>

- Arrows point to the vertex being visited.

<a id="b20"></a>

- Edges drawn with heavy lines are in the predecessor subgraph.

<a id="b21"></a>

- Dashed lines go to newly discovered vertices. They are drawn with heavy lines because they are also now in the predecessor subgraph.

<a id="b22"></a>

- Double-outline vertices have been discovered and are in Q, waiting to be visited.

<a id="b23"></a>

- Heavy-outline vertices have been discovered, dequeued from Q, and visited.

<a id="b24"></a>

![Diagram from Breadth-first search](../../assets/supfig/c089.svg)

<a id="b25"></a>

Can show that Q consists of vertices with d values.

<a id="b26"></a>

$$
k k k\ldots k k + 1 k + 1\ldots k + 1
$$

<a id="b27"></a>

- Only 1 or 2 values.

<a id="b28"></a>

- If 2, differ by 1 and all smallest are first.

<a id="b29"></a>

Since each vertex gets a finite d value at most once, values assigned to vertices are monotonically increasing over time.

<a id="b30"></a>

> \[Actual proof of correctness is a bit trickier. See book.\]

<a id="b31"></a>

BFS may not reach all vertices.

<a id="b32"></a>

Time = O(V + E).

<a id="b33"></a>

- O(V) because every vertex enqueued at most once.

<a id="b34"></a>

- O(E) because every vertex dequeued at most once and edge (u, v) is examined only when u is dequeued. Therefore, every edge examined at most once if directed, at most twice if undirected.

<a id="b35"></a>

To print the vertices on a shortest path from s to v:

<a id="b36"></a>

```
PRINT-PATH(G, s, v)
  if v == s
    print s
  elseif v.π == NIL
    print “no path from” s “to” v “exists”
  else PRINT-PATH(G, s, v.π)
    print v
```
