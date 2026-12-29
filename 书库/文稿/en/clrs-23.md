# 23 All-Pairs Shortest Paths

Source pages 838–841 · [中文](../zh/clrs-23.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-23-1.md#b0) · [Manual](clrs-sup-2-l-23-1.md#b0)

参校 · 中文第 3 版 · 第25章 所有结点对的最短路径问题 · 第 413 页

<a id="b0"></a>

In this chapter, we turn to the problem of finding shortest paths between all pairs of vertices in a graph. A classic application of this problem occurs in computing a table of distances between all pairs of cities for a road atlas. Classic perhaps, but not a true application of finding shortest paths between <em>all</em> pairs of vertices. After all, a road map modeled as a graph has one vertex for <em>every</em> road intersection and one edge wherever a road connects intersections. A table of intercity distances in an atlas might include distances for 100 cities, but the United States has approximately 300,000 signal-controlled intersections[<sup>1</sup>](clrs-23-notes.md#b7) and many more uncontrolled intersections.

<a id="b1"></a>

A legitimate application of all-pairs shortest paths is to determine the <strong><em>diameter</em></strong> of a network: the longest of all shortest paths. If a directed graph models a communication network, with the weight of an edge indicating the time required for a message to traverse a communication link, then the diameter gives the longest possible transit time for a message in the network.

<a id="b2"></a>

As in [Chapter 22](clrs-22.md), the input is a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with a weight function <em>w</em> : <em>E</em> → ℝ that maps edges to real-valued weights. Now the goal is to find, for every pair of vertices <em>u, v</em> ∈ <em>V</em>, a shortest (least-weight) path from <em>u</em> to <em>v</em>, where the weight of a path is the sum of the weights of its constituent edges. For the all-pairs problem, the output typically takes a tabular form in which the entry in <em>u</em>’s row and <em>v</em>’s column is the weight of a shortest path from <em>u</em> to <em>v</em>.

<a id="b3"></a>

You can solve an all-pairs shortest-paths problem by running a single-source shortest-paths algorithm |<em>V</em>| times, once with each vertex as the source. If all edge weights are nonnegative, you can use Dijkstra’s algorithm. If you implement the min-priority queue with a linear array, the running time is <em>O</em>(<em>V</em><sup>3</sup> + <em>VE</em>) which is <em>O</em>(<em>V</em><sup>3</sup>). The binary min-heap implementation of the min-priority queue yields a running time of <em>O</em>(<em>V</em>(<em>V</em> + <em>E</em>) lg <em>V</em>). If |<em>E</em>| = Ω(<em>V</em>), the running time becomes <em>O</em>(<em>VE</em> lg <em>V</em>), which is faster than <em>O</em>(<em>V</em><sup>3</sup>) if the graph is sparse. Alternatively, you can implement the min-priority queue with a Fibonacci heap, yielding a running time of <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>).

<a id="b4"></a>

If the graph contains negative-weight edges, Dijkstra’s algorithm doesn’t work, but you can run the slower Bellman-Ford algorithm once from each vertex. The resulting running time is <em>O</em>(<em>V</em><sup>2</sup><em>E</em>), which on a dense graph is <em>O</em>(<em>V</em><sup>4</sup>). This chapter shows how to guarantee a much better asymptotic running time. It also investigates the relation of the all-pairs shortest-paths problem to matrix multiplication.

<a id="b5"></a>

Unlike the single-source algorithms, which assume an adjacency-list representation of the graph, most of the algorithms in this chapter represent the graph by an adjacency matrix. (Johnson’s algorithm for sparse graphs, in [Section 23.3](clrs-23-3.md), uses adjacency lists.) For convenience, we assume that the vertices are numbered 1, 2, … , |<em>V</em>|, so that the input is an <em>n</em> × <em>n</em> matrix <em>W</em> = (<em>w</em><sub><em>ij</em></sub>) representing the edge weights of an <em>n</em>-vertex directed graph <em>G</em> = (<em>V</em>, <em>E</em>), where

<a id="b6"></a>

$$
w_{ij}=\begin{cases}0&\text{if }i=j,\\\text{the weight of directed edge }(i,j)&\text{if }i\ne j\text{ and }(i,j)\in E,\\\infty&\text{if }i\ne j\text{ and }(i,j)\notin E.\end{cases}\tag{23.1}
$$

<a id="b7"></a>

The graph may contain negative-weight edges, but we assume for the time being that the input graph contains no negative-weight cycles.

<a id="b8"></a>

The tabular output of each of the all-pairs shortest-paths algorithms presented in this chapter is an <em>n</em> × <em>n</em> matrix. The (<em>i</em>, <em>j</em>) entry of the output matrix contains δ(<em>i</em>, <em>j), the shortest-path weight from vertex i</em> to vertex <em>j</em>, as in [Chapter 22](clrs-22.md).

<a id="b9"></a>

A full solution to the all-pairs shortest-paths problem includes not only the shortest-path weights but also a <strong><em>predecessor matrix</em></strong> Π = (π<sub><em>ij</em></sub>), where π<sub><em>ij</em></sub> is NIL if either <em>i</em> = <em>j</em> or there is no path from <em>i</em> to <em>j</em>, and otherwise π<sub><em>ij</em></sub> is the predecessor of <em>j</em> on some shortest path from <em>i</em>. Just as the predecessor subgraph <em>G</em><sub>π</sub> from [Chapter 22](clrs-22.md) is a shortest-paths tree for a given source vertex, the subgraph induced by the <em>i</em>th row of the Π matrix should be a shortest-paths tree with root <em>i</em>. For each vertex <em>i</em> ∈ <em>V</em>, the <strong><em>predecessor subgraph</em></strong> of <em>G</em> for <em>i</em> is <em>G</em><sub>π,<em>i</em></sub> = (<em>V</em><sub>π,<em>i</em></sub>, <em>E</em><sub>π,<em>i</em></sub>), where

<a id="b10"></a>

$$
V_{\pi ,\allowbreak i} = \{ j \in  V : \pi _{ij} \ne  \mathrm{NIL}\}  ∪ \{ i\} ,\allowbreak
$$



$$
E_{\pi ,\allowbreak i} = \{ (\pi _{ij},\allowbreak  j) : j \in  V_{\pi ,\allowbreak i} - \{ i\} \} .
$$

<a id="b11"></a>

If <em>G</em><sub>π,<em>i</em></sub> is a shortest-paths tree, then [PRINT-ALL-PAIRS-SHORTEST-PATH](clrs-23.md#b13), which is a modified version of the PRINT-PATH procedure from [Chapter 20](clrs-20.md), prints a shortest path from vertex <em>i</em> to vertex <em>j</em>.

<a id="b12"></a>

In order to highlight the essential features of the all-pairs algorithms in this chapter, we won’t cover how to compute predecessor matrices and their properties as extensively as we dealt with predecessor subgraphs in [Chapter 22](clrs-22.md). Some of the exercises cover the basics.

<a id="b13"></a>

```
PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)
1  if i == j
2      print i
3  elseif π_{ij} == NIL
4      print “no path from” i “to” j “exists”
5  else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_{ij})
6      print j
```

<a id="b14"></a>

### Chapter outline

<a id="b15"></a>

[Section 23.1](clrs-23-1.md) presents a dynamic-programming algorithm based on matrix multiplication to solve the all-pairs shortest-paths problem. The technique of “repeated squaring” yields a running time of Θ(<em>V</em><sup>3</sup> lg <em>V</em>). [Section 23.2](clrs-23-2.md) gives another dynamic-programming algorithm, the Floyd-Warshall algorithm, which runs in Θ(<em>V</em><sup>3</sup>) time. [Section 23.2](clrs-23-2.md) also covers the problem of finding the transitive closure of a directed graph, which is related to the all-pairs shortest-paths problem. Finally, [Section 23.3](clrs-23-3.md) presents Johnson’s algorithm, which solves the all-pairs shortest-paths problem in <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>) time and is a good choice for large, sparse graphs.

<a id="b16"></a>

Before proceeding, we need to establish some conventions for adjacency-matrix representations. First, we generally assume that the input graph <em>G</em> = (<em>V</em>, <em>E</em>) has <em>n</em> vertices, so that <em>n</em> = |<em>V</em>|. Second, we use the convention of denoting matrices by uppercase letters, such as <em>W</em>, <em>L</em>, or <em>D</em>, and their individual elements by subscripted lowercase letters, such as <em>w</em><sub><em>ij</em></sub>, <em>l</em><sub><em>ij</em></sub>, or <em>d</em><sub><em>ij</em></sub>. Finally, some matrices have parenthesized superscripts, as in L<sup>(r)</sup> = (l<sub>ij</sub><sup>(r)</sup>) or D<sup>(r)</sup> = (d<sub>ij</sub><sup>(r)</sup>), to indicate iterates.
