# Kruskal’s algorithm

Source pages 234–236 · [中文](../zh/clrs-sup-1-l-21-3.md) · [目录](../目录.md)

[Textbook](clrs-21-2.md#b0)

<a id="b0"></a>

G = (V, E) is a connected, undirected, weighted graph. w: E → ℝ.

<a id="b1"></a>

- Starts with each vertex being its own component.

<a id="b2"></a>

- Repeatedly merges two components into one by choosing the light edge that connects them (i.e., the light edge crossing the cut between them).

<a id="b3"></a>

- Scans the set of edges in monotonically increasing order by weight.

<a id="b4"></a>

- Uses a disjoint-set data structure to determine whether an edge connects vertices in different components.

<a id="b5"></a>

```
MST-KRUSKAL(G, w)
  A = ∅
  for each vertex v ∈ G.V
    MAKE-SET(v)
  create a single list of the edges in G.E
  sort the list of edges into nondecreasing order by weight w
  for each edge (u, v) taken from the sorted list in order
    if FIND-SET(u) ≠ FIND-SET(v)
      A = A ∪ {(u, v)}
      UNION(u, v)
  return A
```

<a id="b6"></a>

Run through the above example to see how Kruskal’s algorithm works on it:

<a id="b7"></a>

(c, f): safe (g, i): safe (e, f): safe (c, e): reject (d, h): safe (f, h): safe (e, d): reject (b, d): safe (d, g): safe (b, c): reject (g, h): reject (a, b): safe

<a id="b8"></a>

At this point, there is only one component, so that all other edges will be rejected.

<a id="b9"></a>

> \[Could add a test to the main loop of `KRUSKAL` to stop once |V | − 1 edges have been added to A.\]

<a id="b10"></a>

Get the heavy edges shown in the figure.

<a id="b11"></a>

Suppose (c, e) had been examined <em>before</em> (e, f). Then would have found (c, e) safe and would have rejected (e, f).

<a id="b12"></a>

### Analysis

<a id="b13"></a>

Initialize A: O(1) First <strong>for</strong> loop: |V | `MAKE-SETs` Sort E: O(E lg E) Second <strong>for</strong> loop: O(E) `FIND-SETs` and `UNIONs`

<a id="b14"></a>

- Assuming the implementation of disjoint-set data structure, already seen in [Chapter 19](clrs-19.md), that uses union by rank and path compression:

<a id="b15"></a>

$$
O((V + E) \alpha (V)) + O(E \lg  E).
$$

<a id="b16"></a>

- Since G is connected, |E| ≥ |V | − 1 ⇒ O(E α(V)) + O(E lg E).

<a id="b17"></a>

- α(|V |) = O(lg V) = O(lg E).

<a id="b18"></a>

- Therefore, total time is O(E lg E).

<a id="b19"></a>

- |E| ≤ |V |<sup>2</sup> ⇒ lg |E| = O(2 lg V) = O(lg V).

<a id="b20"></a>

- Therefore, O(E lg V) time. (If edges are already sorted, O(E α(V)), which is almost linear.)
