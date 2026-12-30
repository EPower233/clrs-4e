# Solution to Exercise 12.2-6

Source pages 283–284 · [中文](../zh/clrs-sup-2-s-12-2-6.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b35)

<a id="b0"></a>

We claim that y must be an ancestor of x. We prove this claim by contradiction. Suppose that y is not an ancestor of x. Since y is x’s successor, it cannot be in x’s left subtree, and since x’s right subtree is empty, the only other possibility is that x and y have a lowest common ancestor z with x and y in different subtrees rooted at z. But then we would have x &lt; z &lt; y, so that y would not be x’s successor.

<a id="b1"></a>

Since y is an ancestor of x, it must be the case that x is in y’s left subtree, which implies that y.left must be an ancestor of x. Now, suppose that y is not the lowest ancestor of x whose left child is also an ancestor of x. Let z be this node. Since z is an ancestor of x, x is in y’s left subtree, and z is lower than y, then z must also be in y’s left subtree. Then it must be the case that z &lt; y. Since z’s left child is an ancestor of x, it must be the case that x &lt; z. Thus, we have the contradiction that x &lt; z &lt; y, so that y is not x’s successor.
