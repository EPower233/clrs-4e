# Red-black trees

Source pages 138–140 · [中文](../zh/clrs-sup-1-l-13-2.md) · [目录](../目录.md)

[Textbook](clrs-13-1.md#b0)

<a id="b0"></a>

A <strong><em>red-black tree</em></strong> is a binary search tree + 1 bit per node: an attribute <em>color</em>, which is either red or black.

<a id="b1"></a>

All leaves are empty (nil) and colored black.

<a id="b2"></a>

- A single sentinel, T.nil, represents all the leaves of red-black tree T.

<a id="b3"></a>

- T.nil.color is black.

<a id="b4"></a>

- The root’s parent is also T.nil.

<a id="b5"></a>

All other attributes of binary search trees are inherited by red-black trees (<em>key</em>, <em>left</em>, <em>right</em>, and p). We don’t care about the key in T.nil.

<a id="b6"></a>

### Red-black properties

<a id="b7"></a>

> \[Leave these up on the board.\]

<a id="b8"></a>

1\. Every node is either red or black.

<a id="b9"></a>

2\. The root is black.

<a id="b10"></a>

3\. Every leaf (T.nil) is black.

<a id="b11"></a>

4\. If a node is red, then both its children are black. (Hence no two reds in a row on a simple path from the root to a leaf.)

<a id="b12"></a>

5\. For each node, all paths from the node to descendant leaves contain the same number of black nodes.

<a id="b13"></a>

Example:

<a id="b14"></a>

![Diagram from Red-black trees](../../assets/supfig/c045.svg)

<a id="b15"></a>

> \[Nodes with bold outline indicate black nodes. Don’t add heights and black-heights yet. We won’t bother with drawing T.nil any more.\]

<a id="b16"></a>

### Height of a red-black tree

<a id="b17"></a>

- <strong><em>Height of a node</em></strong> is the number of edges in a longest path to a leaf.

<a id="b18"></a>

- <strong><em>Black-height</em></strong> of a node x: bh(x) is the number of black nodes (including T.nil) on the path from x to leaf, not counting x. By property 5, black-height is well defined.

<a id="b19"></a>

> \[Now label the example tree with height h and bh values.\]

<a id="b20"></a>

#### Claim

<a id="b21"></a>

Any node with height h has black-height ≥ h/2.

<a id="b22"></a>

<strong><em>Proof of claim</em></strong> By property 4, ≤ h/2 nodes on the path from the node to a leaf are red. Hence ≥ h/2 are black. (claim) ∎

<a id="b23"></a>

#### Claim

<a id="b24"></a>

The subtree rooted at any node x contains ≥ 2<sup>bh(x)</sup> − 1 internal nodes.

<a id="b25"></a>

<strong><em>Proof of claim</em></strong> By induction on height of x.

<a id="b26"></a>

<strong>Basis:</strong> Height of x = 0 ⇒ x is a leaf ⇒ bh(x) = 0. The subtree rooted at x has 0 internal nodes. 2<sup>0</sup> − 1 = 0.

<a id="b27"></a>

<strong>Inductive step:</strong> Let the height of x be h and bh(x) = b. Any child of x has height h − 1 and black-height either b (if the child is red) or b − 1 (if the child is black). By the inductive hypothesis, each child has ≥ 2<sup>bh(x)−1</sup> − 1 internal nodes. Thus, the subtree rooted at x contains ≥ 2 ⋅(2<sup>bh(x)−1</sup> − 1) + 1 = 2<sup>bh(x)</sup> − 1 internal nodes. (The +1 is for x itself.) (claim) ∎

<a id="b28"></a>

#### Lemma

<a id="b29"></a>

A red-black tree with n internal nodes has height ≤ 2 lg(n + 1).

<a id="b30"></a>

<strong><em>Proof</em></strong> Let h and b be the height and black-height of the root, respectively. By the above two claims,

<a id="b31"></a>

$$
n \ge 2^{b} - 1 \ge 2^{\frac{h}{2}} - 1.
$$

<a id="b32"></a>

Adding 1 to both sides and then taking logs gives lg(n + 1) ≥ h/2, which implies that h ≤ 2 lg(n + 1). (theorem) ∎

<a id="b33"></a>

### Operations on red-black trees

<a id="b34"></a>

The non-modifying binary-search-tree operations `MINIMUM`, `MAXIMUM`, `SUCCESSOR`, `PREDECESSOR`, and `SEARCH` run in O(height) time. Thus, they take O(lg n) time on red-black trees.

<a id="b35"></a>

Insertion and deletion are not so easy.

<a id="b36"></a>

If we insert, what color to make the new node?

<a id="b37"></a>

- Red? Might violate property 4.

<a id="b38"></a>

- Black? Might violate property 5.

<a id="b39"></a>

If we delete, thus removing a node, what color was the node that was removed?

<a id="b40"></a>

- Red? OK, since we won’t have changed any black-heights, nor will we have created two red nodes in a row. Also, cannot cause a violation of property 2, since if the removed node was red, it could not have been the root.

<a id="b41"></a>

- Black? Could cause there to be two reds in a row (violating property 4), and can also cause a violation of property 5. Could also cause a violation of property 2, if the removed node was the root and its child—which becomes the new root—was red.
