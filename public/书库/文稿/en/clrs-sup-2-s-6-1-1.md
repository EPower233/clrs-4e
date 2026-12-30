# Solution to Exercise 6.1-1

Source page 137 · [中文](../zh/clrs-sup-2-s-6-1-1.md) · [目录](../目录.md)

[Question](clrs-6-1.md#b19)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Since a heap is an almost-complete binary tree (complete at all levels except possibly the lowest), it has at most 2<sup>h+1</sup> − 1 elements (if it is complete) and at least 2<sup>h</sup> − 1 + 1 = 2<sup>h</sup> elements (if the lowest level has just 1 element and the other levels are complete).
