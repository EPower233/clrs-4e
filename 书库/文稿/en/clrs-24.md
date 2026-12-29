# 24 Maximum Flow

Source pages 869–870 · [中文](../zh/clrs-24.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-24-1.md#b0) · [Manual](clrs-sup-2-l-24-1.md#b0)

参校 · 中文第 3 版 · 第26章 最大流 · 第 428 页

<a id="b0"></a>

Just as you can model a road map as a directed graph in order to find the shortest path from one point to another, you can also interpret a directed graph as a “flow network” and use it to answer questions about material flows. Imagine a material coursing through a system from a source, where the material is produced, to a sink, where it is consumed. The source produces the material at some steady rate, and the sink consumes the material at the same rate. The “flow” of the material at any point in the system is intuitively the rate at which the material moves. Flow networks can model many problems, including liquids flowing through pipes, parts through assembly lines, current through electrical networks, and information through communication networks.

<a id="b1"></a>

You can think of each directed edge in a flow network as a conduit for the material. Each conduit has a stated capacity, given as a maximum rate at which the material can flow through the conduit, such as 200 gallons of liquid per hour through a pipe or 20 amperes of electrical current through a wire. Vertices are conduit junctions, and other than the source and sink, material flows through the vertices without collecting in them. In other words, the rate at which material enters a vertex must equal the rate at which it leaves the vertex. We call this property “flow conservation,” and it is equivalent to Kirchhoff’s current law when the material is electrical current.

<a id="b2"></a>

The goal of the maximum-flow problem is to compute the greatest rate for shipping material from the source to the sink without violating any capacity constraints. It is one of the simplest problems concerning flow networks and, as we shall see in this chapter, this problem can be solved by efficient algorithms. Moreover, other network-flow problems are solvable by adapting the basic techniques used in maximum-flow algorithms.

<a id="b3"></a>

This chapter presents two general methods for solving the maximum-flow problem. [Section 24.1](clrs-24-1.md) formalizes the notions of flow networks and flows, formally defining the maximum-flow problem. [Section 24.2](clrs-24-2.md) describes the classical method of Ford and Fulkerson for finding maximum flows. We finish up with a simple application of this method, finding a maximum matching in an undirected bipartite graph, in [Section 24.3](clrs-24-3.md). ([Section 25.1](clrs-25-1.md) will give a more efficient algorithm that is specifically designed to find a maximum matching in a bipartite graph.)
