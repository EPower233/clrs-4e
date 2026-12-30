# Solution to Exercise 12.1-5

Source page 153 · [中文](../zh/clrs-sup-3-s-12-1-5.md) · [目录](../目录.md)

[Question](clrs-12-1.md#b22)

<a id="b0"></a>

Because `INORDER-TREE-WALK` runs in Θ(n) time, if we could build a binary search tree by a comparison-based algorithm in o(n lg n) time in the worst case, then we could sort in o(n lg n) time in the worst case by building a binary search tree and then performing an inorder walk. But sorting takes Ω(n lg n) time in the worst case. Therefore, any comparison-based algorithm to build a binary search tree must take Ω(n lg n) time in the worst case.
