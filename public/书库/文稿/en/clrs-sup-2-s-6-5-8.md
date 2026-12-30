# Solution to Exercise 6.5-8

Source pages 144–145 · [中文](../zh/clrs-sup-2-s-6-5-8.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b35)

<a id="b0"></a>

Change the procedure to the following:

<a id="b1"></a>

```
MAX-HEAP-INCREASE-KEY(A, x, k)
  if k < x.key
    error “new key is smaller than current key”
  x.key = k
  find the index i in array A where object x occurs
  while i > 1 and A[PARENT(i)].key < A[i].key
    A[i] = A[PARENT(i)], updating the information that maps
      priority queue objects to array indices
    i = PARENT(i)
  A[i] = x, mapping x to index i
```
