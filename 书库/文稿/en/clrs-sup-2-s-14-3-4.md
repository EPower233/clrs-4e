# Solution to Exercise 14.3-4

Source page 353 · [中文](../zh/clrs-sup-2-s-14-3-4.md) · [目录](../目录.md)

[Question](clrs-14-3.md#b66)

<a id="b0"></a>

Let p<sub>0</sub> = 1, p<sub>1</sub> = 1, p<sub>2</sub> = 10, and p<sub>3</sub> = 2.

<a id="b1"></a>

By multiplying (A<sub>1</sub>A<sub>2</sub>)A<sub>3</sub>, the number of scalar multiplications is 10 + 20 = 30. By multiplying A<sub>1</sub>(A<sub>2</sub>A<sub>3</sub>), the number of scalar multiplications is 20 + 2 = 22. Choosing k before solving subproblems leads to the first way, since the first matrix multiplication would cost only 10 scalar multiplications, rather than costing 20. The other parenthesization would require fewer scalar multiplications, however, so that this greedy approach is suboptimal.
