# 练习 24.2-9 解答

原版第 358 页 · [English](../en/clrs-sup-3-s-24-2-9.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b144)

<a id="b0"></a>

增广后的流 f ↑ f′ 满足流量守恒性质，但不满足容量约束。

<a id="b1"></a>

首先证明 f ↑ f′ 满足流量守恒性质。注意，若边 (u, v) ∈ E，则 (v, u) ∉ E 且 f′(v, u) = 0。因此，将流增广的定义（式（24.4））应用于两个流时，可以改写为

<a id="b2"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)&\text{若 }(u,v)\in E,\\0&\text{其他情形}.\end{cases}
$$

<a id="b3"></a>

这个定义意味着，每条边上的新流量就是该边上两个流的流量之和。下面证明，在 f ↑ f′ 中，每个顶点的净流入量等于净流出量。设 u ∉ {s, t} 为 G 的任意一个非源非汇顶点。我们有

<a id="b4"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(v,u)\\&\qquad=\sum_{v\in V}(f(v,u)+f'(v,u))\\&\qquad=\sum_{v\in V}f(v,u)+\sum_{v\in V}f'(v,u)\end{aligned}
$$

<a id="b5"></a>

$$
=\sum_{v\in V}f(u,v)+\sum_{v\in V}f^{\prime}(u,v)
$$

（因为 f、f′ 满足流量守恒）

<a id="b6"></a>

$$
\begin{aligned}&=\sum_{v\in V}(f(u,v)+f'(u,v))\\&=\sum_{v\in V}(f\uparrow f')(u,v).\end{aligned}
$$

<a id="b7"></a>

由此可知 f ↑ f′ 满足流量守恒。

<a id="b8"></a>

现在举一个简单的反例，说明 f ↑ f′ 未必满足容量约束。设流网络 G 只有一个源点和一个目标顶点，只有一条边 (s, t)，且 c(s, t) = 1。定义流 f 和 f′，使 f(s, t) = f′(s, t) = 1。于是 (f ↑ f′)(s, t) = 2 &gt; c(s, t)。由此可知 f ↑ f′ 未必满足容量约束。
