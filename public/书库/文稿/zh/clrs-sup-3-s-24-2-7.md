# 练习 24.2-7 解答

原版第 357 页 · [English](../en/clrs-sup-3-s-24-2-7.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b142)

<a id="b0"></a>

我们需要证明 f<sub>p</sub> 满足容量约束和流量守恒。对于容量约束，若边 (u, v) 不在增广路径 p 上，则 f<sub>p</sub>(u, v) = 0，因而满足容量约束。若 (u, v) 在路径 p 上，则 f<sub>p</sub>(u, v) = c<sub>f</sub>(p) ≤ c<sub>f</sub>(u, v)，同样满足容量约束。

<a id="b1"></a>

对于流量守恒，若顶点 u ∈ V − {s, t} 不在路径 p 上，则对所有 v ∈ V 都有 f<sub>p</sub>(u, v) = f<sub>p</sub>(v, u) = 0。若 u ∈ V − {s, t} 在路径 p 上，设 x 和 y 分别是 u 在 p 中的前驱和后继，则 f<sub>p</sub>(x, u) = f<sub>p</sub>(u, y) = c<sub>f</sub>(p)。于是有

<a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}&\sum_{v\in V}f_p(v,u)-\sum_{v\in V}f_p(u,v)\\ &\qquad=\left(\sum_{v\in V-\{x\}}f_p(v,u)+f_p(x,u)\right)-\left(\sum_{v\in V-\{y\}}f_p(u,v)+f_p(u,y)\right)\\ &\qquad=(0+f_p(x,u))-(0+f_p(u,y))\\ &\qquad=c_f(p)-c_f(p)\\&= 0,\allowbreak\end{aligned}
$$

<a id="b4"></a>

因此 f<sub>p</sub> 满足流量守恒。
