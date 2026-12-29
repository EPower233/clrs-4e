# Solution to Exercise 23.1-7

Source page 339 · [中文](../zh/clrs-sup-3-s-23-1-7.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b55)

<a id="b0"></a>

For all vertices i, j calculate π<sub>ij</sub>, the predecessor of vertex j on the shortest path from i to j, by finding the vertex k such that l<sub>ij</sub> = l<sub>ik</sub> + w(k, j). For each pair of vertices, we need to try n candidates for vertex k, for a total time of Θ(n<sup>3</sup>).
