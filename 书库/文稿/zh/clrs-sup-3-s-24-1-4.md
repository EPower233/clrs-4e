# 练习 24.1-4 解答

原版第 353–354 页 · [English](../en/clrs-sup-3-s-24-1-4.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b32)

<a id="b0"></a>

要说明所有流构成一个凸集，我们证明，若 f<sub>1</sub> 和 f<sub>2</sub> 是流，则对所有满足 0 ≤ α ≤ 1 的 α，αf<sub>1</sub> + (1 − α)f<sub>2</sub> 也是流。

<a id="b1"></a>

对于容量约束，首先注意到 α ≤ 1 意味着 1 − α ≥ 0。因此，对任意 u, v ∈ V，有

<a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}\alpha f_{1}(u,\allowbreak  v) + (1 - \alpha )f_{2}(u,\allowbreak  v) &\ge  0 \cdot  f_{1}(u,\allowbreak  v) + 0 \cdot  (1 - \alpha )f_{2}(u,\allowbreak  v)\\&= 0.\end{aligned}
$$

<a id="b4"></a>

由于 f<sub>1</sub>(u, v) ≤ c(u, v) 且 f<sub>2</sub>(u, v) ≤ c(u, v)，还有

<a id="b5"></a>

$$
\begin{aligned}\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v)&\le\alpha c(u,v)+(1-\alpha)c(u,v)\\&=(\alpha+(1-\alpha))c(u,v)\\&=c(u,v).\end{aligned}
$$

<a id="b6"></a>

对于流量守恒，注意到由于 f<sub>1</sub> 和 f<sub>2</sub> 都满足流量守恒，对任意 u ∈ V − {s, t}，都有 $\sum_{v\in V}f_{1}(v,u)=\sum_{v\in V}f_{1}(u,v)$ 和 $\sum_{v\in V}f_{2}(v,u)=\sum_{v\in V}f_{2}(u,v)$。我们需要证明

> 校注　第二个流量守恒等式两边的 f₁ 都应为 f₂。下文分别将这两个等式乘以 α 和 1 − α。本页已据此改排。

<a id="b7"></a>

$$
\sum_{v\in V}(\alpha f_{1}(v,u)+(1-\alpha)f_{2}(v,u))=\sum_{v\in V}(\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v))
$$

<a id="b8"></a>

对任意 u ∈ V − {s, t} 均成立。将关于 f<sub>1</sub> 的等式两边同乘 α，将关于 f<sub>2</sub> 的等式两边同乘 1 − α，再将所得两个等式的左右两边分别相加，得到

<a id="b9"></a>

$$
\alpha\sum_{v\in V}f_{1}(v,u)+(1-\alpha)\sum_{v\in V}f_{2}(v,u)=\alpha\sum_{v\in V}f_{1}(u,v)+(1-\alpha)\sum_{v\in V}f_{2}(u,v).
$$

<a id="b10"></a>

注意到

<a id="b11"></a>

$$
\begin{aligned}\alpha\sum_{v\in V}f_1(v,u)+(1-\alpha)\sum_{v\in V}f_2(v,u)&=\sum_{v\in V}\alpha f_1(v,u)+\sum_{v\in V}(1-\alpha)f_2(v,u)\\ &=\sum_{v\in V}(\alpha f_1(v,u)+(1-\alpha)f_2(v,u))\end{aligned}
$$

<a id="b12"></a>

并且同理有

<a id="b13"></a>

$$
\alpha\sum_{v\in V}f_{1}(u,v)+(1-\alpha)\sum_{v\in V}f_{2}(u,v)=\sum_{v\in V}(\alpha f_{1}(u,v)+(1-\alpha)f_{2}(u,v))
$$

<a id="b14"></a>

这就证明了流量守恒成立，从而证明了所有流构成一个凸集。
