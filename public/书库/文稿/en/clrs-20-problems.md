# Problems

Source pages 757–760 · [中文](../zh/clrs-20-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>20-1 Classifying edges by breadth-first search</em></strong>

[Solution](clrs-sup-3-s-20-1.md#b0) · [Manual](clrs-sup-2-s-20-1.md#b0)

<a id="b1"></a>

A depth-first forest classifies the edges of a graph into tree, back, forward, and cross edges. A breadth-first tree can also be used to classify the edges reachable from the source of the search into the same four categories.

<a id="b2"></a>

![20.10 · Articulation points, bridges and biconnected components](../../assets/art4/i11463-en.svg)

<a id="b3"></a>

<strong>[Figure 20.10](clrs-20-problems.md#b2)</strong> The articulation points, bridges, and biconnected components of a connected, undirected graph for use in [Problem 20-2](clrs-20-problems.md#b8). The articulation points are the orange vertices, the bridges are the dark blue edges, and the biconnected components are the edges in the light blue regions, with a <em>bcc</em> numbering shown.

<a id="b4"></a>

<strong><em>a.</em></strong> Prove that in a breadth-first search of an undirected graph, the following properties hold:

<a id="b5"></a>

1\. There are no back edges and no forward edges. 2. If (<em>u</em>, <em>v</em>) is a tree edge, then <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1. 3. If (<em>u</em>, <em>v</em>) is a cross edge, then <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> or <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1.

<a id="b6"></a>

<strong><em>b.</em></strong> Prove that in a breadth-first search of a directed graph, the following properties hold:

<a id="b7"></a>

1\. There are no forward edges. 2. If (<em>u</em>, <em>v</em>) is a tree edge, then <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1. 3. If (<em>u</em>, <em>v</em>) is a cross edge, then <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + 1. 4. If (<em>u</em>, <em>v</em>) is a back edge, then 0 ≤ <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em>.

<a id="b8"></a>

<strong><em>20-2 Articulation points, bridges, and biconnected components</em></strong>

<a id="b9"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a connected, undirected graph. An <strong><em>articulation point</em></strong> of <em>G</em> is a vertex whose removal disconnects <em>G</em>. A <strong><em>bridge</em></strong> of <em>G</em> is an edge whose removal disconnects <em>G</em>. A <strong><em>biconnected component</em></strong> of <em>G</em> is a maximal set of edges such that any two edges in the set lie on a common simple cycle. [Figure 20.10](clrs-20-problems.md#b2) illustrates these definitions. You can determine articulation points, bridges, and biconnected components using depth-first search. Let <em>G</em><sub><em>π</em></sub> = (<em>V</em>, <em>E</em><sub><em>π</em></sub>) be a depth-first tree of <em>G</em>.

<a id="b10"></a>

<strong><em>a.</em></strong> Prove that the root of <em>G</em><sub><em>π</em></sub> is an articulation point of <em>G</em> if and only if it has at least two children in <em>G</em><sub><em>π</em></sub>.

<a id="b11"></a>

<strong><em>b.</em></strong> Let <em>v</em> be a nonroot vertex of <em>G</em><sub><em>π</em></sub>. Prove that <em>v</em> is an articulation point of <em>G</em> if and only if <em>v</em> has a child <em>s</em> such that there is no back edge from <em>s</em> or any descendant of <em>s</em> to a proper ancestor of <em>v</em>.

<a id="b12"></a>

<strong><em>c.</em></strong> Let

<a id="b13"></a>

$$
v.\mathit{low}=\min\begin{cases}v.d\,,\\w.d:(u,w)\text{ is a back edge for some descendant }u\text{ of }v\,.\end{cases}
$$

<a id="b14"></a>

Show how to compute <em>v</em><em>.</em><em>low</em> for all vertices <em>v</em> ∈ <em>V</em> in <em>O</em>(<em>E</em>) time.

<a id="b15"></a>

<strong><em>d.</em></strong> Show how to compute all articulation points in <em>O</em>(<em>E</em>) time.

<a id="b16"></a>

<strong><em>e.</em></strong> Prove that an edge of <em>G</em> is a bridge if and only if it does not lie on any simple cycle of <em>G</em>.

<a id="b17"></a>

<strong><em>f.</em></strong> Show how to compute all the bridges of <em>G</em> in <em>O</em>(<em>E</em>) time.

<a id="b18"></a>

<strong><em>g.</em></strong> Prove that the biconnected components of <em>G</em> partition the nonbridge edges of <em>G</em>.

<a id="b19"></a>

<strong><em>h.</em></strong> Give an <em>O</em>(<em>E</em>)-time algorithm to label each edge <em>e</em> of <em>G</em> with a positive integer <em>e</em><em>.bcc</em> such that <em>e</em>.<em>bcc</em> = <em>e</em>′.<em>bcc</em> if and only if <em>e</em> and <em>e</em>′ belong to the same biconnected component.

<a id="b20"></a>

<strong><em>20-3 Euler tour</em></strong>

[Solution](clrs-sup-3-s-20-3.md#b0) · [Manual](clrs-sup-2-s-20-3.md#b0)

<a id="b21"></a>

An <strong><em>Euler tour</em></strong> of a strongly connected, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is a cycle that traverses each edge of <em>G</em> exactly once, although it may visit a vertex more than once.

<a id="b22"></a>

<strong><em>a.</em></strong> Show that <em>G</em> has an Euler tour if and only if in-degree(<em>v</em>) = out-degree(<em>v</em>) for each vertex <em>v</em> ∈ <em>V</em>.

<a id="b23"></a>

<strong><em>b.</em></strong> Describe an <em>O</em>(<em>E</em>)-time algorithm to find an Euler tour of <em>G</em> if one exists. (<em>Hint:</em> Merge edge-disjoint cycles.)

<a id="b24"></a>

<strong><em>20-4 Reachability</em></strong>

[Solution](clrs-sup-3-s-20-4.md#b0) · [Manual](clrs-sup-2-s-20-4.md#b0)

<a id="b25"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed graph in which each vertex <em>u</em> ∈ <em>V</em> is labeled with a unique integer <em>L</em>(<em>u</em>) from the set {1, 2, … , |<em>V</em>|}. For each vertex <em>u</em> ∈ <em>V</em>, let <em>R</em>(<em>u</em>) = {<em>v</em> ∈ <em>V</em> : <em>u</em> ⇝ <em>v</em>} be the set of vertices that are reachable from <em>u</em>. Define min(<em>u</em>) to be the vertex in <em>R</em>(<em>u</em>) whose label is minimum, that is, min(<em>u</em>) is the vertex <em>v</em> such that <em>L</em>(<em>v</em>) = min {<em>L</em>(<em>w</em>) : <em>w</em> ∈ <em>R</em>(<em>u</em>)}. Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm that computes min(<em>u</em>) for all vertices <em>u</em> ∈ <em>V</em>.

<a id="b26"></a>

<strong><em>20-5 Inserting and querying vertices in planar graphs</em></strong>

[Solution](clrs-sup-3-s-20-5.md#b0) · [Manual](clrs-sup-2-s-20-5.md#b0)

<a id="b27"></a>

A <strong><em>planar</em></strong> graph is an undirected graph that can be drawn in the plane with no edges crossing. Euler proved that every planar graph has |<em>E</em>| &lt; 3 |<em>V</em>|.

<a id="b28"></a>

Consider the following two operations on a planar graph <em>G</em>:

<a id="b29"></a>

- INSERT(<em>G</em>, <em>v</em>, <em>neighbors</em>) inserts a new vertex <em>v</em> into <em>G</em>, where <em>neighbors</em> is an array (possibly empty) of vertices that have already been inserted into <em>G</em> and will become all the neighbors of <em>v</em> in <em>G</em> when <em>v</em> is inserted.

<a id="b30"></a>

- NEWEST-NEIGHBOR(<em>G</em>, <em>v</em>) returns the neighbor of vertex <em>v</em> that was most recently inserted into <em>G</em>, or NIL if <em>v</em> has no neighbors.

<a id="b31"></a>

Design a data structure that supports these two operations such that NEWEST-NEIGHBOR takes <em>O</em>(1) worst-case time and INSERT takes <em>O</em>(1) amortized time. Note that the length of the array <em>neighbors</em> given to INSERT may vary. (<em>Hint:</em> Use a potential function for the amortized analysis.)
