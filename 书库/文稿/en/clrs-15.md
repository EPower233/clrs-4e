# 15 Greedy Algorithms

Source pages 552–553 · [中文](../zh/clrs-15.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-15-1.md#b0) · [Manual](clrs-sup-2-l-15-1.md#b0) · [Lecture notes导言](clrs-sup-1-l-15-0.md#b0) · [Manual导言](clrs-sup-2-l-15-0.md#b0)

参校 · 中文第 3 版 · 第16章 贪心算法 · 第 251 页

<a id="b0"></a>

Algorithms for optimization problems typically go through a sequence of steps, with a set of choices at each step. For many optimization problems, using dynamic programming to determine the best choices is overkill, and simpler, more efficient algorithms will do. A <strong><em>greedy algorithm</em></strong> always makes the choice that looks best at the moment. That is, it makes a locally optimal choice in the hope that this choice leads to a globally optimal solution. This chapter explores optimization problems for which greedy algorithms provide optimal solutions. Before reading this chapter, you should read about dynamic programming in [Chapter 14](clrs-14.md), particularly [Section 14.3](clrs-14-3.md).

<a id="b1"></a>

Greedy algorithms do not always yield optimal solutions, but for many problems they do. We first examine, in [Section 15.1](clrs-15-1.md), a simple but nontrivial problem, the activity-selection problem, for which a greedy algorithm efficiently computes an optimal solution. We’ll arrive at the greedy algorithm by first considering a dynamic-programming approach and then showing that an optimal solution can result from always making greedy choices. [Section 15.2](clrs-15-2.md) reviews the basic elements of the greedy approach, giving a direct approach for proving greedy algorithms correct. [Section 15.3](clrs-15-3.md) presents an important application of greedy techniques: designing data-compression (Huffman) codes. Finally, [Section 15.4](clrs-15-4.md) shows that in order to decide which blocks to replace when a miss occurs in a cache, the “furthest-in-future” strategy is optimal if the sequence of block accesses is known in advance.

<a id="b2"></a>

The greedy method is quite powerful and works well for a wide range of problems. Later chapters will present many algorithms that you can view as applications of the greedy method, including minimum-spanning-tree algorithms ([Chapter 21](clrs-21.md)), Dijkstra’s algorithm for shortest paths from a single source ([Section 22.3](clrs-22-3.md)), and a greedy set-covering heuristic ([Section 35.3](clrs-35-3.md)). Minimum-spanning-tree algorithms furnish a classic example of the greedy method. Although you can read this chapter and [Chapter 21](clrs-21.md) independently of each other, you might find it useful to read them together.
