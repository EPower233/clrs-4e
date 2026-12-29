# 练习 20.3-7 解答

原版第 287 页 · [English](../en/clrs-sup-3-s-20-3-7.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b67)

<a id="b0"></a>

考虑下图给出的图例及相应的深度优先搜索。

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 6 |
| u | 2 | 3 |
| v | 4 | 5 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-7](../../assets/supfig/c177.svg)

<a id="b3"></a>

显然，G 中存在一条从 u 到 v 的路径。粗线表示深度优先搜索所得的深度优先森林中的边。搜索得到 u.d &lt; v.d，但在森林中 v 并非 u 的后代。
