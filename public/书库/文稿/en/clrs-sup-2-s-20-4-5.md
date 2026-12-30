# Solution to Exercise 20.4-5

Source pages 516–517 · [中文](../zh/clrs-sup-2-s-20-4-5.md) · [目录](../目录.md)

[Question](clrs-20-4.md#b22)

<a id="b0"></a>

```
TOPOLOGICAL-SORT(G)
  // Initialize in-degree, Θ(V) time.
  for each vertex u ∈ G.V
    u.in-degree = 0
  // Compute in-degree, Θ(V + E) time.
  for each vertex u ∈ G.V
    for each vertex v in G.Adj[u]
      v.in-degree = v.in-degree + 1
  // Initialize queue, Θ(V) time.
  Q = ∅
  for each vertex u ∈ G.V
    if u.in-degree == 0
      ENQUEUE(Q, u)
  // while loop takes O(V + E) time.
  while Q ≠ ∅
    u = DEQUEUE(Q)
    output u
    // for loop executes O(E) times total.
    for each vertex v in G.Adj[u]
      v.in-degree = v.in-degree − 1
      if v.in-degree == 0
        ENQUEUE(Q, v)
  // Check for cycles, O(V) time.
  for each vertex u ∈ G.V
    if u.in-degree ≠ 0
      report that there’s a cycle
  // Another way to check for cycles would be to count the vertices that are output and report a cycle if that number is < |V |.
```

<a id="b1"></a>

To find and output vertices of in-degree 0, first compute all vertices’ in-degrees by making a pass through all the edges (by scanning the adjacency lists of all the vertices) and incrementing the in-degree of each vertex an edge enters. Computing all in-degrees takes Θ(V + E) time (|V | adjacency lists accessed, |E| edges total found in those lists, Θ(1) work for each edge).

<a id="b2"></a>

Keep the vertices with in-degree 0 in a FIFO queue, so that they can be enqueued and dequeued in O(1) time. (The order in which vertices in the queue are processed doesn’t matter, so any kind of FIFO queue works.) Initializing the queue takes one pass over the vertices doing Θ(1) work per vertex, for total time Θ(V).

<a id="b3"></a>

When processing each vertex from the queue, the procedure effectively removes its outgoing edges from the graph by decrementing the in-degree of each vertex one of those edges enters, and it enqueues any vertex whose in-degree goes down to 0. There is no need to actually remove the edges from the adjacency list, because that adjacency list will never be processed again by the algorithm: each vertex is enqueued/dequeued at most once because it is enqueued only if it starts out with in-degree 0 or if its in-degree becomes 0 after being decremented (and never incremented) some number of times.

<a id="b4"></a>

The processing of a vertex from the queue happens O(V) times because no vertex can be enqueued more than once. The per-vertex work (dequeue and output) takes O(1) time, for a total of O(V) time. Because the adjacency list of each vertex is scanned only when the vertex is dequeued, the adjacency list of each vertex is scanned at most once. Since the sum of the lengths of all the adjacency lists is Θ(E), O(E) time is spent in total scanning adjacency lists. For each edge in an adjacency list, Θ(1) work is done, for a total of O(E) time.

<a id="b5"></a>

Thus the total time taken by the algorithm is O(V + E).

<a id="b6"></a>

The algorithm outputs vertices in the right order (u before v for every edge (u, v)) because v will not be output until its in-degree becomes 0, which happens only when every edge (u, v) leading into v has been “removed” due to the processing (including output) of u.

<a id="b7"></a>

If there are no cycles, all vertices are output. To see why, assume for the purpose of contradiction that some vertex v<sub>0</sub> is not output. Vertex v<sub>0</sub> cannot start out with in-degree 0 (or it would be output), so that there are edges entering v<sub>0</sub>. Since v<sub>0</sub>’s in-degree never becomes 0, at least one edge (v<sub>1</sub>, v<sub>0</sub>) is never removed, which means that at least one other vertex v<sub>1</sub> was not output. Similarly, v<sub>1</sub> not output means that some vertex v<sub>2</sub> such that (v<sub>2</sub>, v<sub>1</sub>) ∈ E was not output, and so on. Since the number of vertices is finite, this path (⋯ → v<sub>2</sub> → v<sub>1</sub> → v<sub>0</sub>) is finite, and so we must have v<sub>i</sub> = v<sub>j</sub> for some i and j in this sequence, which gives the contradiction that there is a cycle.

<a id="b8"></a>

Conversely, if there are cycles, not all vertices will be output, because some in-degrees never become 0. To see why, assume for the purpose of contradiction that a vertex in a cycle is output (its in-degree becomes 0). Let v be the first vertex in its cycle to be output, and let u be v’s predecessor in the cycle. In order for v’s in-degree to become 0, the edge (u, v) must have been “removed,” which happens only when u is processed. But this cannot have happened, because v is the first vertex in its cycle to be processed. Thus, no vertices in cycles are output.
