# Solution to Exercise 6.5-11

Source page 145 · [中文](../zh/clrs-sup-2-s-6-5-11.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b38)

<a id="b0"></a>

Maintain a min-heap that always contains at most k elements, one from each list. The lists are all merged together at once by repeatedly extracting the minimum element from the heap and placing it into the sorted outout. If the element placed into the output was from the ith list, then the next element from the ith list is read in and inserted into the min-heap. Each such heap operation takes O(lg k) time, for a total of O(n lg k) time.
