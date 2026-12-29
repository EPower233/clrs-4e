# Prim’s algorithm

Source pages 236–237 · [中文](../zh/clrs-sup-1-l-21-4.md) · [目录](../目录.md)

[Textbook](clrs-21-2.md#b0)

<a id="b0"></a>

- Builds one tree, so A is always a tree.

<a id="b1"></a>

- Starts from an arbitrary “root” r.

<a id="b2"></a>

- At each step, find a light edge connecting A to an isolated vertex. Such an edge must be safe for A. Add this edge to A.

<a id="b3"></a>

![Diagram from Prim’s algorithm](../../assets/supfig/c099.svg)

<a id="b4"></a>

> \[Edges of A are drawn with heavy lines.\]

<a id="b5"></a>

How to find the light edge quickly?

<a id="b6"></a>

Use a priority queue Q:

<a id="b7"></a>

- Each object is a vertex <em>not</em> in A.

<a id="b8"></a>

- v.key is the minimum weight of any edge connecting v to a vertex in A. v.key = ∞ if no such edge.

<a id="b9"></a>

- v.π is v’s parent in A.

<a id="b10"></a>

- Maintain A implicitly as A = {(v, v.π): v ∈ V − {r} − Q}.

<a id="b11"></a>

- At completion, Q is empty and the minimum spanning tree is

<a id="b12"></a>

$$
A = \{ (v,\allowbreak  v.\pi ): v \in  V - \{ r\} \} .
$$

<a id="b13"></a>

```
MST-PRIM(G, w, r)
  for each vertex u ∈ G.V
    u.key = ∞
    u.π = NIL
  r.key = 0
  Q = ∅
  for each vertex u ∈ G.V
    INSERT(Q, u)
  while Q ≠ ∅
    u = EXTRACT-MIN(Q)  // add u to the tree
    for each vertex v in G.Adj[u]  // update keys of u’s non-tree neighbors
      if v ∈ Q and w(u, v) < v.key
        v.π = u
        v.key = w(u, v)
        DECREASE-KEY(Q, v, w(u, v))
```

<a id="b14"></a>

> <strong>Loop invariant:</strong> Prior to each iteration of the <strong>while</strong> loop,

<a id="b15"></a>

1\. A = {(v, v.π): v ∈ V − {r} − Q}.

<a id="b16"></a>

2\. The vertices already placed into the minimum spanning tree are those in V − Q.

<a id="b17"></a>

3\. For all vertices v ∈ Q, if v.π ≠ `NIL`, then v.key &lt; ∞ and v.key is the weight of a light edge (v, v.π) connecting v to some vertex already placed into the minimum spanning tree.

<a id="b18"></a>

Do example from the graph on page 21-1. \[Let a student pick the root.\]

<a id="b19"></a>

### Analysis

<a id="b20"></a>

Depends on how the priority queue is implemented:

<a id="b21"></a>

- Suppose Q is a binary heap.

<a id="b22"></a>

Initialize Q and first <strong>for</strong> loop: O(V lg V) Decrease key of r: O(lg V) <strong>while</strong> loop: |V | `EXTRACT-MIN` calls ⇒ O(V lg V) ≤ |E| `DECREASE-KEY` calls ⇒ O(E lg V) Total: O(E lg V)

<a id="b23"></a>

- Suppose `DECREASE-KEY` could take O(1) <em>amortized</em> time.

<a id="b24"></a>

Then ≤ |E| `DECREASE-KEY` calls take O(E) time altogether ⇒ total time becomes O(V lg V + E).

<a id="b25"></a>

In fact, there is a way to perform `DECREASE-KEY` in O(1) amortized time: Fibonacci heaps, mentioned in the introduction to Part V.
