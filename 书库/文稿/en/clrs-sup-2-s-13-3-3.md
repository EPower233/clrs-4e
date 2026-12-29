# Solution to Exercise 13.3-3

Source pages 310–311 · [中文](../zh/clrs-sup-2-s-13-3-3.md) · [目录](../目录.md)

[Question](clrs-13-3.md#b51)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Note: In the figures below, nodes with a heavy outline are black, and nodes with a regular outline are red.

<a id="b2"></a>

In [Figure 13.5](clrs-13-3.md#b24), nodes A, B, and D have black-height k + 1 in all cases, because each of their subtrees has black-height k and a black root. Node C has black-height k + 1 on the left (because its red children have black-height k + 1) and black-height k + 2 on the right (because its black children have black-height k + 1).

<a id="b3"></a>

![Diagram from Solution to Exercise 13.3-3](../../assets/supfig/c158.svg)

<a id="b4"></a>

In [Figure 13.6](clrs-13-3.md#b26), nodes A, B, and C have black-height k + 1 in all cases. At left and in the middle, each of A’s and B’s subtrees has black-height k and a black root, while C has one such subtree and a red child with black-height k + 1. At the right, each of A’s and C’s subtrees has black-height k and a black root, while B’s red children each have black-height k + 1.

<a id="b5"></a>

![Diagram from Solution to Exercise 13.3-3](../../assets/supfig/c159.svg)

<a id="b6"></a>

Property 5 is preserved by the transformations. We have shown above that the black-height is well-defined within the subtrees pictured, so property 5 is preserved within those subtrees. Property 5 is preserved for the tree containing the subtrees pictured, because every path through these subtrees to a leaf contributes k + 2 black nodes.
