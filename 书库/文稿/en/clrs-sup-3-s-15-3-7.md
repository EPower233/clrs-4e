# Solution to Exercise 15.3-7

Source pages 228–229 · [中文](../zh/clrs-sup-3-s-15-3-7.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b68)

<a id="b0"></a>

Let f be the minimum frequency among the 256 characters, so that the maximum character frequency is less than 2f. The first merge creates an internal node with frequency at least 2f, so that this internal node won’t be selected for merging until all the characters have been merged. The same holds for each of the other 127 merges of characters, so that the first 128 merges create internal nodes with frequencies at least 2f and less than 4f. The next merge merges two such internal nodes, creating an internal node with frequency at least 4f and less than 8f. This internal node won’t be selected for merging until all the other internal nodes with frequencies less than 4f have been merged. This process continues, always merging internal nodes of the same height, until a single complete binary tree has emerged. The leaves of this tree will all have depth 8, so that all the Huffman codes comprise exactly 8 bits.
