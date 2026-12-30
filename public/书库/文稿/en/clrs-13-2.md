# 13.2 Rotations

Source pages 447–451 · [中文](../zh/clrs-13-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-13-3.md#b0) · [Manual](clrs-sup-2-l-13-3.md#b0)

参校 · 中文第 3 版 · 13.2 旋转 · 第 190 页

<a id="b0"></a>

The search-tree operations TREE-INSERT and TREE-DELETE, when run on a red-black tree with <em>n</em> keys, take <em>O</em>(lg <em>n</em>) time. Because they modify the tree, the result may violate the red-black properties enumerated in [Section 13.1](clrs-13-1.md). To restore these properties, colors and pointers within nodes need to change.

<a id="b1"></a>

The pointer structure changes through <strong><em>rotation</em></strong>, which is a local operation in a search tree that preserves the binary-search-tree property. [Figure 13.2](clrs-13-2.md#b3) shows the two kinds of rotations: left rotations and right rotations. Let’s look at a left rotation on a node <em>x</em>, which transforms the structure on the right side of the figure to the structure on the left. Node <em>x</em> has a right child <em>y</em>, which must not be <em>T</em><em>.nil</em>. The left rotation changes the subtree originally rooted at <em>x</em> by “twisting” the link between <em>x</em> and <em>y</em> to the left. The new root of the subtree is node <em>y</em>, with <em>x</em> as <em>y</em>’s left child and <em>y</em>’s original left child (the subtree represented by <em>β</em> in the figure) as <em>x</em>’s right child.

<a id="b2"></a>

The pseudocode for [LEFT-ROTATE](clrs-13-2.md#b5) assumes that <em>x</em><em>.</em><em>right</em> ≠ <em>T</em><em>.nil</em> and that the root’s parent is <em>T</em><em>.nil</em>. [Figure 13.3](clrs-13-2.md#b8) shows an example of how LEFT-ROTATE modifies a binary search tree. The code for RIGHT-ROTATE is symmetric. Both LEFT-ROTATE and RIGHT-ROTATE run in <em>O</em>(1) time. Only pointers are changed by a rotation, and all other attributes in a node remain the same.

<a id="b3"></a>

![Figure 13.2 The rotation operations on a binary search tree. The operation LEFT-ROTATE(…](../../assets/credA/i7407.svg)

<a id="b4"></a>

<strong>[Figure 13.2](clrs-13-2.md#b3)</strong> The rotation operations on a binary search tree. The operation LEFT-ROTATE(<em>T</em>, <em>x</em>) transforms the configuration of the two nodes on the right into the configuration on the left by changing a constant number of pointers. The inverse operation RIGHT-ROTATE(<em>T</em>, <em>y</em>) transforms the configuration on the left into the configuration on the right. The letters <em>α</em>, <em>β</em>, and <em>γ</em> represent arbitrary subtrees. A rotation operation preserves the binary-search-tree property: the keys in <em>α</em> precede <em>x</em><em>.</em><em>key</em>, which precedes the keys in <em>β</em>, which precede <em>y</em><em>.</em><em>key</em>, which precedes the keys in <em>γ</em>.

<a id="b5"></a>

```
LEFT-ROTATE(T, x)
 1  y = x.right
 2  x.right = y.left   // turn y’s left subtree into x’s right subtree
 3  if y.left ≠ T.nil   // if y’s left subtree is not empty …
 4      y.left.p = x   // … then x becomes the parent of the subtree’s root
 5  y.p = x.p   // x’s parent becomes y’s parent
 6  if x.p == T.nil   // if x was the root …
 7      T.root = y   // … then y becomes the root
 8  elseif x == x.p.left   // otherwise, if x was a left child …
 9      x.p.left = y   // … then y becomes a left child
10  else x.p.right = y   // otherwise, x was a right child, and now y is
11  y.left = x   // make x become y’s left child
12  x.p = y
```

<a id="b6"></a>

### Exercises

<a id="b7"></a>

<strong>13.2-1</strong> Write pseudocode for RIGHT-ROTATE.

[Solution](clrs-sup-3-s-13-2-1.md#b0) · [Manual](clrs-sup-2-s-13-2-1.md#b0)

<a id="b8"></a>

![Figure 13.3 · A left rotation at node 11](../../assets/art4/i7415-en.svg)

<a id="b9"></a>

<strong>[Figure 13.3](clrs-13-2.md#b8)</strong> An example of how the procedure LEFT-ROTATE(<em>T</em>, <em>x</em>) modifies a binary search tree. Inorder tree walks of the input tree and the modified tree produce the same listing of key values.

<a id="b10"></a>

<strong>13.2-2</strong> Argue that in every <em>n</em>-node binary search tree, there are exactly <em>n</em> − 1 possible rotations.

[Solution](clrs-sup-3-s-13-2-2.md#b0) · [Manual](clrs-sup-2-s-13-2-2.md#b0)

<a id="b11"></a>

<strong>13.2-3</strong> Let <em>a</em>, <em>b</em>, and <em>c</em> be arbitrary nodes in subtrees <em>α</em>, <em>β</em>, and <em>γ</em>, respectively, in the right tree of [Figure 13.2](clrs-13-2.md#b3). How do the depths of <em>a</em>, <em>b</em>, and <em>c</em> change when a left rotation is performed on node <em>x</em> in the figure?

[Solution](clrs-sup-3-s-13-2-3.md#b0) · [Manual](clrs-sup-2-s-13-2-3.md#b0)

<a id="b12"></a>

<strong>13.2-4</strong> Show that any arbitrary <em>n</em>-node binary search tree can be transformed into any other arbitrary <em>n</em>-node binary search tree using <em>O</em>(<em>n</em>) rotations. (<em>Hint:</em> First show that at most <em>n</em> − 1 right rotations suffice to transform the tree into a right-going chain.)

[Solution](clrs-sup-3-s-13-2-4.md#b0) · [Manual](clrs-sup-2-s-13-2-4.md#b0)

<a id="b13"></a>

<strong>★ 13.2-5</strong> We say that a binary search tree <em>T</em><sub>1</sub> can be <strong><em>right-converted</em></strong> to binary search tree <em>T</em><sub>2</sub> if it is possible to obtain <em>T</em><sub>2</sub> from <em>T</em><sub>1</sub> via a series of calls to RIGHT-ROTATE. Give an example of two trees <em>T</em><sub>1</sub> and <em>T</em><sub>2</sub> such that <em>T</em><sub>1</sub> cannot be right-converted to <em>T</em><sub>2</sub>. Then, show that if a tree <em>T</em><sub>1</sub> can be right-converted to <em>T</em><sub>2</sub>, it can be right-converted using <em>O</em>(<em>n</em><sup>2</sup>) calls to RIGHT-ROTATE.

[Solution](clrs-sup-3-s-13-2-5.md#b0) · [Manual](clrs-sup-2-s-13-2-5.md#b0)
