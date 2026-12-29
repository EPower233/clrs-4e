# Solution to Exercise 20.3-4

Source page 285 · [中文](../zh/clrs-sup-3-s-20-3-4.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b61)

<a id="b0"></a>

The DFS and `DFS-VISIT` procedures care only whether a vertex is white or not. Coloring vertex u gray when it is first visited, in line 3 of `DFS-VISIT`, ensures that u will not be visited again. Once a vertex’s color becomes non-white, it need not change again.
