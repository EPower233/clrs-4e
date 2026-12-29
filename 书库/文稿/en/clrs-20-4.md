# 20.4 Topological sort

Source pages 747–750 · [中文](../zh/clrs-20-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-20-4.md#b0) · [Manual](clrs-sup-2-l-20-4.md#b0)

参校 · 中文第 3 版 · 22.4 拓扑排序 · 第 369 页

<a id="b0"></a>

This section shows how to use depth-first search to perform a topological sort of a directed acyclic graph, or a “dag” as it is sometimes called. A <strong><em>topological sort</em></strong> of a dag <em>G</em> = (<em>V</em>, <em>E</em>) is a linear ordering of all its vertices such that if <em>G</em> contains an edge (<em>u</em>, <em>v</em>), then <em>u</em> appears before <em>v</em> in the ordering. Topological sorting is defined only on directed graphs that are acyclic; no linear ordering is possible when a directed graph contains a cycle. Think of a topological sort of a graph as an ordering of its vertices along a horizontal line so that all directed edges go from left to right. Topological sorting is thus different from the usual kind of “sorting” studied in Part II.

<a id="b1"></a>

Many applications use directed acyclic graphs to indicate precedences among events. [Figure 20.7](clrs-20-4.md#b8) gives an example that arises when Professor Bumstead gets dressed in the morning. The professor must don certain garments before others (e.g., socks before shoes). Other items may be put on in any order (e.g., socks and pants). A directed edge (<em>u</em>, <em>v</em>) in the dag of [Figure 20.7](clrs-20-4.md#b8)(a) indicates that garment <em>u</em> must be donned before garment <em>v</em>. A topological sort of this dag therefore gives a possible order for getting dressed. [Figure 20.7](clrs-20-4.md#b8)(b) shows the topologically sorted dag as an ordering of vertices along a horizontal line such that all directed edges go from left to right.

<a id="b2"></a>

The procedure TOPOLOGICAL-SORT topologically sorts a dag. [Figure 20.7](clrs-20-4.md#b8)(b) shows how the topologically sorted vertices appear in reverse order of their finish times.

<a id="b3"></a>

```
TOPOLOGICAL-SORT(G)
1  call DFS(G) to compute finish times v.f for each vertex v
2  as each vertex is finished, insert it onto the front of a linked list
3  return the linked list of vertices
```

<a id="b4"></a>

The TOPOLOGICAL-SORT procedure runs in Θ(<em>V</em> + <em>E</em>) time, since depth-first search takes Θ(<em>V</em> + <em>E</em>) time and it takes <em>O</em>(1) time to insert each of the |<em>V</em>| vertices onto the front of the linked list.

<a id="b5"></a>

To prove the correctness of this remarkably simple and efficient algorithm, we start with the following key lemma characterizing directed acyclic graphs.

<a id="b6"></a>

> <strong><em>Lemma 20.11</em></strong>

<a id="b7"></a>

A directed graph <em>G</em> is acyclic if and only if a depth-first search of <em>G</em> yields no back edges.

<a id="b8"></a>

![20.7 · A topological order for getting dressed](../../assets/art4/i11429-en.svg)

<a id="b9"></a>

<strong>[Figure 20.7](clrs-20-4.md#b8) (a)</strong> Professor Bumstead topologically sorts his clothing when getting dressed. Each directed edge (<em>u</em>, <em>v</em>) means that garment <em>u</em> must be put on before garment <em>v</em>. The discovery and finish times from a depth-first search are shown next to each vertex. <strong>(b)</strong> The same graph shown topologically sorted, with its vertices arranged from left to right in order of decreasing finish time. All directed edges go from left to right.

<a id="b10"></a>

<strong><em>Proof</em></strong> ⇒: Suppose that a depth-first search produces a back edge (<em>u</em>, <em>v</em>). Then vertex <em>v</em> is an ancestor of vertex <em>u</em> in the depth-first forest. Thus, <em>G</em> contains a path from <em>v</em> to <em>u</em>, and the back edge (<em>u</em>, <em>v</em>) completes a cycle.

<a id="b11"></a>

⇐: Suppose that <em>G</em> contains a cycle <em>c</em>. We show that a depth-first search of <em>G</em> yields a back edge. Let <em>v</em> be the first vertex to be discovered in <em>c</em>, and let (<em>u</em>, <em>v</em>) be the preceding edge in <em>c</em>. At time <em>v</em><em>.</em><em>d</em>, the vertices of c form a path of white vertices from <em>v</em> to <em>u</em>. By the white-path theorem, vertex <em>u</em> becomes a descendant of <em>v</em> in the depth-first forest. Therefore, (<em>u</em>, <em>v</em>) is a back edge. ▪

<a id="b12"></a>

> <strong><em>Theorem 20.12</em></strong>

<a id="b13"></a>

TOPOLOGICAL-SORT produces a topological sort of the directed acyclic graph provided as its input.

<a id="b14"></a>

<strong><em>Proof</em></strong> Suppose that DFS is run on a given dag <em>G</em> = (<em>V</em>, <em>E</em>) to determine finish times for its vertices. It suffices to show that for any pair of distinct vertices <em>u</em>, <em>v</em> ∈ <em>V</em>, if <em>G</em> contains an edge from <em>u</em> to <em>v</em>, then <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>f</em>. Consider any edge (<em>u</em>, <em>v</em>) explored by DFS(<em>G</em>). When this edge is explored, <em>v</em> cannot be gray, since then <em>v</em> would be an ancestor of <em>u</em> and (<em>u</em>, <em>v</em>) would be a back edge, contradicting [Lemma 20.11](clrs-20-4.md#b6). Therefore, <em>v</em> must be either white or black. If <em>v</em> is white, it becomes a descendant of <em>u</em>, and so <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>f</em>. If <em>v</em> is black, it has already been finished, so that <em>v</em><em>.</em><em>f</em> has already been set. Because the search is still exploring from <em>u</em>, it has yet to assign a timestamp to <em>u</em><em>.</em><em>f</em>, so that the timestamp eventually assigned to <em>u</em><em>.</em><em>f</em> is greater than <em>v</em><em>.</em><em>f</em>. Thus, <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>f</em> for any edge (<em>u</em>, <em>v</em>) in the dag, proving the theorem. ▪

<a id="b15"></a>

![Figure 20.8 A dag for topological sorting.](../../assets/credC2/fig-20-8.svg)

<a id="b16"></a>

<strong>[Figure 20.8](clrs-20-4.md#b15)</strong> A dag for topological sorting.

<a id="b17"></a>

### Exercises

<a id="b18"></a>

<strong>20.4-1</strong> Show the ordering of vertices produced by TOPOLOGICAL-SORT when it is run on the dag of [Figure 20.8](clrs-20-4.md#b15). Assume that the <strong>for</strong> loop of lines 5–7 of the DFS procedure considers the vertices in alphabetical order, and assume that each adjacency list is ordered alphabetically.

[Solution](clrs-sup-3-s-20-4-1.md#b0) · [Manual](clrs-sup-2-s-20-4-1.md#b0)

<a id="b19"></a>

<strong>20.4-2</strong> Give a linear-time algorithm that, given a directed acyclic graph <em>G</em> = (<em>V</em>, <em>E</em>) and two vertices <em>a</em>, <em>b</em> ∈ <em>V</em>, returns the number of simple paths from <em>a</em> to <em>b</em> in <em>G</em>. For example, the directed acyclic graph of [Figure 20.8](clrs-20-4.md#b15) contains exactly four simple paths from vertex <em>p</em> to vertex <em>v</em>: 〈<em>p</em>, <em>o</em>, <em>v</em>〉, 〈<em>p</em>, <em>o</em>, <em>r</em>, <em>y</em>, <em>v</em>〉, 〈<em>p</em>, <em>o</em>, <em>s</em>, <em>r</em>, <em>y</em>, <em>v</em>〉, and 〈<em>p</em>, <em>s</em>, <em>r</em>, <em>y</em>, <em>v</em>〉. Your algorithm needs only to count the simple paths, not list them.

[Solution](clrs-sup-3-s-20-4-2.md#b0) · [Manual](clrs-sup-2-s-20-4-2.md#b0)

<a id="b20"></a>

<strong>20.4-3</strong> Give an algorithm that determines whether an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) contains a simple cycle. Your algorithm should run in <em>O</em>(<em>V</em>) time, independent of |<em>E</em>|.

[Solution](clrs-sup-3-s-20-4-3.md#b0) · [Manual](clrs-sup-2-s-20-4-3.md#b0)

<a id="b21"></a>

<strong>20.4-4</strong> Prove or disprove: If a directed graph <em>G</em> contains cycles, then the vertex ordering produced by TOPOLOGICAL-SORT(<em>G</em>) minimizes the number of “bad” edges that are inconsistent with the ordering produced.

[Solution](clrs-sup-3-s-20-4-4.md#b0) · [Manual](clrs-sup-2-s-20-4-4.md#b0)

<a id="b22"></a>

<strong>20.4-5</strong> Another way to topologically sort a directed acyclic graph <em>G</em> = (<em>V</em>, <em>E</em>) is to repeatedly find a vertex of in-degree 0, output it, and remove it and all of its outgoing edges from the graph. Explain how to implement this idea so that it runs in time <em>O</em>(<em>V</em> + <em>E</em>). What happens to this algorithm if <em>G</em> has cycles?

[Solution](clrs-sup-3-s-20-4-5.md#b0) · [Manual](clrs-sup-2-s-20-4-5.md#b0)
