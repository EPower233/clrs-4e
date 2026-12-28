# Solution to Exercise 23.2-8

Source page 594 · [中文](../zh/clrs-sup-2-s-23-2-8.md) · [目录](../目录.md)

<a id="b0"></a>

Just run breadth-first search or depth-first search once from each vertex to fill in each row of the transitive closure matrix. That takes time O(V(V + E)) = O(VE) since |V | = O(E).
