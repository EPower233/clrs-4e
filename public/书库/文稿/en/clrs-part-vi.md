# Introduction

Source pages 716–717 · [中文](../zh/clrs-part-vi.md) · [目录](../目录.md)

<a id="b0"></a>

Graph problems pervade computer science, and algorithms for working with them are fundamental to the field. Hundreds of interesting computational problems are couched in terms of graphs. This part touches on a few of the more significant ones.

<a id="b1"></a>

[Chapter 20](clrs-20.md) shows how to represent a graph in a computer and then discusses algorithms based on searching a graph using either breadth-first search or depth-first search. The chapter gives two applications of depth-first search: topologically sorting a directed acyclic graph and decomposing a directed graph into its strongly connected components.

<a id="b2"></a>

[Chapter 21](clrs-21.md) describes how to compute a minimum-weight spanning tree of a graph: the least-weight way of connecting all of the vertices together when each edge has an associated weight. The algorithms for computing minimum spanning trees serve as good examples of greedy algorithms (see [Chapter 15](clrs-15.md)).

<a id="b3"></a>

Chapters 22 and 23 consider how to compute shortest paths between vertices when each edge has an associated length or “weight.” [Chapter 22](clrs-22.md) shows how to find shortest paths from a given source vertex to all other vertices, and [Chapter 23](clrs-23.md) examines methods to compute shortest paths between every pair of vertices.

<a id="b4"></a>

[Chapter 24](clrs-24.md) shows how to compute a maximum flow of material in a flow network, which is a directed graph having a specified source vertex of material, a specified sink vertex, and specified capacities for the amount of material that can traverse each directed edge. This general problem arises in many forms, and a good algorithm for computing maximum flows can help solve a variety of related problems efficiently.

<a id="b5"></a>

Finally, [Chapter 25](clrs-25.md) explores matchings in bipartite graphs: methods for pairing up vertices that are partitioned into two sets by selecting edges that go between the sets. Bipartite-matching problems model several situations that arise in the real world. The chapter examines how to find a matching of maximum cardinality; the “stable-marriage problem,” which has the highly practical application of matching medical residents to hospitals; and assignment problems, which maximize the total weight of a bipartite matching.

<a id="b6"></a>

When we characterize the running time of a graph algorithm on a given graph <em>G</em> = (<em>V</em>, <em>E</em>), we usually measure the size of the input in terms of the number of vertices |<em>V</em>| and the number of edges |<em>E</em>| of the graph. That is, we denote the size of the input with two parameters, not just one. We adopt a common notational convention for these parameters. Inside asymptotic notation (such as <em>O</em>-notation or <em>Θ</em>-notation), and <em>only</em> inside such notation, the symbol <em>V</em> denotes |<em>V</em> | and the symbol <em>E</em> denotes |<em>E</em>|. For example, we might say, “the algorithm runs in <em>O</em>(<em>VE</em>) time,” meaning that the algorithm runs in <em>O</em>(|<em>V</em>| |<em>E</em>|) time. This convention makes the running-time formulas easier to read, without risk of ambiguity.

<a id="b7"></a>

Another convention we adopt appears in pseudocode. We denote the vertex set of a graph <em>G</em> by <em>G</em>.<em>V</em> and its edge set by <em>G</em>.<em>E</em>. That is, the pseudocode views vertex and edge sets as attributes of a graph.
