# Solution to Problem 25-1

Source page 661 · [中文](../zh/clrs-sup-2-s-25-1.md) · [目录](../目录.md)

[Question](clrs-25-problems.md#b0)

<a id="b0"></a>

Solution to part (c).

<a id="b1"></a>

The algorithm uses divide-and-conquer. If d = 1, then E is a perfect matching. Otherwise, d &gt; 1 and d is even. Trace out an Euler tour on each connected component of G. As you trace, keep track of whether you take each edge from L to R or from R to L. Let E<sub>LR</sub> be the edges taken from L to R and E<sub>RL</sub> be the edges taken from R to L. Recurse on G<sub>LR</sub> = (V, E<sub>LR</sub>) and on G<sub>RL</sub> = (V, E<sub>RL</sub>); these subproblems will each have degree d/2. Because d is an exact power of 2, each subproblem will either have d = 1 or d even.

<a id="b2"></a>

The time to trace out the Euler tours on |E| edges is Θ(E), giving rise to two subproblems, each with |E| /2 edges. If you draw out the recursion tree, the time at each level comes to Θ(E), and the degree halves at each level, so that the base case of d = 2 comes after lg d levels. Thus, the total time is O(E lg d).
