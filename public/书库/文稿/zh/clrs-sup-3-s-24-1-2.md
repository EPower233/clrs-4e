# 练习 24.1-2 解答

原版第 351 页 · [English](../en/clrs-sup-3-s-24-1-2.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b30)

<a id="b0"></a>

设 f 为原多源点、多汇点网络 G 中的一个流，f′ 为相应的单源点、单汇点网络 G′ 中的一个流。G 中的流值 |f | 就是各个源点流出的流值之和。

<a id="b1"></a>

$$
\begin{aligned}|f|&=\sum_{s_i}\left(\sum_{v\in V}f(s_i,v)-\sum_{v\in V}f(v,s_i)\right).\end{aligned}
$$

> 校注　原页在本式和下一式中把减号后的 v ∈ V 排在了求和号右侧。这里已改排为求和下标，表示对所有顶点 v 的流入量 f(v, sᵢ) 求和。

<a id="b2"></a>

在 G′ 中，从超级源点流向每个原始源点 s<sub>i</sub> 的流 f′ 的流量为

<a id="b3"></a>

$$
\begin{aligned}f^{\prime}(s,s_{i})&=\sum_{v\in V}f(s_{i},v)-\sum_{v\in V}f(v,s_{i}),\end{aligned}
$$

<a id="b4"></a>

它小于 c(s, s<sub>i</sub>) = ∞，因此满足容量约束。由于流入每个源点 s<sub>i</sub> 的流量等于流出的流量，流量守恒也成立。对各汇点和超级汇点可以作类似论证。
