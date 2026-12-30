# 练习 21.2-6 解答

原版第 310 页 · [English](../en/clrs-sup-3-s-21-2-6.md) · [目录](../目录.md)

[原题](clrs-21-2.md#b34)

<a id="b0"></a>

该算法不正确。考虑下图：

<a id="b1"></a>

![Diagram from Solution to Exercise 21.2-6](../../assets/supfig/c184.svg)

<a id="b2"></a>

令 V<sub>1</sub> = {u, v}、V<sub>2</sub> = {x, y}。V<sub>1</sub> 和 V<sub>2</sub> 的最小生成树的权重分别为 1 和 2。横跨该割的权重最小的边的权重为 1，因此生成树 {(u, v), (x, y), (u, x)} 的总权重为 4。但生成树 {(u, v), (u, x), (v, y)} 的权重为 3。
