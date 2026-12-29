# 7.3 随机化快速排序

原版第 267–268 页 · [English](../en/clrs-7-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-7-4.md#b0) · [手册](clrs-sup-2-l-7-4.md#b0)

参校 · 中文第 3 版 · 7.3 快速排序的随机化版本 · 第 114 页

<a id="b0"></a>

在探讨快速排序在平均情况下的行为时，我们假设输入数的所有排列都等可能出现。然而，这一假设并不总是成立，例如[练习 7.2-4](clrs-7-2.md#b29) 的题设所描述的情形就是如此。[第 5.3 节](clrs-5-3.md)表明，有时在算法中巧妙地引入随机化，可以使算法在所有输入上都具有良好的期望性能。对快速排序而言，随机化带来了一个既快速又实用的算法。许多软件库都提供了随机化版本的快速排序，将其作为对大规模数据集排序的首选算法。

<a id="b1"></a>

[第 5.3 节](clrs-5-3.md)的 RANDOMIZED-HIRE-ASSISTANT 过程先显式地对输入做一次随机排列，再运行确定性的 HIRE-ASSISTANT 过程。快速排序也可以这样做，不过用另一种随机化技术能使分析更为简单。随机化版本不再总以 <em>A</em>\[<em>r</em>\] 为主元，而是从子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中随机选取主元，<em>A</em>\[<em>p</em> : <em>r</em>\] 中的每个元素被选中的概率都相同。接着，在划分之前，先把选中的元素与 <em>A</em>\[<em>r</em>\] 交换。由于主元是随机选取的，因此我们预期，从平均情况看，输入数组的划分会相当均衡。

<a id="b2"></a>

对 PARTITION 和 QUICKSORT 只需稍作改动。新的划分过程 RANDOMIZED-PARTITION 只是在执行划分之前多做一次交换。新的快速排序过程 RANDOMIZED-QUICKSORT 则改为调用 RANDOMIZED-PARTITION，取代原来对 PARTITION 的调用。下一节将分析这一算法。

<a id="b3"></a>

```
RANDOMIZED-PARTITION(A, p, r)
1  i = RANDOM(p, r)
2  exchange A[r] with A[i]
3  return PARTITION(A, p, r)
```

<a id="b4"></a>

```
RANDOMIZED-QUICKSORT(A, p, r)
1  if p < r
2      q = RANDOMIZED-PARTITION(A, p, r)
3      RANDOMIZED-QUICKSORT(A, p, q – 1)
4      RANDOMIZED-QUICKSORT(A, q + 1, r)
```

<a id="b5"></a>

### 练习

<a id="b6"></a>

<strong>7.3-1</strong> 为什么对于随机化算法，我们分析其期望运行时间，而不分析其最坏情况运行时间？

[答案](clrs-sup-3-s-7-3-1.md#b0) · [手册](clrs-sup-2-s-7-3-1.md#b0)

<a id="b7"></a>

<strong>7.3-2</strong> 运行 RANDOMIZED-QUICKSORT 时，最坏情况下会调用多少次随机数生成器 RANDOM？最好情况下又如何？用 Θ 记号给出答案。

[答案](clrs-sup-3-s-7-3-2.md#b0) · [手册](clrs-sup-2-s-7-3-2.md#b0)
