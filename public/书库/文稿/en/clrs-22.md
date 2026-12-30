# 22 Single-Source Shortest Paths

Source pages 785–794 · [中文](../zh/clrs-22.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-22-1.md#b0) · [Manual](clrs-sup-2-l-22-1.md#b0)

参校 · 中文第 3 版 · 第24章 单源最短路径 · 第 388 页

<a id="b0"></a>

Suppose that you need to drive from Oceanside, New York, to Oceanside, California, by the shortest possible route. Your GPS contains information about the entire road network of the United States, including the road distance between each pair of adjacent intersections. How can your GPS determine this shortest route? One possible way is to enumerate all the routes from Oceanside, New York, to Oceanside, California, add up the distances on each route, and select the shortest. But even disallowing routes that contain cycles, your GPS would need to examine an enormous number of possibilities, most of which are simply not worth considering. For example, a route that passes through Miami, Florida, is a poor choice, because Miami is several hundred miles out of the way.

<a id="b1"></a>

This chapter and [Chapter 23](clrs-23.md) show how to solve such problems efficiently. The input to a <strong><em>shortest-paths problem</em></strong> is a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>), with a weight function <em>w</em> : <em>E</em> → ℝ mapping edges to real-valued weights. The <strong><em>weight</em></strong> <em>w</em>(<em>p</em>) of path <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 is the sum of the weights of its constituent edges:

<a id="b2"></a>

$$
w(p)=\sum_{i=1}^k w(v_{i-1},v_i)\,.
$$

<a id="b3"></a>

We define the <strong><em>shortest-path weight</em></strong> δ(<em>u</em>, <em>v</em>) from <em>u</em> to <em>v</em> by

<a id="b4"></a>

$$
\delta(u,v)=\begin{cases}\min\{w(p):u\overset{p}{\leadsto} v\}&\text{if there is a path from }u\text{ to }v\,,\\\infty&\text{otherwise}\,.\end{cases}
$$

<a id="b5"></a>

A <strong><em>shortest path</em></strong> from vertex <em>u</em> to vertex <em>v</em> is then defined as any path <em>p</em> with weight <em>w</em>(<em>p</em>) = δ(<em>u</em>, <em>v</em>).

<a id="b6"></a>

In the example of going from Oceanside, New York, to Oceanside, California, your GPS models the road network as a graph: vertices represent intersections, edges represent road segments between intersections, and edge weights represent road distances. The goal is to find a shortest path from a given intersection in Oceanside, New York (say, Brower Avenue and Skillman Avenue) to a given intersection in Oceanside, California (say, Topeka Street and South Horne Street).

<a id="b7"></a>

Edge weights can represent metrics other than distances, such as time, cost, penalties, loss, or any other quantity that accumulates linearly along a path and that you want to minimize.

<a id="b8"></a>

The breadth-first-search algorithm from [Section 20.2](clrs-20-2.md) is a shortest-paths algorithm that works on unweighted graphs, that is, graphs in which each edge has unit weight. Because many of the concepts from breadth-first search arise in the study of shortest paths in weighted graphs, you might want to review [Section 20.2](clrs-20-2.md) before proceeding.

<a id="b9"></a>

### Variants

<a id="b10"></a>

This chapter focuses on the <strong><em>single-source shortest-paths problem</em></strong>: given a graph <em>G</em> = (<em>V</em>, <em>E</em>), find a shortest path from a given <strong><em>source vertex</em></strong> <em>s</em> ∈ <em>V</em> to every vertex <em>v</em> ∈ <em>V</em>. The algorithm for the single-source problem can solve many other problems, including the following variants.

<a id="b11"></a>

<strong>Single-destination shortest-paths problem:</strong> Find a shortest path to a given <strong><em>destination vertex</em></strong> <em>t</em> from each vertex <em>v</em>. By reversing the direction of each edge in the graph, you can reduce this problem to a single-source problem.

<a id="b12"></a>

<strong>Single-pair shortest-path problem:</strong> Find a shortest path from <em>u</em> to <em>v</em> for given vertices <em>u</em> and <em>v</em>. If you solve the single-source problem with source vertex <em>u</em>, you solve this problem also. Moreover, all known algorithms for this problem have the same worst-case asymptotic running time as the best single-source algorithms.

<a id="b13"></a>

