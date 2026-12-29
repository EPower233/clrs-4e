# Solution to Exercise 8.3-2

Source page 101 · [中文](../zh/clrs-sup-3-s-8-3-2.md) · [目录](../目录.md)

[Question](clrs-8-3.md#b22)

<a id="b0"></a>

Insertion sort is stable. When inserting A\[j\] into the sorted sequence A\[1: j − 1\], the procedure compares A\[j\] with each A\[i\], starting with i = j − 1 and going down to i = 1. It continues at long as A\[j\] &lt; A\[i\].

<a id="b1"></a>

Merge sort as defined is stable, because when two elements compared are equal, the tie is broken by taking the element from array L, which keeps them in the original order.

<a id="b2"></a>

Heapsort and quicksort are not stable.

<a id="b3"></a>

One scheme that makes a sorting algorithm stable is to store the index of each element (the element’s place in the original ordering) with the element. When comparing two elements, compare them by their values and break ties by their indices.

<a id="b4"></a>

Additional space requirements: For n elements, their indices are 1, …, n. Each can be written in lg n + 1 bits, so together they take O(n lg n) additional space.

<a id="b5"></a>

Additional time requirements: The worst case is when all elements are equal. The asymptotic time does not change because each comparison takes an additional constant amount of time.
