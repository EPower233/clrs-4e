# Solution to Exercise 2.2-2

Source page 34 · [中文](../zh/clrs-sup-2-s-2-2-2.md) · [目录](../目录.md)

[Question](clrs-2-2.md#b42)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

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

The algorithm maintains the loop invariant that at the start of each iteration of the outer <strong>for</strong> loop, the subarray A\[1: i − 1\] consists of the i − 1 smallest elements in the array A\[1: n\], and this subarray is in sorted order. After the first n − 1 elements, the subarray A\[1: n − 1\] contains the smallest n − 1 elements, sorted, and therefore element A\[n\] must be the largest element.

<a id="b3"></a>

The running time of the algorithm is Θ(n<sup>2</sup>) for all cases.
