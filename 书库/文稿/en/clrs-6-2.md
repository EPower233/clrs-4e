# 6.2 Maintaining the heap property

Source pages 233–236 · [中文](../zh/clrs-6-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-3.md#b0) · [Manual](clrs-sup-2-l-6-3.md#b0)

参校 · 中文第 3 版 · 6.2 维护堆的性质 · 第 99 页

<a id="b0"></a>

The procedure [MAX-HEAPIFY](clrs-6-2.md#b4) maintains the max-heap property. Its inputs are an array <em>A</em> with the <em>heap-</em><em>size</em> attribute and an index <em>i</em> into the array. When it is called, MAX-HEAPIFY assumes that the binary trees rooted at LEFT(<em>i</em>) and RIGHT(<em>i</em>) are max-heaps, but that <em>A</em>\[<em>i</em>\] might be smaller than its children, thus violating the max-heap property. MAX-HEAPIFY lets the value at <em>A</em>\[<em>i</em>\] “float down” in the max-heap so that the subtree rooted at index <em>i</em> obeys the max-heap property.

<a id="b1"></a>

[Figure 6.2](clrs-6-2.md#b2) illustrates the action of MAX-HEAPIFY. Each step determines the largest of the elements <em>A</em>\[<em>i</em>\], <em>A</em>\[LEFT(<em>i</em>)\], and <em>A</em>\[RIGHT(<em>i</em>)\] and stores the index of the largest element in <em>largest</em>. If <em>A</em>\[<em>i</em>\] is largest, then the subtree rooted at node <em>i</em> is already a max-heap and nothing else needs to be done. Otherwise, one of the two children contains the largest element. Positions <em>i</em> and <em>largest</em> swap their contents, which causes node <em>i</em> and its children to satisfy the max-heap property. The node indexed by <em>largest</em>, however, just had its value decreased, and thus the subtree rooted at <em>largest</em> might violate the max-heap property. Consequently, MAX-HEAPIFY calls itself recursively on that subtree.

<a id="b2"></a>

![Figure 6.2 · MAX-HEAPIFY(A, 2)](../../assets/art4/i4103-en.svg)

<a id="b3"></a>

<strong>[Figure 6.2](clrs-6-2.md#b2)</strong> The action of MAX-HEAPIFY(<em>A</em>, 2), where <em>A</em><em>.heap-</em><em>size</em> = 10. The node that potentially violates the max-heap property is shown in blue. <strong>(a)</strong> The initial configuration, with <em>A</em>\[2\] at node <em>i</em> = 2 violating the max-heap property since it is not larger than both children. The max-heap property is restored for node 2 in <strong>(b)</strong> by exchanging <em>A</em>\[2\] with <em>A</em>\[4\], which destroys the max-heap property for node 4. The recursive call MAX-HEAPIFY(<em>A</em>, 4) now has <em>i</em> = 4. After <em>A</em>\[4\] and <em>A</em>\[9\] are swapped, as shown in <strong>(c)</strong>, node 4 is fixed up, and the recursive call MAX-HEAPIFY(<em>A</em>, 9) yields no further change to the data structure.

<a id="b4"></a>

```
MAX-HEAPIFY(A, i)
 1  l = LEFT(i)
 2  r = RIGHT(i)
 3  if l ≤ A.heap-size and A[l] > A[i]
 4      largest = l
 5  else largest = i
 6  if r ≤ A.heap-size and A[r] > A[largest]
 7      largest = r
 8  if largest ≠ i
 9      exchange A[i] with A[largest]
10      MAX-HEAPIFY(A, largest)
```

<a id="b5"></a>

To analyze MAX-HEAPIFY, let <em>T</em> (<em>n</em>) be the worst-case running time that the procedure takes on a subtree of size at most <em>n</em>. For a tree rooted at a given node <em>i</em>, the running time is the Θ(1) time to fix up the relationships among the elements <em>A</em>\[<em>i</em>\], <em>A</em>\[LEFT(<em>i</em>)\], and <em>A</em>\[RIGHT(<em>i</em>)\], plus the time to run MAX-HEAPIFY on a subtree rooted at one of the children of node <em>i</em> (assuming that the recursive call occurs). The children’s subtrees each have size at most 2<em>n</em>/3 (see [Exercise 6.2-2](clrs-6-2.md#b10)), and therefore we can describe the running time of MAX-HEAPIFY by the recurrence

<a id="b6"></a>

$$
T(n) \le T\left(\frac{2n}{3}\right) + \Theta (1).\tag{6.1}
$$

<a id="b7"></a>

The solution to this recurrence, by case 2 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8) on page 102), is <em>T</em> (<em>n</em>) = <em>O</em>(lg <em>n</em>). Alternatively, we can characterize the running time of MAX-HEAPIFY on a node of height <em>h</em> as <em>O</em>(<em>h</em>).

<a id="b8"></a>

### Exercises

<a id="b9"></a>

<strong>6.2-1</strong> Using [Figure 6.2](clrs-6-2.md#b2) as a model, illustrate the operation of MAX-HEAPIFY(<em>A</em>, 3) on the array <em>A</em> = 〈27, 17, 3, 16, 13, 10, 1, 5, 7, 12, 4, 8, 9, 0〉.

<a id="b10"></a>

<strong>6.2-2</strong> Show that each child of the root of an <em>n</em>-node heap is the root of a subtree containing at most 2<em>n</em>/3 nodes. What is the smallest constant <em>α</em> such that each subtree has at most <em>α n</em> nodes? How does that affect the recurrence (6.1) and its solution?

[Solution](clrs-sup-3-s-6-2-2.md#b0) · [Manual](clrs-sup-2-s-6-2-2.md#b0)

<a id="b11"></a>

<strong>6.2-3</strong> Starting with the procedure MAX-HEAPIFY, write pseudocode for the procedure MIN-HEAPIFY(<em>A</em>, <em>i</em>), which performs the corresponding manipulation on a min-heap. How does the running time of MIN-HEAPIFY compare with that of MAX-HEAPIFY?

<a id="b12"></a>

<strong>6.2-4</strong> What is the effect of calling MAX-HEAPIFY(<em>A</em>, <em>i</em>) when the element <em>A</em>\[<em>i</em>\] is larger than its children?

[Solution](clrs-sup-3-s-6-2-4.md#b0) · [Manual](clrs-sup-2-s-6-2-4.md#b0)

<a id="b13"></a>

<strong>6.2-5</strong> What is the effect of calling MAX-HEAPIFY(<em>A</em>, <em>i</em>) for <em>i</em> &gt; <em>A</em><em>.heap-</em><em>size</em>/2?

[Solution](clrs-sup-3-s-6-2-5.md#b0) · [Manual](clrs-sup-2-s-6-2-5.md#b0)

<a id="b14"></a>

<strong>6.2-6</strong> The code for MAX-HEAPIFY is quite efficient in terms of constant factors, except possibly for the recursive call in line 10, for which some compilers might produce inefficient code. Write an efficient MAX-HEAPIFY that uses an iterative control construct (a loop) instead of recursion.

[Solution](clrs-sup-3-s-6-2-6.md#b0) · [Manual](clrs-sup-2-s-6-2-6.md#b0)

<a id="b15"></a>

<strong>6.2-7</strong> Show that the worst-case running time of MAX-HEAPIFY on a heap of size <em>n</em> is Ω(lg <em>n</em>). (<em>Hint:</em> For a heap with <em>n</em> nodes, give node values that cause MAX-HEAPIFY to be called recursively at every node on a simple path from the root down to a leaf.)

[Solution](clrs-sup-3-s-6-2-7.md#b0) · [Manual](clrs-sup-2-s-6-2-7.md#b0)
