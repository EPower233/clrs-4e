# Solution to Exercise 17.2-3

Source page 257 · [中文](../zh/clrs-sup-3-s-17-2-3.md) · [目录](../目录.md)

[Question](clrs-17-2.md#b23)

<a id="b0"></a>

We’ll show how to update the f attribute after a left rotation on node x; the solution for a right rotation is analogous. Suppose that before the left rotation, x has α as its left child and y as its right child, and y has β as its left child and γ as its right child. After the rotation, the f attributes are as follows: x.f = α.f ⊗ x.a ⊗ β.f, and y.f = x.f ⊗ y.a ⊗ γ.f. (The order of the assignments is important: x.f must be computed before y.f.) These updates take O(1) time.

<a id="b1"></a>

If we define x.a to be 1, and the ⊗ operation to be the regular integer addition, then x.f is the size of the subtree rooted at x, as in the text. This shows how to update the <em>size</em> attribute in O(1) time.
