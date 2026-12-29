# Solution to Exercise 9.3-1

Source page 206 · [中文](../zh/clrs-sup-2-s-9-3-1.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b34)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

For groups of 7, the algorithm still works in linear time. The number g of groups is at most n/7. There are at least 4(⌊g/2⌋ + 1) ≥ 2g elements greater than or equal to the pivot, and at least 4 ⌈g/2⌉ ≥ 2g elements less than or equal to the pivot. That leaves at most 7g − 2g = 5g ≤ 5n/7 elements in the recursive call. The recurrence becomes T(n) ≤ T(n/7) + T(5n/7) + O(n), which you can show by substitution has the solution T(n) = O(n).

<a id="b2"></a>

> \[In fact, any odd group size ≥ 5 works in linear time.\]
