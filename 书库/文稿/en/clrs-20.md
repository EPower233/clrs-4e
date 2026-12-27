# 20 Elementary Graph Algorithms

原版第 718 页 · [中文](../zh/clrs-20.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第22章 基本的图算法](../../references/clrs.pdf#page=355)

<a id="b0"></a>

This chapter presents methods for representing a graph and for searching a graph. Searching a graph means systematically following the edges of the graph so as to visit the vertices of the graph. A graph-searching algorithm can discover much about the structure of a graph. Many algorithms begin by searching their input graph to obtain this structural information. Several other graph algorithms elaborate on basic graph searching. Techniques for searching a graph lie at the heart of the field of graph algorithms.

<a id="b1"></a>

[Section 20.1](clrs-20-1.md) discusses the two most common computational representations of graphs: as adjacency lists and as adjacency matrices. [Section 20.2](clrs-20-2.md) presents a simple graph-searching algorithm called breadth-first search and shows how to create a breadth-first tree. [Section 20.3](clrs-20-3.md) presents depth-first search and proves some standard results about the order in which depth-first search visits vertices. [Section 20.4](clrs-20-4.md) provides our first real application of depth-first search: topologically sorting a directed acyclic graph. A second application of depth-first search, finding the strongly connected components of a directed graph, is the topic of [Section 20.5](clrs-20-5.md).
