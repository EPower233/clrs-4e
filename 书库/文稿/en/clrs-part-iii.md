# Introduction

Source pages 340–343 · [中文](../zh/clrs-part-iii.md) · [目录](../目录.md)

<a id="b0"></a>

Sets are as fundamental to computer science as they are to mathematics. Whereas mathematical sets are unchanging, the sets manipulated by algorithms can grow, shrink, or otherwise change over time. We call such sets <strong><em>dynamic</em></strong>. The next four chapters present some basic techniques for representing finite dynamic sets and manipulating them on a computer.

<a id="b1"></a>

Algorithms may require several types of operations to be performed on sets. For example, many algorithms need only the ability to insert elements into, delete elements from, and test membership in a set. We call a dynamic set that supports these operations a <strong><em>dictionary</em></strong>. Other algorithms require more complicated operations. For example, min-priority queues, which [Chapter 6](clrs-6.md) introduced in the context of the heap data structure, support the operations of inserting an element into and extracting the smallest element from a set. The best way to implement a dynamic set depends upon the operations that you need to support.

<a id="b2"></a>

### Elements of a dynamic set

<a id="b3"></a>

In a typical implementation of a dynamic set, each element is represented by an object whose attributes can be examined and manipulated given a pointer to the object. Some kinds of dynamic sets assume that one of the object’s attributes is an identifying <strong><em>key</em></strong>. If the keys are all different, we can think of the dynamic set as being a set of key values. The object may contain <strong><em>satellite data</em></strong>, which are carried around in other object attributes but are otherwise unused by the set implementation. It may also have attributes that are manipulated by the set operations. These attributes may contain data or pointers to other objects in the set.

<a id="b4"></a>

Some dynamic sets presuppose that the keys are drawn from a totally ordered set, such as the real numbers, or the set of all words under the usual alphabetic ordering. A total ordering allows us to define the minimum element of the set, for example, or to speak of the next element larger than a given element in a set.

<a id="b5"></a>

### Operations on dynamic sets

<a id="b6"></a>

Operations on a dynamic set can be grouped into two categories: <strong><em>queries</em></strong>, which simply return information about the set, and <strong><em>modifying operations</em></strong>, which change the set. Here is a list of typical operations. Any specific application will usually require only a few of these to be implemented.

<a id="b7"></a>

SEARCH(<em>S</em>, <em>k</em>)

<a id="b8"></a>

A query that, given a set <em>S</em> and a key value <em>k</em>, returns a pointer <em>x</em> to

<a id="b9"></a>

an element in <em>S</em> such that <em>x</em><em>.</em><em>key</em> = <em>k</em>, or NIL if no such element

<a id="b10"></a>

belongs to <em>S</em>.

<a id="b11"></a>

INSERT(<em>S</em>, <em>x</em>)

<a id="b12"></a>

A modifying operation that adds the element pointed to by <em>x</em> to the

<a id="b13"></a>

set <em>S</em>. We usually assume that any attributes in element <em>x</em> needed by

<a id="b14"></a>

the set implementation have already been initialized.

<a id="b15"></a>

DELETE(<em>S</em>, <em>x</em>)

<a id="b16"></a>

A modifying operation that, given a pointer <em>x</em> to an element in the

<a id="b17"></a>

set <em>S</em>, removes <em>x</em> from <em>S</em>. (Note that this operation takes a pointer to

<a id="b18"></a>

an element <em>x</em>, not a key value.)

<a id="b19"></a>

MINIMUM(<em>S</em>) and MAXIMUM(<em>S</em>)

<a id="b20"></a>

Queries on a totally ordered set <em>S</em> that return a pointer to the

<a id="b21"></a>

element of <em>S</em> with the smallest (for MINIMUM) or largest (for

<a id="b22"></a>

MAXIMUM) key.

<a id="b23"></a>

SUCCESSOR(<em>S</em>, <em>x</em>)

<a id="b24"></a>

A query that, given an element <em>x</em> whose key is from a totally ordered

<a id="b25"></a>

set <em>S</em>, returns a pointer to the next larger element in <em>S</em>, or NIL if <em>x</em> is

<a id="b26"></a>

the maximum element.

<a id="b27"></a>

PREDECESSOR(<em>S</em>, <em>x</em>)

<a id="b28"></a>

A query that, given an element <em>x</em> whose key is from a totally ordered

<a id="b29"></a>

set <em>S</em>, returns a pointer to the next smaller element in <em>S</em>, or NIL if <em>x</em>

<a id="b30"></a>

is the minimum element.

<a id="b31"></a>

In some situations, we can extend the queries SUCCESSOR and PREDECESSOR so that they apply to sets with nondistinct keys. For a set on <em>n</em> keys, the normal presumption is that a call to MINIMUM followed by <em>n</em> – 1 calls to SUCCESSOR enumerates the elements in the set in sorted order.

<a id="b32"></a>

We usually measure the time taken to execute a set operation in terms of the size of the set. For example, [Chapter 13](clrs-13.md) describes a data structure that can support any of the operations listed above on a set of size <em>n</em> in <em>O</em>(lg <em>n</em>) time.

<a id="b33"></a>

Of course, you can always choose to implement a dynamic set with an array. The advantage of doing so is that the algorithms for the dynamic-set operations are simple. The downside, however, is that many of these operations have a worst-case running time of Θ(<em>n</em>). If the array is not sorted, INSERT and DELETE can take Θ(1) time, but the remaining operations take Θ(<em>n</em>) time. If instead the array is maintained in sorted order, then MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR take Θ(1) time; SEARCH takes <em>O</em>(lg <em>n</em>) time if implemented with binary search; but INSERT and DELETE take Θ(<em>n</em>) time in the worst case. The data structures studied in this part improve on the array implementation for many of the dynamic-set operations.

<a id="b34"></a>

### Overview of Part III

<a id="b35"></a>

Chapters 10–13 describe several data structures that we can use to implement dynamic sets. We’ll use many of these data structures later to construct efficient algorithms for a variety of problems. We already saw another important data structure—the heap—in [Chapter 6](clrs-6.md).

<a id="b36"></a>

[Chapter 10](clrs-10.md) presents the essentials of working with simple data structures such as arrays, matrices, stacks, queues, linked lists, and rooted trees. If you have taken an introductory programming course, then much of this material should be familiar to you.

<a id="b37"></a>

[Chapter 11](clrs-11.md) introduces hash tables, a widely used data structure supporting the dictionary operations INSERT, DELETE, and SEARCH. In the worst case, hash tables require Θ(<em>n</em>) time to perform a SEARCH operation, but the expected time for hash-table operations is <em>O</em>(1). We rely on probability to analyze hash-table operations, but you can understand how the operations work even without probability.

<a id="b38"></a>

Binary search trees, which are covered in [Chapter 12](clrs-12.md), support all the dynamic-set operations listed above. In the worst case, each operation takes Θ(<em>n</em>) time on a tree with <em>n</em> elements. Binary search trees serve as the basis for many other data structures.

<a id="b39"></a>

[Chapter 13](clrs-13.md) introduces red-black trees, which are a variant of binary search trees. Unlike ordinary binary search trees, red-black trees are guaranteed to perform well: operations take <em>O</em>(lg <em>n</em>) time in the worst case. A red-black tree is a balanced search tree. [Chapter 18](clrs-18.md) in Part V presents another kind of balanced search tree, called a B-tree. Although the mechanics of red-black trees are somewhat intricate, you can glean most of their properties from the chapter without studying the mechanics in detail. Nevertheless, you probably will find walking through the code to be instructive.
