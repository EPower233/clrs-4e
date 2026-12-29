# Solution to Exercise 17.2-2

Source pages 456–459 · [中文](../zh/clrs-sup-2-s-17-2-2.md) · [目录](../目录.md)

[Question](clrs-17-2.md#b22)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Yes, it is possible to maintain black-heights as attributes in the nodes of a red-black tree without affecting the asymptotic performance of the red-black tree operations. We appeal to [Theorem 17.1](clrs-17-2.md#b13), because the black-height of a node can be computed from the information at the node and its two children. Actually, the black-height can be computed from just one child’s information: the black-height of a node is the black-height of a red child, or the black height of a black child plus one. The second child does not need to be checked because of property 5 of red-black trees.

<a id="b2"></a>

The `RB-INSERT-FIXUP` and `RB-DELETE-FIXUP` procedures change node colors, and each color change can potentially cause O(lg n) black-height changes. We’ll show that the color changes of the fixup procedures cause only local black-height changes and thus are constant-time operations. Assume that the black-height of each node x is kept in the attribute x.bh.

<a id="b3"></a>

> \[In the figures below, nodes with a regular outline are red, nodes with a heavy black outline are black, and nodes with a heavy gray outline have an undetermined color.\]

<a id="b4"></a>

For `RB-INSERT-FIXUP`, there are three cases to examine.

<a id="b5"></a>

<strong>Case 1:</strong> z’s uncle is red.

<a id="b6"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c166.svg)

<a id="b7"></a>

- Before color changes, suppose that all subtrees α, β, γ, δ, ϵ have the same black-height k with a black root, so that nodes A, B, C, and D have black-heights of k + 1.

<a id="b8"></a>

- After color changes, the only node whose black-height changed is node C. To fix that, add z.p.p.bh = z.p.p.bh + 1 after lines 7 and 21 in `RB-INSERT-FIXUP`.

<a id="b9"></a>

- Since the number of black nodes between z.p.p and z remains the same, nodes above z.p.p are not affected by the color change.

<a id="b10"></a>

<strong>Case 2:</strong> z’s uncle y is black, and z is a right child.

<a id="b11"></a>

<strong>Case 3:</strong> z′’s uncle y is black, and z is a left child.

<a id="b12"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c167.svg)

<a id="b13"></a>

- With subtrees α, β, γ, δ, ϵ of black-height k, even with color changes and rotations, the black-heights of nodes A, B, and C remain the same (k + 1).

<a id="b14"></a>

Thus, `RB-INSERT-FIXUP` maintains its original O(lg n) time.

<a id="b15"></a>

For `RB-DELETE-FIXUP`, there are four cases to examine.

<a id="b16"></a>

<strong>Case 1:</strong> x’s sibling w is red.

<a id="b17"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c050.svg)

<a id="b18"></a>

- Even though case 1 changes colors of nodes and does a rotation, black-heights are not changed.

<a id="b19"></a>

- Case 1 changes the structure of the tree, but waits for cases 2, 3, and 4 to deal with the “extra black” on x.

<a id="b20"></a>

<strong>Case 2:</strong> x’s sibling w is black, and both of w’s children are black.

<a id="b21"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c168.svg)

<a id="b22"></a>

- w is colored red, and x’s “extra” black is moved up to x.p.

<a id="b23"></a>

- Add x.p.bh = x.bh after lines 10 and 31 in `RB-DELETE-FIXUP`.

<a id="b24"></a>

- This is a constant-time update. Then, keep looping to deal with the extra black on x.p.

<a id="b25"></a>

<strong>Case 3:</strong> x’s sibling w is black, w’s left child is red, and w’s right child is black.

<a id="b26"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c169.svg)

<a id="b27"></a>

- Regardless of the color changes and rotation of this case, the black-heights don’t change.

<a id="b28"></a>

- Case 3 just sets up the structure of the tree, so it can fall correctly into case 4.

<a id="b29"></a>

<strong>Case 4:</strong> x’s sibling w is black, and w’s right child is red.

<a id="b30"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c170.svg)

<a id="b31"></a>

- Nodes A, C, and E keep the same subtrees, so their black-heights don’t change.

<a id="b32"></a>

- Add these two constant-time assignments in `RB-DELETE-FIXUP` after lines 21 and 42:

<a id="b33"></a>

$$
x.p.bh = x.bh + 1 x.p.p.bh = x.p.bh + 1
$$

<a id="b34"></a>

- The extra black is taken care of, and the loop terminates.

<a id="b35"></a>

Thus, `RB-DELETE-FIXUP` maintains its original O(lg n) time.

<a id="b36"></a>

Therefore, we conclude that black-heights of nodes can be maintained as attributes in red-black trees without affecting the asymptotic performance of red-black tree operations.

<a id="b37"></a>

For the second part of the question, no, we cannot maintain node depths without affecting the asymptotic performance of red-black tree operations. The depth of a node depends on the depth of its parent. When the depth of a node changes, the depths of all nodes below it in the tree must be updated. Updating the root node causes n − 1 other nodes to be updated, which would mean that operations on the tree that change node depths might not run in O(n lg n) time.