<strong>All-pairs shortest-paths problem:</strong> Find a shortest path from <em>u</em> to <em>v</em> for every pair of vertices <em>u</em> and <em>v</em>. Although you can solve this problem by running a single-source algorithm once from each vertex, you often can solve it faster. Additionally, its structure is interesting in its own right. [Chapter 23](clrs-23.md) addresses the all-pairs problem in detail.

<a id="b14"></a>

### Optimal substructure of a shortest path

<a id="b15"></a>

Shortest-paths algorithms typically rely on the property that a shortest path between two vertices contains other shortest paths within it. (The Edmonds-Karp maximum-flow algorithm in [Chapter 24](clrs-24.md) also relies on this property.) Recall that optimal substructure is one of the key indicators that dynamic programming ([Chapter 14](clrs-14.md)) and the greedy method ([Chapter 15](clrs-15.md)) might apply. Dijkstra’s algorithm, which we shall see in [Section 22.3](clrs-22-3.md), is a greedy algorithm, and the Floyd-Warshall algorithm, which finds a shortest path between every pair of vertices (see [Section 23.2](clrs-23-2.md)), is a dynamic-programming algorithm. The following lemma states the optimal-substructure property of shortest paths more precisely.

<a id="b16"></a>

> <strong><em>Lemma 22.1 (Subpaths of shortest paths are shortest paths)</em></strong>

<a id="b17"></a>

Given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ let <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 be a shortest path from vertex <em>v</em><sub>0</sub> to vertex <em>v</em><sub><em>k</em></sub> and, for any <em>i</em> and <em>j</em> such that 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>k</em>, let <em>p</em><sub><em>ij</em></sub> = 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 be the subpath of <em>p</em> from vertex <em>v</em><sub><em>i</em></sub> to vertex <em>v</em><sub><em>j</em></sub>. Then, <em>p</em><sub><em>ij</em></sub> is a shortest path from <em>v</em><sub><em>i</em></sub> to <em>v</em><sub><em>j</em></sub>.

<a id="b18"></a>

