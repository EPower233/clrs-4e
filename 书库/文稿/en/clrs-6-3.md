# 6.3 Building a heap

Source pages 236–240 · [中文](../zh/clrs-6-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-4.md#b0) · [Manual](clrs-sup-2-l-6-4.md#b0)

参校 · 中文第 3 版 · 6.3 建堆 · 第 101 页

<a id="b0"></a>

The procedure BUILD-MAX-HEAP converts an array <em>A</em>\[1 : <em>n</em>\] into a max-heap by calling MAX-HEAPIFY in a bottom-up manner. [Exercise 6.1-8](clrs-6-1.md#b26) says that the elements in the subarray <em>A</em>\[⌊<em>n</em>/2⌋ + 1 : <em>n</em>\] are all leaves of the tree, and so each is a 1-element heap to begin with. BUILD-MAX-HEAP goes through the remaining nodes of the tree and runs MAX-HEAPIFY on each one. [Figure 6.3](clrs-6-3.md#b7) shows an example of the action of BUILD-MAX-HEAP.

<a id="b1"></a>

```
BUILD-MAX-HEAP(A, n)
1  A.heap-size = n
2  for i = ⌊n/2⌋ downto 1
3      MAX-HEAPIFY(A, i)
```

<a id="b2"></a>

To show why BUILD-MAX-HEAP works correctly, we use the following loop invariant:

<a id="b3"></a>

> At the start of each iteration of the <strong>for</strong> loop of lines 2–3, each node <em>i</em> + 1, <em>i</em> + 2, … , <em>n</em> is the root of a max-heap.

<a id="b4"></a>

We need to show that this invariant is true prior to the first loop iteration, that each iteration of the loop maintains the invariant, that the loop terminates, and that the invariant provides a useful property to show correctness when the loop terminates.

<a id="b5"></a>

<strong>Initialization:</strong> Prior to the first iteration of the loop, <em>i</em> = ⌊<em>n</em>/2⌋. Each node ⌊<em>n</em>/2⌋ + 1, ⌊<em>n</em>/2⌋ + 2, … , <em>n</em> is a leaf and is thus the root of a trivial max-heap.

<a id="b6"></a>

<strong>Maintenance:</strong> To see that each iteration maintains the loop invariant, observe that the children of node <em>i</em> are numbered higher than <em>i</em>. By the loop invariant, therefore, they are both roots of max-heaps. This is precisely the condition required for the call MAX-HEAPIFY(<em>A</em>, <em>i</em>) to make node <em>i</em> a max-heap root. Moreover, the MAX-HEAPIFY call preserves the property that nodes <em>i</em> + 1, <em>i</em> + 2, … , <em>n</em> are all roots of max-heaps. Decrementing <em>i</em> in the <strong>for</strong> loop update reestablishes the loop invariant for the next iteration.

<a id="b7"></a>

![Figure 6.3 The operation of BUILD-MAX-HEAP, showing the data structure before the call …](../../assets/credA/i4115.svg)

<a id="b8"></a>

<strong>[Figure 6.3](clrs-6-3.md#b7)</strong> The operation of BUILD-MAX-HEAP, showing the data structure before the call to MAX-HEAPIFY in line 3 of BUILD-MAX-HEAP. The node indexed by <em>i</em> in each iteration is shown in blue. <strong>(a)</strong> A 10-element input array <em>A</em> and the binary tree it represents. The loop index <em>i</em> refers to node 5 before the call MAX-HEAPIFY(<em>A</em>, <em>i</em>). <strong>(b)</strong> The data structure that results. The loop index <em>i</em> for the next iteration refers to node 4. <strong>(c)–(e)</strong> Subsequent iterations of the <strong>for</strong> loop in BUILD-MAX-HEAP. Observe that whenever MAX-HEAPIFY is called on a node, the two subtrees of that node are both max-heaps. <strong>(f)</strong> The max-heap after BUILD-MAX-HEAP finishes.

<a id="b9"></a>

<strong>Termination:</strong> The loop makes exactly ⌊<em>n</em>/2⌋ iterations, and so it terminates. At termination, <em>i</em> = 0. By the loop invariant, each node 1, 2, … , <em>n</em> is the root of a max-heap. In particular, node 1 is.

<a id="b10"></a>

We can compute a simple upper bound on the running time of BUILD-MAX-HEAP as follows. Each call to MAX-HEAPIFY costs <em>O</em>(lg <em>n</em>) time, and BUILD-MAX-HEAP makes <em>O</em>(<em>n</em>) such calls. Thus, the running time is <em>O</em>(<em>n</em> lg <em>n</em>). This upper bound, though correct, is not as tight as it can be.

<a id="b11"></a>

We can derive a tighter asymptotic bound by observing that the time for MAX-HEAPIFY to run at a node varies with the height of the node in the tree, and that the heights of most nodes are small. Our tighter analysis relies on the properties that an <em>n</em>-element heap has height ⌊lg <em>n</em>⌋ (see [Exercise 6.1-2](clrs-6-1.md#b20)) and at most ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ nodes of any height <em>h</em> (see [Exercise 6.3-4](clrs-6-3.md#b20)).

<a id="b12"></a>

The time required by MAX-HEAPIFY when called on a node of height <em>h</em> is <em>O</em>(<em>h</em>). Letting <em>c</em> be the constant implicit in the asymptotic notation, we can express the total cost of BUILD-MAX-HEAP as being bounded from above by ∑<sub>h=0</sub><sup>⌊lg n⌋</sup> ⌈n/2<sup>h+1</sup>⌉. As [Exercise 6.3-2](clrs-6-3.md#b18) shows, we have ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≥ 1/2 for 0 ≤ <em>h</em> ≤ ⌊lg <em>n</em>⌋. Since ⌈<em>x</em>⌉ ≤ 2<em>x</em> for any <em>x</em> ≥ 1/2, we have ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≤ <em>n</em>/2<sup><em>h</em></sup>. We thus obtain

<a id="b13"></a>

$$
\begin{aligned}&\sum_{h=0}^{\lfloor\lg n\rfloor}\left\lceil\frac n{2^{h+1}}\right\rceil ch\\&\qquad\le\sum_{h=0}^{\lfloor\lg n\rfloor}\frac n{2^h}ch\\&\qquad=cn\sum_{h=0}^{\lfloor\lg n\rfloor}\frac h{2^h}\\&\qquad\le cn\sum_{h=0}^\infty\frac h{2^h}\\&\qquad\le cn\cdot\frac{\frac{1}{2}}{\left(1-\frac{1}{2}\right)^2}&&\text{(by equation (A.11) on page 1142 with }x=\frac{1}{2})\\&\qquad=O(n)\,.\end{aligned}
$$

<a id="b14"></a>

Hence, we can build a max-heap from an unordered array in linear time.

<a id="b15"></a>

To build a min-heap, use the procedure BUILD-MIN-HEAP, which is the same as BUILD-MAX-HEAP but with the call to MAX-HEAPIFY in line 3 replaced by a call to MIN-HEAPIFY (see [Exercise 6.2-3](clrs-6-2.md#b11)). BUILD-MIN-HEAP produces a min-heap from an unordered linear array in linear time.

<a id="b16"></a>

### Exercises

<a id="b17"></a>

<strong>6.3-1</strong> Using [Figure 6.3](clrs-6-3.md#b7) as a model, illustrate the operation of BUILD-MAX-HEAP on the array <em>A</em> = 〈5, 3, 17, 10, 84, 19, 6, 22, 9〉.

<a id="b18"></a>

<strong>6.3-2</strong> Show that ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≥ 1/2 for 0 ≤ <em>h</em> ≤ ⌊lg <em>n</em>⌋.

[Solution](clrs-sup-3-s-6-3-2.md#b0) · [Manual](clrs-sup-2-s-6-3-2.md#b0)

<a id="b19"></a>

<strong>6.3-3</strong> Why does the loop index <em>i</em> in line 2 of BUILD-MAX-HEAP decrease from ⌊<em>n</em>/2⌋ to 1 rather than increase from 1 to ⌊<em>n</em>/2⌋?

[Solution](clrs-sup-3-s-6-3-3.md#b0) · [Manual](clrs-sup-2-s-6-3-3.md#b0)

<a id="b20"></a>

<strong>6.3-4</strong> Show that there are at most ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ nodes of height <em>h</em> in any <em>n</em>-element heap.

[Solution](clrs-sup-3-s-6-3-4.md#b0) · [Manual](clrs-sup-2-s-6-3-4.md#b0)
