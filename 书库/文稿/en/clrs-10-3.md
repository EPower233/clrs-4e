# 10.3 Representing rooted trees

Source pages 359–363 · [中文](../zh/clrs-10-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-10-4.md#b0) · [Manual](clrs-sup-2-l-10-4.md#b0)

参校 · 中文第 3 版 · 10.4 有根树的表示 · 第 151 页

<a id="b0"></a>

Linked lists work well for representing linear relationships, but not all relationships are linear. In this section, we look specifically at the problem of representing rooted trees by linked data structures. We first look at binary trees, and then we present a method for rooted trees in which nodes can have an arbitrary number of children.

<a id="b1"></a>

We represent each node of a tree by an object. As with linked lists, we assume that each node contains a <em>key</em> attribute. The remaining attributes of interest are pointers to other nodes, and they vary according to the type of tree.

<a id="b2"></a>

### Binary trees

<a id="b3"></a>

[Figure 10.6](clrs-10-3.md#b10) shows how to use the attributes <em>p</em>, <em>left</em>, and <em>right</em> to store pointers to the parent, left child, and right child of each node in a binary tree <em>T</em>. If <em>x</em><em>.</em><em>p</em> = NIL, then <em>x</em> is the root. If node <em>x</em> has no left child, then <em>x</em><em>.</em><em>left</em> = NIL, and similarly for the right child. The root of the entire tree <em>T</em> is pointed to by the attribute <em>T</em><em>.</em><em>root</em>. If <em>T</em><em>.</em><em>root</em> = NIL, then the tree is empty.

<a id="b4"></a>

### Rooted trees with unbounded branching

<a id="b5"></a>

It’s simple to extend the scheme for representing a binary tree to any class of trees in which the number of children of each node is at most some constant <em>k</em>: replace the <em>left</em> and <em>right</em> attributes by <em>child</em><sub>1</sub>, <em>child</em><sub>2</sub>, …, <em>child</em><sub><em>k</em></sub>. This scheme no longer works when the number of children of a node is unbounded, however, since we do not know how many attributes to allocate in advance. Moreover, if <em>k</em>, the number of children, is bounded by a large constant but most nodes have a small number of children, we may waste a lot of memory.

<a id="b6"></a>

Fortunately, there is a clever scheme to represent trees with arbitrary numbers of children. It has the advantage of using only <em>O</em>(<em>n</em>) space for any <em>n</em>-node rooted tree. The <strong><em>left-child, right-sibling representation</em></strong> appears in [Figure 10.7](clrs-10-3.md#b12). As before, each node contains a parent pointer <em>p</em>, and <em>T</em><em>.</em><em>root</em> points to the root of tree <em>T</em>. Instead of having a pointer to each of its children, however, each node <em>x</em> has only two pointers:

<a id="b7"></a>

1\. <em>x</em><em>.</em><em>left-child</em> points to the leftmost child of node <em>x</em>, and

<a id="b8"></a>

2\. <em>x</em><em>.</em><em>right</em><em>-sibling</em> points to the sibling of <em>x</em> immediately to its right.

<a id="b9"></a>

If node <em>x</em> has no children, then <em>x</em><em>.</em><em>left-child</em> = NIL, and if node <em>x</em> is the rightmost child of its parent, then <em>x</em><em>.</em><em>right</em><em>-sibling</em> = NIL.

<a id="b10"></a>

![Figure 10.6 · Binary tree with parent pointers](../../assets/art4/i6052-en.svg)

<a id="b11"></a>

<strong>[Figure 10.6](clrs-10-3.md#b10)</strong> The representation of a binary tree <em>T</em>. Each node <em>x</em> has the attributes <em>x</em><em>.</em><em>p</em> (top), <em>x</em><em>.</em><em>left</em> (lower left), and <em>x</em><em>.</em><em>right</em> (lower right). The <em>key</em> attributes are not shown.

<a id="b12"></a>

![Figure 10.7 · Left-child, right-sibling representation](../../assets/art4/i6053-en.svg)

<a id="b13"></a>

<strong>[Figure 10.7](clrs-10-3.md#b12)</strong> The left-child, right-sibling representation of a tree <em>T</em>. Each node <em>x</em> has attributes <em>x</em><em>.</em><em>p</em> (top), <em>x</em><em>.</em><em>left-child</em> (lower left), and <em>x</em><em>.</em><em>right</em><em>-sibling</em> (lower right). The <em>key</em> attributes are not shown.

<a id="b14"></a>

### Other tree representations

<a id="b15"></a>

We sometimes represent rooted trees in other ways. In [Chapter 6](clrs-6.md), for example, we represented a heap, which is based on a complete binary tree, by a single array along with an attribute giving the index of the last node in the heap. The trees that appear in [Chapter 19](clrs-19.md) are traversed only toward the root, and so only the parent pointers are present: there are no pointers to children. Many other schemes are possible. Which scheme is best depends on the application.

<a id="b16"></a>

### Exercises

<a id="b17"></a>

<strong>10.3-1</strong> Draw the binary tree rooted at index 6 that is represented by the following attributes:

<a id="b18"></a>

| index | <em>key</em> | <em>left</em> | <em>right</em> |
| --- | --- | --- | --- |
| 1 | 17 | 8 | 9 |
| 2 | 14 | NIL | NIL |
| 3 | 12 | NIL | NIL |
| 4 | 20 | 10 | NIL |
| 5 | 33 | 2 | NIL |
| 6 | 15 | 1 | 4 |
| 7 | 28 | NIL | NIL |
| 8 | 22 | NIL | NIL |
| 9 | 13 | 3 | 7 |
| 10 | 25 | NIL | 5 |

<a id="b19"></a>

<strong>10.3-2</strong> Write an <em>O</em>(<em>n</em>)-time recursive procedure that, given an <em>n</em>-node binary tree, prints out the key of each node in the tree.

[Solution](clrs-sup-3-s-10-3-2.md#b0) · [Manual](clrs-sup-2-s-10-3-2.md#b0)

<a id="b20"></a>

<strong>10.3-3</strong> Write an <em>O</em>(<em>n</em>)-time nonrecursive procedure that, given an <em>n</em>-node binary tree, prints out the key of each node in the tree. Use a stack as an auxiliary data structure.

[Solution](clrs-sup-3-s-10-3-3.md#b0) · [Manual](clrs-sup-2-s-10-3-3.md#b0)

<a id="b21"></a>

<strong>10.3-4</strong> Write an <em>O</em>(<em>n</em>)-time procedure that prints out all the keys of an arbitrary rooted tree with <em>n</em> nodes, where the tree is stored using the left-child, right-sibling representation.

[Solution](clrs-sup-3-s-10-3-4.md#b0) · [Manual](clrs-sup-2-s-10-3-4.md#b0)

<a id="b22"></a>

<strong>★ 10.3-5</strong> Write an <em>O</em>(<em>n</em>)-time nonrecursive procedure that, given an <em>n</em>-node binary tree, prints out the key of each node. Use no more than constant extra space outside of the tree itself and do not modify the tree, even temporarily, during the procedure.

[Solution](clrs-sup-3-s-10-3-5.md#b0) · [Manual](clrs-sup-2-s-10-3-5.md#b0)

<a id="b23"></a>

<strong>★ 10.3-6</strong> The left-child, right-sibling representation of an arbitrary rooted tree uses three pointers in each node: <em>left-child</em>, <em>right</em><em>-sibling</em>, and <em>parent</em>. From any node, its parent can be accessed in constant time and all its children can be accessed in time linear in the number of children. Show how to use only two pointers and one boolean value in each node <em>x</em> so that <em>x</em>’s parent or all of <em>x</em>’s children can be accessed in time linear in the number of <em>x</em>’s children.

[Solution](clrs-sup-3-s-10-3-6.md#b0) · [Manual](clrs-sup-2-s-10-3-6.md#b0)
