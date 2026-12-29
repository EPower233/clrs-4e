# Solution to Exercise 21.2-2

Source page 308 · [中文](../zh/clrs-sup-3-s-21-2-2.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b30)

<a id="b0"></a>

Store the attribute v.key as in `MST-PRIM` or in an array indexed by the vertex number. (Since the graph is represented by an adjacency matrix, a number from 1 to |V | identifies each vertex.) The call to `EXTRACT-MIN` in line 9 of `MST-PRIM` just goes through all the vertices to find the minimum <em>key</em> value, taking O(V) time. The <strong>for</strong> loop of lines 10–14 iterates |V | times per vertex, for a total of |V |<sup>2</sup> iterations. Each call of `DECREASE-KEY` in line 14 takes constant time. The entire procedure, therefore, runs in O(V<sup>2</sup>) time.
