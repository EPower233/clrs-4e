# 维护堆性质

原版第 128–130 页 · [English](../en/clrs-sup-2-l-6-3.md) · [目录](../目录.md)

[教材](clrs-6-2.md#b0)

<a id="b0"></a>

`MAX-HEAPIFY` 是操作最大堆的一个重要过程，用于维护最大堆性质。

<a id="b1"></a>

- 执行 `MAX-HEAPIFY` 前，A\[i\] 可能小于其孩子结点的值。

<a id="b2"></a>

- 假设 i 的左、右子树都是最大堆。（左、右子树内部均满足最大堆性质。在以 i 为根的子树中，只有 i 与其孩子结点之间可能违反最大堆性质。）

<a id="b3"></a>

- 执行 `MAX-HEAPIFY` 后，以 i 为根的子树是最大堆。

<a id="b4"></a>

```
MAX-HEAPIFY(A, i)
  l = LEFT(i)
  r = RIGHT(i)
  if l ≤ A.heap-size and A[l] > A[i]
    largest = l
  else largest = i
  if r ≤ A.heap-size and A[r] > A[largest]
    largest = r
  if largest ≠ i
    exchange A[i] with A[largest]
    MAX-HEAPIFY(A, largest)
```

<a id="b5"></a>

`MAX-HEAPIFY` 的工作方式如下：

<a id="b6"></a>

- 比较 A\[i\]、A\[ `LEFT` (i)\] 和 A\[ `RIGHT` (i)\]。

<a id="b7"></a>

- 必要时，将 A\[i\] 与两个孩子中值较大的那个交换，以保持堆性质。

<a id="b8"></a>

- 沿堆向下不断比较和交换，直到以 i 为根的子树成为最大堆。如果到达叶结点，那么以该叶结点为根的子树显然是最大堆。

<a id="b9"></a>

对下面的示例堆运行 `MAX-HEAPIFY`。

<a id="b10"></a>

![Diagram from Maintaining the heap property](../../assets/supfig/c015.svg)

<a id="b11"></a>

- 结点 2 违反最大堆性质。

<a id="b12"></a>

- 将结点 2 与其孩子结点比较，然后将它与两个孩子中值较大的那个交换。

<a id="b13"></a>

- 沿树继续向下交换，直到该值恰好位于一棵满足最大堆性质的子树的根上。在这个例子中，这个最大堆只有一个叶结点。

<a id="b14"></a>

#### 时间

<a id="b15"></a>

$$
O(\lg  n) .
$$

<a id="b16"></a>

#### 分析

<a id="b17"></a>

> ［这里凭直观得出 O(lg n) 即可，略去书中利用递归式进行的形式化分析。］堆是近完全二叉树，因此需要处理 O(lg n) 层，每层的工作量为常数（比较 3 个元素，可能还要交换其中 2 个）。
