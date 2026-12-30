# Building a heap

Source pages 130–131 · [中文](../zh/clrs-sup-2-l-6-4.md) · [目录](../目录.md)

[Textbook](clrs-6-3.md#b0)

<a id="b0"></a>

The following procedure, given an unordered array A\[1: n\], will produce a max-heap of the n elements in A.

<a id="b1"></a>

```
BUILD-MAX-HEAP(A, n)
  A.heap-size = n
  for i = ⌊n/2⌋ downto 1
    MAX-HEAPIFY(A, i)
```

<a id="b2"></a>

#### Example

<a id="b3"></a>

Building a max-heap by calling `BUILD-MAX-HEAP`(A, 10) on the following unsorted array A\[1: 10\] results in the first heap example.

<a id="b4"></a>

- A.heap-<em>size</em> is set to 10.

<a id="b5"></a>

- i starts off as 5.

<a id="b6"></a><a id="b7"></a>

- `MAX-HEAPIFY` is applied to subtrees rooted at nodes (in order): A\[5\], A\[4\], $A[3] ,  A[2] ,  A[1]$.

<a id="b8"></a>

![Diagram from Building a heap](../../assets/supfig/c016.svg)

<a id="b9"></a>

### Correctness

<a id="b10"></a>

> <strong>Loop invariant:</strong> At start of every iteration of <strong>for</strong> loop, each node i + 1, i + 2, ..., n is root of a max-heap.

<a id="b11"></a>

<strong>Initialization:</strong> By [Exercise 6.1-8](clrs-6-1.md#b26), we know that each node ⌊n/2⌋ + 1, ⌊n/2⌋ + 2,..., n is a leaf, which is the root of a trivial max-heap. Since i = ⌊n/2⌋ before the first iteration of the <strong>for</strong> loop, the invariant is initially true.

<a id="b12"></a>

<strong>Maintenance:</strong> Children of node i are indexed higher than i, so by the loop invariant, they are both roots of max-heaps. Correctly assuming that i +1, i +2, …, n are all roots of max-heaps, `MAX-HEAPIFY` makes node i a max-heap root. Decrementing i reestablishes the loop invariant at each iteration.

<a id="b13"></a>

<strong>Termination:</strong> When i = 0, the loop terminates. By the loop invariant, each node, notably node 1, is the root of a max-heap.

<a id="b14"></a>

### Analysis

<a id="b15"></a>

- <strong><em>Simple bound:</em></strong> O(n) calls to `MAX-HEAPIFY`, each of which takes O(lg n) time ⇒ O(n lg n). \[A good approach to analysis in general is to start by proving an easy bound, then try to tighten it.\]

<a id="b16"></a>

- <strong><em>Tighter analysis:</em></strong> Observation: Time to run `MAX-HEAPIFY` is linear in the height of the node it’s run on, and most nodes have small heights. Have $\le\left\lceil n/2^{h+1}\right\rceil$ nodes of height h (see [Exercise 6.3-4](clrs-6-3.md#b20)), and height of heap is ⌊lg n⌋ ([Exercise 6.1-2](clrs-6-1.md#b20)).

<a id="b17"></a>

The time required by `MAX-HEAPIFY` when called on a node of height h is O(h), so the total cost of `BUILD-MAX-HEAP` is

<a id="b18"></a>

$$
\sum_{h=0}^{\lfloor\lg n\rfloor}\left\lceil\frac{n}{2^{h+1}}\right\rceil O(h)=O\left(n\sum_{h=0}^{\lfloor\lg n\rfloor}\frac{h}{2^h}\right).
$$

<a id="b19"></a>

Evaluate the last summation by substituting x = 1/2 in the formula (A.11) $\left(\sum_{k=0}^{\infty}kx^k\right)$, which yields

<a id="b20"></a><a id="b21"></a>

$$
\begin{aligned}\sum_{h=0}^{\lfloor\lg n\rfloor}\frac h{2^h}&<\sum_{h=0}^{\infty}\frac h{2^h}\\&=\frac{\frac{1}{2}}{\left(1-\frac{1}{2}\right)^2}\\&= 2.\end{aligned}
$$

<a id="b22"></a>

Thus, the running time of `BUILD-MAX-HEAP` is O(n).

<a id="b23"></a>

Building a min-heap from an unordered array can be done by calling `MIN-HEAPIFY` instead of `MAX-HEAPIFY`, also taking linear time.
