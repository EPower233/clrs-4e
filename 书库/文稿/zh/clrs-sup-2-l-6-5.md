# 堆排序算法

原版第 131–132 页 · [English](../en/clrs-sup-2-l-6-5.md) · [目录](../目录.md)

[教材](clrs-6-4.md#b0)

<a id="b0"></a>

给定一个输入数组，堆排序算法按以下步骤工作：

<a id="b1"></a>

- 用该数组构造一个最大堆。

<a id="b2"></a>

- 从根结点（最大元素）开始，将最大元素与数组最后一个位置上的元素交换，从而把最大元素放到它在数组中的正确位置上。

<a id="b3"></a>

- 缩小堆的规模，以“丢弃”最后一个结点（已知它的位置正确），再对新的根结点（其位置可能不正确）调用 `MAX-HEAPIFY`。

<a id="b4"></a>

- 重复这一“丢弃”过程，直到只剩下一个结点（最小元素），此时该元素也已位于数组中的正确位置。

<a id="b5"></a>

```
HEAPSORT(A, n)
  BUILD-MAX-HEAP(A, n)
  for i = n downto 2
    exchange A[1] with A[i]
    A.heap-size = A.heap-size − 1
    MAX-HEAPIFY(A, 1)
```

<a id="b6"></a>

#### 例

<a id="b7"></a>

在黑板上用一个示例堆演示排序过程。［用粗线勾勒的结点已不在堆中。］

<a id="b8"></a>

![Diagram from The heapsort algorithm](../../assets/supfig/c017.svg)

<a id="b9"></a>

### 分析

<a id="b10"></a>

- `BUILD-MAX-HEAP`: O(n)

<a id="b11"></a>

- <strong>for</strong> 循环执行 n − 1 次

<a id="b12"></a>

- 交换元素耗时 O(1)

<a id="b13"></a>

- `MAX-HEAPIFY`: O(lg n)

<a id="b14"></a>

总时间为 O(n lg n)。

<a id="b15"></a>

堆排序虽然是一种出色的算法，但在实践中，实现得当的快速排序通常更快。
