# Solution to Exercise 9.3-3

Source pages 206–207 · [中文](../zh/clrs-sup-2-s-9-3-3.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b36)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

A modification to quicksort that allows it to run in O(n lg n) time in the worst case uses the deterministic `PARTITION-AROUND` procedure that takes an element to partition around as an input parameter.

<a id="b2"></a>

`SELECT` takes an array A, the bounds p and r of the subarray in A, and the rank i of an order statistic, and in time linear in the size of the subarray A\[p: r\] it returns the ith smallest element in A\[p: r\].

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

For an n-element array, the largest subarray that `BEST-CASE-QUICKSORT` recurses on has n/2 elements. This situation occurs when n = r − p + 1 is even; then the subarray A\[q + 1: r\] has n/2 elements, and the subarray A\[p: q − 1\] has n/2 − 1 elements.

<a id="b5"></a>

Because `BEST-CASE-QUICKSORT` always recurses on subarrays that are at most half the size of the original array, the recurrence for the worst-case running time is

<a id="b6"></a>

$$
T(n) \le 2T\left(\frac{n}{2}\right) + \Theta (n) = O(n \lg n) .
$$
