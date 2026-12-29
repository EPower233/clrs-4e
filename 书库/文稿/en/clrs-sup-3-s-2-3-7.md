# Solution to Exercise 2.3-7

Source page 17 · [中文](../zh/clrs-sup-3-s-2-3-7.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b61)

<a id="b0"></a>

The <strong>while</strong> loop of lines 5–7 of `INSERTION-SORT` scans backward through the sorted array A\[1: i − 1\] to find the appropriate place for A\[i\]. The hitch is that the loop not only searches for the proper place for A\[i\], but that it also moves each of the array elements that are greater than A\[i\] one position to the right (line 6). These movements can take as much as Θ(j) time, which occurs when all the i − 1 elements preceding A\[i\] are greater than A\[i\]. Binary search can improve the running time of the search to O(lg i), but binary search will have no effect on the running time of moving the elements. Therefore, binary search alone cannot improve the worst-case running time of `INSERTION-SORT` to Θ(n lg n).
