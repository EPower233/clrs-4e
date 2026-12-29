# Solution to Exercise 9.3-6

Source page 117 · [中文](../zh/clrs-sup-3-s-9-3-6.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b41)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let the procedure `MEDIAN` take as parameters an array A and subarray indices p and r and return the value of the median element of A\[p: r\] in O(n) time in the worst case.

<a id="b2"></a>

Given `MEDIAN`, here is a linear-time algorithm `SELECT`′ for finding the ith smallest element in A\[p: r\]. This algorithm uses the deterministic `PARTITION-AROUND` procedure that takes an element to partition around as an input parameter.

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

Because x is the median of A\[p: r\], each subarray A\[p: q − 1\] and A\[q + 1: r\] has at most half the number of elements of A\[p: r\]. The recurrence for the worst-case running time of `SELECT`′ is T(n) ≤ T(n/2) + O(n) = O(n).
