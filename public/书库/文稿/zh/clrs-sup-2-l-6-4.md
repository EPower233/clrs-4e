# 建堆

原版第 130–131 页 · [English](../en/clrs-sup-2-l-6-4.md) · [目录](../目录.md)

[教材](clrs-6-3.md#b0)

<a id="b0"></a>

给定无序数组 A\[1: n\]，下面的过程将用 A 中的 n 个元素构造一个最大堆。

<a id="b1"></a>

```
BUILD-MAX-HEAP(A, n)
  A.heap-size = n
  for i = ⌊n/2⌋ downto 1
    MAX-HEAPIFY(A, i)
```

<a id="b2"></a>

#### 例

<a id="b3"></a>

对下面的未排序数组 A\[1: 10\] 调用 `BUILD-MAX-HEAP` (A, 10) 构造最大堆，得到的就是第一个例子中的堆。

<a id="b4"></a>

- 将 A.heap-size 设为 10。

<a id="b5"></a>

- i 的初值为 5。

<a id="b6"></a><a id="b7"></a>

- 依次对以下列结点为根的子树调用 `MAX-HEAPIFY`：A\[5\]、A\[4\]、$A[3]$、$A[2]$、$A[1]$。

<a id="b8"></a>

![Diagram from Building a heap](../../assets/supfig/c016.svg)

<a id="b9"></a>

### 正确性

<a id="b10"></a>

> <strong>循环不变式：</strong> 在 <strong>for</strong> 循环的每次迭代开始时，结点 i + 1、i + 2、…、n 各自都是一个最大堆的根。

<a id="b11"></a>

<strong>初始化：</strong> 由[练习 6.1-8](clrs-6-1.md#b26) 可知，结点 ⌊n/2⌋ + 1、⌊n/2⌋ + 2、…、n 都是叶结点，每个叶结点本身就是一个最简单的最大堆的根。由于 <strong>for</strong> 循环第一次迭代开始前有 i = ⌊n/2⌋，因此循环不变式初始成立。

<a id="b12"></a>

<strong>保持：</strong> 结点 i 的孩子的下标都大于 i，因此由循环不变式可知，它们都是最大堆的根。在 i +1, i +2, …, n 都是最大堆的根这一正确前提下，`MAX-HEAPIFY` 使结点 i 成为最大堆的根。每次迭代将 i 减 1 后，循环不变式重新成立。

<a id="b13"></a>

<strong>终止：</strong> 当 i = 0 时，循环终止。根据循环不变式，每个结点，特别是结点 1，都是一个最大堆的根。

<a id="b14"></a>

### 分析

<a id="b15"></a>

- 简单的界：调用 `MAX-HEAPIFY` 共 O(n) 次，每次耗时 O(lg n) ⇒ O(n lg n)。［一般而言，分析时不妨先证明一个容易得到的界，再尝试把它收紧。］

<a id="b16"></a>

- 更紧的分析：注意到，`MAX-HEAPIFY` 的运行时间与调用该过程的结点的高度成线性关系，而大多数结点的高度都很小。高度为 h 的结点有 $\le\left\lceil n/2^{h+1}\right\rceil$ 个（见[练习 6.3-4](clrs-6-3.md#b20)），堆的高度为 ⌊lg n⌋（[练习 6.1-2](clrs-6-1.md#b20)）。

<a id="b17"></a>

对高度为 h 的结点调用 `MAX-HEAPIFY` 所需的时间为 O(h)，因此 `BUILD-MAX-HEAP` 的总代价为

<a id="b18"></a>

$$
\sum_{h=0}^{\lfloor\lg n\rfloor}\left\lceil\frac{n}{2^{h+1}}\right\rceil O(h)=O\left(n\sum_{h=0}^{\lfloor\lg n\rfloor}\frac{h}{2^h}\right).
$$

<a id="b19"></a>

为计算最后一个求和式，将 x = 1/2 代入式 (A.11) $\left(\sum_{k=0}^{\infty}kx^k\right)$，得到

<a id="b20"></a><a id="b21"></a>

$$
\begin{aligned}\sum_{h=0}^{\lfloor\lg n\rfloor}\frac h{2^h}&<\sum_{h=0}^{\infty}\frac h{2^h}\\&=\frac{\frac{1}{2}}{\left(1-\frac{1}{2}\right)^2}\\&= 2.\end{aligned}
$$

<a id="b22"></a>

因此，`BUILD-MAX-HEAP` 的运行时间为 O(n)。

<a id="b23"></a>

要从无序数组构造最小堆，只需将对 `MAX-HEAPIFY` 的调用改为对 `MIN-HEAPIFY` 的调用，同样只需线性时间。
