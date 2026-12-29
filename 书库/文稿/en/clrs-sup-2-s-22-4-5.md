# Solution to Exercise 22.4-5

Source page 569 · [中文](../zh/clrs-sup-2-s-22-4-5.md) · [目录](../目录.md)

[Question](clrs-22-4.md#b50)

<a id="b0"></a>

The graph used to solve a system of difference constraints has n + 1 vertices and n + m edges, giving a running time of O((n + 1)(n + m)) = O(n<sup>2</sup> + nm) for the Bellman-Ford algorithm. After the first pass, relaxing any of the edges leaving v<sub>0</sub> cannot change any d values, so that these n edges need be relaxed only once, as the first n edges relaxed in the first pass. After the first pass, the remaining n − 1 passes relax only m edges, giving a total running time of O(n + m + nm) = O(nm).
