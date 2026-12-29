# 6.2 维护堆性质

原版第 233–236 页 · [English](../en/clrs-6-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-6-3.md#b0) · [手册](clrs-sup-2-l-6-3.md#b0)

参校 · 中文第 3 版 · 6.2 维护堆的性质 · 第 99 页

<a id="b0"></a>

过程 [MAX-HEAPIFY](clrs-6-2.md#b4) 用于维护最大堆性质。它的输入是一个带有 heap-<em>size</em> 属性的数组 <em>A</em> 和该数组的一个下标 <em>i</em>。调用 MAX-HEAPIFY 时，假定以 LEFT(<em>i</em>) 和 RIGHT(<em>i</em>) 为根的二叉树都是最大堆，但 <em>A</em>\[<em>i</em>\] 可能小于其子结点的值，从而违反最大堆性质。MAX-HEAPIFY 让 <em>A</em>\[<em>i</em>\] 的值在最大堆中“下沉”，使以下标 <em>i</em> 所指结点为根的子树满足最大堆性质。

<a id="b1"></a>

[图 6.2](clrs-6-2.md#b2) 展示了 MAX-HEAPIFY 的执行过程。每一步都从元素 <em>A</em>\[<em>i</em>\], <em>A</em>\[LEFT(<em>i</em>)\] 和 <em>A</em>\[RIGHT(<em>i</em>)\] 中找出最大的元素，并将其下标存入 largest。如果 <em>A</em>\[<em>i</em>\] 最大，那么以结点 <em>i</em> 为根的子树已经是最大堆，无须再做任何操作。否则，最大的元素在两个子结点之一中。交换位置 <em>i</em> 和 largest 的内容后，结点 <em>i</em> 与其子结点便满足最大堆性质。然而，下标为 largest 的结点的值刚刚减小了，因此以 largest 为根的子树可能违反最大堆性质。于是，MAX-HEAPIFY 对这棵子树递归调用自身。

<a id="b2"></a>

![图 6.2 · MAX-HEAPIFY(A, 2) 的调整过程](../../assets/art4/i4103-zh.svg)

<a id="b3"></a>

<strong>[图 6.2](clrs-6-2.md#b2)</strong> MAX-HEAPIFY(<em>A</em>, 2) 的执行过程，其中 <em>A</em>.heap-<em>size</em> = 10。可能违反最大堆性质的结点用蓝色表示。(a) 初始状态。结点 <em>i</em> = 2 处的 <em>A</em>\[2\] 比两个孩子的值都小，违反了最大堆性质。(b) 交换 <em>A</em>\[2\] 和 <em>A</em>\[4\] 后，结点 2 恢复了最大堆性质，结点 4 的最大堆性质却遭到破坏。此时递归调用 MAX-HEAPIFY(<em>A</em>, 4)，其中 <em>i</em> = 4。(c) 交换 <em>A</em>\[4\] 和 <em>A</em>\[9\] 后，结点 4 也已调整好，递归调用 MAX-HEAPIFY(<em>A</em>, 9) 不再改变数据结构。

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

为了分析 MAX-HEAPIFY，设 <em>T</em> (<em>n</em>) 为该过程在大小至多为 <em>n</em> 的子树上的最坏情况运行时间。对于以给定结点 <em>i</em> 为根的树，运行时间包括两部分，一是调整元素 <em>A</em>\[<em>i</em>\], <em>A</em>\[LEFT(<em>i</em>)\] 和 <em>A</em>\[RIGHT(<em>i</em>)\] 之间的关系所需的 Θ(1) 时间，二是在以结点 <em>i</em> 的某个子结点为根的子树上执行 MAX-HEAPIFY 所需的时间（假定发生了递归调用）。每个子结点所对应的子树的大小至多为 2<em>n</em>/3（见[练习 6.2-2](clrs-6-2.md#b10)），因此可以用以下递归式描述 MAX-HEAPIFY 的运行时间

<a id="b6"></a>

$$
T(n) \le T\left(\frac{2n}{3}\right) + \Theta (1).\tag{6.1}
$$

<a id="b7"></a>

根据主定理（第 102 页的[定理 4.1](clrs-4-5.md#b8)）的情形 2，该递归式的解为 <em>T</em> (<em>n</em>) = <em>O</em>(lg <em>n</em>)。也可以用结点的高度 <em>h</em> 来描述 MAX-HEAPIFY 在该结点上的运行时间，即 <em>O</em>(<em>h</em>)。

<a id="b8"></a>

### 练习

<a id="b9"></a>

<strong>6.2-1</strong> 仿照[图 6.2](clrs-6-2.md#b2)，画图说明 MAX-HEAPIFY(<em>A</em>, 3) 在数组 <em>A</em> = 〈27, 17, 3, 16, 13, 10, 1, 5, 7, 12, 4, 8, 9, 0〉 上的执行过程。

<a id="b10"></a>

<strong>6.2-2</strong> 证明在含 <em>n</em> 个结点的堆中，根结点的每个子结点所对应的子树至多含 2<em>n</em>/3 个结点。要使每棵这样的子树至多含 <em>α n</em> 个结点，常数 <em>α</em> 最小可取多少？这对递归式 (6.1) 及其解有何影响？

[答案](clrs-sup-3-s-6-2-2.md#b0) · [手册](clrs-sup-2-s-6-2-2.md#b0)

<a id="b11"></a>

<strong>6.2-3</strong> 以过程 MAX-HEAPIFY 为基础，写出在最小堆上执行相应操作的过程 MIN-HEAPIFY(<em>A</em>, <em>i</em>) 的伪代码。MIN-HEAPIFY 与 MAX-HEAPIFY 的运行时间相比如何？

<a id="b12"></a>

<strong>6.2-4</strong> 如果元素 <em>A</em>\[<em>i</em>\] 大于其子结点的值，调用 MAX-HEAPIFY(<em>A</em>, <em>i</em>) 会有什么效果？

[答案](clrs-sup-3-s-6-2-4.md#b0) · [手册](clrs-sup-2-s-6-2-4.md#b0)

<a id="b13"></a>

<strong>6.2-5</strong> 当 <em>i</em> &gt; <em>A</em>.heap-<em>size</em>/2 时，调用 MAX-HEAPIFY(<em>A</em>, <em>i</em>) 会有什么效果？

[答案](clrs-sup-3-s-6-2-5.md#b0) · [手册](clrs-sup-2-s-6-2-5.md#b0)

<a id="b14"></a>

<strong>6.2-6</strong> 从常数因子来看，MAX-HEAPIFY 的代码相当高效，唯一可能的例外是第 10 行的递归调用，有些编译器可能为它生成效率较低的代码。用迭代控制结构（循环）代替递归，写出高效的 MAX-HEAPIFY。

[答案](clrs-sup-3-s-6-2-6.md#b0) · [手册](clrs-sup-2-s-6-2-6.md#b0)

<a id="b15"></a>

<strong>6.2-7</strong> 证明 MAX-HEAPIFY 在大小为 <em>n</em> 的堆上的最坏情况运行时间为 Ω(lg <em>n</em>)。（提示：对于含 <em>n</em> 个结点的堆，请给出各结点的值，使得在从根结点到某个叶结点的一条简单路径上，每个结点都会引发对 MAX-HEAPIFY 的递归调用。）

[答案](clrs-sup-3-s-6-2-7.md#b0) · [手册](clrs-sup-2-s-6-2-7.md#b0)
