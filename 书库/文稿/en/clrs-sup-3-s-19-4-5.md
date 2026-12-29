# Solution to Exercise 19.4-5

Source page 271 · [中文](../zh/clrs-sup-3-s-19-4-5.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b123)

<a id="b0"></a>

Professor Dante is mistaken. Take the following scenario. Let n = 16, and make 16 separate singleton sets using `MAKE-SET`. Then do 8 `UNION` operations to link the sets into 8 pairs, where each pair has a root with rank 0 and a child with rank 1. Now do 4 `UNIONs` to link pairs of these trees, so that there are 4 trees, each with a root of rank 2, children of the root of ranks 1 and 0, and a node of rank 0 that is the child of the rank-1 node. Now link pairs of these trees together, so that there are two resulting trees, each with a root of rank 3 and each containing a path from a leaf to the root with ranks 0, 1, and 3. Finally, link these two trees together, so that there is a path from a leaf to the root with ranks 0, 1, 3, and 4. Let x and y be the nodes on this path with ranks 1 and 3, respectively. Since A<sub>1</sub>(1) = 3, level(x) = 1, and since A<sub>0</sub>(3) = 4, level(y) = 0. Yet y follows x on the find path.
