# 练习 20.4-4 解答

原版第 515 页 · [English](../en/clrs-sup-2-s-20-4-4.md) · [目录](../目录.md)

[原题](clrs-20-4.md#b21)

<a id="b0"></a>

这个猜想不成立。对于下图，从顶点 u 开始执行深度优先搜索，得到左侧的结果，其下方给出了拓扑排序后的图。只有一条“坏”边，即 (w, u)。若改从顶点 v 开始执行深度优先搜索，则得到右侧的结果，有两条“坏”边，即 (u, v) 和 (u, w)。因此，`TOPOLOGICAL-SORT` 过程未必能使“坏”边的数量最少。

<a id="b1"></a>

![Diagram from Solution to Exercise 20.4-4](../../assets/supfig/c180.svg)
