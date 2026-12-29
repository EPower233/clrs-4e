# Solution to Exercise 20.2-3

Source page 281 · [中文](../zh/clrs-sup-3-s-20-2-3.md) · [目录](../目录.md)

[Question](clrs-20-2.md#b68)

<a id="b0"></a>

The BFS procedure cares only whether a vertex is white or not. A vertex v must become non-white at the same time that v.d is assigned a finite value so that the procedure does not attempt to assign to v.d again. That is why lines 5 and 14 change the color of a vertex. Once a vertex’s becomes non-white, its color does not need to change again.

<a id="b1"></a>

A vertex is non-white if and only if it has a finite d value. All the lines that assign colors to vertices can be eliminated from the BFS procedure, and line 13 could be changed to read “<strong>if</strong> v.d `==` ∞”.
