# Solution to Exercise 6.2-7

Source page 140 · [中文](../zh/clrs-sup-2-s-6-2-7.md) · [目录](../目录.md)

[Question](clrs-6-2.md#b15)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

If you put a value at the root that is less than every value in the left and right subtrees, then `MAX-HEAPIFY` will be called recursively until a leaf is reached. To make the recursive calls traverse the longest path to a leaf, choose values that make `MAX-HEAPIFY` always recurse on the left child. It follows the left branch when the left child is greater than or equal to the right child, so putting 0 at the root and 1 at all the other nodes, for example, will accomplish that. With such values, `MAX-HEAPIFY` will be called h times (where h is the heap height, which is the number of edges in the longest path from the root to a leaf), so its running time will be Θ(h) (since each call does Θ(1) work), which is Θ(lg n). Since we have a case in which `MAX-HEAPIFY`’s running time is Θ(lg n), its worst-case running time is Ω(lg n).
