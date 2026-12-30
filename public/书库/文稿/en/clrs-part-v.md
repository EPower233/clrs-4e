# Introduction

Source pages 630–632 · [中文](../zh/clrs-part-v.md) · [目录](../目录.md)

<a id="b0"></a>

This part returns to studying data structures that support operations on dynamic sets, but at a more advanced level than Part III. One of the chapters, for example, makes extensive use of the amortized analysis techniques from [Chapter 16](clrs-16.md).

<a id="b1"></a>

[Chapter 17](clrs-17.md) shows how to augment red-black trees—adding additional information in each node—to support dynamic-set operations in addition to those covered in [Chapters 12](clrs-12.md) and [13](clrs-13.md). The first example augments red-black trees to dynamically maintain order statistics for a set of keys. Another example augments them in a different way to maintain intervals of real numbers. [Chapter 17](clrs-17.md) includes a theorem giving sufficient conditions for when a red-black tree can be augmented while maintaining the <em>O</em>(lg <em>n</em>) running times for insertion and deletion.

<a id="b2"></a>

[Chapter 18](clrs-18.md) presents B-trees, which are balanced search trees specifically designed to be stored on disks. Since disks operate much more slowly than random-access memory, B-tree performance depends not only on how much computing time the dynamic-set operations consume but also on how many disk accesses they perform. For each B-tree operation, the number of disk accesses increases with the height of the B-tree, but B-tree operations keep the height low.

<a id="b3"></a>

[Chapter 19](clrs-19.md) examines data structures for disjoint sets. Starting with a universe of <em>n</em> elements, each initially in its own singleton set, the operation UNION unites two sets. At all times, the <em>n</em> elements are partitioned into disjoint sets, even as calls to the UNION operation change the members of a set dynamically. The query FIND-SET identifies the unique set that contains a given element at the moment. Representing each set as a simple rooted tree yields surprisingly fast operations: a sequence of <em>m</em> operations runs in <em>O</em>(<em>mα</em>(<em>n</em>)) time, where <em>α</em>(<em>n</em>) is an incredibly slowly growing function—<em>α</em>(<em>n</em>) is at most 4 in any conceivable application. The amortized analysis that proves this time bound is as complex as the data structure is simple.

<a id="b4"></a>

The topics covered in this part are by no means the only examples of “advanced” data structures. Other advanced data structures include the following:

<a id="b5"></a>

- <strong><em>Fibonacci heaps</em></strong> [\[156\]](clrs-bibliography-151.md#b5) implement mergeable heaps (see [Problem 10-2](clrs-10-problems.md#b3) on page 268) with the operations INSERT, MINIMUM, and UNION taking only <em>O</em>(1) actual and amortized time, and the operations EXTRACT-MIN and DELETE taking <em>O</em>(lg <em>n</em>) amortized time. The most significant advantage of these data structures, however, is that DECREASE-KEY takes only <em>O</em>(1) amortized time. <strong><em>Strict Fibonacci heaps</em></strong> [\[73\]](clrs-bibliography-51.md#b22), developed later, made all of these time bounds actual. Because the DECREASE-KEY operation takes constant amortized time, (strict) Fibonacci heaps constitute key components of some of the asymptotically fastest algorithms to date for graph problems.

<a id="b6"></a>

- <strong><em>Dynamic trees</em></strong> \[415, 429\] maintain a forest of disjoint rooted trees. Each edge in each tree has a real-valued cost. Dynamic trees support queries to find parents, roots, edge costs, and the minimum edge cost on a simple path from a node up to a root. Trees may be manipulated by cutting edges, updating all edge costs on a simple path from a node up to a root, linking a root into another tree, and making a node the root of the tree it appears in. One implementation of dynamic trees gives an <em>O</em>(lg <em>n</em>) amortized time bound for each operation, while a more complicated implementation yields <em>O</em>(lg <em>n</em>) worst-case time bounds. Dynamic trees are used in some of the asymptotically fastest network-flow algorithms.

<a id="b7"></a>

- <strong><em>Splay trees</em></strong> \[418, 429\] are a form of binary search tree on which the standard search-tree operations run in <em>O</em>(lg <em>n</em>) amortized time. One application of splay trees simplifies dynamic trees.

<a id="b8"></a>

- <strong><em>Persistent</em></strong> data structures allow queries, and sometimes updates as well, on past versions of a data structure. For example, linked data structures can be made persistent with only a small time and space cost [\[126\]](clrs-bibliography-101.md#b25). [Problem 13-1](clrs-13-problems.md#b0) gives a simple example of a persistent dynamic set.

<a id="b9"></a>

- Several data structures allow a faster implementation of dictionary operations (INSERT, DELETE, and SEARCH) for a restricted universe of keys. By taking advantage of these restrictions, they are able to achieve better worst-case asymptotic running times than comparison-based data structures. If the keys are unique integers drawn from the set {0, 1, 2, … , <em>u</em> − 1}, where <em>u</em> is an exact power of 2, then a recursive data structure known as a <strong><em>van Emde Boas tree</em></strong> \[440, 441\] supports each of the operations SEARCH, INSERT, DELETE, MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR in <em>O</em>(lg lg <em>u</em>) time. <strong><em>Fusion trees</em></strong> [\[157\]](clrs-bibliography-151.md#b6) were the first data structure to allow faster dictionary operations when the universe is restricted to integers, implementing these operations in <em>O</em>(lg <em>n</em>/lg lg <em>n</em>) time. Several subsequent data structures, including <strong><em>exponential search trees</em></strong> [\[17\]](clrs-bibliography.md#b16), have also given improved bounds on some or all of the dictionary operations and are mentioned in the chapter notes throughout this book.

<a id="b10"></a>

- <strong><em>Dynamic graph data structures</em></strong> support various queries while allowing the structure of a graph to change through operations that insert or delete vertices or edges. Examples of the queries that they support include vertex connectivity [\[214\]](clrs-bibliography-201.md#b13), edge connectivity, minimum spanning trees [\[213\]](clrs-bibliography-201.md#b12), biconnectivity, and transitive closure [\[212\]](clrs-bibliography-201.md#b11).

<a id="b11"></a>

Chapter notes throughout this book mention additional data structures.
