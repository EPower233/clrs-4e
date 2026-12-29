# 练习 9.3-3 解答

原版第 206–207 页 · [English](../en/clrs-sup-2-s-9-3-3.md) · [目录](../目录.md)

[原题](clrs-9-3.md#b36)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

要修改快速排序，使其在最坏情况下也能在 O(n lg n) 时间内运行，可以使用确定性的 `PARTITION-AROUND` 过程，该过程将划分所围绕的元素作为一个输入参数。

<a id="b2"></a>

`SELECT` 接受数组 A、A 中子数组的边界 p 和 r 以及顺序统计量的秩 i，在与子数组 A\[p: r\] 的大小成线性关系的时间内，返回 A\[p: r\] 中第 i 小的元素。

<a id="b3"></a>

```
BEST-CASE-QUICKSORT(A, p, r)
  if p < r
    i = ⌊(r − p + 1)/2⌋
    x = SELECT(A, p, r, i)
    q = PARTITION-AROUND(A, p, r, x)
    BEST-CASE-QUICKSORT(A, p, q − 1)
    BEST-CASE-QUICKSORT(A, q + 1, r)
```

<a id="b4"></a>

对于有 n 个元素的数组，`BEST-CASE-QUICKSORT` 递归处理的最大子数组有 n/2 个元素。这种情况在 n = r − p + 1 为偶数时出现，此时子数组 A\[q + 1: r\] 有 n/2 个元素，子数组 A\[p: q − 1\] 有 n/2 − 1 个元素。

<a id="b5"></a>

由于 `BEST-CASE-QUICKSORT` 进行递归调用的子数组大小总是至多为原数组的一半，因此最坏情况运行时间的递归式为

<a id="b6"></a>

$$
T(n) \le 2T\left(\frac{n}{2}\right) + \Theta (n) = O(n \lg n) .
$$
