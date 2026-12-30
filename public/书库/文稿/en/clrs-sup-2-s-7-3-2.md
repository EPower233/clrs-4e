# Solution to Exercise 7.3-2

Source page 163 · [中文](../zh/clrs-sup-2-s-7-3-2.md) · [目录](../目录.md)

[Question](clrs-7-3.md#b7)

<a id="b0"></a>

In the best case, the recursion tree is as balanced as possible at every level. Thinking of a full binary tree with n leaves, each internal node represents a call of `RANDOMIZED-QUICKSORT` that calls `RANDOMIZED-PARTITION`. Since a full binary tree with n leaves has Θ(n) internal nodes, there are Θ(n) calls to `RANDOM` in the best case.

<a id="b1"></a>

The worst-case recursion tree always has a split of n − 1 to 0, so that each recursive call is on a subproblem only one element smaller. This recursion tree has n − 1 internal nodes, so that again there are Θ(n) calls to `RANDOM`.
