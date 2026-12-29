# Solution to Exercise 19.1-3

Source page 472 · [中文](../zh/clrs-sup-2-s-19-1-3.md) · [目录](../目录.md)

[Question](clrs-19-1.md#b19)

<a id="b0"></a>

`FIND-SET` is called twice for each edge, or 2 |E| times. This count assumes that `UNION` does not also call `FIND-SET` (as it does in the disjoint-set forest implementation). Each call of `UNION` reduces the number of connected components, and sets, by 1. The procedure starts with |V | connected components and ends with k connected components, so that `UNION` is called |V | − k times.
