# Solution to Exercise 25.1-2

Source page 374 · [中文](../zh/clrs-sup-3-s-25-1-2.md) · [目录](../目录.md)

[Question](clrs-25-1.md#b77)

<a id="b0"></a>

M -augmenting paths and augmenting paths in flow networks are similar in that both have specific criteria for their first and last vertices (for an M -augmenting path, the first vertex is in L and the last vertex is in R; for a flow network, the first vertex is the source and the last vertex is the sink) and both provide a means to increase the value of the solution (increasing the number of edges in the matching by 1; increasing the flow value by the residual capacity of the augmenting path).

<a id="b1"></a>

M -augmenting paths and augmenting paths in flow networks differ in that M -augmenting paths do not necessarily have one specific first vertex and one specific last vertex, there is no notion of edge capacity in M -augmenting paths, and M -augmenting paths must alternate between unmatched and matched edges.
