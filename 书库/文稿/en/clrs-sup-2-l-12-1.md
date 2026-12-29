# Chapter 12 overview

Source page 271 · [中文](../zh/clrs-sup-2-l-12-1.md) · [目录](../目录.md)

[Textbook](clrs-12.md#b0)

<a id="b0"></a>

### Search trees

<a id="b1"></a>

- Data structures that support many dynamic-set operations.

<a id="b2"></a>

- Can be used as both a dictionary and as a priority queue.

<a id="b3"></a>

- Basic operations take time proportional to the height of the tree.

<a id="b4"></a>

- For complete binary tree with n nodes: worst case Θ(lg n).

<a id="b5"></a>

- For linear chain of n nodes: worst case Θ(n).

<a id="b6"></a>

- Different types of search trees include binary search trees, red-black trees (covered in [Chapter 13](clrs-13.md)), and B-trees (covered in [Chapter 18](clrs-18.md)).

<a id="b7"></a>

We will cover binary search trees, tree walks, and operations on binary search trees.

<a id="b8"></a>

> \[Previous editions contained a section analyzing the height of a randomly built binary search tree. This section has been removed in the fourth edition.\]
