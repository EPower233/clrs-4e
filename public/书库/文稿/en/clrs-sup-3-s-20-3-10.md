# Solution to Exercise 20.3-10

Source page 289 · [中文](../zh/clrs-sup-3-s-20-3-10.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b70)

<a id="b0"></a>

Consider the example graph and depth-first search below.

<a id="b1"></a>

|   | d | f |
| --- | --- | --- |
| w | 1 | 2 |
| u | 3 | 4 |
| v | 5 | 6 |

<a id="b2"></a>

![Diagram from Solution to Exercise 20.3-10](../../assets/supfig/c179.svg)

<a id="b3"></a>

Vertex u has both incoming and outgoing edges in G, but a depth-first search of G produces a depth-first forest where each vertex is in a tree by itself.
