# Solution to Problem 24-2

Source pages 625–626 · [中文](../zh/clrs-sup-2-s-24-2.md) · [目录](../目录.md)

[Question](clrs-24-problems.md#b7)

<a id="b0"></a>

<strong><em>a.</em></strong> The idea is to use a maximum-flow algorithm to find a maximum bipartite matching that selects the edges to use in a minimum path cover. We must show how to formulate the max-flow problem and how to construct the path cover from the resulting matching, and we must prove that the algorithm indeed finds a minimum path cover.

<a id="b1"></a>

Define G′ as suggested, with directed edges. Make G′ into a flow network with source x<sub>0</sub> and sink y<sub>0</sub> by defining all edge capacities to be 1. G′ is the flow network corresponding to a bipartite graph G′′ in which L = {x<sub>1</sub>, …, x<sub>n</sub>}, R = {y<sub>1</sub>, …, y<sub>n</sub>}, and the edges are the (undirected version of the) subset of E′ that doesn’t involve x<sub>0</sub> or y<sub>0</sub>.

<a id="b2"></a>

The relationship of G to the bipartite graph G′′ is that every vertex i in G is represented by two vertices, x<sub>i</sub> and y<sub>i</sub>, in G′′. Edge (i, j) in G corresponds to edge (x<sub>i</sub>, y<sub>j</sub>) in G′′. That is, an edge (x<sub>i</sub>, y<sub>j</sub>) in G′′ means that an edge in G leaves i and enters j. Vertex x<sub>i</sub> tells us about edges leaving i, and vertex y<sub>i</sub> tells us about edges entering i.

<a id="b3"></a>

The edges in a bipartite matching in G′′ can be used in a path cover of G, for the following reasons:

<a id="b4"></a>

- In a bipartite matching, no vertex is used more than once. In a bipartite matching in G′′, since no x<sub>i</sub> is used more than once, at most one edge in the matching leaves any vertex i in G. Similarly, since no y<sub>j</sub> is used more than once, at most one edge in the matching enters any vertex j in G.

<a id="b5"></a>

- In a path cover, since no vertex appears in more than one path, at most one path edge enters each vertex and at most one path edge leaves each vertex.

<a id="b6"></a>

We can construct a path cover P from any bipartite matching M (not just a maximum matching) by moving from some x<sub>i</sub> to its matching y<sub>j</sub> (if any), then from x<sub>j</sub> to its matching y<sub>k</sub>, and so on, as follows:

<a id="b7"></a>

1\. Start a new path containing a vertex i that has not yet been placed in a path.

<a id="b8"></a>

2\. If x<sub>i</sub> is unmatched, the path can’t go any farther; just add it to P.

<a id="b9"></a>

3\. If x<sub>i</sub> is matched to some y<sub>j</sub>, add j to the current path. If j has already been placed in a path (i.e., though we’ve just entered j by processing y<sub>j</sub>, we’ve already built a path that leaves j by processing x<sub>j</sub>), combine this path with that one and go back to step 1. Otherwise go to step 2 to process x<sub>j</sub>.

<a id="b10"></a>

This algorithm constructs a path cover, for the following reasons:

<a id="b11"></a>

- Every vertex is put into some path, because we keep picking an unused vertex from which to start a path until there are no unused vertices.

<a id="b12"></a>

- No vertex is put into two paths, because every x<sub>i</sub> is matched to at most one y<sub>j</sub>, and vice versa. That is, at most one candidate edge leaves each vertex, and at most one candidate edge enters each vertex. When building a path, we start or enter a vertex and then leave it, building a single path. If we ever enter a vertex that was left earlier, it must have been the start of another path, since there are no cycles, and we combine those paths so that the vertex is entered and left on a single path.

<a id="b13"></a>

Every edge in M is used in some path because we visit every x<sub>i</sub>, and we incorporate the single edge, if any, from each visited x<sub>i</sub>. Thus, there is a one-to-one correspondence between edges in the matching and edges in the constructed path cover.

<a id="b14"></a>

We now show that the path cover P constructed above has the fewest possible paths when the matching is maximum.

<a id="b15"></a>

Let f be the flow corresonding to the bipartite matching M.

<a id="b16"></a>

$$
|V|=\sum_{p\in P}\text{(\# vertices in }p\text{)}
$$

(every vertex is on exactly 1 path)

<a id="b17"></a>

$$
\begin{aligned}&=\sum_{p\in P}(1+\#\text{ edges in }p)\\&=\sum_{p\in P}1+\sum_{p\in P}(\#\text{ edges in }p)\end{aligned}
$$

<a id="b18"></a>

$$
=|P|+|M|
$$

(by 1-to-1 correspondence)

<a id="b19"></a>

$$
=|P|+|f|
$$

(by [Lemma 24.9](clrs-24-3.md#b11)).

<a id="b20"></a>

Thus, for the fixed set V in our graph G, |P | (the number of paths) is minimized when the flow f is maximized.

<a id="b21"></a>

The overall algorithm is as follows:

<a id="b22"></a>

- Use `FORD-FULKERSON` to find a maximum flow in G′ and hence a maximum bipartite matching M in G′′.

<a id="b23"></a>

- Construct the path cover as described above.

<a id="b24"></a>

#### Time

<a id="b25"></a>

O(VE) total:

<a id="b26"></a>

- O(V + E) to set up G′,

<a id="b27"></a>

- O(VE) to find the maximum bipartite matching,

<a id="b28"></a>

- O(E) to trace the paths, because each edge in M is traversed only once and there are O(E) edges in M.

<a id="b29"></a>

<strong><em>b.</em></strong> The algorithm does not work if there are cycles.

<a id="b30"></a>

Consider a graph G with 4 vertices, consisting of a directed triangle and an edge pointing to the triangle:

<a id="b31"></a>

$$
E = \{ (1,\allowbreak  2),\allowbreak  (2,\allowbreak  3),\allowbreak  (3,\allowbreak  1),\allowbreak  (4,\allowbreak  1)\} .
$$

<a id="b32"></a>

G can be covered with a single path: 4 → 1 → 2 → 3, but our algorithm might find only a 2-path cover.

<a id="b33"></a>

In the bipartite graph G′, the edges (x<sub>i</sub>, y<sub>j</sub>) are

<a id="b34"></a>

$$
(x_{1},\allowbreak  y_{2}),\allowbreak  (x_{2},\allowbreak  y_{3}),\allowbreak  (x_{3},\allowbreak  y_{1}),\allowbreak  (x_{4},\allowbreak  y_{1}).
$$

<a id="b35"></a>

There are 4 edges from an x<sub>i</sub> to a y<sub>j</sub>, but 2 of them lead to y<sub>1</sub>, so that a maximum bipartite matching can have only 3 edges (and the maximum flow in G′ has value 3). In fact, there are 2 possible maximum matchings. It is always possible to match (x<sub>1</sub>, y<sub>2</sub>) and (x<sub>2</sub>, y<sub>3</sub>), and then either (x<sub>3</sub>, y<sub>1</sub>) or (x<sub>4</sub>, y<sub>1</sub>) can be chosen, but not both.
