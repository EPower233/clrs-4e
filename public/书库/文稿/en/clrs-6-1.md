# 6.1 Heaps

Source pages 229–233 · [中文](../zh/clrs-6-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-2.md#b0) · [Manual](clrs-sup-2-l-6-2.md#b0)

参校 · 中文第 3 版 · 6.1 堆 · 第 98 页

<a id="b0"></a>

The <strong><em>(binary) heap</em></strong> data structure is an array object that we can view as a nearly complete binary tree (see Section B.5.3), as shown in [Figure 6.1](clrs-6-1.md#b1). Each node of the tree corresponds to an element of the array. The tree is completely filled on all levels except possibly the lowest, which is filled from the left up to a point. An array <em>A</em>\[1 : <em>n</em>\] that represents a heap is an object with an attribute <em>A</em><em>.heap-</em><em>size</em>, which represents how many elements in the heap are stored within array <em>A</em>. That is, although <em>A</em>\[1 : <em>n</em>\] may contain numbers, only the elements in <em>A</em>\[1 : <em>A</em><em>.heap-</em><em>size</em>\], where 0 ≤ <em>A</em><em>.heap-</em><em>size</em> ≤ <em>n</em>, are valid elements of the heap. If <em>A</em><em>.heap-</em><em>size</em> = 0, then the heap is empty. The root of the tree is <em>A</em>\[1\], and given the index <em>i</em> of a node, there’s a simple way to compute the indices of its parent, left child, and right child with the one-line procedures PARENT, LEFT, and RIGHT.

<a id="b1"></a>

![Figure 6.1 · Two views of a max-heap](../../assets/art4/i4088-en.svg)

<a id="b2"></a>

<strong>[Figure 6.1](clrs-6-1.md#b1)</strong> A max-heap viewed as <strong>(a)</strong> a binary tree and <strong>(b)</strong> an array. The number within the circle at each node in the tree is the value stored at that node. The number above a node is the corresponding index in the array. Above and below the array are lines showing parent-child relationships, with parents always to the left of their children. The tree has height 3, and the node at index 4 (with value 8) has height 1.

<a id="b3"></a>

```
PARENT(i)
1  return ⌊i/2⌋
```

<a id="b4"></a>

```
LEFT(i)
1  return 2i
```

<a id="b5"></a>

```
RIGHT(i)
1  return 2i + 1
```

<a id="b6"></a>

On most computers, the LEFT procedure can compute 2<em>i</em> in one instruction by simply shifting the binary representation of <em>i</em> left by one bit position. Similarly, the RIGHT procedure can quickly compute 2<em>i</em> + 1 by shifting the binary representation of <em>i</em> left by one bit position and then adding 1. The PARENT procedure can compute ⌊<em>i</em>/2⌋ by shifting <em>i</em> right one bit position. Good implementations of heapsort often implement these procedures as macros or inline procedures.

<a id="b7"></a>

There are two kinds of binary heaps: max-heaps and min-heaps. In both kinds, the values in the nodes satisfy a <strong><em>heap property</em></strong>, the specifics of which depend on the kind of heap. In a <strong><em>max-heap</em></strong>, the <strong><em>max-heap property</em></strong> is that for every node <em>i</em> other than the root,

<a id="b8"></a>

<em>A</em>\[PARENT(<em>i</em>)\] ≥ <em>A</em>\[<em>i</em>\],

<a id="b9"></a>

that is, the value of a node is at most the value of its parent. Thus, the largest element in a max-heap is stored at the root, and the subtree rooted at a node contains values no larger than that contained at the node itself. A <strong><em>min-heap</em></strong> is organized in the opposite way: the <strong><em>min-heap property</em></strong> is that for every node <em>i</em> other than the root,

<a id="b10"></a>

<em>A</em>\[PARENT(<em>i</em>)\] ≤ <em>A</em>\[<em>i</em>\].

<a id="b11"></a>

The smallest element in a min-heap is at the root.

<a id="b12"></a>

The heapsort algorithm uses max-heaps. Min-heaps commonly implement priority queues, which we discuss in [Section 6.5](clrs-6-5.md). We’ll be precise in specifying whether we need a max-heap or a min-heap for any particular application, and when properties apply to either max-heaps or min-heaps, we just use the term “heap.”

<a id="b13"></a>

Viewing a heap as a tree, we define the <strong><em>height</em></strong> of a node in a heap to be the number of edges on the longest simple downward path from the node to a leaf, and we define the height of the heap to be the height of its root. Since a heap of <em>n</em> elements is based on a complete binary tree, its height is Θ(lg <em>n</em>) (see [Exercise 6.1-2](clrs-6-1.md#b20)). As we’ll see, the basic operations on heaps run in time at most proportional to the height of the tree and thus take <em>O</em>(lg <em>n</em>) time. The remainder of this chapter presents some basic procedures and shows how they are used in a sorting algorithm and a priority-queue data structure.

<a id="b14"></a>

- The MAX-HEAPIFY procedure, which runs in <em>O</em>(lg <em>n</em>) time, is the key to maintaining the max-heap property.

<a id="b15"></a>

- The BUILD-MAX-HEAP procedure, which runs in linear time, produces a max-heap from an unordered input array.

<a id="b16"></a>

- The HEAPSORT procedure, which runs in <em>O</em>(<em>n</em> lg <em>n</em>) time, sorts an array in place.

<a id="b17"></a>

- The procedures MAX-HEAP-INSERT, MAX-HEAP-EXTRACT-MAX, MAX-HEAP-INCREASE-KEY, and MAX-HEAP-MAXIMUM allow the heap data structure to implement a priority queue. They run in <em>O</em>(lg <em>n</em>) time plus the time for mapping between objects being inserted into the priority queue and indices in the heap.

<a id="b18"></a>

### Exercises

<a id="b19"></a>

<strong>6.1-1</strong> What are the minimum and maximum numbers of elements in a heap of height <em>h</em>?

[Solution](clrs-sup-3-s-6-1-1.md#b0) · [Manual](clrs-sup-2-s-6-1-1.md#b0)

<a id="b20"></a>

<strong>6.1-2</strong> Show that an <em>n</em>-element heap has height ⌊lg <em>n</em>⌋.

[Solution](clrs-sup-3-s-6-1-2.md#b0) · [Manual](clrs-sup-2-s-6-1-2.md#b0)

<a id="b21"></a>

<strong>6.1-3</strong> Show that in any subtree of a max-heap, the root of the subtree contains the largest value occurring anywhere in that subtree.

[Solution](clrs-sup-3-s-6-1-3.md#b0) · [Manual](clrs-sup-2-s-6-1-3.md#b0)

<a id="b22"></a>

<strong>6.1-4</strong> Where in a max-heap might the smallest element reside, assuming that all elements are distinct?

[Solution](clrs-sup-3-s-6-1-4.md#b0) · [Manual](clrs-sup-2-s-6-1-4.md#b0)

<a id="b23"></a>

<strong>6.1-5</strong> At which levels in a max-heap might the <em>k</em>th largest element reside, for 2 ≤ <em>k</em> ≤ ⌊<em>n</em>/2⌋, assuming that all elements are distinct?

[Solution](clrs-sup-3-s-6-1-5.md#b0) · [Manual](clrs-sup-2-s-6-1-5.md#b0)

<a id="b24"></a>

<strong>6.1-6</strong> Is an array that is in sorted order a min-heap?

[Solution](clrs-sup-3-s-6-1-6.md#b0) · [Manual](clrs-sup-2-s-6-1-6.md#b0)

<a id="b25"></a>

<strong>6.1-7</strong> Is the array with values 〈33, 19, 20, 15, 13, 10, 2, 13, 16, 12〉 a max-heap?

[Solution](clrs-sup-3-s-6-1-7.md#b0) · [Manual](clrs-sup-2-s-6-1-7.md#b0)

<a id="b26"></a>

<strong>6.1-8</strong> Show that, with the array representation for storing an <em>n</em>-element heap, the leaves are the nodes indexed by ⌊<em>n</em>/2⌋ + 1, ⌊<em>n</em>/2⌋ + 2, … , <em>n</em>.

[Solution](clrs-sup-3-s-6-1-8.md#b0) · [Manual](clrs-sup-2-s-6-1-8.md#b0)
