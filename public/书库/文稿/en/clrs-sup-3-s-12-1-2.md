# Solution to Exercise 12.1-2

Source page 151 · [中文](../zh/clrs-sup-3-s-12-1-2.md) · [目录](../目录.md)

[Question](clrs-12-1.md#b19)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

In a heap, a node’s key is greater than or equal to both of its children’s keys. In a binary search tree, a node’s key is greater than or equal to its left child’s key, but less than or equal to its right child’s key.

<a id="b2"></a>

The heap property, unlike the binary-search-tree property, doesn’t help print the nodes in sorted order because it doesn’t tell which subtree of a node contains the element to print before that node. In a heap, the largest element smaller than the node could be in either subtree.

<a id="b3"></a>

Note that if the heap property could be used to print the keys in sorted order in O(n) time, we would have an O(n)-time algorithm for sorting, because building the heap takes only O(n) time. But we know from [Theorem 8.1](clrs-8-1.md#b9) that a comparison sort must take Ω(n lg n) time.
