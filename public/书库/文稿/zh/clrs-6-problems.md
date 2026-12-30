# 思考题

原版第 251–252 页 · [English](../en/clrs-6-problems.md) · [目录](../目录.md)

<a id="b0"></a>

6-1 用插入法建堆

[答案](clrs-sup-3-s-6-1.md#b0) · [手册](clrs-sup-2-s-6-1.md#b0)

<a id="b1"></a>

建堆的一种方法是反复调用 MAX-HEAP-INSERT，将元素逐一插入堆中。考虑过程 [BUILD-MAX-HEAP′](clrs-6-problems.md#b2)。该过程假设插入的对象就是堆元素本身。

<a id="b2"></a>

```
BUILD-MAX-HEAP′ (A, n)
1  A.heap-size = 1
2  for i = 2 to n
3      MAX-HEAP-INSERT(A, A[i], n)
```

<a id="b3"></a>

a. 在同一输入数组上运行过程 BUILD-MAX-HEAP 和 BUILD-MAX-HEAP′，得到的堆是否总是相同？证明两者总是相同，或给出一个反例。

<a id="b4"></a>

b. 证明在最坏情况下，BUILD-MAX-HEAP′ 构建一个含 <em>n</em> 个元素的堆需要 Θ(<em>n</em> lg <em>n</em>) 时间。

<a id="b5"></a>

6-2 d 叉堆的分析

[答案](clrs-sup-3-s-6-2.md#b0) · [手册](clrs-sup-2-s-6-2.md#b0)

<a id="b6"></a>

d 叉堆与二叉堆相似，区别在于，除至多一个非叶结点外，每个非叶结点都有 <em>d</em> 个孩子，而二叉堆中这样的结点有两个孩子。本题各问均假设每次操作维护对象与堆元素之间的映射所需的时间为 <em>O</em>(1)。

<a id="b7"></a>

a. 描述如何用数组表示 <em>d</em> 叉堆。

<a id="b8"></a>

b. 用 Θ 记号将含 <em>n</em> 个元素的 <em>d</em> 叉堆的高度表示为 <em>n</em> 和 <em>d</em> 的函数。

<a id="b9"></a>

c. 给出 <em>d</em> 叉最大堆中 EXTRACT-MAX 的一种高效实现。用 <em>d</em> 和 <em>n</em> 分析其运行时间。

<a id="b10"></a>

d. 给出 <em>d</em> 叉最大堆中 INCREASE-KEY 的一种高效实现。用 <em>d</em> 和 <em>n</em> 分析其运行时间。

<a id="b11"></a>

e. 给出 <em>d</em> 叉最大堆中 INSERT 的一种高效实现。用 <em>d</em> 和 <em>n</em> 分析其运行时间。

<a id="b12"></a>

6-3 杨氏矩阵

[答案](clrs-sup-3-s-6-3.md#b0) · [手册](clrs-sup-2-s-6-3.md#b0)

<a id="b13"></a>

<em>m</em> × <em>n</em> 的杨氏矩阵是一个 <em>m</em> × <em>n</em> 的矩阵，每行的元素从左到右有序，每列的元素从上到下有序。杨氏矩阵中的某些元素可以是 ∞，我们把这些元素视为不存在。因此，一个杨氏矩阵可用于存放 <em>r</em> ≤ <em>mn</em> 个有限数。

<a id="b14"></a>

a. 画出一个包含元素 {9, 16, 3, 2, 4, 8, 5, 14, 12} 的 4 × 4 的杨氏矩阵。

<a id="b15"></a>

b. 论证对于一个 <em>m</em> × <em>n</em> 的杨氏矩阵 <em>Y</em>，若 <em>Y</em> \[1, 1\] = ∞，则该矩阵为空。再论证若 <em>Y</em> \[<em>m</em>, <em>n</em>\] &lt; ∞，则 <em>Y</em> 已满（含有 <em>mn</em> 个元素）。

<a id="b16"></a>

c. 给出一个算法，在非空的 <em>m</em> × <em>n</em> 的杨氏矩阵上用 <em>O</em>(<em>m</em> + <em>n</em>) 时间实现 EXTRACT-MIN。算法应使用一个递归子程序，通过递归求解一个 (<em>m</em> – 1) × <em>n</em> 或 <em>m</em> × (<em>n</em> – 1) 的子问题来求解一个 <em>m</em> × <em>n</em> 的问题。（提示：想想 MAX-HEAPIFY。）解释为什么你实现的 EXTRACT-MIN 的运行时间为 <em>O</em>(<em>m</em> + <em>n</em>)。

<a id="b17"></a>

d. 说明如何在 <em>O</em>(<em>m</em> + <em>n</em>) 时间内向一个未满的 <em>m</em> × <em>n</em> 的杨氏矩阵插入新元素。

<a id="b18"></a>

e. 在不调用其他排序方法作为子程序的前提下，说明如何用一个 <em>n</em> × <em>n</em> 的杨氏矩阵在 <em>O</em>(<em>n</em><sup>3</sup>) 时间内对 <em>n</em><sup>2</sup> 个数排序。

<a id="b19"></a>

f. 给出一个时间复杂度为 <em>O</em>(<em>m</em> + <em>n</em>) 的算法，判定给定的 <em>m</em> × <em>n</em> 的杨氏矩阵中是否存有某个给定的数。
