# Solution to Exercise 6.3-4

Source page 141 · [中文](../zh/clrs-sup-2-s-6-3-4.md) · [目录](../目录.md)

[Question](clrs-6-3.md#b20)

<a id="b0"></a>

This solution relies on five facts:

<a id="b1"></a>

1\. Every node <em>not</em> on the unique simple path from the last leaf to the root is the root of a complete binary subtree.

<a id="b2"></a>

2\. A node that is the root of a complete binary subtree and has height h is the ancestor of 2<sup>h</sup> leaves. (If h = 0, then the node is a leaf and its own ancestor.)

<a id="b3"></a>

3\. By [Exercise 6.1-8](clrs-6-1.md#b26), an n-element heap has ⌈n/2⌉ leaves.

<a id="b4"></a>

4\. For nonnegative reals a and b, we have ⌈a⌉ ⋅ b ≥ ⌈ab⌉.

<a id="b5"></a>

5\. Subtrees whose roots have equal heights are disjoint.

<a id="b6"></a>

The proof is by contradiction. Assume that for some height h, an n-element heap contains at least $\left\lceil n/2^{h+1}\right\rceil+1$ nodes of height h. Exactly one node of height h is on the unique simple path from the last leaf to the root, and the subtree rooted at this node has at least one leaf (that being the last leaf). All other nodes of height h, of which the heap contains at least $\left\lceil n/2^{h+1}\right\rceil$, are the roots of complete binary subtrees, and each such node is the root of a subtree with 2<sup>h</sup> leaves. Since each subtree whose root is at height h is disjoint, the number of leaves in the entire heap is at least

<a id="b7"></a>

$$
\begin{aligned}\left\lceil\frac{n}{2^{h+1}}\right\rceil\cdot2^h+1&\ge\left\lceil\frac{n}{2^{h+1}}\cdot2^h\right\rceil+1\\&=\left\lceil\frac{n}{2}\right\rceil+1,\end{aligned}
$$

<a id="b8"></a>

which contradicts the property that an n-element heap has ⌈n/2⌉ leaves.
