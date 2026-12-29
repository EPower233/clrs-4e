# Solution to Exercise 2.3-6

Source page 16 · [中文](../zh/clrs-sup-3-s-2-3-6.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b60)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Procedure `BINARY-SEARCH` takes a sorted array A, a value x, and a range

<a id="b2"></a>

> \[low: high\] of the array, in which we search for the value x. The procedure compares x to the array entry at the midpoint of the range and decides to eliminate half the range from further consideration. We give both iterative and recursive versions, each of which returns either an index i such that A\[i\] = x, or `NIL` if no entry of A\[low: high\] contains the value x. The initial call to either version should have the parameters A, x, 1, n.

<a id="b3"></a>

```
ITERATIVE-BINARY-SEARCH(A, x, low, high)
  while low ≤ high
    mid = ⌊(low + high)/2⌋
    if x == A[mid]
      return mid
    elseif x > A[mid]
      low = mid + 1
    else high = mid − 1
  return NIL
```

<a id="b4"></a>

```
RECURSIVE-BINARY-SEARCH(A, x, low, high)
  if low > high
    return NIL
  mid = ⌊(low + high)/2⌋
  if x == A[mid]
    return mid
  elseif x > A[mid]
    return RECURSIVE-BINARY-SEARCH(A, x, mid + 1, high)
  else return RECURSIVE-BINARY-SEARCH(A, x, low, mid − 1)
```

<a id="b5"></a>

Both procedures terminate the search unsuccessfully when the range is empty (i.e., low &gt; high) and terminate it successfully if the value x has been found. Based on the comparison of x to the middle element in the searched range, the search continues with the range halved. The recurrence for these procedures is therefore T(n) = T(n/2) + Θ(1), whose solution is T(n) = Θ(lg n).
