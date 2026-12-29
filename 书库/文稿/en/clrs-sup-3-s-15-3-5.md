# Solution to Exercise 15.3-5

Source page 228 · [中文](../zh/clrs-sup-3-s-15-3-5.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b66)

<a id="b0"></a>

A full binary tree with n leaves has n − 1 internal nodes, for a total of 2n − 1 nodes. You can specify the structure of the tree by a preorder walk, with a 1 at a node indicating that it’s an internal node and a 0 meaning that the node is a leaf. Because the code is on n characters, ⌈lg n⌉ bits are needed to represent each character, so that if each leaf represents a character, n ⌈lg n⌉ bits represent all the characters. Store the characters in the order in which the preorder walk visits the leaves. The total number of bits is then 2n − 1 + n ⌈lg n⌉.
