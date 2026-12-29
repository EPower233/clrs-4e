# Solution to Problem 9-1

Source pages 120–121 · [中文](../zh/clrs-sup-3-s-9-1.md) · [目录](../目录.md)

[Question](clrs-9-problems.md#b0)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Assume that the numbers start out in an array.

<a id="b2"></a>

<strong><em>a.</em></strong> Sort the numbers using merge sort or heapsort, which take Θ(n lg n) worst-case time. (Don’t use quicksort or insertion sort, which can take Θ(n<sup>2</sup>) time.) Put the i largest elements (directly accessible in the sorted array) into the output array, taking Θ(i) time.

<a id="b3"></a>

Total worst-case running time: Θ(n lg n + i) = Θ(n lg n) (because i ≤ n).

<a id="b4"></a>

<strong><em>b.</em></strong> Implement the priority queue as a heap. Build the heap using `BUILD-HEAP`, which takes Θ(n) time, then call `HEAP-EXTRACT-MAX` i times to get the i largest elements, in Θ(i lg n) worst-case time, and store them in reverse order of extraction in the output array. The worst-case extraction time is Θ(i lg n) because

<a id="b5"></a>

- i extractions from a heap with O(n) elements takes i ⋅ O(lg n) = O(i lg n) time, and

<a id="b6"></a>

- half of the i extractions are from a heap with ≥ n/2 elements, so those i/2 extractions take $(i/2)\Omega(\lg(n/2))\allowbreak{}=\Omega(i\lg n)$ time in the worst case.

<a id="b7"></a>

Total worst-case running time: Θ(n + i lg n).

<a id="b8"></a>

<strong><em>c.</em></strong> Use the `SELECT` algorithm of [Section 9.3](clrs-9-3.md) to find the ith largest number in Θ(n) time. Partition around that number in Θ(n) time. Sort the i largest numbers in Θ(i lg i) worst-case time (with merge sort or heapsort).

<a id="b9"></a>

Total worst-case running time: Θ(n + i lg i).

<a id="b10"></a>

Note that method (c) is always asymptotically at least as good as the other two methods, and that method (b) is asymptotically at least as good as (a).
