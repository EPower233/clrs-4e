# Solution to Exercise 12.2-7

Source pages 155–156 · [中文](../zh/clrs-sup-3-s-12-2-7.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b36)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Note that a call to `TREE-MINIMUM` followed by n − 1 calls to `TREE-SUCCESSOR` performs exactly the same inorder walk of the tree as does the procedure `INORDER-TREE-WALK`. `INORDER-TREE-WALK` prints the `TREE-MINIMUM` first, and by definition, the `TREE-SUCCESSOR` of a node is the next node in the sorted order determined by an inorder tree walk.

<a id="b2"></a>

This algorithm runs in Θ(n) time because:

<a id="b3"></a>

- It requires Ω(n) time to do the n procedure calls.

<a id="b4"></a>

- It traverses each of the n − 1 tree edges at most twice, which takes O(n) time.

<a id="b5"></a>

To see that each edge is traversed at most twice (once going down the tree and once going up), consider the edge between any node u and either of its children, node v. By starting at the root, the walk must traverse (u, v) downward from u to v, before traversing it upward from v to u. The only time the tree is traversed downward is in code of `TREE-MINIMUM`, and the only time the tree is traversed upward is in code of `TREE-SUCCESSOR` when looking for the successor of a node that has no right subtree.

<a id="b6"></a>

Suppose that v is u’s left child.

<a id="b7"></a>

- Before printing u, the walk must print all the nodes in its left subtree, which is rooted at v, guaranteeing the downward traversal of edge (u, v).

<a id="b8"></a>

- After all nodes in u’s left subtree are printed, u must be printed next. Procedure `TREE-SUCCESSOR` traverses an upward path to u from the maximum element (which has no right subtree) in the subtree rooted at v. This path clearly includes edge (u, v), and since all nodes in u’s left subtree are printed, edge (u, v) is never traversed again.

<a id="b9"></a>

Now suppose that v is u’s right child.

<a id="b10"></a>

- After u is printed, `TREE-SUCCESSOR`(u) is called. To get to the minimum element in u’s right subtree (whose root is v), the edge (u, v) must be traversed downward.

<a id="b11"></a>

- After all values in u’s right subtree are printed, `TREE-SUCCESSOR` is called on the maximum element (again, which has no right subtree) in the subtree rooted at v. `TREE-SUCCESSOR` traverses a path up the tree to an element after u, since u was already printed. Edge (u, v) must be traversed upward on this path, and since all nodes in u’s right subtree have been printed, edge (u, v) is never traversed again.

<a id="b12"></a>

Hence, no edge is traversed twice in the same direction.

<a id="b13"></a>

Therefore, this algorithm runs in Θ(n) time.
