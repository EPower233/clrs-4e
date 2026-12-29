# 练习 2.2-2 解答

原版第 34 页 · [English](../en/clrs-sup-2-s-2-2-2.md) · [目录](../目录.md)

[原题](clrs-2-2.md#b42)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

```
SELECTION-SORT(A, n)
  for i = 1 to n − 1
    smallest = i
    for j = i + 1 to n
      if A[j] < A[smallest]
        smallest = j
    exchange A[i] with A[smallest]
```

<a id="b2"></a>

算法保持的循环不变式是，在外层 <strong>for</strong> 循环的每次迭代开始时，子数组 A\[1: i − 1\] 由数组 A\[1: n\] 中最小的 i − 1 个元素组成，且已排好序。处理完前 n − 1 个元素后，子数组 A\[1: n − 1\] 依次包含最小的 n − 1 个元素，因此元素 A\[n\] 必定是最大的元素。

<a id="b3"></a>

在所有情况下，该算法的运行时间均为 Θ(n<sup>2</sup>)。
