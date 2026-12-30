# Solution to Exercise 14.4-5

Source page 356 · [中文](../zh/clrs-sup-2-s-14-4-5.md) · [目录](../目录.md)

[Question](clrs-14-4.md#b41)

<a id="b0"></a>

The longest monotonically increasing subsequence of X is the longest common subsequence of X and a sorted version of X. Therefore, to find the longest monotonically increasing subsequence of X, do the following: sort X, producing a sequence X′, and find the longest common subsequence of X and X′.

<a id="b1"></a>

The sorting time is O(n<sup>2</sup>) (in fact, O(n lg n) using merge sort or heapsort), and the time to find the longest common subsequence is O(n<sup>2</sup>), since both sequences have length n.
