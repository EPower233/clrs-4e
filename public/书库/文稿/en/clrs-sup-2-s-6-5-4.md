# Solution to Exercise 6.5-4

Source page 143 · [中文](../zh/clrs-sup-2-s-6-5-4.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b24)

<a id="b0"></a>

```
MAX-HEAP-DECREASE-KEY(A, x, k)
  if k > x.key
    error “new key is greater than current key”
  x.key = k
  find the index i in array A where object x occurs
  while i > 1 and A[PARENT(i)].key > A[i].key
    exchange A[i] with A[PARENT(i)], updating the information that maps
      priority queue objects to array indices
    i = PARENT(i)
```

<a id="b1"></a>

The running time is O(lg n) plus the overhead for mapping priority queue objects to array indices.
