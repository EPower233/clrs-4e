# 练习 20.3-10 解答

原版第 289 页 · [English](../en/clrs-sup-3-s-20-3-10.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b70)

<a id="b0"></a>

考虑下图给出的图例及相应的深度优先搜索。

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 2 |
| u | 3 | 4 |
| v | 5 | 6 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-10](../../assets/supfig/c179.svg)

<a id="b3"></a>

在 G 中，顶点 u 既有入边也有出边，但对 G 进行深度优先搜索所得到的深度优先森林中，每个顶点都自成一棵树。
