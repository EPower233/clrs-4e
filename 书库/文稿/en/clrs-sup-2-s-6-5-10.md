# Solution to Exercise 6.5-10

Source page 145 · [中文](../zh/clrs-sup-2-s-6-5-10.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b37)

<a id="b0"></a>

```
MAX-HEAP-DELETE(A, x)
  find the index i in array A where object x occurs
  A[i] = A[A.heap-size]
  update the mapping information
  A.heap-size = A.heap-size − 1
  MAX-HEAPIFY(A, i), updating the mapping information
```
