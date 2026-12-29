# Solution to Exercise 20.1-5

Source pages 277–278 · [中文](../zh/clrs-sup-3-s-20-1-5.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b23)

<a id="b0"></a>

With the adjacency-matrix representation, computing the square of a graph is akin to squaring a matrix, but keeping all entries as 0 or 1. We also have to add self-loops for all vertices because each vertex contains a path with 0 edges from itself to itself.

<a id="b1"></a>

```
SQUARE-ADJACENCY-MATRIX(G)
  allocate n × n matrix G² = (g²_{ij}), with all entries initially 0
  for i = 1 to n
    g²_{ii} = 1  // path of length 0: i ⇝ i
    for k = 1 to n
      if g_{ik} == 1
        g²_{ik} = 1  // path of length 1: i ⇝ k
      for j = 1 to n
        if g_{ik} == 1 and g_{kj} == 1
          g²_{ij} = 1  // path of length 2: i ⇝ k ⇝ j
  return G²
```

<a id="b2"></a>

This procedure takes O(V<sup>3</sup>) time.

<a id="b3"></a>

With the adjacency-list representation, a procedure can go through each edge (i, j) and then find all the edges (j, k) in j’s adjacency list, adding edge (i, k) to G<sup>2</sup>. There is one hitch, however: making sure not to add an edge multiple times. If there are edges (i, j), (j, k), (i, h), and (h, k), then there are two paths of length 2 from i to k (i ⇝ j ⇝ k and i ⇝ h ⇝ k), but edge (i, k) should appear in i’s adjacency list in G<sup>2</sup> just once. We’ll build an adjacency matrix for G<sup>2</sup>, just like the output of `SQUARE-ADJACENCY-MATRIX`, but by going through the adjacency lists of G. As we’ll see, that takes O(V<sup>2</sup> + VE) time, which beats O(V<sup>3</sup>) for `SQUARE-ADJACENCY-MATRIX` if |E| = o(V<sup>2</sup>). Once the adjacency matrix of G<sup>2</sup> is built, converting it to adjacency lists takes O(V<sup>2</sup>) time, for a total of O(V<sup>2</sup> + VE) time.

<a id="b4"></a>

```
SQUARE-ADJACENCY-LISTS(G)
  // Since G² is the output adjacency list representation, use a different name
  // for the adjacency matrix.
  allocate n × n matrix M = (m_{ij}), with all entries initially 0
  for each vertex i in G.Adj
    m_{ii} = 1
    for each vertex j in G.Adj[i]
      m_{ij} = 1
      for each vertex k in G.Adj[j]
        m_{ik} = 1
  // M is the complete adjacency matrix for G². Convert to adjacency lists.
  allocate G².Adj with |G.V| entries, each an empty linked list
  for each vertex i in G.Adj
    for each vertex j in G.Adj
      if m_{ij} == 1
        add edge (i, j) to the linked list in G².Adj[i]
  return G²
```

<a id="b5"></a>

Allocating M and converting M to adjacency lists takes O(V<sup>2</sup>) time. The first set of triply-nested <strong>for</strong> loops takes O(VE) time because for each of the |E| edges (i, j) in the middle loop, at most |V | edges appear in j’s adjacency list. Thus, the entire procedure takes time O(V<sup>2</sup> + VE).
