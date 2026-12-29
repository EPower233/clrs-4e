# 练习 20.3-8 解答

原版第 509 页 · [English](../en/clrs-sup-2-s-20-3-8.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b68)

<a id="b0"></a>

考虑下图给出的图例及相应的深度优先搜索。

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 6 |
| u | 2 | 3 |
| v | 4 | 5 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-8](../../assets/supfig/c178.svg)

<a id="b3"></a>

显然，G 中存在一条从 u 到 v 的路径。G 中的粗边属于深度优先搜索所得的深度优先森林。然而 v.d &gt; u.f，因此猜想不成立。
