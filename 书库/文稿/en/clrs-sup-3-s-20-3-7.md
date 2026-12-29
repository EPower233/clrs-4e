# Solution to Exercise 20.3-7

Source page 287 · [中文](../zh/clrs-sup-3-s-20-3-7.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b67)

<a id="b0"></a>

Consider the example graph and depth-first search below.

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 6 |
| u | 2 | 3 |
| v | 4 | 5 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-7](../../assets/supfig/c177.svg)

<a id="b3"></a>

Clearly, there is a path from u to v in G. The heavy edges are in the depth-first forest produced by the depth-first search. The search produces u.d &lt; v.d, but v is not a descendant of u in the forest.
