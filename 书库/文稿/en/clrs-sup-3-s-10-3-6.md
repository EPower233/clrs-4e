# Solution to Exercise 10.3-6

Source page 136 · [中文](../zh/clrs-sup-3-s-10-3-6.md) · [目录](../目录.md)

[Question](clrs-10-3.md#b23)

<a id="b0"></a>

Each node stores its left child and either its right sibling or its parent. If it has a right sibling, it stores the right sibling. Otherwise (i.e., the node is the rightmost sibling), it stores its parent. The boolean value indicates whether the pointer is to the right sibling or the parent.
