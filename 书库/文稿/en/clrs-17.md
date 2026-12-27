# 17 Augmenting Data Structures

原版第 633 页 · [中文](../zh/clrs-17.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第14章 数据结构的扩张](../../references/clrs.pdf#page=207)

<a id="b0"></a>

Some solutions require no more than a “textbook” data structure—such as a doubly linked list, a hash table, or a binary search tree—but many others require a dash of creativity. Rarely will you need to create an entirely new type of data structure, though. More often, you can augment a textbook data structure by storing additional information in it. You can then program new operations for the data structure to support your application. Augmenting a data structure is not always straightforward, however, since the added information must be updated and maintained by the ordinary operations on the data structure.

<a id="b1"></a>

This chapter discusses two data structures based on red-black trees that are augmented with additional information. [Section 17.1](clrs-17-1.md) describes a data structure that supports general order-statistic operations on a dynamic set: quickly finding the <em>i</em>th smallest number or the rank of a given element. [Section 17.2](clrs-17-2.md) abstracts the process of augmenting a data structure and provides a theorem that you can use when augmenting red-black trees. [Section 17.3](clrs-17-3.md) uses this theorem to help design a data structure for maintaining a dynamic set of intervals, such as time intervals. You can use this data structure to quickly find an interval that overlaps a given query interval.
