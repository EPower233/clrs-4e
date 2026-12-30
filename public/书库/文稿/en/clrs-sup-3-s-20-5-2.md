# Solution to Exercise 20.5-2

Source pages 295–296 · [中文](../zh/clrs-sup-3-s-20-5-2.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b31)

<a id="b0"></a>

The finish times, as computed in line 1 of `STRONGLY-CONNECTED-COMPONENTS` on the graph of [Figure 20.6](clrs-20-3.md#b55), in order of decreasing finish times:

<a id="b1"></a>

| vertex | r | u | q | t | y | x | z | s | v | w |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| finish time | 20 | 19 | 16 | 15 | 14 | 12 | 11 | 7 | 6 | 5 |

<a id="b2"></a>

The tree edges in the forest produced in line 3: (q, y), (y, t), (x, z), (s, w), (w, v).

<a id="b3"></a>

The connected components: {r}, {u}, {q, t, y}, {x, z}, {s, v, w}.
