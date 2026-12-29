# Solution to Exercise 21.2-6

Source page 310 · [中文](../zh/clrs-sup-3-s-21-2-6.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b34)

<a id="b0"></a>

The algorithm does not work. Consider this graph:

<a id="b1"></a>

![Diagram from Solution to Exercise 21.2-6](../../assets/supfig/c184.svg)

<a id="b2"></a>

Let V<sub>1</sub> = {u, v} and V<sub>2</sub> = {x, y}. The minimum spanning trees for V<sub>1</sub> and V<sub>2</sub> have weights 1 and 2, respectively. The minimum-weight edge that crosses the cut has weight 1, for a total weight of 4 for the spanning tree {(u, v), (x, y), (u, x)}. But the spanning tree {(u, v), (u, x), (v, y)} has weight 3.
