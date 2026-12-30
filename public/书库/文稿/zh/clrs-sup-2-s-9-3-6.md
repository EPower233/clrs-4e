# 练习 9.3-6 解答

原版第 207 页 · [English](../en/clrs-sup-2-s-9-3-6.md) · [目录](../目录.md)

[原题](clrs-9-3.md#b41)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

设过程 `MEDIAN` 以数组 A 和子数组下标 p 和 r 为参数，在最坏情况下用 O(n) 时间返回 A\[p: r\] 的中位数的值。

<a id="b2"></a>

有了 `MEDIAN`，就可以用下面的线性时间算法 `SELECT`′ 找出 A\[p: r\] 中第 i 小的元素。这个算法使用确定性的 `PARTITION-AROUND` 过程，该过程将划分所围绕的元素作为一个输入参数。

<a id="b3"></a>

```
SELECT′(A, p, r, i)
  if p == r
    return A[p]
  x = MEDIAN(A, p, r)
  q = PARTITION-AROUND(A, p, r, x)
  k = q − p + 1
  if i == k
    return A[q]
  elseif i < k
    return SELECT′(A, p, q − 1, i)
  else return SELECT′(A, q + 1, r, i − k)
```

<a id="b4"></a>

由于 x 是 A\[p: r\] 的中位数，两个子数组 A\[p: q − 1\] 和 A\[q + 1: r\] 各自的元素个数都不超过 A\[p: r\] 的一半。`SELECT`′ 的最坏情况运行时间的递归式为 T(n) ≤ T(n/2) + O(n) = O(n)。
