# Representing rooted trees

Source pages 107–108 · [中文](../zh/clrs-sup-1-l-10-4.md) · [目录](../目录.md)

[Textbook](clrs-10-3.md#b0)

<a id="b0"></a>

For linear relationships, linked lists work well. But how to handle non-linear relationships?

<a id="b1"></a>

Represent a rooted tree by linked data structures. Each node of a tree is an object with a <em>key</em> attribute, like linked lists, and also has attributes that are pointers to other nodes.

<a id="b2"></a>

### Binary trees

<a id="b3"></a>

Give each node in a binary tree the following attributes: <em>p</em> (parent), <em>left</em>, <em>right</em>.

<a id="b4"></a>

If x.p = `NIL`, x is the root. The root of tree T is T.root. If T.root = `NIL`, then T is empty.

<a id="b5"></a>

If x has no left child, then x.left = `NIL`. Same for right child.

<a id="b6"></a>

![Diagram from Representing rooted trees](../../assets/supfig/c030.svg)

<a id="b7"></a>

Each node x has the attributes x.p (top), x.left (lower left), and x.right (lower right). <em>key</em> attributes are not shown.

<a id="b8"></a>

### Rooted trees with unbounded branching

<a id="b9"></a>

In a binary tree, each node has at most two children. Can extend this representation to let each node have at most k children: replace the <em>left</em> and <em>right</em> attributes by <em>child</em><sub>1</sub>, <em>child</em><sub>2</sub>, …, <em>child</em><sub>k</sub>.

<a id="b10"></a>

Problems with this representation:

<a id="b11"></a>

- If the number of children of a node is unbounded, do not know how many attributes to allocate in advance.

<a id="b12"></a>

- Even if the number of children is bounded, but most nodes have a small number of children, can waste a lot of memory.

<a id="b13"></a>

Solution: <strong><em>Left-child, right-sibling representation</em></strong>. Now, each node still has attribute <em>p</em>, but each node has two other pointers:

<a id="b14"></a>

1\. x.left-<em>child</em> points to the leftmost child of node x, and

<a id="b15"></a>

2\. x.right-<em>sibling</em> points to the sibling of x immediately to its right.

<a id="b16"></a>

![Diagram from Representing rooted trees](../../assets/supfig/c031.svg)

<a id="b17"></a>

Each node x has the attributes x.p (top), x.left-<em>child</em> (lower left), x.right-<em>sibling</em> (lower right). <em>key</em> attributes are not shown.

<a id="b18"></a>

### Other tree representations

<a id="b19"></a>

There are other ways to represent rooted trees. Some examples:

<a id="b20"></a>

- A heap, detailed in [Chapter 6](clrs-6.md), which is a complete binary tree represented by a single array with an attribute giving the index of the last node in the heap.

<a id="b21"></a>

- [Chapter 19](clrs-19.md) uses trees with no pointers to children, only pointers to parents are present because trees are traversed only toward the root.

<a id="b22"></a>

The best scheme depends on the application of the tree.
