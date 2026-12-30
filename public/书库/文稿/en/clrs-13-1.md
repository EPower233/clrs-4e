# 13.1 Properties of red-black trees

Source pages 442–447 · [中文](../zh/clrs-13-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-13-2.md#b0) · [Manual](clrs-sup-2-l-13-2.md#b0)

参校 · 中文第 3 版 · 13.1 红黑树的性质 · 第 188 页

<a id="b0"></a>

A <strong><em>red-black tree</em></strong> is a binary search tree with one extra bit of storage per node: its <strong><em>color</em></strong>, which can be either RED or BLACK. By constraining the node colors on any simple path from the root to a leaf, red-black trees ensure that no such path is more than twice as long as any other, so that the tree is approximately <strong><em>balanced</em></strong>. Indeed, as we’re about to see, the height of a red-black tree with <em>n</em> keys is at most 2 lg(<em>n</em> + 1), which is <em>O</em>(lg <em>n</em>).

<a id="b1"></a>

Each node of the tree now contains the attributes <em>color</em>, <em>key</em>, <em>left</em>, <em>right</em>, and <em>p</em>. If a child or the parent of a node does not exist, the corresponding pointer attribute of the node contains the value NIL. Think of these NILs as pointers to leaves (external nodes) of the binary search tree and the normal, key-bearing nodes as internal nodes of the tree.

<a id="b2"></a>

A red-black tree is a binary search tree that satisfies the following <strong><em>red-black properties</em></strong>:

<a id="b3"></a>

1\. Every node is either red or black.

<a id="b4"></a>

2\. The root is black.

<a id="b5"></a>

3\. Every leaf (NIL) is black.

<a id="b6"></a>

4\. If a node is red, then both its children are black.

<a id="b7"></a>

5\. For each node, all simple paths from the node to descendant leaves contain the same number of black nodes.

<a id="b8"></a>

[Figure 13.1](clrs-13-1.md#b17)(a) shows an example of a red-black tree.

<a id="b9"></a>

As a matter of convenience in dealing with boundary conditions in red-black tree code, we use a single sentinel to represent NIL (see page 262). For a red-black tree <em>T</em>, the sentinel <em>T</em><em>.nil</em> is an object with the same attributes as an ordinary node in the tree. Its <em>color</em> attribute is BLACK, and its other attributes—<em>p</em>, <em>left</em>, <em>right</em>, and <em>key</em>—can take on arbitrary values. As [Figure 13.1](clrs-13-1.md#b17)(b) shows, all pointers to NIL are replaced by pointers to the sentinel <em>T</em><em>.nil</em>.

<a id="b10"></a>

Why use the sentinel? The sentinel makes it possible to treat a NIL child of a node <em>x</em> as an ordinary node whose parent is <em>x</em>. An alternative design would use a distinct sentinel node for each NIL in the tree, so that the parent of each NIL is well defined. That approach needlessly wastes space, however. Instead, just the one sentinel <em>T</em><em>.nil</em> represents all the NILs—all leaves and the root’s parent. The values of the attributes <em>p</em>, <em>left</em>, <em>right</em>, and <em>key</em> of the sentinel are immaterial. The red-black tree procedures can place whatever values in the sentinel that yield simpler code.

<a id="b11"></a>

We generally confine our interest to the internal nodes of a red-black tree, since they hold the key values. The remainder of this chapter omits the leaves in drawings of red-black trees, as shown in [Figure 13.1](clrs-13-1.md#b17)(c).

<a id="b12"></a>

We call the number of black nodes on any simple path from, but not including, a node <em>x</em> down to a leaf the <strong><em>black-height</em></strong> of the node, denoted bh(<em>x</em>). By property 5, the notion of black-height is well defined, since all descending simple paths from the node have the same number of black nodes. The black-height of a red-black tree is the black-height of its root.

<a id="b13"></a>

The following lemma shows why red-black trees make good search trees.

<a id="b14"></a>

> <strong><em>Lemma 13.1</em></strong>

<a id="b15"></a>

A red-black tree with <em>n</em> internal nodes has height at most 2 lg(<em>n</em> + 1).

<a id="b16"></a>

<strong><em>Proof</em></strong> We start by showing that the subtree rooted at any node <em>x</em> contains at least 2<sup>bh(<em>x</em>)</sup> − 1 internal nodes. We prove this claim by induction on the height of <em>x</em>. If the height of <em>x</em> is 0, then <em>x</em> must be a leaf (<em>T</em><em>.nil</em>), and the subtree rooted at <em>x</em> indeed contains at least 2<sup>bh(<em>x</em>)</sup> − 1 = 2<sup>0</sup> − 1 = 0 internal nodes. For the inductive step, consider a node <em>x</em> that has positive height and is an internal node. Then node <em>x</em> has two children, either or both of which may be a leaf. If a child is black, then it contributes 1 to <em>x</em>’s black-height but not to its own. If a child is red, then it contributes to neither <em>x</em>’s black-height nor its own. Therefore, each child has a black-height of either bh(<em>x</em>) − 1 (if it’s black) or bh(<em>x</em>) (if it’s red). Since the height of a child of <em>x</em> is less than the height of <em>x</em> itself, we can apply the inductive hypothesis to conclude that each child has at least 2<sup>bh(<em>x</em>)−1</sup> − 1 internal nodes. Thus, the subtree rooted at <em>x</em> contains at least (2<sup>bh(<em>x</em>)−1</sup> − 1) + (2<sup>bh(<em>x</em>)−1</sup> − 1) + 1 = 2<sup>bh(<em>x</em>)</sup> − 1 internal nodes, which proves the claim.

<a id="b17"></a>

![Figure 13.1 A red-black tree. Every node in a red-black tree is either red or black, th…](../../assets/credC1/fig-13-1.svg)

<a id="b18"></a>

<strong>[Figure 13.1](clrs-13-1.md#b17)</strong> A red-black tree. Every node in a red-black tree is either red or black, the children of a red node are both black, and every simple path from a node to a descendant leaf contains the same number of black nodes. <strong>(a)</strong> Every leaf, shown as a NIL, is black. Each non-NIL node is marked with its black-height, where NILs have black-height 0. <strong>(b)</strong> The same red-black tree but with each NIL replaced by the single sentinel <em>T</em><em>.nil</em>, which is always black, and with black-heights omitted. The root’s parent is also the sentinel. <strong>(c)</strong> The same red-black tree but with leaves and the root’s parent omitted entirely. The remainder of this chapter uses this drawing style.

<a id="b19"></a>

To complete the proof of the lemma, let <em>h</em> be the height of the tree. According to property 4, at least half the nodes on any simple path from the root to a leaf, not including the root, must be black. Consequently, the black-height of the root must be at least <em>h</em>/2, and thus,

<a id="b20"></a>

$$
n \ge 2^{\frac{h}{2}} - 1.
$$

<a id="b21"></a>

Moving the 1 to the left-hand side and taking logarithms on both sides yields lg(<em>n</em> + 1) ≥ <em>h</em>/2, or <em>h</em> ≤ 2 lg(<em>n</em> + 1). ▪

<a id="b22"></a>

As an immediate consequence of this lemma, each of the dynamic-set operations SEARCH, MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR runs in <em>O</em>(lg <em>n</em>) time on a red-black tree, since each can run in <em>O</em>(<em>h</em>) time on a binary search tree of height <em>h</em> (as shown in [Chapter 12](clrs-12.md)) and any red-black tree on <em>n</em> nodes is a binary search tree with height <em>O</em>(lg <em>n</em>). (Of course, references to NIL in the algorithms of [Chapter 12](clrs-12.md) have to be replaced by <em>T</em><em>.nil</em>.) Although the procedures TREE-INSERT and TREE-DELETE from [Chapter 12](clrs-12.md) run in <em>O</em>(lg <em>n</em>) time when given a red-black tree as input, you cannot just use them to implement the dynamic-set operations INSERT and DELETE. They do not necessarily maintain the red-black properties, so you might not end up with a legal red-black tree. The remainder of this chapter shows how to insert into and delete from a red-black tree in <em>O</em>(lg <em>n</em>) time.

<a id="b23"></a>

### Exercises

<a id="b24"></a>

<strong>13.1-1</strong> In the style of [Figure 13.1](clrs-13-1.md#b17)(a), draw the complete binary search tree of height 3 on the keys {1, 2, …, 15}. Add the NIL leaves and color the nodes in three different ways such that the black-heights of the resulting red-black trees are 2, 3, and 4.

<a id="b25"></a>

<strong>13.1-2</strong> Draw the red-black tree that results after TREE-INSERT is called on the tree in [Figure 13.1](clrs-13-1.md#b17) with key 36. If the inserted node is colored red, is the resulting tree a red-black tree? What if it is colored black?

<a id="b26"></a>

<strong>13.1-3</strong> Define a <strong><em>relaxed red-black tree</em></strong> as a binary search tree that satisfies red-black properties 1, 3, 4, and 5, but whose root may be either red or black. Consider a relaxed red-black tree <em>T</em> whose root is red. If the root of <em>T</em> is changed to black but no other changes occur, is the resulting tree a red-black tree?

[Solution](clrs-sup-3-s-13-1-3.md#b0) · [Manual](clrs-sup-2-s-13-1-3.md#b0)

<a id="b27"></a>

<strong>13.1-4</strong> Suppose that every black node in a red-black tree “absorbs” all of its red children, so that the children of any red node become children of the black parent. (Ignore what happens to the keys.) What are the possible degrees of a black node after all its red children are absorbed? What can you say about the depths of the leaves of the resulting tree?

[Solution](clrs-sup-3-s-13-1-4.md#b0) · [Manual](clrs-sup-2-s-13-1-4.md#b0)

<a id="b28"></a>

<strong>13.1-5</strong> Show that the longest simple path from a node <em>x</em> in a red-black tree to a descendant leaf has length at most twice that of the shortest simple path from node <em>x</em> to a descendant leaf.

[Solution](clrs-sup-3-s-13-1-5.md#b0) · [Manual](clrs-sup-2-s-13-1-5.md#b0)

<a id="b29"></a>

<strong>13.1-6</strong> What is the largest possible number of internal nodes in a red-black tree with black-height <em>k</em>? What is the smallest possible number?

[Solution](clrs-sup-3-s-13-1-6.md#b0) · [Manual](clrs-sup-2-s-13-1-6.md#b0)

<a id="b30"></a>

<strong>13.1-7</strong> Describe a red-black tree on <em>n</em> keys that realizes the largest possible ratio of red internal nodes to black internal nodes. What is this ratio? What tree has the smallest possible ratio, and what is the ratio?

[Solution](clrs-sup-3-s-13-1-7.md#b0) · [Manual](clrs-sup-2-s-13-1-7.md#b0)

<a id="b31"></a>

<strong>13.1-8</strong> Argue that in a red-black tree, a red node cannot have exactly one non-NIL child.

[Solution](clrs-sup-3-s-13-1-8.md#b0) · [Manual](clrs-sup-2-s-13-1-8.md#b0)
