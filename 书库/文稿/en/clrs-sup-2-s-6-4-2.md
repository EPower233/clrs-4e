# Solution to Exercise 6.4-2

Source pages 142–143 · [中文](../zh/clrs-sup-2-s-6-4-2.md) · [目录](../目录.md)

[Question](clrs-6-4.md#b8)

<a id="b0"></a>

<strong>Initialization:</strong> Prior to the first iteration, i = n. The subarray A\[1: i\] is the entire array, which is a heap from having already called `BUILD-MAX-HEAP`, and the subarray A\[i + 1: n\] is empty.

<a id="b1"></a>

<strong>Maintenance:</strong> Because A\[1: i\] is a max-heap, the largest element out of the i smallest is in A\[1\]. Because A\[i + 1: n\] contains the n − i largest elements, sorted, moving A\[1\] to position i makes A\[i: n\] the n − i + 1 largest elements, sorted. Moving A\[i\] to A\[1\], decrementing A.heap-<em>size</em>, and calling `MAX-HEAPIFY` makes A\[1: i − 1\] a max-heap. Decrementing i reestablishes the loop invariant for the next iteration.

<a id="b2"></a>

<strong>Termination:</strong> At termination, i = 1. The subarray A\[1: i\] is just one node, which is the smallest element in A\[1: n\]. The subarray A\[i + 1: n\] is A\[2: n\], which contains the n − 1 largest elements in A\[1: n\], sorted. Thus, A\[1: n\] is sorted.
