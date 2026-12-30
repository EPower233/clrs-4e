# Description of quicksort

Source pages 152–154 · [中文](../zh/clrs-sup-2-l-7-2.md) · [目录](../目录.md)

[Textbook](clrs-7-1.md#b0)

<a id="b0"></a>

Quicksort is based on the three-step process of divide-and-conquer.

<a id="b1"></a>

- To sort the subarray A\[p: r\]:

<a id="b2"></a>

<strong>Divide:</strong> Partition A\[p: r\], into two (possibly empty) subarrays A\[p: q − 1\] and A\[q + 1: r\], such that each element in the first subarray A\[p: q − 1\] is ≤ A\[q\] and A\[q\] is ≤ each element in the second subarray A\[q + 1: r\].

<a id="b3"></a>

<strong>Conquer:</strong> Sort the two subarrays by recursive calls to `QUICKSORT`.

<a id="b4"></a>

<strong>Combine:</strong> No work is needed to combine the subarrays, because they are sorted in place.

<a id="b5"></a>

- Perform the divide step by a procedure `PARTITION`, which returns the index q that marks the position separating the subarrays.

<a id="b6"></a>

```
QUICKSORT(A, p, r)
  if p < r
    // Partition the subarray around the pivot, which ends up in A[q].
    q = PARTITION(A, p, r)
    QUICKSORT(A, p, q − 1) // recursively sort the low side
    QUICKSORT(A, q + 1, r) // recursively sort the high side
```

<a id="b7"></a>

Initial call is `QUICKSORT`(A, 1, n).

<a id="b8"></a>

### Partitioning

<a id="b9"></a>

Partition subarray A\[p: r\] by the following procedure:

<a id="b10"></a>

```
PARTITION(A, p, r)
  x = A[r]  // the pivot
  i = p − 1  // highest index into the low side
  for j = p to r − 1  // process each element other than the pivot
    if A[j] ≤ x  // does this element belong on the low side?
      i = i + 1  // index of a new slot in the low side
      exchange A[i] with A[j] // put this element there
  exchange A[i + 1] with A[r]  // pivot goes just to the right of the low side
  return i + 1  // new index of the pivot
```

<a id="b11"></a>

- `PARTITION` always selects the last element A\[r\] in the subarray A\[p: r\] as the <strong><em>pivot</em></strong>—the element around which to partition.

<a id="b12"></a>

- As the procedure executes, the array is partitioned into four regions, some of which may be empty:

<a id="b13"></a>

### Loop invariant:

<a id="b14"></a>

1\. All entries in A\[p: i\] are ≤ pivot.

<a id="b15"></a>

2\. All entries in A\[i + 1: j − 1\] are &gt; pivot.

<a id="b16"></a>

3\. A\[r\] = pivot.

<a id="b17"></a>

It’s not needed as part of the loop invariant, but the fourth region is A\[j: r − 1\], whose entries have not yet been examined, and so we don’t know how they compare to the pivot.

<a id="b18"></a>

#### Example

<a id="b19"></a>

On an 8-element subarray. \[Differs from the example on page 185 in the book.\]

<a id="b20"></a>

![Diagram from Description of quicksort](../../assets/supfig/c018.svg)

<a id="b21"></a>

> \[The index j disappears because it is no longer needed once the <strong>for</strong> loop is exited.\]

<a id="b22"></a>

#### Correctness

<a id="b23"></a>

Use the loop invariant to prove correctness of `PARTITION`:

<a id="b24"></a>

<strong>Initialization:</strong> Before the loop starts, all the conditions of the loop invariant are satisfied, because r is the pivot and the subarrays A\[p: i\] and A\[i + 1: j − 1\] are empty.

<a id="b25"></a>

<strong>Maintenance:</strong> While the loop is running, if A\[j\] ≤ pivot, then A\[j\] and A\[i + 1\] are swapped and then i and j are incremented. If A\[j\] &gt; pivot, then increment only j.

<a id="b26"></a>

<strong>Termination:</strong> When the loop terminates, j = r, so that all elements in A are partitioned into one of the three cases: A\[p: i\] ≤ pivot, A\[i + 1: r − 1\] &gt; pivot, and A\[r\] = pivot.

<a id="b27"></a>

The last two lines of `PARTITION` move the pivot element from the end of the array to between the two subarrays. This is done by swapping the pivot and the first element of the second subarray, i.e., by swapping A\[i + 1\] and A\[r\].

<a id="b28"></a>

#### Time for partitioning

<a id="b29"></a>

Θ(n) to partition an n-element subarray.
