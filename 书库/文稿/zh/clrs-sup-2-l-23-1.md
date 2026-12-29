# 第 23 章 · 概述

原版第 578 页 · [English](../en/clrs-sup-2-l-23-1.md) · [目录](../目录.md)

[教材](clrs-23.md#b0)

<a id="b0"></a>

给定有向图 G = (V, E) 和权重函数 w: E → ℝ，|V | = n。假设顶点编号为 1, 2, …, n。

<a id="b1"></a>

目标：构造一个 n × n 的最短路径距离矩阵 D = (d<sub>ij</sub>)，使得对所有顶点 i 和 j 都有 d<sub>ij</sub> = δ(i, j)。

<a id="b2"></a>

可以从每个顶点出发各运行一次 `BELLMAN-FORD`：

<a id="b3"></a>

- O(V<sup>2</sup>E)，若图为稠密图（E = Θ(V<sup>2</sup>)），则为 O(V<sup>4</sup>)。

<a id="b4"></a>

如果没有负权边，可以从每个顶点出发各运行一次 Dijkstra 算法：

<a id="b5"></a>

- 使用二叉堆时为 O(VE lg V)，若为稠密图，则为 O(V<sup>3</sup> lg V)，

<a id="b6"></a>

- 使用斐波那契堆时为 O(V<sup>2</sup> lg V + VE)，若为稠密图，则为 O(V<sup>3</sup>)。

<a id="b7"></a>

我们将看到如何在各种情况下都用 O(V<sup>3</sup>) 时间解决问题，且无须复杂的数据结构。
