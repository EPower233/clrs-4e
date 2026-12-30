# Solution to Exercise 9.2-1

Source page 115 · [中文](../zh/clrs-sup-3-s-9-2-1.md) · [目录](../目录.md)

[Question](clrs-9-2.md#b35)

<a id="b0"></a>

For `RANDOMIZED-SELECT` to make a recursive call on a 0-length array, either p = q in line 8 or q = r in line 9. In the former case, line 4 computes k = 1, so that i would have to be less than 1. In the latter case, line 4 computes k = r − p + 1 = n, so that for i − k to be positive, i would have to be greater than n.
