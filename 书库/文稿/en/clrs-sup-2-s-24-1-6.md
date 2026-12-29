# Solution to Exercise 24.1-6

Source page 614 · [中文](../zh/clrs-sup-2-s-24-1-6.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b36)

<a id="b0"></a>

Create a vertex for each corner, and if there is a street between corners u and v, create directed edges (u, v), (v, v<sub>u</sub>), and (v<sub>u</sub>, u), where v<sub>u</sub> is a unique vertex created for only this street between corners u and v. (We need vertex v<sub>u</sub> to avoid antiparallel edges. Note that if there is a street between corners u and v and between corners x and v, then the vertices v<sub>u</sub> and v<sub>x</sub> are distinct.) Set the capacity of each edge to 1. Let the source be the corner on which the professor’s house sits, and let the sink be the corner on which the school is located. We wish to find a flow of value 2 that also has the property that f(u, v) is an integer for all vertices u and v. Such a flow represents two edge-disjoint paths from the house to the school.
