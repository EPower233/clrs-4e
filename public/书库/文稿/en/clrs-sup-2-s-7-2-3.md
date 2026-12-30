# Solution to Exercise 7.2-3

Source pages 161–162 · [中文](../zh/clrs-sup-2-s-7-2-3.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b28)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Suppose that `PARTITION` is called on a subarray A\[p: r\] whose elements are distinct and in decreasing order. `PARTITION` chooses the smallest element, in A\[r\], as the pivot. Every test in line 4 comes up false, so that no elements are exchanged during the execution of the <strong>for</strong> loop. Before `PARTITION` returns, line 6 finds that i = p − 1, and so it swaps the elements in A\[p\] and A\[r\]. `PARTITION` returns p as the position of the pivot. The subarray containing elements less than or equal to the pivot is empty. The subarray containing elements greater than the pivot, A\[p + 1: r\], has all but the pivot and is in decreasing order except that the maximum element of this subarray is in A\[r\].

<a id="b2"></a>

When `QUICKSORT` calls `PARTITION` on A\[p: q − 1\], nothing changes, as this subarray is empty. When `QUICKSORT` calls `PARTITION` on A\[q + 1: r\], now the pivot is the greatest element in the subarray. Although every test in line 4 comes up true, the indices i and j are always equal in line 6, so that just as in the case where the pivot is the smallest element, no elements are exchanged during the execution of the <strong>for</strong> loop. Before `PARTITION` returns, line 6 finds that i = r − 1, so that the swap in line 6 leaves the pivot in A\[r\]. `PARTITION` returns r as the position of the pivot. Now the subarray containing elements less than or equal to the pivot has all but the pivot and is in decreasing order, and the subarray containing elements greater than the pivot is empty. The next call to `PARTITION`, therefore, is on a subarray that is in decreasing order, so that it goes back to the first case above.

<a id="b3"></a>

Therefore, each recursive call is on a subarray only one element smaller, giving a recurrence for the running time of T(n) = T(n − 1) + Θ(n), whose solution is Θ(n<sup>2</sup>).
