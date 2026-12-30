# Randomized version of quicksort

Source pages 156–157 · [中文](../zh/clrs-sup-2-l-7-4.md) · [目录](../目录.md)

[Textbook](clrs-7-3.md#b0)

<a id="b0"></a>

- We have assumed that all input permutations are equally likely.

<a id="b1"></a>

- This is not always true.

<a id="b2"></a>

- To correct this, we add randomization to quicksort.

<a id="b3"></a>

- We could randomly permute the input array.

<a id="b4"></a>

- Instead, we use <strong><em>random sampling</em></strong>, or picking one element at random.

<a id="b5"></a>

- Don’t always use A\[r\] as the pivot. Instead, randomly pick an element from the subarray that is being sorted.

<a id="b6"></a>

```
RANDOMIZED-PARTITION(A, p, r)
  i = RANDOM(p, r)
  exchange A[r] with A[i]
  return PARTITION(A, p, r)
```

<a id="b7"></a>

Randomly selecting the pivot element will, on average, cause the split of the input array to be reasonably well balanced.

<a id="b8"></a>

```
RANDOMIZED-QUICKSORT(A, p, r)
  if p < r
    q = RANDOMIZED-PARTITION(A, p, r)
    RANDOMIZED-QUICKSORT(A, p, q − 1)
    RANDOMIZED-QUICKSORT(A, q + 1, r)
```

<a id="b9"></a>

Randomization of quicksort stops any specific type of array from causing worst-case behavior. For example, an already-sorted array causes worst-case behavior in non-randomized `QUICKSORT`, but is highly unlikely to in `RANDOMIZED-QUICKSORT`.
