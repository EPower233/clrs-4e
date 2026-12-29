# 19 Data Structures for Disjoint Sets

Source page 683 · [中文](../zh/clrs-19.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-19-1.md#b0) · [Manual](clrs-sup-2-l-19-1.md#b0)

参校 · 中文第 3 版 · 第21章 用于不相交集合的数据结构 · 第 338 页

<a id="b0"></a>

Some applications involve grouping <em>n</em> distinct elements into a collection of disjoint sets—sets with no elements in common. These applications often need to perform two operations in particular: finding the unique set that contains a given element and uniting two sets. This chapter explores methods for maintaining a data structure that supports these operations.

<a id="b1"></a>

[Section 19.1](clrs-19-1.md) describes the operations supported by a disjoint-set data structure and presents a simple application. [Section 19.2](clrs-19-2.md) looks at a simple linked-list implementation for disjoint sets. [Section 19.3](clrs-19-3.md) presents a more efficient representation using rooted trees. The running time using the tree representation is theoretically superlinear, but for all practical purposes it is linear. [Section 19.4](clrs-19-4.md) defines and discusses a very quickly growing function and its very slowly growing inverse, which appears in the running time of operations on the tree-based implementation, and then, by a complex amortized analysis, proves an upper bound on the running time that is just barely superlinear.
