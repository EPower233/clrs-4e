# Solution to Exercise 35.4-4

Source page 737 · [中文](../zh/clrs-sup-2-s-35-4-4.md) · [目录](../目录.md)

[Question](clrs-35-4.md#b42)

<a id="b0"></a>

Assume for sake of contradiction that we have an optimal solution x to the linear program in which there is a vertex u ∈ V that has x(u) &gt; 1.

<a id="b1"></a>

Assume that we have another solution y to the linear program for which y(u) = 1, and y(v) = x(v) for all other vertices v ∈ V.

<a id="b2"></a>

The solution y is feasible since it satisfies all of the constraints of the linear program. Since y is feasible, y(v) ≤ 1 and y(v) ≥ 0 for each v ∈ V. For every edge (u, v) incident on u, we have y(u) + y(v) ≥ 1 since y(u) = 1.

<a id="b3"></a>

Thus, we have

<a id="b4"></a>

$$
\begin{aligned}\sum_{v\in V}w(v)x(v)&=w(u)x(u)+\sum_{v\in V-\{u\}}w(u)y(u)\\ &>w(u)y(u)+\sum_{v\in V-\{u\}}w(u)y(u)\\ &=\sum_{v\in V}w(v)y(v),\end{aligned}
$$

> 校注　两处对 v ∈ V − {u} 的求和中，被加数都应为 w(v)y(v)。只有顶点 u 的取值改变，其余顶点的贡献保持不变。

<a id="b5"></a>

and so x is not an optimal solution, since y results in a smaller value of the objective function. Therefore, we must have x(v) ≤ 1 for all v ∈ V.
