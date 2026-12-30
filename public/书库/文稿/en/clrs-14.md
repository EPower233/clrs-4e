# 14 Dynamic Programming

Source pages 481–482 · [中文](../zh/clrs-14.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-14-1.md#b0) · [Manual](clrs-sup-2-l-14-1.md#b0)

参校 · 中文第 3 版 · 第15章 动态规划 · 第 218 页

<a id="b0"></a>

Dynamic programming, like the divide-and-conquer method, solves problems by combining the solutions to subproblems. (“Programming” in this context refers to a tabular method, not to writing computer code.) As we saw in [Chapters 2](clrs-2.md) and [4](clrs-4.md), divide-and-conquer algorithms partition the problem into disjoint subproblems, solve the subproblems recursively, and then combine their solutions to solve the original problem. In contrast, dynamic programming applies when the subproblems overlap—that is, when subproblems share subsubproblems. In this context, a divide-and-conquer algorithm does more work than necessary, repeatedly solving the common subsubproblems. A dynamic-programming algorithm solves each subsubproblem just once and then saves its answer in a table, thereby avoiding the work of recomputing the answer every time it solves each subsubproblem.

<a id="b1"></a>

Dynamic programming typically applies to <strong><em>optimization problems</em></strong>. Such problems can have many possible solutions. Each solution has a value, and you want to find a solution with the optimal (minimum or maximum) value. We call such a solution <em>an</em> optimal solution to the problem, as opposed to <em>the</em> optimal solution, since there may be several solutions that achieve the optimal value.

<a id="b2"></a>

To develop a dynamic-programming algorithm, follow a sequence of four steps:

<a id="b3"></a>

1\. Characterize the structure of an optimal solution.

<a id="b4"></a>

2\. Recursively define the value of an optimal solution.

<a id="b5"></a>

3\. Compute the value of an optimal solution, typically in a bottom-up fashion.

<a id="b6"></a>

4\. Construct an optimal solution from computed information.

<a id="b7"></a>

Steps 1–3 form the basis of a dynamic-programming solution to a problem. If you need only the value of an optimal solution, and not the solution itself, then you can omit step 4. When you do perform step 4, it often pays to maintain additional information during step 3 so that you can easily construct an optimal solution.

<a id="b8"></a>

The sections that follow use the dynamic-programming method to solve some optimization problems. [Section 14.1](clrs-14-1.md) examines the problem of cutting a rod into rods of smaller length in a way that maximizes their total value. [Section 14.2](clrs-14-2.md) shows how to multiply a chain of matrices while performing the fewest total scalar multiplications. Given these examples of dynamic programming, [Section 14.3](clrs-14-3.md) discusses two key characteristics that a problem must have for dynamic programming to be a viable solution technique. [Section 14.4](clrs-14-4.md) then shows how to find the longest common subsequence of two sequences via dynamic programming. Finally, [Section 14.5](clrs-14-5.md) uses dynamic programming to construct binary search trees that are optimal, given a known distribution of keys to be looked up.
