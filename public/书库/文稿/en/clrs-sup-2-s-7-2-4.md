# Solution to Exercise 7.2-4

Source page 162 · [中文](../zh/clrs-sup-2-s-7-2-4.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b29)

<a id="b0"></a>

In the best case, `QUICKSORT` runs in Θ(n lg n) time. In the situation with bank checks, suppose that on average, each check is within k positions of where it belongs in the sorted order, where k is a constant. Then in `INSERTION-SORT`, array elements move a total of at most kn times overall. Each iteration of the <strong>while</strong> loop of lines 5–7 of `INSERTION-SORT` moves one element by one position, so that total number of iterations of this loop is at most kn. Since k is a constant, `INSERTION-SORT` runs in Θ(n) time in this case, beating `QUICKSORT`.
