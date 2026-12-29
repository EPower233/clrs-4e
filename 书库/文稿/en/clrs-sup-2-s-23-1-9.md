# Solution to Exercise 23.1-9

Source page 588 · [中文](../zh/clrs-sup-2-s-23-1-9.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b57)

<a id="b0"></a>

Continue for one more iteration than the procedure does presently and see whether any shortest-path weights change. If they do, it is because there is a path with more than |V | − 1 edges that reaches a vertex with lower weight than the shortest path with at most |V | − 1 edges. Thus, this improvement comes from a path with at least |V | edges, meaning that the graph has a negative-weight cycle.
