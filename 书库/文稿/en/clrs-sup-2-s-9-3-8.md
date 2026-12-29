# Solution to Exercise 9.3-8

Source page 209 · [中文](../zh/clrs-sup-2-s-9-3-8.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b43)

<a id="b0"></a>

To find the k quantiles of an n-element set, take advantage of the `SELECT` procedure’s property that it partitions the elements into those less than and those greater than the order statistic it finds.

<a id="b1"></a>

- If k = 1, then there are no quantiles, so just return.

<a id="b2"></a>

- If k is even, find the (k/2)th order statistic using the `SELECT` procedure. Then recursively find the k/2 quantiles of the elements less than and of the elements greater than the (k/2)th order statistic.

<a id="b3"></a>

- If k is odd, find the ⌊k/2⌋th order statistic using the `SELECT` procedure. Then recursively find the ⌊k/2⌋ quantiles of the elements less than the (k/2)th order statistic and the ⌈k/2⌉ quantiles of the elements greater than the (k/2)th order statistic.

<a id="b4"></a>

The recurrence for the running time is T(n, k) ≤ T(n/2, ⌈k/2⌉) + O(n). Assuming that k &lt; n, this recurrence reaches the base case after O(lg k) levels of recursion, and each level of recursion totals to O(n) time, making the total running time O(n lg k).
