# Solution to Exercise 20.4-4

Source page 293 · [中文](../zh/clrs-sup-3-s-20-4-4.md) · [目录](../目录.md)

[Question](clrs-20-4.md#b21)

<a id="b0"></a>

The conjecture is false. In the graph below, performing depth-first search starting from vertex u gives the result on the left, with the topologically sorted graph below. There is only one “bad” edge: (w, u). If depth-first search starts from vertex v instead, the result is on the right, with two “bad” edges: (u, v) and (u, w). Therefore, the `TOPOLOGICAL-SORT` procedure does not necessarily minimize the number of “bad” edges.

<a id="b1"></a>

![Diagram from Solution to Exercise 20.4-4](../../assets/supfig/c180.svg)
