# Solution to Exercise 2.2-4

Source page 34 · [中文](../zh/clrs-sup-2-s-2-2-4.md) · [目录](../目录.md)

[Question](clrs-2-2.md#b44)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Modify the algorithm so that it first checks the input array to see whether it is already sorted, taking Θ(n) time for an n-element array. If the array is already sorted, then the algorithm is done. Otherwise, sort the array as usual. The best-case running time is generally not a good measure of an algorithm’s efficiency.
