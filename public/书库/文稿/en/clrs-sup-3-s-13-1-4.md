# Solution to Exercise 13.1-4

Source page 164 · [中文](../zh/clrs-sup-3-s-13-1-4.md) · [目录](../目录.md)

[Question](clrs-13-1.md#b27)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

After absorbing each red node into its black parent, the degree of each node black node is

<a id="b2"></a>

- 2, if both children were already black,

<a id="b3"></a>

- 3, if one child was black and one was red, or

<a id="b4"></a>

- 4, if both children were red.

<a id="b5"></a>

All leaves of the resulting tree have the same depth.
