# Solution to Exercise 2.2-3

Source page 34 · [中文](../zh/clrs-sup-2-s-2-2-3.md) · [目录](../目录.md)

[Question](clrs-2-2.md#b43)

<a id="b0"></a>

On average, when searching for a value x, half of the elements will be less than or equal to x, and half will be greater than or equal to x, so that n/2 elements are checked on average. In the worst case, x appears only in the last position of the array, so that the entire array must be checked. Therefore, the running time of linear search is Θ(n) in both the average and worst cases.
