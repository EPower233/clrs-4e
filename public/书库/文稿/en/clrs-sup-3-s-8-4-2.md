# Solution to Exercise 8.4-2

Source page 103 · [中文](../zh/clrs-sup-3-s-8-4-2.md) · [目录](../目录.md)

[Question](clrs-8-4.md#b21)

<a id="b0"></a>

The worst-case running time for the bucket-sort algorithm occurs when the assumption of uniformly distributed input does not hold. If, for example, all the input ends up in the first bucket, then in the insertion sort phase it needs to sort all the input, which takes Θ(n<sup>2</sup>) time in the worst case.

<a id="b1"></a>

A simple change that will preserve the linear expected running time and make the worst-case running time O(n lg n) is to use a worst-case O(n lg n)-time algorithm, such as merge sort or heapsort, instead of insertion sort when sorting the buckets.
