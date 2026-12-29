# Solution to Exercise 13.2-2

Source page 308 · [中文](../zh/clrs-sup-2-s-13-2-2.md) · [目录](../目录.md)

[Question](clrs-13-2.md#b10)

<a id="b0"></a>

Start by noting that if a node has no children, it cannot be the argument to either `LEFT-ROTATE` or `RIGHT-ROTATE`. If a node has two children, it can be the argument to either rotation procedure. And if a node has one child, then if that child is a left child, the node can be the argument to only `RIGHT-ROTATE`, and if that child is a right child, the node can be the argument to only `LEFT-ROTATE`. To put it simply, the number of rotations equals the sum of the degrees of the nodes.

<a id="b1"></a>

This sum equals the total number of edges in the tree. By [Theorem B.2](clrs-b-5.md#b4), a free tree with n vertices has n − 1 edges. The same property holds for rooted trees, since every vertex except for the root has exactly one edge from its parent. Therefore, any n-node binary search tree has exactly n − 1 possible rotations.
