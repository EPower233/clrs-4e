# Chapter notes

原版第 760–761 页 · [中文](../zh/clrs-20-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Even [\[137\]](clrs-bibliography-101.md#b36) and Tarjan [\[429\]](clrs-bibliography-401.md#b28) are excellent references for graph algorithms.

<a id="b1"></a>

Breadth-first search was discovered by Moore [\[334\]](clrs-bibliography-301.md#b33) in the context of finding paths through mazes. Lee [\[280\]](clrs-bibliography-251.md#b29) independently discovered the same algorithm in the context of routing wires on circuit boards.

<a id="b2"></a>

Hopcroft and Tarjan [\[226\]](clrs-bibliography-201.md#b25) advocated the use of the adjacency-list representation over the adjacency-matrix representation for sparse graphs and were the first to recognize the algorithmic importance of depth-first search. Depth-first search has been widely used since the late 1950s, especially in artificial intelligence programs.

<a id="b3"></a>

Tarjan [\[426\]](clrs-bibliography-401.md#b25) gave a linear-time algorithm for finding strongly connected components. The algorithm for strongly connected components in [Section 20.5](clrs-20-5.md) is adapted from Aho, Hopcroft, and Ullman [\[6\]](clrs-bibliography.md#b5), who credit it to S. R. Kosaraju (unpublished) and Sharir [\[408\]](clrs-bibliography-401.md#b7). Dijkstra \[117, [Chapter 25](clrs-25.md)\] also developed an algorithm for strongly connected components that is based on contracting cycles. Subsequently, Gabow [\[163\]](clrs-bibliography-151.md#b12) rediscovered this algorithm. Knuth [\[259\]](clrs-bibliography-251.md#b8) was the first to give a linear-time algorithm for topological sorting.

<a id="b4"></a>

> [<sup>1</sup>](../../original/0.pdf#page=725) We distinguish between gray and black vertices to help us understand how breadth-first search operates. In fact, as [Exercise 20.2-3](clrs-20-2.md#b68) shows, we get the same result even if we do not distinguish between gray and black vertices.

<a id="b5"></a>

> [<sup>2</sup>](../../original/0.pdf#page=729) Chapters 22 and [23](../../original/0.pdf#page=838) generalize shortest paths to weighted graphs, in which every edge has a real-valued weight and the weight of a path is the sum of the weights of its constituent edges. The graphs considered in the present chapter are unweighted or, equivalently, all edges have unit weight.

<a id="b6"></a>

> [<sup>3</sup>](../../original/0.pdf#page=736) It may seem arbitrary that breadth-first search is limited to only one source whereas depth-first search may search from multiple sources. Although conceptually, breadth-first search could proceed from multiple sources and depth-first search could be limited to one source, our approach reflects how the results of these searches are typically used. Breadth-first search usually serves to find shortest-path distances and the associated predecessor subgraph from a given source. Depth-first search is often a subroutine in another algorithm, as we’ll see later in this chapter.
