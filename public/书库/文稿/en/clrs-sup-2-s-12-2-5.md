# Solution to Exercise 12.2-5

Source page 283 · [中文](../zh/clrs-sup-2-s-12-2-5.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b34)

<a id="b0"></a>

Let x be a node with two children. In an inorder tree walk, the nodes in x’s left subtree immediately precede x and the nodes in x’s right subtree immediately follow x. Thus, x’s predecessor is in its left subtree, and its successor is in its right subtree.

<a id="b1"></a>

Let s be x’s successor. Then s cannot have a left child, for a left child of s would come between x and s in the inorder walk. (It’s after x because it’s in x’s right subtree, and it’s before s because it’s in s’s left subtree.) If any node were to come between x and s in an inorder walk, then s would not be x’s successor, as we had supposed.

<a id="b2"></a>

Symmetrically, x’s predecessor has no right child.
