# 6.4 堆排序算法

原版第 240–243 页 · [English](../en/clrs-6-4.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-6-5.md#b0) · [手册](clrs-sup-2-l-6-5.md#b0)

参校 · 中文第 3 版 · 6.4 堆排序算法 · 第 103 页

<a id="b0"></a>

过程 HEAPSORT 给出了堆排序算法。它首先调用过程 BUILD-MAX-HEAP，在输入数组 <em>A</em>\[1 : <em>n</em>\] 上构建最大堆。由于数组的最大元素存放在根结点 <em>A</em>\[1\] 中，HEAPSORT 只需将它与 <em>A</em>\[<em>n</em>\] 交换，就能把它放到正确的最终位置。随后，只需将 <em>A</em>.heap-<em>size</em> 减 1，即可从堆中去掉结点 <em>n</em>。此时，以根结点的各个子结点为根的子树仍为最大堆，但新的根元素可能违反最大堆性质。为了恢复最大堆性质，过程只需调用 MAX-HEAPIFY(<em>A</em>, 1)，使 <em>A</em>\[1 : <em>n</em> – 1\] 重新成为最大堆。接下来，HEAPSORT 从大小为 <em>n</em> – 1 的最大堆开始重复这一过程，直到处理完大小为 2 的堆。（精确的循环不变式见[练习 6.4-2](clrs-6-4.md#b8)。）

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

[图 6.4](clrs-6-4.md#b3) 给出了第 1 行构建初始最大堆后 HEAPSORT 执行过程的一个例子。图中展示了第 2–5 行 <strong>for</strong> 循环第一次迭代之前和每次迭代之后的最大堆。

<a id="b3"></a>

![Figure 6.4 The operation of HEAPSORT. (a) The max-heap data structure just after BUILD-](../../assets/credA/i4131.svg)

<a id="b4"></a>

<strong>[图 6.4](clrs-6-4.md#b3)</strong> HEAPSORT 的执行过程。(a) 第 1 行的 BUILD-MAX-HEAP 刚构建好的最大堆。(b)–(j) 第 5 行每次调用 MAX-HEAPIFY 结束时的最大堆，图中标出了此时 <em>i</em> 的值。只有蓝色结点仍在堆中。浅棕色结点存放着数组中最大的那些值，并已排好序。(k) 最终得到的有序数组 <em>A</em>。

<a id="b5"></a>

HEAPSORT 过程需要 <em>O</em>(<em>n</em> lg <em>n</em>) 时间，因为调用 BUILD-MAX-HEAP 需要 <em>O</em>(<em>n</em>) 时间，而对 MAX-HEAPIFY 的 <em>n</em> – 1 次调用每次都需要 <em>O</em>(lg <em>n</em>) 时间。

<a id="b6"></a>

### 练习

<a id="b7"></a>

<strong>6.4-1</strong> 仿照[图 6.4](clrs-6-4.md#b3)，图示 HEAPSORT 在数组 <em>A</em> = 〈5, 13, 2, 25, 7, 17, 20, 8, 4〉 上的执行过程。

[答案](clrs-sup-3-s-6-4-1.md#b0) · [手册](clrs-sup-2-s-6-4-1.md#b0)

<a id="b8"></a>

<strong>6.4-2</strong> 利用以下循环不变式论证 HEAPSORT 的正确性。

[答案](clrs-sup-3-s-6-4-2.md#b0) · [手册](clrs-sup-2-s-6-4-2.md#b0)

<a id="b9"></a>

> 在第 2–5 行 <strong>for</strong> 循环的每次迭代开始时，子数组 <em>A</em>\[1 : <em>i</em>\] 是一个最大堆，包含 <em>A</em>\[1 : <em>n</em>\] 中最小的 <em>i</em> 个元素，而子数组 <em>A</em>\[<em>i</em> + 1 : <em>n</em>\] 包含 <em>A</em>\[1 : <em>n</em>\] 中最大的 <em>n</em> – <em>i</em> 个元素，且这些元素已排好序。

<a id="b10"></a>

<strong>6.4-3</strong> 对于长度为 <em>n</em>、已按递增顺序排好的数组 <em>A</em>，HEAPSORT 的运行时间是多少？如果数组已按递减顺序排好呢？

<a id="b11"></a>

<strong>6.4-4</strong> 证明 HEAPSORT 的最坏情况运行时间为 Ω(<em>n</em> lg <em>n</em>)。

<a id="b12"></a>

★ 6.4-5 证明当 <em>A</em> 的所有元素互不相同时，HEAPSORT 的最好情况运行时间为 Ω(<em>n</em> lg <em>n</em>)。
