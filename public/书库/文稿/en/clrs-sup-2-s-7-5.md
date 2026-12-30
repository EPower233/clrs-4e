# Solution to Problem 7-5

Source pages 168–169 · [中文](../zh/clrs-sup-2-s-7-5.md) · [目录](../目录.md)

[Question](clrs-7-problems.md#b38)

<a id="b0"></a>

<strong><em>a.</em></strong> `TRE-QUICKSORT` does exactly what `QUICKSORT` does, so that it sorts correctly.

<a id="b1"></a>

`QUICKSORT` and `TRE-QUICKSORT` do the same partitioning, and then each calls itself with arguments A, p, q − 1. `QUICKSORT` then calls itself again, with

<a id="b2"></a>

> <sup>1</sup> And Curly’s a dope.

<a id="b3"></a>

arguments A, q + 1, r. `TRE-QUICKSORT` instead sets p = q + 1 and performs another iteration of its <strong>while</strong> loop. This executes the same operations as calling itself with A, q + 1, r, because in both cases, the first and third arguments (A and r) have the same values as before, and p has the old value of q + 1.

<a id="b4"></a>

<strong><em>b.</em></strong> The stack depth of `TRE-QUICKSORT` will be Θ(n) on an n-element input array if there are Θ(n) recursive calls to `TRE-QUICKSORT`. This happens if every call to `PARTITION`(A, p, r) returns q = r. The sequence of recursive calls in this scenario is

<a id="b5"></a>

`TRE-QUICKSORT`(A, 1, n), `TRE-QUICKSORT`(A, 1, n − 1), `TRE-QUICKSORT`(A, 1, n − 2), $\vdots$

<a id="b6"></a>

`TRE-QUICKSORT`(A, 1, 1).

<a id="b7"></a>

Any array that is already sorted in increasing order will cause TRE-`QUICKSORT` to behave this way.

<a id="b8"></a>

<strong><em>c.</em></strong> The problem demonstrated by the scenario in part (b) is that each invocation of `TRE-QUICKSORT` calls `TRE-QUICKSORT` again with almost the same range. To avoid such behavior, we must change `TRE-QUICKSORT` so that the recursive call is on a smaller interval of the array. The following variation of TRE-`QUICKSORT` checks which of the two subarrays returned from `PARTITION` is smaller and recurses on the smaller subarray, which is at most half the size of the current array. Since the array size is reduced by at least half on each recursive call, the number of recursive calls, and hence the stack depth, is Θ(lg n) in the worst case. Note that this method works no matter how partitioning is performed (as long as the `PARTITION` procedure has the same functionality as the procedure given in [Section 7.1](clrs-7-1.md)).

<a id="b9"></a>

```
TRE-QUICKSORT′(A, p, r)
  while p < r
    // Partition and sort the small subarray first.
    q = PARTITION(A, p, r)
    if q − p < r − q
      TRE-QUICKSORT′(A, p, q − 1)
      p = q + 1
    else TRE-QUICKSORT′(A, q + 1, r)
      r = q − 1
```

<a id="b10"></a>

The expected running time is not affected, because exactly the same work is done as before: the same partitions are produced, and the same subarrays are sorted.
