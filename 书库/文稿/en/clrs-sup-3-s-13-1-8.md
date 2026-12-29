# Solution to Exercise 13.1-8

Source page 165 · [中文](../zh/clrs-sup-3-s-13-1-8.md) · [目录](../目录.md)

[Question](clrs-13-1.md#b31)

<a id="b0"></a>

Let x be a red node and y be its `non-NIL` child. By property 4, y must be black. Without loss of generality, let y be x’s right child. Then, because x’s left child is `NIL`, x has one black node—the `NIL`—on its left path down to a leaf. Because y is black and has at least one `NIL` below it, x has at least two black nodes on any right path down to a leaf. The differing numbers of black nodes on the left and right paths down to leaves violate property 5.
