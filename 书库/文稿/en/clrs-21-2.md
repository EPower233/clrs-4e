# 21.2 The algorithms of Kruskal and Prim

Source pages 769–778 · [中文](../zh/clrs-21-2.md) · [目录](../目录.md)

[Lecture notes · Kruskal](clrs-sup-1-l-21-3.md#b0) · [Manual · Kruskal](clrs-sup-2-l-21-3.md#b0) · [Lecture notes · Prim](clrs-sup-1-l-21-4.md#b0) · [Manual · Prim](clrs-sup-2-l-21-4.md#b0)

参校 · 中文第 3 版 · 23.2 Kruskal算法和Prim算法 · 第 380 页

<a id="b0"></a>

The two minimum-spanning-tree algorithms described in this section elaborate on the generic method. They each use a specific rule to determine a safe edge in line 3 of GENERIC-MST. In Kruskal’s algorithm, the set <em>A</em> is a forest whose vertices are all those of the given graph. The safe edge added to <em>A</em> is always a lowest-weight edge in the graph that connects two distinct components. In Prim’s algorithm, the set <em>A</em> forms a single tree. The safe edge added to <em>A</em> is always a lowest-weight edge connecting the tree to a vertex not in the tree. Both algorithms assume that the input graph is connected and represented by adjacency lists.

<a id="b1"></a>

![Figure 21.4 The execution of Kruskal’s algorithm on the graph from Figure 21.1. Blue ed…](../../assets/credB1/fig-21-4.svg)

<a id="b2"></a>

<strong>[Figure 21.4](clrs-21-2.md#b1)</strong> The execution of Kruskal’s algorithm on the graph from [Figure 21.1](clrs-21.md#b5). Blue edges belong to the forest <em>A</em> being grown. The algorithm considers each edge in sorted order by weight. A red arrow points to the edge under consideration at each step of the algorithm. If the edge joins two distinct trees in the forest, it is added to the forest, thereby merging the two trees.

<a id="b3"></a>

### Kruskal’s algorithm

<a id="b4"></a>

Kruskal’s algorithm finds a safe edge to add to the growing forest by finding, of all the edges that connect any two trees in the forest, an edge (<em>u</em>, <em>v</em>) with the lowest weight. Let <em>C</em><sub>1</sub> and <em>C</em><sub>2</sub> denote the two trees that are connected by (<em>u</em>, <em>v</em>). Since (<em>u</em>, <em>v</em>) must be a light edge connecting <em>C</em><sub>1</sub> to some other tree, [Corollary 21.2](clrs-21-1.md#b28) implies that (<em>u</em>, <em>v</em>) is a safe edge for <em>C</em><sub>1</sub>. Kruskal’s algorithm qualifies as a greedy algorithm because at each step it adds to the forest an edge with the lowest possible weight.

<a id="b5"></a>

![Figure 21.4, continued Further steps in the execution of Kruskal’s algorithm.](../../assets/credB1/fig-21-4-cont.svg)

<a id="b6"></a>

<strong>[Figure 21.4](clrs-21-2.md#b1), continued</strong> Further steps in the execution of Kruskal’s algorithm.

<a id="b7"></a>

Like the algorithm to compute connected components from [Section 19.1](clrs-19-1.md), the procedure [MST-KRUSKAL](clrs-21-2.md#b9) uses a disjoint-set data structure to maintain several disjoint sets of elements. Each set contains the vertices in one tree of the current forest. The operation FIND-SET(<em>u</em>) returns a representative element from the set that contains <em>u</em>. Thus, to determine whether two vertices <em>u</em> and <em>v</em> belong to the same tree, just test whether FIND-SET(<em>u</em>) equals FIND-SET(<em>v</em>). To combine trees, Kruskal’s algorithm calls the UNION procedure.

<a id="b8"></a>

[Figure 21.4](clrs-21-2.md#b1) shows how Kruskal’s algorithm works. Lines 1–3 initialize the set <em>A</em> to the empty set and create |<em>V</em>| trees, one containing each vertex. The <strong>for</strong> loop in lines 6–9 examines edges in order of weight, from lowest to highest. The loop checks, for each edge (<em>u</em>, <em>v</em>), whether the endpoints <em>u</em> and <em>v</em> belong to the same tree. If they do, then the edge (<em>u</em>, <em>v</em>) cannot be added to the forest without creating a cycle, and the edge is ignored. Otherwise, the two vertices belong to different trees. In this case, line 8 adds the edge (<em>u</em>, <em>v</em>) to <em>A</em>, and line 9 merges the vertices in the two trees.

<a id="b9"></a>

```
MST-KRUSKAL(G, w)
 1  A = Ø
 2  for each vertex v ∈ G.V
 3      MAKE-SET(v)
 4  create a single list of the edges in G.E
 5  sort the list of edges into monotonically increasing order by weight w
 6  for each edge (u, v) taken from the sorted list in order
 7      if FIND-SET(u) ≠ FIND-SET(v)
 8          A = A ∪ {(u, v)}
 9          UNION(u, v)
10  return A
```

<a id="b10"></a>

The running time of Kruskal’s algorithm for a graph <em>G</em> = (<em>V</em>, <em>E</em>) depends on the specific implementation of the disjoint-set data structure. Let’s assume that it uses the disjoint-set-forest implementation of [Section 19.3](clrs-19-3.md) with the union-by-rank and path-compression heuristics, since that is the asymptotically fastest implementation known. Initializing the set <em>A</em> in line 1 takes <em>O</em>(1) time, creating a single list of edges in line 4 takes <em>O</em>(<em>V</em> + <em>E</em>) time (which is <em>O</em>(E) because <em>G</em> is connected), and the time to sort the edges in line 5 is <em>O</em>(<em>E</em> lg <em>E</em>). (We’ll account for the cost of the |<em>V</em>| MAKE-SET operations in the <strong>for</strong> loop of lines 2–3 in a moment.) The <strong>for</strong> loop of lines 6–9 performs <em>O</em>(<em>E</em>) FIND-SET and UNION operations on the disjoint-set forest. Along with the |<em>V</em>| MAKE-SET operations, these disjoint-set operations take a total of <em>O</em>((<em>V</em> + <em>E</em>) α(<em>V</em>)) time, where α is the very slowly growing function defined in [Section 19.4](clrs-19-4.md). Because we assume that <em>G</em> is connected, we have |<em>E</em>| ≥ |<em>V</em>| – 1, and so the disjoint-set operations take <em>O</em>(<em>E</em> α(<em>V</em>)) time. Moreover, since α(|<em>V</em>|) = <em>O</em>(lg <em>V</em>) = <em>O</em>(lg <em>E</em>), the total running time of Kruskal’s algorithm is <em>O</em>(<em>E</em> lg <em>E</em>). Observing that |<em>E</em>| &lt; |<em>V</em>|<sup>2</sup>, we have lg |<em>E</em>| = <em>O</em>(lg <em>V</em>), and so we can restate the running time of Kruskal’s algorithm as <em>O</em>(<em>E</em> lg <em>V</em>).

<a id="b11"></a>

### Prim’s algorithm

<a id="b12"></a>

Like Kruskal’s algorithm, Prim’s algorithm is a special case of the generic minimum-spanning-tree method from [Section 21.1](clrs-21-1.md). Prim’s algorithm operates much like Dijkstra’s algorithm for finding shortest paths in a graph, which we’ll see in [Section 22.3](clrs-22-3.md). Prim’s algorithm has the property that the edges in the set <em>A</em> always form a single tree. As [Figure 21.5](clrs-21-2.md#b13) shows, the tree starts from an arbitrary root vertex r and grows until it spans all the vertices in <em>V</em>. Each step adds to the tree A a light edge that connects <em>A</em> to an isolated vertex—one on which no edge of <em>A</em> is incident. By [Corollary 21.2](clrs-21-1.md#b28), this rule adds only edges that are safe for <em>A</em>. Therefore, when the algorithm terminates, the edges in <em>A</em> form a minimum spanning tree. This strategy qualifies as greedy since at each step it adds to the tree an edge that contributes the minimum amount possible to the tree’s weight.

<a id="b13"></a>

![Figure 21.5 The execution of Prim’s algorithm on the graph from Figure 21.1. The root v…](../../assets/credB1/fig-21-5.svg)

<a id="b14"></a>

<strong>[Figure 21.5](clrs-21-2.md#b13)</strong> The execution of Prim’s algorithm on the graph from [Figure 21.1](clrs-21.md#b5). The root vertex is <em>a</em>. Blue vertices and edges belong to the tree being grown, and tan vertices have yet to be added to the tree. At each step of the algorithm, the vertices in the tree determine a cut of the graph, and a light edge crossing the cut is added to the tree. The edge and vertex added to the tree are highlighted in orange. In the second step (part (c)), for example, the algorithm has a choice of adding either edge (<em>b</em>, <em>c</em>) or edge (<em>a</em>, <em>h</em>) to the tree since both are light edges crossing the cut.

<a id="b15"></a>

In the procedure MST-PRIM below, the connected graph <em>G</em> and the root <em>r</em> of the minimum spanning tree to be grown are inputs to the algorithm. In order to efficiently select a new edge to add into tree <em>A</em>, the algorithm maintains a min-priority queue <em>Q</em> of all vertices that are <em>not</em> in the tree, based on a <em>key</em> attribute. For each vertex <em>v</em>, the attribute <em>v</em><em>.</em><em>key</em> is the minimum weight of any edge connecting <em>v</em> to a vertex in the tree, where by convention, <em>v</em><em>.</em><em>key</em> = ∞ if there is no such edge. The attribute <em>v</em>.π names the parent of <em>v</em> in the tree. The algorithm implicitly maintains the set <em>A</em> from GENERIC-MST as

<a id="b16"></a>

$$
A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\}  - Q\} ,\allowbreak
$$

<a id="b17"></a>

where we interpret the vertices in <em>Q</em> as forming a set. When the algorithm terminates, the min-priority queue <em>Q</em> is empty, and thus the minimum spanning tree <em>A</em> for <em>G</em> is

<a id="b18"></a>

$$
A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\} \} .
$$

<a id="b19"></a>

```
MST-PRIM(G, w, r)
 1  for each vertex u ∈ G.V
 2      u.key = ∞
 3      u.π = NIL
 4  r.key = 0
 5  Q = Ø
 6  for each vertex u ∈ G.V
 7      INSERT(Q, u)
 8  while Q ≠ Ø
 9      u = EXTRACT-MIN(Q)   // add u to the tree
10      for each vertex  v in G.Adj[u]   // update keys of  u’s non-tree neighbors
11          if v ∈ Q and w(u, v) < v.key
12              v.π = u
13              v.key = w(u, v)
14              DECREASE-KEY(Q, v, w(u, v))
```

<a id="b20"></a>

[Figure 21.5](clrs-21-2.md#b13) shows how Prim’s algorithm works. Lines 1–7 set the key of each vertex to ∞ (except for the root <em>r</em>, whose key is set to 0 to make it the first vertex processed), set the parent of each vertex to NIL, and insert each vertex into the min-priority queue <em>Q</em>. The algorithm maintains the following three-part loop invariant:

<a id="b21"></a>

> Prior to each iteration of the <strong>while</strong> loop of lines 8–14,

<a id="b22"></a>

$$
1. A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\}  - Q\} .
$$

<a id="b23"></a>

2\. The vertices already placed into the minimum spanning tree are those in <em>V</em> − <em>Q</em>.

<a id="b24"></a>

3\. For all vertices <em>v</em> ∈ <em>Q</em>, if <em>v</em>.π ≠ NIL, then <em>v</em><em>.</em><em>key</em> &lt; ∞ and <em>v</em><em>.</em><em>key</em> is the weight of a light edge (<em>v</em>, <em>v</em>.π) connecting <em>v</em> to some vertex already placed into the minimum spanning tree.

<a id="b25"></a>

Line 9 identifies a vertex <em>u</em> ∈ <em>Q</em> incident on a light edge that crosses the cut (<em>V</em> – <em>Q</em>, <em>Q</em>) (with the exception of the first iteration, in which <em>u</em> = <em>r</em> due to lines 4–7). Removing <em>u</em> from the set <em>Q</em> adds it to the set <em>V</em> – <em>Q</em> of vertices in the tree, thus adding the edge (<em>u</em>, <em>u</em>.π) to <em>A</em>. The <strong>for</strong> loop of lines 10–14 updates the <em>key</em> and attributes of every vertex <em>v</em> adjacent to <em>u</em> but not in the tree, thereby maintaining the third part of the loop invariant. Whenever line 13 updates <em>v</em><em>.</em><em>key</em>, line 14 calls DECREASE-KEY to inform the min-priority queue that <em>v</em>’s key has changed.

<a id="b26"></a>

The running time of Prim’s algorithm depends on the specific implementation of the min-priority queue <em>Q</em>. You can implement <em>Q</em> with a binary min-heap (see [Chapter 6](clrs-6.md)), including a way to map between vertices and their corresponding heap elements. The BUILD-MIN-HEAP procedure can perform lines 5–7 in <em>O</em>(<em>V</em>) time. In fact, there is no need to call BUILD-MIN-HEAP. You can just put the key of <em>r</em> at the root of the min-heap, and because all other keys are ∞, they can go anywhere else in the min-heap. The body of the <strong>while</strong> loop executes |<em>V</em>| times, and since each EXTRACT-MIN operation takes <em>O</em>(lg <em>V</em>) time, the total time for all calls to EXTRACT-MIN is <em>O</em>(<em>V</em> lg <em>V</em>). The <strong>for</strong> loop in lines 10–14 executes <em>O</em>(<em>E</em>) times altogether, since the sum of the lengths of all adjacency lists is 2 |<em>E</em>|. Within the <strong>for</strong> loop, the test for membership in <em>Q</em> in line 11 can take constant time if you keep a bit for each vertex that indicates whether it belongs to <em>Q</em> and update the bit when the vertex is removed from <em>Q</em>. Each call to DECREASE-KEY in line 14 takes <em>O</em>(lg <em>V</em>) time. Thus, the total time for Prim’s algorithm is <em>O</em>(<em>V</em> lg <em>V</em> + <em>E</em> lg <em>V</em>) = <em>O</em>(<em>E</em> lg <em>V</em>), which is asymptotically the same as for our implementation of Kruskal’s algorithm.

<a id="b27"></a>

You can further improve the asymptotic running time of Prim’s algorithm by implementing the min-priority queue with a Fibonacci heap (see page 478). If a Fibonacci heap holds |<em>V</em>| elements, an EXTRACT-MIN operation takes <em>O</em>(lg <em>V</em>) amortized time and each INSERT and DECREASE-KEY operation takes only <em>O</em>(1) amortized time. Therefore, by using a Fibonacci heap to implement the min-priority queue <em>Q</em>, the running time of Prim’s algorithm improves to <em>O</em>(<em>E</em>+<em>V</em> lg <em>V</em>).

<a id="b28"></a>

### Exercises

<a id="b29"></a>

<strong>21.2-1</strong> Kruskal’s algorithm can return different spanning trees for the same input graph <em>G</em>, depending on how it breaks ties when the edges are sorted. Show that for each minimum spanning tree <em>T</em> of <em>G</em>, there is a way to sort the edges of <em>G</em> in Kruskal’s algorithm so that the algorithm returns <em>T</em>.

[Solution](clrs-sup-3-s-21-2-1.md#b0) · [Manual](clrs-sup-2-s-21-2-1.md#b0)

<a id="b30"></a>

<strong>21.2-2</strong> Give a simple implementation of Prim’s algorithm that runs in <em>O</em>(<em>V</em><sup>2</sup>) time when the graph <em>G</em> = (<em>V</em>, <em>E</em>) is represented as an adjacency matrix.

[Solution](clrs-sup-3-s-21-2-2.md#b0) · [Manual](clrs-sup-2-s-21-2-2.md#b0)

<a id="b31"></a>

<strong>21.2-3</strong> For a sparse graph <em>G</em> = (<em>V</em>, <em>E</em>), where |<em>E</em>| = Θ(<em>V</em>), is the implementation of Prim’s algorithm with a Fibonacci heap asymptotically faster than the binary-heap implementation? What about for a dense graph, where |<em>E</em>| = Θ(<em>V</em><sup>2</sup>)? How must the sizes |<em>E</em>| and |<em>V</em>| be related for the Fibonacci-heap implementation to be asymptotically faster than the binary-heap implementation?

[Solution](clrs-sup-3-s-21-2-3.md#b0) · [Manual](clrs-sup-2-s-21-2-3.md#b0)

<a id="b32"></a>

<strong>21.2-4</strong> Suppose that all edge weights in a graph are integers in the range from 1 to |<em>V</em>|. How fast can you make Kruskal’s algorithm run? What if the edge weights are integers in the range from 1 to <em>W</em> for some constant <em>W</em>?

[Solution](clrs-sup-3-s-21-2-4.md#b0) · [Manual](clrs-sup-2-s-21-2-4.md#b0)

<a id="b33"></a>

<strong>21.2-5</strong> Suppose that all edge weights in a graph are integers in the range from 1 to |<em>V</em>|. How fast can you make Prim’s algorithm run? What if the edge weights are integers in the range from 1 to <em>W</em> for some constant <em>W</em>?

[Solution](clrs-sup-3-s-21-2-5.md#b0) · [Manual](clrs-sup-2-s-21-2-5.md#b0)

<a id="b34"></a>

<strong>21.2-6</strong> Professor Borden proposes a new divide-and-conquer algorithm for computing minimum spanning trees, which goes as follows. Given a graph <em>G</em> = (<em>V</em>, <em>E</em>), partition the set <em>V</em> of vertices into two sets <em>V</em><sub>1</sub> and <em>V</em><sub>2</sub> such that |<em>V</em><sub>1</sub>| and |<em>V</em><sub>2</sub>| differ by at most 1. Let <em>E</em><sub>1</sub> be the set of edges that are incident only on vertices in <em>V</em><sub>1</sub>, and let <em>E</em><sub>2</sub> be the set of edges that are incident only on vertices in <em>V</em><sub>2</sub>. Recursively solve a minimum-spanning-tree problem on each of the two subgraphs <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub>, <em>E</em><sub>1</sub>) and <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub>, <em>E</em><sub>2</sub>). Finally, select the minimum-weight edge in <em>E</em> that crosses the cut <em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>), and use this edge to unite the resulting two minimum spanning trees into a single spanning tree.

[Solution](clrs-sup-3-s-21-2-6.md#b0) · [Manual](clrs-sup-2-s-21-2-6.md#b0)

<a id="b35"></a>

Either argue that the algorithm correctly computes a minimum spanning tree of <em>G</em>, or provide an example for which the algorithm fails.

<a id="b36"></a>

<strong>★ 21.2-7</strong> Suppose that the edge weights in a graph are uniformly distributed over the half-open interval \[0, 1). Which algorithm, Kruskal’s or Prim’s, can you make run faster?

[Solution](clrs-sup-3-s-21-2-7.md#b0) · [Manual](clrs-sup-2-s-21-2-7.md#b0)

<a id="b37"></a>

<strong>★ 21.2-8</strong> Suppose that a graph <em>G</em> has a minimum spanning tree already computed. How quickly can you update the minimum spanning tree upon adding a new vertex and incident edges to <em>G</em>?

[Solution](clrs-sup-3-s-21-2-8.md#b0) · [Manual](clrs-sup-2-s-21-2-8.md#b0)
