# 6.4 The heapsort algorithm

Source pages 240–243 · [中文](../zh/clrs-6-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-5.md#b0) · [Manual](clrs-sup-2-l-6-5.md#b0)

参校 · 中文第 3 版 · 6.4 堆排序算法 · 第 103 页

<a id="b0"></a>

The heapsort algorithm, given by the procedure HEAPSORT, starts by calling the BUILD-MAX-HEAP procedure to build a max-heap on the input array <em>A</em>\[1 : <em>n</em>\]. Since the maximum element of the array is stored at the root <em>A</em>\[1\], HEAPSORT can place it into its correct final position by exchanging it with <em>A</em>\[<em>n</em>\]. If the procedure then discards node <em>n</em> from the heap—and it can do so by simply decrementing <em>A</em><em>.heap-</em><em>size</em>—the children of the root remain max-heaps, but the new root element might violate the max-heap property. To restore the max-heap property, the procedure just calls MAX-HEAPIFY(<em>A</em>, 1), which leaves a max-heap in <em>A</em>\[1 : <em>n</em> – 1\]. The HEAPSORT procedure then repeats this process for the max-heap of size <em>n</em> – 1 down to a heap of size 2. (See [Exercise 6.4-2](clrs-6-4.md#b8) for a precise loop invariant.)

<a id="b1"></a>

```
HEAPSORT(A, n)
1  BUILD-MAX-HEAP(A, n)
2  for i = n downto 2
3      exchange A[1] with A[i]
4      A.heap-size = A.heap-size – 1
5      MAX-HEAPIFY(A, 1)
```

<a id="b2"></a>

[Figure 6.4](clrs-6-4.md#b3) shows an example of the operation of HEAPSORT after line 1 has built the initial max-heap. The figure shows the max-heap before the first iteration of the <strong>for</strong> loop of lines 2–5 and after each iteration.

<a id="b3"></a>

![Figure 6.4 The operation of HEAPSORT. (a) The max-heap data structure just after BUILD-](../../assets/credA/i4131.svg)

<a id="b4"></a>

<strong>[Figure 6.4](clrs-6-4.md#b3)</strong> The operation of HEAPSORT. <strong>(a)</strong> The max-heap data structure just after BUILD-MAX-HEAP has built it in line 1. <strong>(b)–(j)</strong> The max-heap just after each call of MAX-HEAPIFY in line 5, showing the value of <em>i</em> at that time. Only blue nodes remain in the heap. Tan nodes contain the largest values in the array, in sorted order. <strong>(k)</strong> The resulting sorted array <em>A</em>.

<a id="b5"></a>

The HEAPSORT procedure takes <em>O</em>(<em>n</em> lg <em>n</em>) time, since the call to BUILD-MAX-HEAP takes <em>O</em>(<em>n</em>) time and each of the <em>n</em> – 1 calls to MAX-HEAPIFY takes <em>O</em>(lg <em>n</em>) time.

<a id="b6"></a>

### Exercises

<a id="b7"></a>

<strong>6.4-1</strong> Using [Figure 6.4](clrs-6-4.md#b3) as a model, illustrate the operation of HEAPSORT on the array <em>A</em> = 〈5, 13, 2, 25, 7, 17, 20, 8, 4〉.

[Solution](clrs-sup-3-s-6-4-1.md#b0) · [Manual](clrs-sup-2-s-6-4-1.md#b0)

<a id="b8"></a>

<strong>6.4-2</strong> Argue the correctness of HEAPSORT using the following loop invariant:

[Solution](clrs-sup-3-s-6-4-2.md#b0) · [Manual](clrs-sup-2-s-6-4-2.md#b0)

<a id="b9"></a>

> At the start of each iteration of the <strong>for</strong> loop of lines 2–5, the subarray <em>A</em>\[1 : <em>i</em>\] is a max-heap containing the <em>i</em> smallest elements of <em>A</em>\[1 : <em>n</em>\], and the subarray <em>A</em>\[<em>i</em> + 1 : <em>n</em>\] contains the <em>n</em> – <em>i</em> largest elements of <em>A</em>\[1 : <em>n</em>\], sorted.

<a id="b10"></a>

<strong>6.4-3</strong> What is the running time of HEAPSORT on an array <em>A</em> of length <em>n</em> that is already sorted in increasing order? How about if the array is already sorted in decreasing order?

<a id="b11"></a>

<strong>6.4-4</strong> Show that the worst-case running time of HEAPSORT is Ω(<em>n</em> lg <em>n</em>).

<a id="b12"></a>

<strong>★ 6.4-5</strong> Show that when all the elements of <em>A</em> are distinct, the best-case running time of HEAPSORT is Ω(<em>n</em> lg <em>n</em>).
