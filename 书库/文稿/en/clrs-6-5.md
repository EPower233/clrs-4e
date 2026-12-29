# 6.5 Priority queues

Source pages 243–251 · [中文](../zh/clrs-6-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-6.md#b0) · [Manual](clrs-sup-2-l-6-6.md#b0)

参校 · 中文第 3 版 · 6.5 优先队列 · 第 104 页

<a id="b0"></a>

In [Chapter 8](clrs-8.md), we will see that any comparison-based sorting algorithm requires Ω(<em>n</em> lg <em>n</em>) comparisons and hence Ω(<em>n</em> lg <em>n</em>) time. Therefore, heapsort is asymptotically optimal among comparison-based sorting algorithms. Yet, a good implementation of quicksort, presented in [Chapter 7](clrs-7.md), usually beats it in practice. Nevertheless, the heap data structure itself has many uses. In this section, we present one of the most popular applications of a heap: as an efficient priority queue. As with heaps, priority queues come in two forms: max-priority queues and min-priority queues. We’ll focus here on how to implement max-priority queues, which are in turn based on max-heaps. [Exercise 6.5-3](clrs-6-5.md#b23) asks you to write the procedures for min-priority queues.

<a id="b1"></a>

A <strong><em>priority queue</em></strong> is a data structure for maintaining a set <em>S</em> of elements, each with an associated value called a <strong><em>key</em></strong>. A <strong><em>max-priority queue</em></strong> supports the following operations:

<a id="b2"></a>

INSERT(<em>S</em>, <em>x</em>, <em>k</em>) inserts the element <em>x</em> with key <em>k</em> into the set <em>S</em>, which is equivalent to the operation <em>S</em> = <em>S</em> ⋃ {<em>x</em>}.

<a id="b3"></a>

MAXIMUM(<em>S</em>) returns the element of <em>S</em> with the largest key.

<a id="b4"></a>

EXTRACT-MAX(<em>S</em>) removes and returns the element of <em>S</em> with the largest key.

<a id="b5"></a>

INCREASE-KEY(<em>S</em>, <em>x</em>, <em>k</em>) increases the value of element <em>x</em>’s key to the new value <em>k</em>, which is assumed to be at least as large as <em>x</em>’s current key value.

<a id="b6"></a>

Among their other applications, you can use max-priority queues to schedule jobs on a computer shared among multiple users. The max-priority queue keeps track of the jobs to be performed and their relative priorities. When a job is finished or interrupted, the scheduler selects the highest-priority job from among those pending by calling EXTRACT-MAX. The scheduler can add a new job to the queue at any time by calling INSERT.

<a id="b7"></a>

Alternatively, a <strong><em>min-priority queue</em></strong> supports the operations INSERT, MINIMUM, EXTRACT-MIN, and DECREASE-KEY. A min-priority queue can be used in an event-driven simulator. The items in the queue are events to be simulated, each with an associated time of occurrence that serves as its key. The events must be simulated in order of their time of occurrence, because the simulation of an event can cause other events to be simulated in the future. The simulation program calls EXTRACT-MIN at each step to choose the next event to simulate. As new events are produced, the simulator inserts them into the min-priority queue by calling INSERT. We’ll see other uses for min-priority queues, highlighting the DECREASE-KEY operation, in [Chapters 21](clrs-21.md) and [22](clrs-22.md).

<a id="b8"></a>

When you use a heap to implement a priority queue within a given application, elements of the priority queue correspond to objects in the application. Each object contains a key. If the priority queue is implemented by a heap, you need to determine which application object corresponds to a given heap element, and vice versa. Because the heap elements are stored in an array, you need a way to map application objects to and from array indices.

<a id="b9"></a>

One way to map between application objects and heap elements uses <strong><em>handles</em></strong>, which are additional information stored in the objects and heap elements that give enough information to perform the mapping. Handles are often implemented to be opaque to the surrounding code, thereby maintaining an abstraction barrier between the application and the priority queue. For example, the handle within an application object might contain the corresponding index into the heap array. But since only the code for the priority queue accesses this index, the index is entirely hidden from the application code. Because heap elements change locations within the array during heap operations, an actual implementation of the priority queue, upon relocating a heap element, must also update the array indices in the corresponding handles. Conversely, each element in the heap might contain a pointer to the corresponding application object, but the heap element knows this pointer as only an opaque handle and the application maps this handle to an application object. Typically, the worst-case overhead for maintaining handles is <em>O</em>(1) per access.

<a id="b10"></a>

As an alternative to incorporating handles in application objects, you can store within the priority queue a mapping from application objects to array indices in the heap. The advantage of doing so is that the mapping is contained entirely within the priority queue, so that the application objects need no further embellishment. The disadvantage lies in the additional cost of establishing and maintaining the mapping. One option for the mapping is a hash table (see [Chapter 11](clrs-11.md)).[<sup>1</sup>](clrs-6-notes.md#b5) The added expected time for a hash table to map an object to an array index is just <em>O</em>(1), though the worst-case time can be as bad as Θ(<em>n</em>).

<a id="b11"></a>

Let’s see how to implement the operations of a max-priority queue using a max-heap. In the previous sections, we treated the array elements as the keys to be sorted, implicitly assuming that any satellite data moved with the corresponding keys. When a heap implements a priority queue, we instead treat each array element as a pointer to an object in the priority queue, so that the object is analogous to the satellite data when sorting. We further assume that each such object has an attribute <em>key</em>, which determines where in the heap the object belongs. For a heap implemented by an array <em>A</em>, we refer to <em>A</em>\[<em>i</em>\].<em>key</em>.

<a id="b12"></a>

The procedure [MAX-HEAP-MAXIMUM](clrs-6-5.md#b14) implements the MAXIMUM operation in Θ(1) time, and MAX-HEAP-EXTRACT-MAX implements the operation EXTRACT-MAX. MAX-HEAP-EXTRACT-MAX is similar to the <strong>for</strong> loop body (lines 3–5) of the HEAPSORT procedure. We implicitly assume that MAX-HEAPIFY compares priority-queue objects based on their <em>key</em> attributes. We also assume that when MAX-HEAPIFY exchanges elements in the array, it is exchanging pointers and also that it updates the mapping between objects and array indices. The running time of MAX-HEAP-EXTRACT-MAX is <em>O</em>(lg <em>n</em>), since it performs only a constant amount of work on top of the <em>O</em>(lg <em>n</em>) time for MAX-HEAPIFY, plus whatever overhead is incurred within MAX-HEAPIFY for mapping priority-queue objects to array indices.

<a id="b13"></a>

The procedure [MAX-HEAP-INCREASE-KEY](clrs-6-5.md#b18) implements the INCREASE-KEY operation. It first verifies that the new key <em>k</em> will not cause the key in the object <em>x</em> to decrease, and if there is no problem, it gives <em>x</em> the new key value. The procedure then finds the index <em>i</em> in the array corresponding to object <em>x</em>, so that <em>A</em>\[<em>i</em>\] is <em>x</em>. Because increasing the key of <em>A</em>\[<em>i</em>\] might violate the max-heap property, the procedure then, in a manner reminiscent of the insertion loop (lines 5–7) of [INSERTION-SORT](clrs-2-1.md#b9), traverses a simple path from this node toward the root to find a proper place for the newly increased key. As MAX-HEAP-INCREASE-KEY traverses this path, it repeatedly compares an element’s key to that of its parent, exchanging pointers and continuing if the element’s key is larger, and terminating if the element’s key is smaller, since the max-heap property now holds. (See [Exercise 6.5-7](clrs-6-5.md#b29) for a precise loop invariant.) Like MAX-HEAPIFY when used in a priority queue, MAX-HEAP-INCREASE-KEY updates the information that maps objects to array indices when array elements are exchanged. [Figure 6.5](clrs-6-5.md#b25) shows an example of a MAX-HEAP-INCREASE-KEY operation. In addition to the overhead for mapping priority queue objects to array indices, the running time of MAX-HEAP-INCREASE-KEY on an <em>n</em>-element heap is <em>O</em>(lg <em>n</em>), since the path traced from the node updated in line 3 to the root has length <em>O</em>(lg <em>n</em>).

<a id="b14"></a>

```
MAX-HEAP-MAXIMUM(A)
1  if A.heap-size < 1
2      error “heap underflow”
3  return A[1]
```

<a id="b15"></a>

```
MAX-HEAP-EXTRACT-MAX(A)
1  max = MAX-HEAP-MAXIMUM(A)
2  A[1] = A[A.heap-size]
3  A.heap-size = A.heap-size – 1
4  MAX-HEAPIFY(A, 1)
5  return max
```

<a id="b16"></a>

The procedure [MAX-HEAP-INSERT](clrs-6-5.md#b19) implements the INSERT operation. It takes as inputs the array <em>A</em> implementing the max-heap, the new object <em>x</em> to be inserted into the max-heap, and the size <em>n</em> of array <em>A</em>. The procedure first verifies that the array has room for the new element. It then expands the max-heap by adding to the tree a new leaf whose key is –∞. Then it calls MAX-HEAP-INCREASE-KEY to set the key of this new element to its correct value and maintain the max-heap property. The running time of MAX-HEAP-INSERT on an <em>n</em>-element heap is <em>O</em>(lg <em>n</em>) plus the overhead for mapping priority queue objects to indices.

<a id="b17"></a>

In summary, a heap can support any priority-queue operation on a set of size <em>n</em> in <em>O</em>(lg <em>n</em>) time, plus the overhead for mapping priority queue objects to array indices.

<a id="b18"></a>

```
MAX-HEAP-INCREASE-KEY(A, x, k)
1  if k < x.key
2      error “new key is smaller than current key”
3  x.key = k
4  find the index i in array A where object x occurs
5  while i > 1 and A[PARENT(i)].key < A[i].key
6      exchange A[i] with A[PARENT(i)], updating the information that maps priority queue objects to array indices
7      i = PARENT(i)
```

<a id="b19"></a>

```
MAX-HEAP-INSERT(A, x, n)
1  if A.heap-size == n
2      error “heap overflow”
3  A.heap-size = A.heap-size + 1
4  k = x.key
5  x.key = –∞
6  A[A.heap-size] = x
7  map x to index heap-size in the array
8  MAX-HEAP-INCREASE-KEY(A, x, k)
```

<a id="b20"></a>

### Exercises

<a id="b21"></a>

<strong>6.5-1</strong> Suppose that the objects in a max-priority queue are just keys. Illustrate the operation of MAX-HEAP-EXTRACT-MAX on the heap <em>A</em> = 〈15, 13, 9, 5, 12, 8, 7, 4, 0, 6, 2, 1〉.

<a id="b22"></a>

<strong>6.5-2</strong> Suppose that the objects in a max-priority queue are just keys. Illustrate the operation of MAX-HEAP-INSERT(<em>A</em>, 10) on the heap <em>A</em> = 〈15, 13, 9, 5, 12, 8, 7, 4, 0, 6, 2, 1〉.

[Solution](clrs-sup-3-s-6-5-2.md#b0) · [Manual](clrs-sup-2-s-6-5-2.md#b0)

<a id="b23"></a>

<strong>6.5-3</strong> Write pseudocode to implement a min-priority queue with a min-heap by writing the procedures MIN-HEAP-MINIMUM, MIN-HEAP-EXTRACT-MIN, MIN-HEAP-DECREASE-KEY, and MIN-HEAP-INSERT.

<a id="b24"></a>

<strong>6.5-4</strong> Write pseudocode for the procedure MAX-HEAP-DECREASE-KEY(<em>A</em>, <em>x</em>, <em>k</em>) in a max-heap. What is the running time of your procedure?

[Solution](clrs-sup-3-s-6-5-4.md#b0) · [Manual](clrs-sup-2-s-6-5-4.md#b0)

<a id="b25"></a>

![Figure 6.5 · Increasing a key in a max-heap](../../assets/art4/i4155-en.svg)

<a id="b26"></a>

<strong>[Figure 6.5](clrs-6-5.md#b25)</strong> The operation of MAX-HEAP-INCREASE-KEY. Only the key of each element in the priority queue is shown. The node indexed by <em>i</em> in each iteration is shown in blue. <strong>(a)</strong> The max-heap of [Figure 6.4](clrs-6-4.md#b3)(a) with <em>i</em> indexing the node whose key is about to be increased. <strong>(b)</strong> This node has its key increased to 15. <strong>(c)</strong> After one iteration of the <strong>while</strong> loop of lines 5–7, the node and its parent have exchanged keys, and the index <em>i</em> moves up to the parent. <strong>(d)</strong> The max-heap after one more iteration of the <strong>while</strong> loop. At this point, <em>A</em>\[PARENT(<em>i</em>)\] ≥ <em>A</em>\[<em>i</em>\]. The max-heap property now holds and the procedure terminates.

<a id="b27"></a>

<strong>6.5-5</strong> Why does MAX-HEAP-INSERT bother setting the key of the inserted object to –∞ in line 5 given that line 8 will set the object’s key to the desired value?

[Solution](clrs-sup-3-s-6-5-5.md#b0) · [Manual](clrs-sup-2-s-6-5-5.md#b0)

<a id="b28"></a>

<strong>6.5-6</strong> Professor Uriah suggests replacing the <strong>while</strong> loop of lines 5–7 in MAX-HEAP-INCREASE-KEY by a call to MAX-HEAPIFY. Explain the flaw in the professor’s idea.

<a id="b29"></a>

<strong>6.5-7</strong> Argue the correctness of MAX-HEAP-INCREASE-KEY using the following loop invariant:

[Solution](clrs-sup-3-s-6-5-7.md#b0) · [Manual](clrs-sup-2-s-6-5-7.md#b0)

<a id="b30"></a>

At the start of each iteration of the <strong>while</strong> loop of lines 5–7:

<a id="b31"></a>

a. If both nodes PARENT(<em>i</em>) and LEFT(<em>i</em>) exist, then <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em> ≥ <em>A</em>\[LEFT(<em>i</em>)\].<em>key</em>.

<a id="b32"></a>

b. If both nodes PARENT(<em>i</em>) and RIGHT(<em>i</em>) exist, then <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em> ≥ <em>A</em>\[RIGHT(<em>i</em>)\].<em>key</em>.

<a id="b33"></a>

c. The subarray <em>A</em>\[1 : <em>A</em><em>.heap-</em><em>size</em>\] satisfies the max-heap property, except that there may be one violation, which is that <em>A</em>\[<em>i</em>\].<em>key</em> may be greater than <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em>.

<a id="b34"></a>

You may assume that the subarray <em>A</em>\[1 : <em>A</em><em>.heap-</em><em>size</em>\] satisfies the max-heap property at the time MAX-HEAP-INCREASE-KEY is called.

<a id="b35"></a>

<strong>6.5-8</strong> Each exchange operation on line 6 of MAX-HEAP-INCREASE-KEY typically requires three assignments, not counting the updating of the mapping from objects to array indices. Show how to use the idea of the inner loop of INSERTION-SORT to reduce the three assignments to just one assignment.

[Solution](clrs-sup-3-s-6-5-8.md#b0) · [Manual](clrs-sup-2-s-6-5-8.md#b0)

<a id="b36"></a>

<strong>6.5-9</strong> Show how to implement a first-in, first-out queue with a priority queue. Show how to implement a stack with a priority queue. (Queues and stacks are defined in [Section 10.1.3](clrs-10-1.md#b16).)

[Solution](clrs-sup-3-s-6-5-9.md#b0) · [Manual](clrs-sup-2-s-6-5-9.md#b0)

<a id="b37"></a>

<strong>6.5-10</strong> The operation MAX-HEAP-DELETE(<em>A</em>, <em>x</em>) deletes the object <em>x</em> from max-heap <em>A</em>. Give an implementation of MAX-HEAP-DELETE for an <em>n</em>-element max-heap that runs in <em>O</em>(lg <em>n</em>) time plus the overhead for mapping priority queue objects to array indices.

[Solution](clrs-sup-3-s-6-5-10.md#b0) · [Manual](clrs-sup-2-s-6-5-10.md#b0)

<a id="b38"></a>

<strong>6.5-11</strong> Give an <em>O</em>(<em>n</em> lg <em>k</em>)-time algorithm to merge <em>k</em> sorted lists into one sorted list, where <em>n</em> is the total number of elements in all the input lists. (<em>Hint:</em> Use a min-heap for <em>k</em>-way merging.)

[Solution](clrs-sup-3-s-6-5-11.md#b0) · [Manual](clrs-sup-2-s-6-5-11.md#b0)
