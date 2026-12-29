# Solution to Exercise 14.3-2

Source page 353 · [中文](../zh/clrs-sup-2-s-14-3-2.md) · [目录](../目录.md)

[Question](clrs-14-3.md#b64)

<a id="b0"></a>

![Diagram from Solution to Exercise 14.3-2](../../assets/supfig/c163.svg)

<a id="b1"></a>

Looking at the recursion tree for `MERGE-SORT`, we see that there are no overlapping subproblems: every problem solved is unique. Therefore, memoization would not decrease the amount of work done and would fail to speed up `MERGE-SORT`. In general, good divide-and-conquer algorithms consider each subproblem only once, so that memoization does not speed them up.
