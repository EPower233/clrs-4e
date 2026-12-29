# Solution to Exercise 20.5-1

Source page 295 · [中文](../zh/clrs-sup-3-s-20-5-1.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b30)

<a id="b0"></a>

Adding an edge cannot increase the number of strongly connected components, but it can reduce the number of strongly connected components by as little as 0 or as much as |V | − 1. A change of 0 occurs if the entire graph is already strongly connected before adding the edge. A decrease of |V | − 1 occurs if the graph is linear (v<sub>1</sub> → v<sub>2</sub> → v<sub>3</sub> → ⋯ → v<sub>|V|−1</sub> → v<sub>|V|</sub>) and the added edge (v<sub>|V|</sub>, v<sub>1</sub>) completes the cycle.
