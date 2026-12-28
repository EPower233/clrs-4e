# 18.1 Definition of B-trees

Source pages 660–664 · [中文](../zh/clrs-18-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 18.1 B树的定义 · 第 293 页

<a id="b0"></a>

To keep things simple, let’s assume, as we have for binary search trees and red-black trees, that any satellite information associated with a key resides in the same node as the key. In practice, you might actually store with each key just a pointer to another disk block containing the satellite information for that key. The pseudocode in this chapter implicitly assumes that the satellite information associated with a key, or the pointer to such satellite information, travels with the key whenever the key is moved from node to node. A common variant on a B-tree, known as a <strong><em>B</em></strong><sup><strong>+</strong></sup><strong>-<em>tree</em></strong>, stores all the satellite information in the leaves and stores only keys and child pointers in the internal nodes, thus maximizing the branching factor of the internal nodes.

<a id="b1"></a>

A <strong><em>B-tree</em></strong> <em>T</em> is a rooted tree with root <em>T</em>.<em>root</em> having the following properties:

<a id="b2"></a>

1\. Every node <em>x</em> has the following attributes:

<a id="b3"></a>

a. <em>x</em>.<em>n</em>, the number of keys currently stored in node <em>x</em>,

<a id="b4"></a>

b. the <em>x</em>.<em>n</em> keys themselves, <em>x</em>.<em>key</em><sub>1</sub>, <em>x</em>.<em>key</em><sub>2</sub>, … , <em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub>, stored in monotonically increasing order, so that <em>x</em>.<em>key</em><sub>1</sub> ≤ <em>x</em>.<em>key</em><sub>2</sub> ≤ ⋯ ≤ <em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub>,

<a id="b5"></a>

c. <em>x</em>.<em>leaf</em>, a boolean value that is TRUE if <em>x</em> is a leaf and FALSE if <em>x</em> is an internal node.

<a id="b6"></a>

2\. Each internal node <em>x</em> also contains <em>x</em>.<em>n</em> + 1 pointers <em>x</em>.<em>c</em><sub>1</sub>, <em>x</em>.<em>c</em><sub>2</sub>, …, <em>x</em>.<em>c</em><sub><em>x</em>.<em>n</em>+1</sub> to its children. Leaf nodes have no children, and so their <em>c</em><sub><em>i</em></sub> attributes are undefined.

<a id="b7"></a>

3\. The keys <em>x</em>.<em>key</em><sub><em>i</em></sub> separate the ranges of keys stored in each subtree: if <em>k</em><sub><em>i</em></sub> is any key stored in the subtree with root <em>x</em>.<em>c</em><sub><em>i</em></sub>, then

<a id="b8"></a>

<em>k</em><sub>1</sub> ≤ <em>x</em>.<em>key</em><sub>1</sub> ≤ <em>k</em><sub>2</sub> ≤ <em>x</em>.<em>key</em><sub>2</sub> ≤ ⋯ ≤ <em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub> ≤ <em>k</em><sub><em>x</em>.<em>n</em>+1</sub>.

<a id="b9"></a>

4\. All leaves have the same depth, which is the tree’s height <em>h</em>.

<a id="b10"></a>

5\. Nodes have lower and upper bounds on the number of keys they can contain, expressed in terms of a fixed integer <em>t</em> ≥ 2 called the <strong><em>minimum degree</em></strong> of the B-tree:

<a id="b11"></a>

a. Every node other than the root must have at least <em>t</em> − 1 keys. Every internal node other than the root thus has at least <em>t</em> children. If the tree is nonempty, the root must have at least one key.

<a id="b12"></a>

b. Every node may contain at most 2<em>t</em> − 1 keys. Therefore, an internal node may have at most 2<em>t</em> children. We say that a node is <strong><em>full</em></strong> if it contains exactly 2<em>t</em> − 1 keys.[<sup>3</sup>](clrs-18-notes.md#b5)

<a id="b13"></a>

The simplest B-tree occurs when <em>t</em> = 2. Every internal node then has either 2, 3, or 4 children, and it is a <strong><em>2-3-4 tree</em></strong>. In practice, however, much larger values of <em>t</em> yield B-trees with smaller height.

<a id="b14"></a>

### The height of a B-tree

<a id="b15"></a>

The number of disk accesses required for most operations on a B-tree is proportional to the height of the B-tree. The following theorem bounds the worst-case height of a B-tree.

<a id="b16"></a>

![Figure 18.4 A B-tree of height 3 containing a minimum possible number of keys. Shown in…](../../assets/clrs/i10277.jpg)

<a id="b17"></a>

<strong>[Figure 18.4](clrs-18-1.md#b16)</strong> A B-tree of height 3 containing a minimum possible number of keys. Shown inside each node <em>x</em> is <em>x</em>.<em>n</em>.

<a id="b18"></a>

> <strong><em>Theorem 18.1</em></strong>

<a id="b19"></a>

If <em>n</em> ≥ 1, then for any <em>n</em>-key B-tree <em>T</em> of height <em>h</em> and minimum degree <em>t</em> ≥ 2,

<a id="b20"></a>

$$
h\le\log_t\frac{n+1}2\,.
$$

<a id="b21"></a>

<strong><em>Proof</em></strong> By definition, the root of a nonempty B-tree <em>T</em> contains at least one key, and all other nodes contain at least <em>t</em> − 1 keys. Let <em>h</em> be the height of <em>T</em>. Then <em>T</em> contains at least 2 nodes at depth 1, at least 2<em>t</em> nodes at depth 2, at least 2<em>t</em><sub>2</sub> nodes at depth 3, and so on, until at depth <em>h</em>, it has at least 2<em>t</em><sup><em>h</em>−1</sup> nodes. [Figure 18.4](clrs-18-1.md#b16) illustrates such a tree for <em>h</em> = 3.

<a id="b22"></a>

The number <em>n</em> of keys therefore satisfies the inequality

<a id="b23"></a>

$$
\begin{aligned}n&\ge1+(t-1)\sum_{i=1}^h2t^{i-1}\\&=1+2(t-1)\left(\frac{t^h-1}{t-1}\right)&&\text{(by equation (A.6) on page 1142)}\\&=2t^h-1\,,\end{aligned}
$$

<a id="b24"></a>

so that <em>t</em><sup><em>h</em></sup> ≤ (<em>n</em> + 1)/2. Taking base-<em>t</em> logarithms of both sides proves the theorem. ▪

<a id="b25"></a>

You can see the power of B-trees as compared with red-black trees. Although the height of the tree grows as <em>O</em>(log <em>n</em>) in both cases (recall that <em>t</em> is a constant), for B-trees the base of the logarithm can be many times larger. Thus, B-trees save a factor of about lg <em>t</em> over red-black trees in the number of nodes examined for most tree operations. Because examining an arbitrary node in a tree usually entails accessing the disk, B-trees avoid a substantial number of disk accesses.

<a id="b26"></a>

### Exercises

<a id="b27"></a>

<strong>18.1-1</strong> Why isn’t a minimum degree of <em>t</em> = 1 allowed?

<a id="b28"></a>

<strong>18.1-2</strong> For what values of <em>t</em> is the tree of [Figure 18.1](clrs-18.md#b4) a legal B-tree?

<a id="b29"></a>

<strong>18.1-3</strong> Show all legal B-trees of minimum degree 2 that store the keys 1, 2, 3, 4, 5.

<a id="b30"></a>

<strong>18.1-4</strong> As a function of the minimum degree <em>t</em>, what is the maximum number of keys that can be stored in a B-tree of height <em>h</em>?

<a id="b31"></a>

<strong>18.1-5</strong> Describe the data structure that results if each black node in a red-black tree absorbs its red children, incorporating their children with its own.
