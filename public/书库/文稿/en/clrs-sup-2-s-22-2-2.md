# Solution to Exercise 22.2-2

Source page 561 · [中文](../zh/clrs-sup-2-s-22-2-2.md) · [目录](../目录.md)

[Question](clrs-22-2.md#b15)

<a id="b0"></a>

The last vertex in a topological sort of a dag has no edges leaving it. This vertex is the last one taken in the <strong>for</strong> loop of `DAG-SHORTEST-PATHS`, and so no d or π attributes change during the last iteration of the <strong>for</strong> loop.
