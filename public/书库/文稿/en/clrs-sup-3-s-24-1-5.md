# Solution to Exercise 24.1-5

Source page 354 · [中文](../zh/clrs-sup-3-s-24-1-5.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b35)

<a id="b0"></a>

For each pair of distinct vertices u, v, create variables x<sub>uv</sub> and x<sub>vu</sub>, which represent the flows f(u, v) and f(v, u), respectively. The objective function is to maximize $\sum_{v\in V-\{s\}}(x_{sv}-x_{vs})$. The capacity constraints are x<sub>uv</sub> ≤ c(u, v) for all u, v ∈ V such that u ≠ v. The flow conservation constraints are

<a id="b1"></a>

$$
\begin{aligned}\sum_{v\in V}(x_{uv}-x_{vu})&\le0\quad\text{for all }u\in V-\{s,t\},\\\sum_{v\in V}(x_{vu}-x_{uv})&\le0\quad\text{for all }u\in V-\{s,t\}.\end{aligned}
$$

<a id="b2"></a>

We need both sets of constraints for flow conservation to make the difference between flow in and flow out equal 0.
