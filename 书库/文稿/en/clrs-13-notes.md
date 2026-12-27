# Chapter notes

原版第 476–477 页 · [中文](../zh/clrs-13-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The idea of balancing a search tree is due to Adel’son-Vel’skiĭ and Landis [\[2\]](clrs-bibliography.md#b1), who introduced a class of balanced search trees called “AVL trees” in 1962, described in [Problem 13-3](clrs-13-problems.md#b20). Another class of search trees, called “2-3 trees,” was introduced by J. E. Hopcroft (unpublished) in 1970. A 2-3 tree maintains balance by manipulating the degrees of nodes in the tree, where each node has either two or three children. [Chapter 18](clrs-18.md) covers a generalization of 2-3 trees introduced by Bayer and McCreight [\[39\]](clrs-bibliography.md#b38), called “B-trees.”

<a id="b1"></a>

Red-black trees were invented by Bayer [\[38\]](clrs-bibliography.md#b37) under the name “symmetric binary B-trees.” Guibas and Sedgewick [\[202\]](clrs-bibliography-201.md#b1) studied their properties at length and introduced the red/black color convention. Andersson [\[16\]](clrs-bibliography.md#b15) gives a simpler-to-code variant of red-black trees. Weiss [\[451\]](clrs-bibliography-451.md#b0) calls this variant AA-trees. An AA-tree is similar to a red-black tree except that left children can never be red.

<a id="b2"></a>

Sedgewick and Wayne [\[402\]](clrs-bibliography-401.md#b1) present red-black trees as a modified version of 2-3 trees in which a node with three children is split into two nodes with two children each. One of these nodes becomes the left child of the other, and only left children can be red. They call this structure a “left-leaning red-black binary search tree.” Although the code for left-leaning red-black binary search trees is more concise than the red-black tree pseudocode in this chapter, operations on left-leaning red-black binary search trees do not limit the number of rotations per operation to a constant. This distinction will matter in [Chapter 17](clrs-17.md).

<a id="b3"></a>

Treaps, a hybrid of binary search trees and heaps, were proposed by Seidel and Aragon [\[404\]](clrs-bibliography-401.md#b3). They are the default implementation of a dictionary in LEDA [\[324\]](clrs-bibliography-301.md#b23), which is a well-implemented collection of data structures and algorithms.

<a id="b4"></a>

There are many other variations on balanced binary trees, including weight-balanced trees [\[344\]](clrs-bibliography-301.md#b43), <em>k</em>-neighbor trees [\[318\]](clrs-bibliography-301.md#b17), and scapegoat trees [\[174\]](clrs-bibliography-151.md#b23). Perhaps the most intriguing are the “splay trees” introduced by Sleator and Tarjan [\[418\]](clrs-bibliography-401.md#b17), which are “self-adjusting.” (See Tarjan [\[429\]](clrs-bibliography-401.md#b28) for a good description of splay trees.) Splay trees maintain balance without any explicit balance condition such as color. Instead, “splay operations” (which involve rotations) are performed within the tree every time an access is made. The amortized cost (see [Chapter 16](clrs-16.md)) of each operation on an <em>n</em>-node tree is <em>O</em>(lg <em>n</em>). Splay trees have been conjectured to perform within a constant factor of the best offline rotation-based tree. The best known competitive ratio (see [Chapter 27](clrs-27.md)) for a rotation-based tree is the Tango Tree of Demaine et al. [\[109\]](clrs-bibliography-101.md#b8).

<a id="b5"></a>

Skip lists [\[369\]](clrs-bibliography-351.md#b18) provide an alternative to balanced binary trees. A skip list is a linked list that is augmented with a number of additional pointers. Each dictionary operation runs in <em>O</em>(lg <em>n</em>) expected time on a skip list of <em>n</em> items.

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=453) Although we try to avoid gendered language in this book, the English language lacks a gender-neutral word for a parent’s sibling.

<a id="b7"></a>

> [<sup>2</sup>](../../original/0.pdf#page=467) If property 5 holds, we can assume that paths from the roots of <em>γ</em>, <em>δ</em>, <em>ϵ</em>, and <em>ζ</em> down to leaves contain one more black than do paths from the roots of <em>α</em> and <em>β</em> down to leaves.
