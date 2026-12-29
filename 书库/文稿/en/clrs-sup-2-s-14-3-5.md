# Solution to Exercise 14.3-5

Source page 354 · [中文](../zh/clrs-sup-2-s-14-3-5.md) · [目录](../目录.md)

[Question](clrs-14-3.md#b67)

<a id="b0"></a>

A problem exhibits the optimal substructure property when optimal solutions to a problem incorporate optimal solutions to related subproblems, <em>which may be solved independently</em> (i.e., they do not share resources). When the number of pieces of size i that may be produced is limited, the subproblems can no longer be solved <em>independently</em>. For example, consider a rod of length 4 with the following prices and limits:

<a id="b1"></a>

| length i | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| price p<sub>i</sub> | 15 | 20 | 33 | 36 |
| limit l<sub>i</sub> | 2 | 1 | 1 | 1 |

<a id="b2"></a>

This instance has only three solutions that do not violate the limits: length 4 with price 36; lengths 1 and 3 with price 48; and lengths 1, 1, and 2 with price 50. The optimal solution, therefore is to cut into lengths 1, 1, and 2. The subproblem for length 2 has two solutions that do not violate the limits: length 2 with price 20, and lengths 1 and 1 with price 30. The optimal solution for length 2, therefore, is to cut into lengths 1 and 1. But this optimal solution for the subproblem cannot be part of the optimal solution for the original problem, because it would result in using four rods of length 1 to solve the original problem, violating the limit of two length-1 rods.
