# Solution to Exercise 20.3-8

Source page 287 · [中文](../zh/clrs-sup-3-s-20-3-8.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b68)

<a id="b0"></a>

Consider the example graph and depth-first search below.

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 6 |
| u | 2 | 3 |
| v | 4 | 5 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-8](../../assets/supfig/c178.svg)

<a id="b3"></a>

Clearly, there is a path from u to v in G. The heavy edges of G are in the depth-first forest produced by the depth-first search. However, v.d &gt; u.f and the conjecture is false.
