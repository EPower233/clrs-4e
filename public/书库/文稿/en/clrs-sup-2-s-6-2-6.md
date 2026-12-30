# Solution to Exercise 6.2-6

Source page 140 · [中文](../zh/clrs-sup-2-s-6-2-6.md) · [目录](../目录.md)

[Question](clrs-6-2.md#b14)

<a id="b0"></a>

```
ITERATIVE-HEAPIFY(A, i)
  heapified = FALSE
  while heapified == FALSE
    l = LEFT(i)
    r = RIGHT(i)
    if l ≤ A.heap-size and A[l] > A[i]
      largest = l
    else largest = i
    if r ≤ A.heap-size and A[r] > A[largest]
      largest = r
    if i ≠ largest
      exchange A[i] with A[largest]
      i = largest
    else heapified = TRUE
```
