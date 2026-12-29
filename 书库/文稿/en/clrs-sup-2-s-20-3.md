# Solution to Problem 20-3

Source pages 522–525 · [中文](../zh/clrs-sup-2-s-20-3.md) · [目录](../目录.md)

[Question](clrs-20-problems.md#b20)

<a id="b0"></a>

<strong><em>a.</em></strong> An Euler tour is a single cycle that traverses each edge of G exactly once, but it might not be a simple cycle. An Euler tour can be decomposed into a set of edge-disjoint simple cycles, however.

<a id="b1"></a>

If G has an Euler tour, therefore, we can look at the simple cycles that, together, form the tour. In each simple cycle, each vertex in the cycle has one entering edge and one leaving edge. In each simple cycle, therefore, each vertex v has in-degree(v) = out-degree(v), where the degrees are either 1 (if v is on the simple cycle) or 0 (if v is not on the simple cycle). Adding the in- and out-degrees over all edges proves that if G has an Euler tour, then in-degree(v) = out-degree(v) for all vertices v.

<a id="b2"></a>

We prove the converse—that if in-degree(v) = out-degree(v) for all vertices v ∈ V, then G = (V, E) has an Euler tour—in two different ways. One proof is nonconstructive, and the other proof will help us design the algorithm for part (b).

<a id="b3"></a>

First, we claim that if in-degree(v) = out-degree(v) for all vertices v ∈ V, then we can pick any vertex u for which in-degree(u) = out-degree(u) ≥ 1 and create a cycle (not necessarily simple) that contains u. To prove this claim, let us start by placing vertex u on the cycle, and choose any leaving edge of u, say (u, v). Now we put v on the cycle. Since in-degree(v) = out-degree(v) ≥ 1, we can pick some leaving edge of v and continue visiting edges and vertices. Each time we pick an edge, we can remove it from further consideration. At each vertex other than u, at the time we visit an entering edge, there must be an unvisited leaving edge, since in-degree(v) = out-degree(v) for all vertices v. The only vertex for which there might not be an unvisited leaving edge is u, since we started the cycle by visiting one of u’s leaving edges. Since there’s always a leaving edge we can visit from all vertices other than u, eventually the cycle must return to u, thus proving the claim.

<a id="b4"></a>

Here is the nonconstructive proof. Assume that in-degree(v) = out-degree(v) for all vertices v ∈ V. Let p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ be a longest path in G that contains each edge at most once. Note that p might not be a simple path: it may visit one or more vertices multiple times, but it traverses each edge no more than once. Path p must include every edge that leaves v<sub>k</sub>, since otherwise p could be extended by an edge leaving v<sub>k</sub> and it would not be a longest path that contains each edge at most once. Likewise, p must include every edge that enters v<sub>0</sub>. Because the in-degree equals the out-degree of every vertex, the only way that p can contain every edge leaving v<sub>k</sub> and entering v<sub>0</sub> is if v<sub>0</sub> and v<sub>k</sub> are the same vertex, i.e., p is a (not necessarily simple) cycle. We claim that p is, in fact, an Euler tour, which we prove by contradiction. Suppose that p is not an Euler tour. Then, because G is strongly connected, G contains some edge not in p that either enters or leaves some vertex in p. If the edge enters vertex v<sub>i</sub> in p, let’s call the edge (u, v<sub>i</sub>). But then we can construct a path p′ that uses this edge that is longer than p but still contains each edge at most once: p′ = ⟨u, v<sub>i</sub>, v<sub>i +1</sub>, …, v<sub>k</sub>, v<sub>1</sub>, v<sub>2</sub>, …, v<sub>i</sub>⟩. Likewise if the edge not in p leaves vertex v<sub>i</sub> in p and the edge is (v<sub>i</sub>, u), then p′ = ⟨v<sub>i</sub>, v<sub>i +1</sub>, …, v<sub>k</sub>, v<sub>1</sub>, v<sub>2</sub>, …, v<sub>i</sub>, u⟩ is a path longer than p that contains each edge at most once. Either way, we contradict the assumption that p is a longest path containing each edge at most once, so that p must be an Euler tour.

<a id="b5"></a>

Here is the constructive proof. Let us start at a vertex u and, via random traversal of edges, create a cycle. We know that once we take any edge entering a vertex v ≠ u, we can find an edge leaving v that we have not yet taken. Eventually, we get back to vertex u, and if there are still edges leaving u that we have not taken, we can continue the cycle. Eventually, we get back to vertex u and there are no untaken edges leaving u. If we have visited every edge in the graph G, we are done. Otherwise, since G is connected, there must be some unvisited edge leaving a vertex, say v, on the cycle. We can traverse a new cycle starting at v, visiting only previously unvisited edges, and we can splice this cycle into the cycle we already know. That is, if the original cycle is ⟨u, …, v, w, …, u⟩, and the new cycle is ⟨v, x, …, v⟩, then we can create the cycle ⟨u, …, v, x, …, v, w, …, u⟩. We continue this process of finding a vertex with an unvisited leaving edge on a visited cycle, visiting a cycle starting and ending at this vertex, and splicing in the newly visited cycle, until we have visited every edge.

<a id="b6"></a>

<strong><em>b.</em></strong> The algorithm is based on the idea in the constructive proof above.

<a id="b7"></a>

We assume that G is represented by adjacency lists, and we work with a copy of the adjacency lists, so that as we visit each edge, we can remove it from its adjacency list. The singly linked form of adjacency list suffices. The output of this algorithm is a doubly linked list T of vertices which, read in list order, give an Euler tour. The algorithm constructs T by finding cycles (also represented by doubly linked lists) and splicing them into T. By using doubly linked lists for cycles and the Euler tour, splicing a cycle into the Euler tour takes constant time.

<a id="b8"></a>

The algorithm also maintains a singly linked list L, in which each list element consists of two parts:

<a id="b9"></a>

1\. a vertex v, and

<a id="b10"></a>

2\. a pointer to some appearance of v in T.

<a id="b11"></a>

Initially, L contains one vertex, which may be any vertex of G.

<a id="b12"></a>

Here is the algorithm:

<a id="b13"></a>

```
EULER-TOUR(G)
  T = empty list
  L = (any vertex v ∈ G.V, NIL)
  while L is not empty
    remove (v, location-in-T) from L
    C = VISIT(G, L, v)
    if location-in-T == NIL
      T = C
    else splice C into T just before location-in-T
  return T
```

<a id="b14"></a>

```
VISIT(G, L, v)
  C = empty sequence of vertices
  u = v
  while out-degree(u) > 0
    let w be the first vertex in G.Adj[u]
    remove w from G.Adj[u], decrementing out-degree(u)
    add u onto the end of C
    if out-degree(u) > 0
      add (u, u’s location in C) to L
    u = w
  return C
```

<a id="b15"></a>

The use of `NIL` in the initial assignment to L ensures that the first cycle C returned by `VISIT` becomes the current version of the Euler tour T. All cycles returned by `VISIT` thereafter are spliced into T. We assume that whenever an empty cycle is returned by `VISIT`, splicing it into T leaves T unchanged.

<a id="b16"></a>

Each time that `EULER-TOUR` removes a vertex v from the list L, it calls `VISIT`(G, L, v) to find a cycle C, possibly empty and possibly not simple, that starts and ends at v; the cycle C is represented by a list that starts with v and ends with the last vertex on the cycle before the cycle ends at v. `EULER-TOUR` then splices this cycle C into the Euler tour T just before some appearance of v in T.

<a id="b17"></a>

When `VISIT` is at a vertex u, it looks for some vertex w such that the edge (u, w) has not yet been visited. Removing w from <em>Adj</em>\[u\] ensures that (u, w) will not be visited again. `VISIT` adds u onto the cycle C that it constructs. If, after removing edge (u, w), vertex u still has any leaving edges, then u, along with its location in C, is added to L. The cycle construction continues from w, and it ceases once a vertex with no unvisited leaving edges is found. Using the argument from part (a), at that point, this vertex must close up a cycle. At that point, therefore, the cycle C is returned.

<a id="b18"></a>

It is possible that a vertex u has unvisited leaving edges at the time it is added to list L in `VISIT`, but that by the time that u is removed from L in `EULER-TOUR`, all of its leaving edges have been visited. In this case, the <strong>while</strong> loop of `VISIT` executes 0 iterations, and `VISIT` returns an empty cycle.

<a id="b19"></a>

Once the list L is empty, every edge has been visited. The resulting cycle T is then an Euler tour.

<a id="b20"></a>

To see that `EULER-TOUR` takes O(E) time, observe that because each edge is removed from its adjacency list as it is visited, no edge is visited more than once. Since each edge is visited at some time, the number of times that a vertex is added to L, and thus removed from L, is at most |E|. Thus, the <strong>while</strong> loop in `EULER-TOUR` executes at most E iterations. The <strong>while</strong> loop in `VISIT` executes one iteration per edge in the graph, and so it executes at most E iterations as well. Since adding vertex u to the doubly linked list C takes constant time and splicing C into T takes constant time, the entire algorithm takes O(E) time.