<strong><em>Proof</em></strong> Decompose path <em>p</em> into $v_0\overset{p_{0i}}{\leadsto}v_i\overset{p_{ij}}{\leadsto}v_j\overset{p_{jk}}{\leadsto}v_k$, so that <em>w</em>(<em>p</em>) = <em>w</em>(<em>p</em><sub>0<em>i</em></sub>) + <em>w</em>(<em>p</em><sub><em>ij</em></sub>) + <em>w</em>(<em>p</em><sub><em>jk</em></sub>). Now, assume that there is a path p′<sub>ij</sub> from <em>v</em><sub><em>i</em></sub> to <em>v</em><sub><em>j</em></sub> with weight w(p′<sub>ij</sub>) &lt; w(p<sub>ij</sub>). Then, $v_0\overset{p_{0i}}{\leadsto}v_i\overset{p'_{ij}}{\leadsto}v_j\overset{p_{jk}}{\leadsto}v_k$ is a path from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub> whose weight w(p<sub>0i</sub>) + w(p′<sub>ij</sub>) + w(p<sub>jk</sub>) is less than <em>w</em>(<em>p</em>), which contradicts the assumption that <em>p</em> is a shortest path from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub>. ▪

<a id="b19"></a>

### Negative-weight edges

<a id="b20"></a>

Some instances of the single-source shortest-paths problem may include edges whose weights are negative. If the graph <em>G</em> = (<em>V</em>, <em>E</em>) contains no negative-weight cycles reachable from the source <em>s</em>, then for all <em>v</em> ∈ <em>V</em>, the shortest-path weight δ(<em>s</em>, <em>v</em>) remains well defined, even if it has a negative value. If the graph contains a negative-weight cycle reachable from <em>s</em>, however, shortest-path weights are not well defined. No path from <em>s</em> to a vertex on the cycle can be a shortest path—you can always find a path with lower weight by following the proposed “shortest” path and then traversing the negative-weight cycle. If there is a negative-weight cycle on some path from <em>s</em> to <em>v</em>, we define δ(<em>s</em>, <em>v</em>) = −∞.

<a id="b21"></a>

[Figure 22.1](clrs-22.md#b22) illustrates the effect of negative weights and negative-weight cycles on shortest-path weights. Because there is only one path from <em>s</em> to <em>a</em> (the path 〈<em>s</em>, <em>a</em>〉), we have δ(<em>s</em>, <em>a</em>) = <em>w</em>(<em>s</em>, <em>a</em>) = 3. Similarly, there is only one path from <em>s</em> to <em>b</em>, and so δ(<em>s</em>, <em>b</em>) = <em>w</em>(<em>s</em>, <em>a</em>) + <em>w</em>(<em>a</em>, <em>b</em>) = 3 + (−4) = −1. There are infinitely many paths from <em>s</em> to <em>c</em>: 〈<em>s</em>, <em>c</em>〉, 〈<em>s</em>, <em>c</em>, <em>d</em>, <em>c</em>〉, 〈<em>s</em>, <em>c</em>, <em>d</em>, <em>c</em>, <em>d</em>, <em>c</em>〉, and so on. Because the cycle 〈<em>c</em>, <em>d</em>, <em>c</em>〉 has weight 6 + (−3) = 3 &gt; 0, the shortest path from <em>s</em> to <em>c</em> is 〈<em>s</em>, <em>c</em>〉, with weight δ(<em>s</em>, <em>c</em>) = <em>w</em>(<em>s</em>, <em>c</em>) = 5, and the shortest path from <em>s</em> to <em>d</em> is 〈<em>s</em>, <em>c</em>, <em>d</em>〉, with weight δ(<em>s</em>, <em>d</em>) = <em>w</em>(<em>s</em>, <em>c</em>) + <em>w</em>(<em>c</em>, <em>d</em>) = 11. Analogously, there are infinitely many paths from <em>s</em> to <em>e</em>: 〈<em>s</em>, <em>e</em>〉, 〈<em>s</em>, <em>e</em>, <em>f</em>, <em>e</em>〉, 〈<em>s</em>, <em>e</em>, <em>f</em>, <em>e</em>, <em>f</em>, <em>e</em>〉, and so on. Because the cycle 〈<em>e</em>, <em>f</em>, <em>e</em>〉 has weight 3 + (−6) = −3 &lt; 0, however, there is no shortest path from <em>s</em> to <em>e</em>. By traversing the negative-weight cycle 〈<em>e</em>, <em>f</em>, <em>e</em>〉 arbitrarily many times, you can find paths from <em>s</em> to <em>e</em> with arbitrarily large negative weights, and so δ(<em>s</em>, <em>e</em>) = −∞. Similarly, δ(<em>s</em>, <em>f</em>) = −∞. Because <em>g</em> is reachable from <em>f</em>, you can also find paths with arbitrarily large negative weights from <em>s</em> to <em>g</em>, and so δ(<em>s</em>, <em>g</em>) = −∞. Vertices <em>h</em>, <em>i</em>, and <em>j</em> also form a negative-weight cycle. They are not reachable from <em>s</em>, however, and so δ(<em>s</em>, <em>h</em>) = δ(<em>s</em>, <em>i</em>) = δ(<em>s</em>, <em>j</em>) = ∞.

<a id="b22"></a>

![Figure 22.1 Negative edge weights in a directed graph. The shortest-path weight from so…](../../assets/credA/i12277.svg)

<a id="b23"></a>

<strong>[Figure 22.1](clrs-22.md#b22)</strong> Negative edge weights in a directed graph. The shortest-path weight from source <em>s</em> appears within each vertex. Because vertices <em>e</em> and <em>f</em> form a negative-weight cycle reachable from <em>s</em>, they have shortest-path weights of −∞. Because vertex <em>g</em> is reachable from a vertex whose shortest-path weight is −∞, it, too, has a shortest-path weight of −∞. Vertices such as <em>h</em>, <em>i</em>, and <em>j</em> are not reachable from <em>s</em>, and so their shortest-path weights are ∞, even though they lie on a negative-weight cycle.

<a id="b24"></a>

Some shortest-paths algorithms, such as Dijkstra’s algorithm, assume that all edge weights in the input graph are nonnegative, as in a road network. Others, such as the Bellman-Ford algorithm, allow negative-weight edges in the input graph and produce a correct answer as long as no negative-weight cycles are reachable from the source. Typically, if there is such a negative-weight cycle, the algorithm can detect and report its existence.

<a id="b25"></a>

### Cycles

<a id="b26"></a>

Can a shortest path contain a cycle? As we have just seen, it cannot contain a negative-weight cycle. Nor can it contain a positive-weight cycle, since removing the cycle from the path produces a path with the same source and destination vertices and a lower path weight. That is, if <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 is a path and <em>c</em> = 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 is a positive-weight cycle on this path (so that <em>v</em><sub><em>i</em></sub> = <em>v</em><sub><em>j</em></sub> and <em>w</em>(<em>c</em>) &gt; 0), then the path <em>p</em>′ = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em>+1</sub>, <em>v</em><sub><em>j</em>+2</sub>, … , <em>v</em><sub><em>k</em></sub>〉 has weight <em>w</em>(<em>p</em>′) = <em>w</em>(<em>p</em>) − <em>w</em>(<em>c</em>) &lt; <em>w</em>(<em>p</em>), and so <em>p</em> cannot be a shortest path from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub>.

<a id="b27"></a>

That leaves only 0-weight cycles. You can remove a 0-weight cycle from any path to produce another path whose weight is the same. Thus, if there is a shortest path from a source vertex <em>s</em> to a destination vertex <em>v</em> that contains a 0-weight cycle, then there is another shortest path from <em>s</em> to <em>v</em> without this cycle. As long as a shortest path has 0-weight cycles, you can repeatedly remove these cycles from the path until you have a shortest path that is cycle-free. Therefore, without loss of generality, assume that shortest paths have no cycles, that is, they are simple paths. Since any acyclic path in a graph <em>G</em> = (<em>V</em>, <em>E</em>) contains at most |<em>V</em>| distinct vertices, it also contains at most |<em>V</em>| − 1 edges. Assume, therefore, that any shortest path contains at most |<em>V</em>| − 1 edges.

<a id="b28"></a>

### Representing shortest paths

<a id="b29"></a>

It is usually not enough to compute only shortest-path weights. Most applications of shortest paths need to know the vertices on shortest paths as well. For example, if your GPS told you the distance to your destination but not how to get there, it would not be terribly useful. We represent shortest paths similarly to how we represented breadth-first trees in [Section 20.2](clrs-20-2.md). Given a graph <em>G</em> = (<em>V</em>, <em>E</em>), maintain for each vertex <em>v</em> ∈ <em>V</em> a <strong><em>predecessor</em></strong> <em>v</em>.π that is either another vertex or NIL. The shortest-paths algorithms in this chapter set the π attributes so that the chain of predecessors originating at a vertex <em>v</em> runs backward along a shortest path from <em>s</em> to <em>v</em>. Thus, given a vertex <em>v</em> for which <em>v</em>.π ≠ NIL, the procedure PRINT-PATH(<em>G</em>, <em>s</em>, <em>v</em>) from [Section 20.2](clrs-20-2.md) prints a shortest path from <em>s</em> to <em>v</em>.

<a id="b30"></a>

In the midst of executing a shortest-paths algorithm, however, the π values might not indicate shortest paths. The <strong><em>predecessor subgraph</em></strong> <em>G</em><sub>π</sub> = (<em>V</em><sub>π</sub>, <em>E</em><sub>π</sub>) induced by the π values is defined the same for single-source shortest paths as for breadth-first search in equations (20.2) and (20.3) on page 561:

<a id="b31"></a>

$$
V_{\pi } = \{ v \in  V : v.\pi  \ne  \mathrm{NIL}\}  ∪ \{ s\} ,\allowbreak
$$

<a id="b32"></a>

$$
E_{\pi } = \{ (v.\pi ,\allowbreak  v) \in  E : v \in  V_{\pi } - \{ s\} \} .
$$

<a id="b33"></a>

We’ll prove that the π values produced by the algorithms in this chapter have the property that at termination <em>G</em><sub>π</sub> is a “shortest-paths tree”—informally, a rooted tree containing a shortest path from the source <em>s</em> to every vertex that is reachable from s. A shortest-paths tree is like the breadth-first tree from [Section 20.2](clrs-20-2.md), but it contains shortest paths from the source defined in terms of edge weights instead of numbers of edges. To be precise, let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ, and assume that <em>G</em> contains no negative-weight cycles reachable from the source vertex <em>s</em> ∈ <em>V</em>, so that shortest paths are well defined. A <strong><em>shortest-paths tree</em></strong> rooted at <em>s</em> is a directed subgraph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where <em>V</em>′ ⊆ <em>V</em> and <em>E</em>′ ⊆ <em>E</em>, such that

<a id="b34"></a>

1\. <em>V</em>′ is the set of vertices reachable from <em>s</em> in <em>G</em>,

<a id="b35"></a>

2\. <em>G</em>′ forms a rooted tree with root <em>s</em>, and

<a id="b36"></a>

3\. for all <em>v</em> ∈ <em>V</em>′, the unique simple path from <em>s</em> to <em>v</em> in <em>G</em>′ is a shortest path from <em>s</em> to <em>v</em> in <em>G</em>.

<a id="b37"></a>

![Figure 22.2 (a) A weighted, directed graph with shortest-path weights from source s. (b…](../../assets/credC2/fig-22-2.svg)

<a id="b38"></a>

<strong>[Figure 22.2](clrs-22.md#b37) (a)</strong> A weighted, directed graph with shortest-path weights from source <em>s</em>. <strong>(b)</strong> The blue edges form a shortest-paths tree rooted at the source <em>s</em>. <strong>(c)</strong> Another shortest-paths tree with the same root.

<a id="b39"></a>

Shortest paths are not necessarily unique, and neither are shortest-paths trees. For example, [Figure 22.2](clrs-22.md#b37) shows a weighted, directed graph and two shortest-paths trees with the same root.

<a id="b40"></a>

### Relaxation

<a id="b41"></a>

The algorithms in this chapter use the technique of <strong><em>relaxation</em></strong>. For each vertex <em>v</em> ∈ <em>V</em>, the single-source shortest paths algorithms maintain an attribute <em>v</em><em>.</em><em>d</em>, which is an upper bound on the weight of a shortest path from source <em>s</em> to <em>v</em>. We call <em>v</em><em>.</em><em>d</em> a <strong><em>shortest-path estimate</em></strong>. To initialize the shortest-path estimates and predecessors, call the Θ(<em>V</em>)-time procedure INITIALIZE-SINGLE-SOURCE. After initialization, we have <em>v</em>.π = NIL for all <em>v</em> ∈ <em>V</em>, <em>s</em><em>.</em><em>d</em> = 0 and <em>v</em><em>.</em><em>d</em> = ∞ for <em>v</em> ∈ <em>V</em> − {<em>s</em>}.

<a id="b42"></a>

```
INITIALIZE-SINGLE-SOURCE(G, s)
1  for each vertex v ∈ G.V
2      v.d = ∞
3      v.π = NIL
4  s.d = 0
```

<a id="b43"></a>

The process of <strong><em>relaxing</em></strong> an edge (<em>u</em>, <em>v</em>) consists of testing whether going through vertex <em>u</em> improves the shortest path to vertex <em>v</em> found so far and, if so, updating <em>v</em><em>.</em><em>d</em> and <em>v</em>.π. A relaxation step might decrease the value of the shortest-path estimate <em>v</em><em>.</em><em>d</em> and update <em>v</em>’s predecessor attribute <em>v</em>.π. The [RELAX](clrs-22.md#b46) procedure performs a relaxation step on edge (<em>u</em>, <em>v</em>) in <em>O</em>(1) time. [Figure 22.3](clrs-22.md#b44) shows two examples of relaxing an edge, one in which a shortest-path estimate decreases and one in which no estimate changes.

<a id="b44"></a>

![Figure 22.3 Relaxing an edge (u, v) with weight w(u, v) = 2. The shortest-path estimate…](../../assets/credC2/fig-22-3.svg)

<a id="b45"></a>

<strong>[Figure 22.3](clrs-22.md#b44)</strong> Relaxing an edge (<em>u</em>, <em>v</em>) with weight <em>w</em>(<em>u</em>, <em>v</em>) = 2. The shortest-path estimate of each vertex appears within the vertex. <strong>(a)</strong> Because <em>v</em><em>.</em><em>d</em> &gt; <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) prior to relaxation, the value of <em>v</em><em>.</em><em>d</em> decreases. <strong>(b)</strong> Since we have <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) before relaxing the edge, the relaxation step leaves <em>v</em><em>.</em><em>d</em> unchanged.

<a id="b46"></a>

```
RELAX(u, v, w)
1  if v.d > u.d + w(u, v)
2      v.d = u.d + w(u, v)
3      v.π = u
```

<a id="b47"></a>

Each algorithm in this chapter calls INITIALIZE-SINGLE-SOURCE and then repeatedly relaxes edges.[<sup>1</sup>](clrs-22-notes.md#b5) Moreover, relaxation is the only means by which shortest-path estimates and predecessors change. The algorithms in this chapter differ in how many times they relax each edge and the order in which they relax edges. Dijkstra’s algorithm and the shortest-paths algorithm for directed acyclic graphs relax each edge exactly once. The Bellman-Ford algorithm relaxes each edge |<em>V</em>| − 1 times.

<a id="b48"></a>

### Properties of shortest paths and relaxation

<a id="b49"></a>

To prove the algorithms in this chapter correct, we’ll appeal to several properties of shortest paths and relaxation. We state these properties here, and [Section 22.5](clrs-22-5.md) proves them formally. For your reference, each property stated here includes the appropriate lemma or corollary number from [Section 22.5](clrs-22-5.md). The latter five of these properties, which refer to shortest-path estimates or the predecessor subgraph, implicitly assume that the graph is initialized with a call to INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) and that the only way that shortest-path estimates and the predecessor subgraph change are by some sequence of relaxation steps.

<a id="b50"></a>

<strong>Triangle inequality</strong> ([Lemma 22.10](clrs-22-5.md#b3)) For any edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, we have δ(<em>s</em>, <em>v</em>) ≤ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>).

<a id="b51"></a>

<strong>Upper-bound property</strong> ([Lemma 22.11](clrs-22-5.md#b10)) We always have <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em>, and once <em>v</em><em>.</em><em>d</em> achieves the value δ(<em>s</em>, <em>v</em>), it never changes.

<a id="b52"></a>

<strong>No-path property</strong> ([Corollary 22.12](clrs-22-5.md#b18)) If there is no path from <em>s</em> to <em>v</em>, then we always have <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) = ∞.

<a id="b53"></a>

<strong>Convergence property</strong> ([Lemma 22.14](clrs-22-5.md#b24)) If <em>s</em> ⇝ <em>u</em> → <em>v</em> is a shortest path in <em>G</em> for some <em>u</em>, <em>v</em> ∈ <em>V</em>, and if <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) at any time prior to relaxing edge (<em>u</em>, <em>v</em>), then <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) at all times afterward.

<a id="b54"></a>

<strong>Path-relaxation property</strong> ([Lemma 22.15](clrs-22-5.md#b29)) If <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 is a shortest path from <em>s</em> = <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub>, and the edges of <em>p</em> are relaxed in the order (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>), then <em>v</em><sub><em>k</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>). This property holds regardless of any other relaxation steps that occur, even if they are intermixed with relaxations of the edges of <em>p</em>.

<a id="b55"></a>

<strong>Predecessor-subgraph property</strong> ([Lemma 22.17](clrs-22-5.md#b56)) Once <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>, the predecessor subgraph is a shortest-paths tree rooted at <em>s</em>.

<a id="b56"></a>

### Chapter outline

<a id="b57"></a>

[Section 22.1](clrs-22-1.md) presents the Bellman-Ford algorithm, which solves the single-source shortest-paths problem in the general case in which edges can have negative weight. The Bellman-Ford algorithm is remarkably simple, and it has the further benefit of detecting whether a negative-weight cycle is reachable from the source. [Section 22.2](clrs-22-2.md) gives a linear-time algorithm for computing shortest paths from a single source in a directed acyclic graph. [Section 22.3](clrs-22-3.md) covers Dijkstra’s algorithm, which has a lower running time than the Bellman-Ford algorithm but requires the edge weights to be nonnegative. [Section 22.4](clrs-22-4.md) shows how to use the Bellman-Ford algorithm to solve a special case of linear programming. Finally, [Section 22.5](clrs-22-5.md) proves the properties of shortest paths and relaxation stated above.

<a id="b58"></a>

This chapter does arithmetic with infinities, and so we need some conventions for when ∞ or −∞ appears in an arithmetic expression. We assume that for any real number <em>a</em> ≠ −∞, we have <em>a</em> + ∞ = ∞ + <em>a</em> = ∞. Also, to make our proofs hold in the presence of negative-weight cycles, we assume that for any real number <em>a</em> ≠ ∞, we have <em>a</em> + (−∞) = (−∞) + <em>a</em> = −∞.

<a id="b59"></a>

All algorithms in this chapter assume that the directed graph <em>G</em> is stored in the adjacency-list representation. Additionally, stored with each edge is its weight, so that as each algorithm traverses an adjacency list, it can find edge weights in <em>O</em>(1) time per edge.
