# Solution to Exercise 13.4-1

Source pages 169–170 · [中文](../zh/clrs-sup-3-s-13-4-1.md) · [目录](../目录.md)

[Question](clrs-13-4.md#b41)

<a id="b0"></a>

If y = z, then z has either zero or one `non-NIL` child. Because y is red, then by [Exercise 13.1-8](clrs-13-1.md#b31), if y = z, then z has no `non-NIL` children. In this case, z is replaced by T.nil and the black-height of z.p does not change, and therefore no other black-heights change.

<a id="b1"></a>

If y ≠ z, then z has two children, and y, having the minimum key in z’s right subtree, has `NIL` for its left child. Again, by [Exercise 13.1-8](clrs-13-1.md#b31), because y is red, its right child x must also be `NIL`. When y moves into z’s position, it takes on z’s color, which does not cause any black-heights to change. When x moves into y’s position, then as in the case when y = z, the black-height of y.p does not change, and thus no other black-heights change.
