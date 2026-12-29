# Solution to Exercise 24.1-4

Source pages 353–354 · [中文](../zh/clrs-sup-3-s-24-1-4.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b32)

<a id="b0"></a>

To see that the flows form a convex set, we show that if f<sub>1</sub> and f<sub>2</sub> are flows, then so is αf<sub>1</sub> + (1 − α)f<sub>2</sub> for all α such that 0 ≤ α ≤ 1.

<a id="b1"></a>

For the capacity constraint, first observe that α ≤ 1 implies that 1 − α ≥ 0. Thus, for any u, v ∈ V, we have

<a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}\alpha f_{1}(u,\allowbreak  v) + (1 - \alpha )f_{2}(u,\allowbreak  v) &\ge  0 \cdot  f_{1}(u,\allowbreak  v) + 0 \cdot  (1 - \alpha )f_{2}(u,\allowbreak  v)\\&= 0.\end{aligned}
$$

<a id="b4"></a>

Since f<sub>1</sub>(u, v) ≤ c(u, v) and f<sub>2</sub>(u, v) ≤ c(u, v), we also have

<a id="b5"></a>

$$
\begin{aligned}\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v)&\le\alpha c(u,v)+(1-\alpha)c(u,v)\\&=(\alpha+(1-\alpha))c(u,v)\\&=c(u,v).\end{aligned}
$$

<a id="b6"></a>

For flow conservation, observe that since f<sub>1</sub> and f<sub>2</sub> obey flow conservation, we have $\sum_{v\in V}f_{1}(v,u)=\sum_{v\in V}f_{1}(u,v)$ and $\sum_{v\in V}f_{2}(v,u)=\sum_{v\in V}f_{2}(u,v)$ for any u ∈ V − {s, t}. We need to show that

> 校注　第二个流量守恒等式两边的 f₁ 都应为 f₂。下文分别将这两个等式乘以 α 和 1 − α。本页已据此改排。

<a id="b7"></a>

$$
\sum_{v\in V}(\alpha f_{1}(v,u)+(1-\alpha)f_{2}(v,u))=\sum_{v\in V}(\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v))
$$

<a id="b8"></a>

for any u ∈ V − {s, t}. We multiply both sides of the equality for f<sub>1</sub> by α, multiply both sides of the equality for f<sub>2</sub> by 1 − α, and add the left-hand and right-hand sides of the resulting equalities to get

<a id="b9"></a>

$$
\alpha\sum_{v\in V}f_{1}(v,u)+(1-\alpha)\sum_{v\in V}f_{2}(v,u)=\alpha\sum_{v\in V}f_{1}(u,v)+(1-\alpha)\sum_{v\in V}f_{2}(u,v).
$$

<a id="b10"></a>

Observing that

<a id="b11"></a>

$$
\begin{aligned}\alpha\sum_{v\in V}f_1(v,u)+(1-\alpha)\sum_{v\in V}f_2(v,u)&=\sum_{v\in V}\alpha f_1(v,u)+\sum_{v\in V}(1-\alpha)f_2(v,u)\\ &=\sum_{v\in V}(\alpha f_1(v,u)+(1-\alpha)f_2(v,u))\end{aligned}
$$

<a id="b12"></a>

and, likewise, that

<a id="b13"></a>

$$
\alpha\sum_{v\in V}f_{1}(u,v)+(1-\alpha)\sum_{v\in V}f_{2}(u,v)=\sum_{v\in V}(\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v))
$$

<a id="b14"></a>

completes the proof that flow conservation holds, and thus that flows form a convex set.
