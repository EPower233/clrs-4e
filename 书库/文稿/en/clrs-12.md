# 12 Binary Search Trees

Source page 418 · [中文](../zh/clrs-12.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-12-1.md#b0) · [Manual](clrs-sup-2-l-12-1.md#b0)

参校 · 中文第 3 版 · 第12章 二叉搜索树 · 第 175 页

<a id="b0"></a>

The search tree data structure supports each of the dynamic-set operations listed on page 250: SEARCH, MINIMUM, MAXIMUM, PREDECESSOR, SUCCESSOR, INSERT, and DELETE. Thus, you can use a search tree both as a dictionary and as a priority queue.

<a id="b1"></a>

Basic operations on a binary search tree take time proportional to the height of the tree. For a complete binary tree with <em>n</em> nodes, such operations run in Θ(lg <em>n</em>) worst-case time. If the tree is a linear chain of <em>n</em> nodes, however, the same operations take Θ(<em>n</em>) worst-case time. In [Chapter 13](clrs-13.md), we’ll see a variation of binary search trees, red-black trees, whose operations guarantee a height of <em>O</em>(lg <em>n</em>). We won’t prove it here, but if you build a binary search tree on a random set of <em>n</em> keys, its expected height is <em>O</em>(lg <em>n</em>) even if you don’t try to limit its height.

<a id="b2"></a>

After presenting the basic properties of binary search trees, the following sections show how to walk a binary search tree to print its values in sorted order, how to search for a value in a binary search tree, how to find the minimum or maximum element, how to find the predecessor or successor of an element, and how to insert into or delete from a binary search tree. The basic mathematical properties of trees appear in [Appendix B](clrs-b.md).
