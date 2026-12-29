# Solution to Exercise 9.3-9

Source page 209 · [中文](../zh/clrs-sup-2-s-9-3-9.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b44)

<a id="b0"></a>

First, use the `SELECT` procedure to find the median x. Then create a new array A with values {|y − x|: y ∈ S}, and maintain a correspondence between values in A and elements in S. Use `SELECT` to find the kth smallest element z in A. Each value in A that is less than or equal to z corresponds to one of the k closest elements in S to the median.
