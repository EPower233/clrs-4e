# Binary search trees

Source pages 271–272 · [中文](../zh/clrs-sup-2-l-12-2.md) · [目录](../目录.md)

[Textbook](clrs-12-1.md#b0)

<a id="b0"></a>

Binary search trees are an important data structure for dynamic sets.

<a id="b1"></a>

- Accomplish many dynamic-set operations in O(h) time, where h = height of tree.

<a id="b2"></a>

- As in [Section 10.3](clrs-10-3.md), represent a binary tree by a linked data structure in which each node is an object.

<a id="b3"></a>

- T.root points to the root of tree T.

<a id="b4"></a>

- Each node contains the attributes

<a id="b5"></a>

- <em>key</em> (and possibly other satellite data).

<a id="b6"></a>

- <em>left</em>: points to left child.

<a id="b7"></a>

- <em>right</em>: points to right child.

<a id="b8"></a>

- p: points to parent. T.root.p = `NIL`.

<a id="b9"></a>

- Stored keys must satisfy the <strong><em>binary-search-tree property</em></strong>.

<a id="b10"></a>

- If y is in left subtree of x, then y.key ≤ x.key.

<a id="b11"></a>

- If y is in right subtree of x, then y.key ≥ x.key.

<a id="b12"></a>

Draw sample tree.

<a id="b13"></a>

> \[Using alphabetic order for comparison. It’s OK to have duplicate keys. Show that the binary-search-tree property holds.\]

<a id="b14"></a>

![Diagram from Binary search trees](../../assets/supfig/c037.svg)

<a id="b15"></a>

The binary-search-tree property allows us to print keys in a binary search tree in order, recursively, using an algorithm called an <strong><em>inorder tree walk</em></strong>. Elements are printed in monotonically increasing order.

<a id="b16"></a>

How `INORDER-TREE-WALK` works:

<a id="b17"></a>

- Check to make sure that x is not `NIL`.

<a id="b18"></a>

- Recursively print the keys of the nodes in x’s left subtree.

<a id="b19"></a>

- Print x’s key.

<a id="b20"></a>

- Recursively print the keys of the nodes in x’s right subtree.

<a id="b21"></a>

```
INORDER-TREE-WALK(x)
  if x ≠ NIL
    INORDER-TREE-WALK(x.left)
    print key[x]
    INORDER-TREE-WALK(x.right)
```

<a id="b22"></a>

#### Example

<a id="b23"></a>

Do the inorder tree walk on the example above, getting the output B E E G J L.

<a id="b24"></a>

#### Correctness

<a id="b25"></a>

Follows by induction directly from the binary-search-tree property.

<a id="b26"></a>

#### Time

<a id="b27"></a>

Intuitively, the walk takes Θ(n) time for a tree with n nodes, because it visits and prints each node once. \[Book has formal proof.\]
