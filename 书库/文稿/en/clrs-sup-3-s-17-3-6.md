# Solution to Exercise 17.3-6

Source pages 259–260 · [中文](../zh/clrs-sup-3-s-17-3-6.md) · [目录](../目录.md)

[Question](clrs-17-3.md#b54)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

General idea: Move a sweep line from left to right, while maintaining the set of rectangles currently intersected by the line in an interval tree. The interval tree will organize all rectangles whose x interval includes the current position of the sweep line, and it will be based on the y intervals of the rectangles, so that any overlapping y intervals in the interval tree correspond to overlapping rectangles.

<a id="b2"></a>

Details:

<a id="b3"></a>

1\. Sort the rectangles by their x-coordinates. (Actually, each rectangle must appear twice in the sorted list—once for its left x-coordinate and once for its right x-coordinate.)

<a id="b4"></a>

2\. Scan the sorted list (from lowest to highest x-coordinate).

<a id="b5"></a>

- When an x-coordinate of a left edge is found, check whether the rectangle’s y-coordinate interval overlaps an interval in the tree, and insert the rectangle (keyed on its y-coordinate interval) into the tree.

<a id="b6"></a>

- When an x-coordinate of a right edge is found, delete the rectangle from the interval tree.

<a id="b7"></a>

The interval tree always contains the set of “open” rectangles intersected by the sweep line. If an overlap is ever found in the interval tree, there are overlapping rectangles.

<a id="b8"></a>

Time: O(n lg n)

<a id="b9"></a>

- O(n lg n) to sort the rectangles (use merge sort or heap sort).

<a id="b10"></a>

- O(n lg n) for interval-tree operations (insert, delete, and check for overlap).
