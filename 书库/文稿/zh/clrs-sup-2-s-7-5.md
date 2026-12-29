# 思考题 7-5 解答

原版第 168–169 页 · [English](../en/clrs-sup-2-s-7-5.md) · [目录](../目录.md)

[原题](clrs-7-problems.md#b38)

<a id="b0"></a>

a. `TRE-QUICKSORT` 所做的工作与 `QUICKSORT` 完全相同，因此能正确排序。

<a id="b1"></a>

`QUICKSORT` 和 `TRE-QUICKSORT` 做相同的划分，然后都以 A, p, q − 1 为参数调用自身。随后 `QUICKSORT` 再次调用自身，所用的

<a id="b2"></a>

> <sup>1</sup> 还有，Curly 是个笨蛋。

<a id="b3"></a>

参数为 A, q + 1, r。`TRE-QUICKSORT` 则设置 p = q + 1，再执行一次 <strong>while</strong> 循环的迭代。这与使用参数 A, q + 1, r 调用自身所执行的操作完全相同，因为两种情况下，第一个和第三个参数（A 和 r）的值都保持不变，而 p 的值都是原来 q + 1 的值。

<a id="b4"></a>

b. 对于包含 n 个元素的输入数组，若存在 Θ(n) 层对 `TRE-QUICKSORT` 的递归调用，`TRE-QUICKSORT` 的栈深度就为 Θ(n)。如果每次调用 `PARTITION` (A, p, r) 都返回 q = r，就会发生这种情况。此时的递归调用序列为

<a id="b5"></a>

`TRE-QUICKSORT`(A, 1, n), `TRE-QUICKSORT`(A, 1, n − 1), `TRE-QUICKSORT`(A, 1, n − 2), $\vdots$

<a id="b6"></a>

`TRE-QUICKSORT`(A, 1, 1).

<a id="b7"></a>

任何已经按递增顺序排好的数组都会使 TRE-`QUICKSORT` 表现出这种行为。

<a id="b8"></a>

c. 第 (b) 问中的情形暴露出这样一个问题：每次执行 `TRE-QUICKSORT` 都会在几乎相同的范围上再次调用 `TRE-QUICKSORT`。为避免这种情况，必须修改 `TRE-QUICKSORT`，使递归调用处理数组中较小的区间。以下 TRE-`QUICKSORT` 变体检查 `PARTITION` 划分出的两个子数组中哪一个更小，再对较小的子数组递归。该子数组的规模至多为当前数组的一半。由于每次递归调用都使数组规模至少减半，所以最坏情况下递归调用的层数、进而栈深度都是 Θ(lg n)。注意，无论采用何种划分方式，这种方法都有效（只要 `PARTITION` 过程的功能与[第 7.1 节](clrs-7-1.md)给出的过程相同）。

<a id="b9"></a>

```
TRE-QUICKSORT′(A, p, r)
  while p < r
    // 先划分，再对较小的子数组排序。
    q = PARTITION(A, p, r)
    if q − p < r − q
      TRE-QUICKSORT′(A, p, q − 1)
      p = q + 1
    else TRE-QUICKSORT′(A, q + 1, r)
      r = q − 1
```

<a id="b10"></a>

期望运行时间不受影响，因为所做的工作与以前完全相同：产生相同的划分，对相同的子数组排序。
