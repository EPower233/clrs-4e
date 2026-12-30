# Solution to Exercise 24.2-7

Source page 617 · [中文](../zh/clrs-sup-2-s-24-2-7.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b142)

<a id="b0"></a>

We need to show that f<sub>p</sub> obeys the capacity constraint and flow conservation. For the capacity constraint, f<sub>p</sub>(u, v) = 0 if edge (u, v) is not in the augmenting path p, so that it obeys the capacity constraint. If (u, v) is in path p, then f<sub>p</sub>(u, v) = c<sub>f</sub>(p) ≤ c<sub>f</sub>(u, v), so that again it obeys the capacity constraint.

<a id="b1"></a>

For flow conservation, if vertex u ∈ V − {s, t} is not on path p, then for all v ∈ V, we have f<sub>p</sub>(u, v) = f<sub>p</sub>(v, u) = 0. If u ∈ V − {s, t} is on path p, let x and y be u’s predecessor and successor, respectively, in p, so that f<sub>p</sub>(x, u) = f<sub>p</sub>(u, y) = c<sub>f</sub>(p). Then, we have

<a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}&\sum_{v\in V}f_p(v,u)-\sum_{v\in V}f_p(u,v)\\ &\qquad=\left(\sum_{v\in V-\{x\}}f_p(v,u)+f_p(x,u)\right)-\left(\sum_{v\in V-\{y\}}f_p(u,v)+f_p(u,y)\right)\\ &\qquad=(0+f_p(x,u))-(0+f_p(u,y))\\ &\qquad=c_f(p)-c_f(p)\\&= 0,\allowbreak\end{aligned}
$$

<a id="b4"></a>

so that f<sub>p</sub> obeys flow conservation.
