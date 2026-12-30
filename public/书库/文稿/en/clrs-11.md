# 11 Hash Tables

Source pages 368–369 · [中文](../zh/clrs-11.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-11-1.md#b0) · [Manual](clrs-sup-2-l-11-1.md#b0)

参校 · 中文第 3 版 · 第11章 散列表 · 第 156 页

<a id="b0"></a>

Many applications require a dynamic set that supports only the dictionary operations INSERT, SEARCH, and DELETE. For example, a compiler that translates a programming language maintains a symbol table, in which the keys of elements are arbitrary character strings corresponding to identifiers in the language. A hash table is an effective data structure for implementing dictionaries. Although searching for an element in a hash table can take as long as searching for an element in a linked list—Θ(<em>n</em>) time in the worst case—in practice, hashing performs extremely well. Under reasonable assumptions, the average time to search for an element in a hash table is <em>O</em>(1). Indeed, the built-in dictionaries of Python are implemented with hash tables.

<a id="b1"></a>

A hash table generalizes the simpler notion of an ordinary array. Directly addressing into an ordinary array takes advantage of the <em>O</em>(1) access time for any array element. [Section 11.1](clrs-11-1.md) discusses direct addressing in more detail. To use direct addressing, you must be able to allocate an array that contains a position for every possible key.

<a id="b2"></a>

When the number of keys actually stored is small relative to the total number of possible keys, hash tables become an effective alternative to directly addressing an array, since a hash table typically uses an array of size proportional to the number of keys actually stored. Instead of using the key as an array index directly, we <em>compute</em> the array index from the key. [Section 11.2](clrs-11-2.md) presents the main ideas, focusing on “chaining” as a way to handle “collisions,” in which more than one key maps to the same array index. [Section 11.3](clrs-11-3.md) describes how to compute array indices from keys using hash functions. We present and analyze several variations on the basic theme. [Section 11.4](clrs-11-4.md) looks at “open addressing,” which is another way to deal with collisions. The bottom line is that hashing is an extremely effective and practical technique: the basic dictionary operations require only <em>O</em>(1) time on the average. [Section 11.5](clrs-11-5.md) discusses the hierarchical memory systems of modern computer systems have and illustrates how to design hash tables that work well in such systems.
