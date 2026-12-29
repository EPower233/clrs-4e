# 20.3 Depth-first search

Source pages 736–746 · [中文](../zh/clrs-20-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-20-3.md#b0) · [Manual](clrs-sup-2-l-20-3.md#b0)

参校 · 中文第 3 版 · 22.3 深度优先搜索 · 第 363 页

<a id="b0"></a>

As its name implies, depth-first search searches “deeper” in the graph whenever possible. Depth-first search explores edges out of the most recently discovered vertex <em>v</em> that still has unexplored edges leaving it. Once all of <em>v</em>’s edges have been explored, the search “backtracks” to explore edges leaving the vertex from which <em>v</em> was discovered. This process continues until all vertices that are reachable from the original source vertex have been discovered. If any undiscovered vertices remain, then depth-first search selects one of them as a new source, repeating the search from that source. The algorithm repeats this entire process until it has discovered every vertex.[<sup>3</sup>](clrs-20-notes.md#b6)

<a id="b1"></a>

As in breadth-first search, whenever depth-first search discovers a vertex <em>v</em> during a scan of the adjacency list of an already discovered vertex <em>u</em>, it records this event by setting <em>v</em>’s predecessor attribute <em>v</em>.<em>π</em> to <em>u</em>. Unlike breadth-first search, whose predecessor subgraph forms a tree, depth-first search produces a predecessor subgraph that might contain several trees, because the search may repeat from multiple sources. Therefore, we define the <strong><em>predecessor subgraph</em></strong> of a depth-first search slightly differently from that of a breadth-first search: it always includes all vertices, and it accounts for multiple sources. Specifically, for a depth-first search the predecessor subgraph is <em>G</em><sub><em>π</em></sub> = (<em>V</em>, <em>E</em><sub><em>π</em></sub>), where

<a id="b2"></a>

$$
E_\pi=\{(v.\pi,v):v\in V\ \text{and}\ v.\pi\ne\mathrm{NIL}\}\,.
$$

<a id="b3"></a>

The predecessor subgraph of a depth-first search forms a <strong><em>depth-first forest</em></strong> comprising several <strong><em>depth-first trees</em></strong>. The edges in <em>E</em><sub><em>π</em></sub> are <strong><em>tree edges</em></strong>.

<a id="b4"></a>

Like breadth-first search, depth-first search colors vertices during the search to indicate their state. Each vertex is initially white, is grayed when it is <strong><em>discovered</em></strong> in the search, and is blackened when it is <strong><em>finished</em></strong>, that is, when its adjacency list has been examined completely. This technique guarantees that each vertex ends up in exactly one depth-first tree, so that these trees are disjoint.

<a id="b5"></a>

Besides creating a depth-first forest, depth-first search also <strong><em>timestamps</em></strong> each vertex. Each vertex <em>v</em> has two timestamps: the first timestamp <em>v</em><em>.</em><em>d</em> records when <em>v</em> is first discovered (and grayed), and the second timestamp <em>v</em><em>.</em><em>f</em> records when the search finishes examining <em>v</em>’s adjacency list (and blackens <em>v</em>). These timestamps provide important information about the structure of the graph and are generally helpful in reasoning about the behavior of depth-first search.

<a id="b6"></a>

The procedure [DFS](clrs-20-3.md#b9) records when it discovers vertex <em>u</em> in the attribute <em>u</em><em>.</em><em>d</em> and when it finishes vertex <em>u</em> in the attribute <em>u</em><em>.</em><em>f</em>. These timestamps are integers between 1 and 2 |<em>V</em>|, since there is one discovery event and one finishing event for each of the |<em>V</em>| vertices. For every vertex <em>u</em>,

<a id="b7"></a>

$$
u.d < u.f.\tag{20.4}
$$

<a id="b8"></a>

Vertex <em>u</em> is WHITE before time <em>u</em><em>.</em><em>d</em>, GRAY between time <em>u</em><em>.</em><em>d</em> and time <em>u</em><em>.</em><em>f</em>, and BLACK thereafter. In the DFS procedure, the input graph <em>G</em> may be undirected or directed. The variable <em>time</em> is a global variable used for timestamping. [Figure 20.4](clrs-20-3.md#b14) illustrates the progress of DFS on the graph shown in [Figure 20.2](clrs-20-1.md#b3) (but with vertices labeled by letters rather than numbers).

<a id="b9"></a>

```
DFS(G)
1  for each vertex u ∈ G.V
2      u.color = WHITE
3      u.π = NIL
4  time = 0
5  for each vertex u ∈ G.V
6      if u.color == WHITE
7          DFS-VISIT(G, u)
```

<a id="b10"></a>

```
DFS-VISIT(G, u)
 1  time = time + 1   // white vertex u has just been discovered
 2  u.d = time
 3  u.color = GRAY
 4  for each vertex v in G.Adj[u]   // explore each edge (u, v)
 5      if v.color == WHITE
 6          v.π = u
 7          DFS-VISIT(G, v)
 8  time = time + 1
 9  u.f = time
10  u.color = BLACK   // blacken u; it is finished
```

<a id="b11"></a>

The DFS procedure works as follows. Lines 1–3 paint all vertices white and initialize their <em>π</em> attributes to NIL. Line 4 resets the global time counter. Lines 5–7 check each vertex in <em>V</em> in turn and, when a white vertex is found, visit it by calling DFS-VISIT. Upon every call of DFS-VISIT(<em>G</em>, <em>u</em>) in line 7, vertex <em>u</em> becomes the root of a new tree in the depth-first forest. When DFS returns, every vertex <em>u</em> has been assigned a <strong><em>discovery time</em></strong> <em>u</em><em>.</em><em>d</em> and a <strong><em>finish time</em></strong> <em>u</em><em>.</em><em>f</em>.

<a id="b12"></a>

In each call DFS-VISIT(<em>G</em>, <em>u</em>), vertex <em>u</em> is initially white. Lines 1–3 increment the global variable <em>time</em>, record the new value of <em>time</em> as the discovery time <em>u</em><em>.</em><em>d</em>, and paint <em>u</em> gray. Lines 4–7 examine each vertex <em>v</em> adjacent to <em>u</em> and recursively visit <em>v</em> if it is white. As line 4 considers each vertex <em>v</em> ∈ <em>Adj</em>\[<em>u</em>\], the depth-first search <strong><em>explores</em></strong> edge (<em>u</em>, <em>v</em>). Finally, after every edge leaving <em>u</em> has been explored, lines 8–10 increment <em>time</em>, record the finish time in <em>u</em><em>.</em><em>f</em>, and paint <em>u</em> black.

<a id="b13"></a>

The results of depth-first search may depend upon the order in which line 5 of DFS examines the vertices and upon the order in which line 4 of DFS-VISIT visits the neighbors of a vertex. These different visitation orders tend not to cause problems in practice, because many applications of depth-first search can use the result from any depth-first search.

<a id="b14"></a>

![Figure 20.4 The progress of the depth-first-search algorithm DFS on a directed graph. E…](../../assets/credB1/fig-20-4.svg)

<a id="b15"></a>

<strong>[Figure 20.4](clrs-20-3.md#b14)</strong> The progress of the depth-first-search algorithm DFS on a directed graph. Edges are classified as they are explored: tree edges are labeled T, back edges B, forward edges F, and cross edges <em>C</em>. Timestamps within vertices indicate discovery time/finish times. Tree edges are highlighted in blue. Orange highlights indicate vertices whose discovery or finish times change and edges that are explored in each step.

<a id="b16"></a>

What is the running time of DFS? The loops on lines 1–3 and lines 5–7 of DFS take Θ(<em>V</em>) time, exclusive of the time to execute the calls to DFS-VISIT. As we did for breadth-first search, we use aggregate analysis. The procedure DFS-VISIT is called exactly once for each vertex <em>v</em> ∈ <em>V</em>, since the vertex <em>u</em> on which DFS-VISIT is invoked must be white and the first thing DFS-VISIT does is paint vertex <em>u</em> gray. During an execution of DFS-VISIT(<em>G</em>, <em>v</em>), the loop in lines 4–7 executes |<em>Adj</em>\[<em>v</em>\]| times. Since Σ<sub><em>v</em>∈<em>V</em></sub> |<em>Adj</em>\[<em>v</em>\]| = Θ(<em>E</em>) and DFS-VISIT is called once per vertex, the total cost of executing lines 4–7 of DFS-VISIT is Θ(<em>V</em> + <em>E</em>). The running time of DFS is therefore Θ(<em>V</em> + <em>E</em>).

<a id="b17"></a>

### Properties of depth-first search

<a id="b18"></a>

Depth-first search yields valuable information about the structure of a graph. Perhaps the most basic property of depth-first search is that the predecessor subgraph <em>G</em><sub><em>π</em></sub> does indeed form a forest of trees, since the structure of the depth-first trees exactly mirrors the structure of recursive calls of DFS-VISIT. That is, <em>u</em> = <em>v</em>.<em>π</em> if and only if DFS-VISIT(<em>G</em>, <em>v</em>) was called during a search of <em>u</em>’s adjacency list. Additionally, vertex <em>v</em> is a descendant of vertex <em>u</em> in the depth-first forest if and only if <em>v</em> is discovered during the time in which <em>u</em> is gray.

<a id="b19"></a>

Another important property of depth-first search is that discovery and finish times have <strong><em>parenthesis structure</em></strong>. If the DFS-VISIT procedure were to print a left parenthesis “(<em>u</em>” when it discovers vertex <em>u</em> and to print a right parenthesis “<em>u</em>)” when it finishes <em>u</em>, then the printed expression would be well formed in the sense that the parentheses are properly nested. For example, the depth-first search of [Figure 20.5](clrs-20-3.md#b26)(a) corresponds to the parenthesization shown in [Figure 20.5](clrs-20-3.md#b26)(b). The following theorem provides another way to characterize the parenthesis structure.

<a id="b20"></a>

> <strong><em>Theorem 20.7 (Parenthesis theorem)</em></strong>

<a id="b21"></a>

In any depth-first search of a (directed or undirected) graph <em>G</em> = (<em>V</em>, <em>E</em>), for any two vertices <em>u</em> and <em>v</em>, exactly one of the following three conditions holds:

<a id="b22"></a>

- the intervals \[<em>u.d</em>, <em>u.f</em>\] and \[<em>v.d</em>, <em>v.f</em>\] are entirely disjoint, and neither <em>u</em> nor <em>v</em> is a descendant of the other in the depth-first forest,

<a id="b23"></a>

- the interval \[<em>u.d</em>, <em>u.f</em>\] is contained entirely within the interval \[<em>v.d</em>, <em>v.f</em>\], and <em>u</em> is a descendant of <em>v</em> in a depth-first tree, or

<a id="b24"></a>

- the interval \[<em>v.d</em>, <em>v.f</em>\] is contained entirely within the interval \[<em>u.d</em>, <em>u.f</em>\], and <em>v</em> is a descendant of <em>u</em> in a depth-first tree.

<a id="b25"></a>

<strong><em>Proof</em></strong> We begin with the case in which <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em>. We consider two subcases, according to whether <em>v</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>f</em>. The first subcase occurs when <em>v</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>f</em>, so that <em>v</em> was discovered while <em>u</em> was still gray, which implies that <em>v</em> is a descendant of <em>u</em>. Moreover, since <em>v</em> was discovered after <em>u</em>, all of its outgoing edges are explored, and <em>v</em> is finished, before the search returns to and finishes <em>u</em>. In this case, therefore, the interval \[<em>v.d</em>, <em>v.f</em>\] is entirely contained within the interval \[<em>u.d</em>, <em>u.f</em>\]. In the other subcase, <em>u</em><em>.</em><em>f</em> &lt; <em>v</em><em>.</em><em>d</em>, and by inequality (20.4), <em>u</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>f</em> &lt; <em>v</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>f</em>, and thus the intervals \[<em>u.d</em>, <em>u.f</em>\] and \[<em>v.d</em>, <em>v.f</em>\] are disjoint. Because the intervals are disjoint, neither vertex was discovered while the other was gray, and so neither vertex is a descendant of the other.

<a id="b26"></a>

![Figure 20.5 Properties of depth-first search. (a) The result of a depth-first search of…](../../assets/credB1/fig-20-5.svg)

<a id="b27"></a>

<strong>[Figure 20.5](clrs-20-3.md#b26)</strong> Properties of depth-first search. <strong>(a)</strong> The result of a depth-first search of a directed graph. Vertices are timestamped and edge types are indicated as in [Figure 20.4](clrs-20-3.md#b14). <strong>(b)</strong> Intervals for the discovery time and finish time of each vertex correspond to the parenthesization shown. Each rectangle spans the interval given by the discovery and finish times of the corresponding vertex. Only tree edges are shown. If two intervals overlap, then one is nested within the other, and the vertex corresponding to the smaller interval is a descendant of the vertex corresponding to the larger. <strong>(c)</strong> The graph of part (a) redrawn with all tree and forward edges going down within a depth-first tree and all back edges going up from a descendant to an ancestor.

<a id="b28"></a>

The case in which <em>v</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>d</em> is similar, with the roles of <em>u</em> and <em>v</em> reversed in the above argument. ▪

<a id="b29"></a>

> <strong><em>Corollary 20.8 (Nesting of descendants’ intervals)</em></strong>

<a id="b30"></a>

Vertex <em>v</em> is a proper descendant of vertex <em>u</em> in the depth-first forest for a (directed or undirected) graph <em>G</em> if and only if <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>f</em>.

<a id="b31"></a>

<strong><em>Proof</em></strong> Immediate from [Theorem 20.7](clrs-20-3.md#b20). ▪

<a id="b32"></a>

The next theorem gives another important characterization of when one vertex is a descendant of another in the depth-first forest.

<a id="b33"></a>

> <strong><em>Theorem 20.9 (White-path theorem)</em></strong>

<a id="b34"></a>

In a depth-first forest of a (directed or undirected) graph <em>G</em> = (<em>V</em>, <em>E</em>), vertex <em>v</em> is a descendant of vertex <em>u</em> if and only if at the time <em>u</em><em>.</em><em>d</em> that the search discovers <em>u</em>, there is a path from <em>u</em> to <em>v</em> consisting entirely of white vertices.

<a id="b35"></a>

<strong><em>Proof</em></strong> ⇒: If <em>v</em> = <em>u</em>, then the path from <em>u</em> to <em>v</em> contains just vertex <em>u</em>, which is still white when <em>u</em><em>.</em><em>d</em> receives a value. Now, suppose that <em>v</em> is a proper descendant of <em>u</em> in the depth-first forest. By [Corollary 20.8](clrs-20-3.md#b29), <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em>, and so <em>v</em> is white at time <em>u</em><em>.</em><em>d</em>. Since <em>v</em> can be any descendant of <em>u</em>, all vertices on the unique simple path from <em>u</em> to <em>v</em> in the depth-first forest are white at time <em>u</em><em>.</em><em>d</em>.

<a id="b36"></a>

⇐: Suppose that there is a path of white vertices from <em>u</em> to <em>v</em> at time <em>u</em><em>.</em><em>d</em>, but <em>v</em> does not become a descendant of <em>u</em> in the depth-first tree. Without loss of generality, assume that every vertex other than <em>v</em> along the path becomes a descendant of <em>u</em>. (Otherwise, let <em>v</em> be the closest vertex to <em>u</em> along the path that doesn’t become a descendant of <em>u</em>.) Let <em>w</em> be the predecessor of <em>v</em> in the path, so that <em>w</em> is a descendant of <em>u</em> (<em>w</em> and <em>u</em> may in fact be the same vertex). By [Corollary 20.8](clrs-20-3.md#b29), <em>w</em><em>.</em><em>f</em> ≤ <em>u</em><em>.</em><em>f</em>. Because <em>v</em> must be discovered after <em>u</em> is discovered, but before <em>w</em> is finished, <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em> &lt; <em>w</em><em>.</em><em>f</em> ≤ <em>u</em><em>.</em><em>f</em>. [Theorem 20.7](clrs-20-3.md#b20) then implies that the interval \[<em>v.d</em>, <em>v.f</em>\] is contained entirely within the interval \[<em>u.d</em>, <em>u.f</em>\]. By [Corollary 20.8](clrs-20-3.md#b29), <em>v</em> must after all be a descendant of <em>u</em>. ▪

<a id="b37"></a>

### Classification of edges

<a id="b38"></a>

You can obtain important information about a graph by classifying its edges during a depth-first search. For example, [Section 20.4](clrs-20-4.md) will show that a directed graph is acyclic if and only if a depth-first search yields no “back” edges ([Lemma 20.11](clrs-20-4.md#b6)).

<a id="b39"></a>

The depth-first forest <em>G</em><sub><em>π</em></sub> produced by a depth-first search on graph <em>G</em> can contain four types of edges: 1. <strong><em>Tree edges</em></strong> are edges in the depth-first forest <em>G</em><sub><em>π</em></sub>. Edge (<em>u</em>, <em>v</em>) is a tree edge if <em>v</em> was first discovered by exploring edge (<em>u</em>, <em>v</em>).

<a id="b40"></a>

2\. <strong><em>Back edges</em></strong> are those edges (<em>u</em>, <em>v</em>) connecting a vertex <em>u</em> to an ancestor <em>v</em> in a depth-first tree. We consider self-loops, which may occur in directed graphs, to be back edges.

<a id="b41"></a>

3\. <strong><em>Forward edges</em></strong> are those nontree edges (<em>u</em>, <em>v</em>) connecting a vertex <em>u</em> to a proper descendant <em>v</em> in a depth-first tree.

<a id="b42"></a>

4\. <strong><em>Cross edges</em></strong> are all other edges. They can go between vertices in the same depth-first tree, as long as one vertex is not an ancestor of the other, or they can go between vertices in different depth-first trees.

<a id="b43"></a>

In [Figures 20.4](clrs-20-3.md#b14) and [20.5](clrs-20-3.md#b26), edge labels indicate edge types. [Figure 20.5](clrs-20-3.md#b26)(c) also shows how to redraw the graph of [Figure 20.5](clrs-20-3.md#b26)(a) so that all tree and forward edges head downward in a depth-first tree and all back edges go up. You can redraw any graph in this fashion.

<a id="b44"></a>

The DFS algorithm has enough information to classify some edges as it encounters them. The key idea is that when an edge (<em>u</em>, <em>v</em>) is first explored, the color of vertex <em>v</em> says something about the edge:

<a id="b45"></a>

1\. WHITE indicates a tree edge,

<a id="b46"></a>

2\. GRAY indicates a back edge, and

<a id="b47"></a>

3\. BLACK indicates a forward or cross edge.

<a id="b48"></a>

The first case is immediate from the specification of the algorithm. For the second case, observe that the gray vertices always form a linear chain of descendants corresponding to the stack of active DFS-VISIT invocations. The number of gray vertices is 1 more than the depth in the depth-first forest of the vertex most recently discovered. Depth-first search always explores from the deepest gray vertex, so that an edge that reaches another gray vertex has reached an ancestor. The third case handles the remaining possibility. [Exercise 20.3-5](clrs-20-3.md#b62) asks you to show that such an edge (<em>u</em>, <em>v</em>) is a forward edge if <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em> and a cross edge if <em>u</em><em>.</em><em>d</em> &gt; <em>v</em><em>.</em><em>d</em>.

<a id="b49"></a>

According to the following theorem, forward and cross edges never occur in a depth-first search of an undirected graph.

<a id="b50"></a>

> <strong><em>Theorem 20.10</em></strong>

<a id="b51"></a>

In a depth-first search of an undirected graph <em>G</em>, every edge of <em>G</em> is either a tree edge or a back edge.

<a id="b52"></a>

<strong><em>Proof</em></strong> Let (<em>u</em>, <em>v</em>) be an arbitrary edge of <em>G</em>, and suppose without loss of generality that <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em>. Then, while <em>u</em> is gray, the search must discover and finish <em>v</em> before it finishes <em>u</em>, since <em>v</em> is on u’s adjacency list. If the first time that the search explores edge (<em>u</em>, <em>v</em>), it is in the direction from <em>u</em> to <em>v</em>, then <em>v</em> is undiscovered (white) until that time, for otherwise the search would have explored this edge already in the direction from <em>v</em> to <em>u</em>. Thus, (<em>u</em>, <em>v</em>) becomes a tree edge. If the search explores (<em>u</em>, <em>v</em>) first in the direction from <em>v</em> to <em>u</em>, then (<em>u</em>, <em>v</em>) is a back edge, since there must be a path of tree edges from <em>u</em> to <em>v</em>. ▪

<a id="b53"></a>

Since (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>) are really the same edge in an undirected graph, the proof of [Theorem 20.10](clrs-20-3.md#b50) says how to classify the edge. When searching from a vertex, which must be gray, if the adjacent vertex is white, then the edge is a tree edge. Otherwise, the edge is a back edge.

<a id="b54"></a>

The next two sections apply the above theorems about depth-first search.

<a id="b55"></a>

![20.6 · Directed graph for exercises](../../assets/art4/i11412-en.svg)

<a id="b56"></a>

<strong>[Figure 20.6](clrs-20-3.md#b55)</strong> A directed graph for use in [Exercises 20.3-2](clrs-20-3.md#b59) and [20.5-2](clrs-20-5.md#b31).

<a id="b57"></a>

### Exercises

<a id="b58"></a>

<strong>20.3-1</strong> Make a 3-by-3 chart with row and column labels WHITE, GRAY, and BLACK. In each cell (<em>i</em>, <em>j</em>), indicate whether, at any point during a depth-first search of a directed graph, there can be an edge from a vertex of color <em>i</em> to a vertex of color <em>j</em>. For each possible edge, indicate what edge types it can be. Make a second such chart for depth-first search of an undirected graph.

[Solution](clrs-sup-3-s-20-3-1.md#b0) · [Manual](clrs-sup-2-s-20-3-1.md#b0)

<a id="b59"></a>

<strong>20.3-2</strong> Show how depth-first search works on the graph of [Figure 20.6](clrs-20-3.md#b55). Assume that the <strong>for</strong> loop of lines 5–7 of the DFS procedure considers the vertices in alphabetical order, and assume that each adjacency list is ordered alphabetically. Show the discovery and finish times for each vertex, and show the classification of each edge.

[Solution](clrs-sup-3-s-20-3-2.md#b0) · [Manual](clrs-sup-2-s-20-3-2.md#b0)

<a id="b60"></a>

<strong>20.3-3</strong> Show the parenthesis structure of the depth-first search of [Figure 20.4](clrs-20-3.md#b14).

[Solution](clrs-sup-3-s-20-3-3.md#b0) · [Manual](clrs-sup-2-s-20-3-3.md#b0)

<a id="b61"></a>

<strong>20.3-4</strong> Show that using a single bit to store each vertex color suffices by arguing that the DFS procedure produces the same result if line 10 of DFS-VISIT is removed.

[Solution](clrs-sup-3-s-20-3-4.md#b0) · [Manual](clrs-sup-2-s-20-3-4.md#b0)

<a id="b62"></a>

<strong>20.3-5</strong> Show that in a directed graph, edge (<em>u</em>, <em>v</em>) is

[Solution](clrs-sup-3-s-20-3-5.md#b0) · [Manual](clrs-sup-2-s-20-3-5.md#b0)

<a id="b63"></a>

<strong><em>a.</em></strong> a tree edge or forward edge if and only if <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>f</em>,

<a id="b64"></a>

<strong><em>b.</em></strong> a back edge if and only if <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>f</em> ≤ <em>v</em><em>.</em><em>f</em>, and

<a id="b65"></a>

<strong><em>c.</em></strong> a cross edge if and only if <em>v</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>f</em> &lt; <em>u</em><em>.</em><em>d</em> &lt; <em>u</em><em>.</em><em>f</em>.

<a id="b66"></a>

<strong>20.3-6</strong> Rewrite the procedure DFS, using a stack to eliminate recursion.

[Solution](clrs-sup-3-s-20-3-6.md#b0) · [Manual](clrs-sup-2-s-20-3-6.md#b0)

<a id="b67"></a>

<strong>20.3-7</strong> Give a counterexample to the conjecture that if a directed graph <em>G</em> contains a path from <em>u</em> to <em>v</em>, and if <em>u</em><em>.</em><em>d</em> &lt; <em>v</em><em>.</em><em>d</em> in a depth-first search of <em>G</em>, then <em>v</em> is a descendant of <em>u</em> in the depth-first forest produced.

[Solution](clrs-sup-3-s-20-3-7.md#b0) · [Manual](clrs-sup-2-s-20-3-7.md#b0)

<a id="b68"></a>

<strong>20.3-8</strong> Give a counterexample to the conjecture that if a directed graph <em>G</em> contains a path from <em>u</em> to <em>v</em>, then any depth-first search must result in <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>f</em>.

[Solution](clrs-sup-3-s-20-3-8.md#b0) · [Manual](clrs-sup-2-s-20-3-8.md#b0)

<a id="b69"></a>

<strong>20.3-9</strong> Modify the pseudocode for depth-first search so that it prints out every edge in the directed graph <em>G</em>, together with its type. Show what modifications, if any, you need to make if <em>G</em> is undirected.

[Solution](clrs-sup-3-s-20-3-9.md#b0) · [Manual](clrs-sup-2-s-20-3-9.md#b0)

<a id="b70"></a>

<strong>20.3-10</strong> Explain how a vertex <em>u</em> of a directed graph can end up in a depth-first tree containing only <em>u</em>, even though <em>u</em> has both incoming and outgoing edges in <em>G</em>.

[Solution](clrs-sup-3-s-20-3-10.md#b0) · [Manual](clrs-sup-2-s-20-3-10.md#b0)

<a id="b71"></a>

<strong>20.3-11</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a connected, undirected graph. Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to compute a path in <em>G</em> that traverses each edge in <em>E</em> exactly once in each direction. Describe how you can find your way out of a maze if you are given a large supply of pennies.

[Solution](clrs-sup-3-s-20-3-11.md#b0) · [Manual](clrs-sup-2-s-20-3-11.md#b0)

<a id="b72"></a>

<strong>20.3-12</strong> Show how to use a depth-first search of an undirected graph <em>G</em> to identify the connected components of <em>G</em>, so that the depth-first forest contains as many trees as <em>G</em> has connected components. More precisely, show how to modify depth-first search so that it assigns to each vertex <em>v</em> an integer label <em>v</em><em>.</em><em>cc</em> between 1 and <em>k</em>, where <em>k</em> is the number of connected components of <em>G</em>, such that <em>u</em><em>.</em><em>cc</em> = <em>v</em><em>.</em><em>cc</em> if and only if <em>u</em> and <em>v</em> belong to the same connected component.

[Solution](clrs-sup-3-s-20-3-12.md#b0) · [Manual](clrs-sup-2-s-20-3-12.md#b0)

<a id="b73"></a>

<strong>★ 20.3-13</strong> A directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is <strong><em>singly connected</em></strong> if <em>u</em> ⇝ <em>v</em> implies that <em>G</em> contains at most one simple path from <em>u</em> to <em>v</em> for all vertices <em>u</em>, <em>v</em> ∈ <em>V</em>. Give an efficient algorithm to determine whether a directed graph is singly connected.

[Solution](clrs-sup-3-s-20-3-13.md#b0) · [Manual](clrs-sup-2-s-20-3-13.md#b0)
