# 练习 24.1-5 解答

原版第 354 页 · [English](../en/clrs-sup-3-s-24-1-5.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b35)

<a id="b0"></a>

对于每一对不同的顶点 u, v，建立变量 x<sub>uv</sub> 和 x<sub>vu</sub>，分别表示流量 f(u, v) 和 f(v, u)。目标是最大化 $\sum_{v\in V-\{s\}}(x_{sv}-x_{vs})$。容量约束为，对所有满足 u ≠ v 的 u, v ∈ V，都有 x<sub>uv</sub> ≤ c(u, v)。流量守恒约束为

<a id="b1"></a>

$$
\begin{aligned}\sum_{v\in V}(x_{uv}-x_{vu})&\le0\quad\text{对所有 }u\in V-\{s,t\},\\\sum_{v\in V}(x_{vu}-x_{uv})&\le0\quad\text{对所有 }u\in V-\{s,t\}.\end{aligned}
$$

<a id="b2"></a>

需要这两组流量守恒约束，才能使流入量与流出量之差等于 0。
