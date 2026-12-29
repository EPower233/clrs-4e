# Solution to Exercise 24.1-2

Source page 611 · [中文](../zh/clrs-sup-2-s-24-1-2.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b30)

<a id="b0"></a>

Let f be a flow in original multiple-source, multiple-sink network G and f′ be a flow in the corresponding single-source, single sink network G′. The value |f | of the flow in G is just the sum of the flow values from the individual sources:

<a id="b1"></a>

$$
\begin{aligned}|f|&=\sum_{s_i}\left(\sum_{v\in V}f(s_i,v)-\sum_{v\in V}f(v,s_i)\right).\end{aligned}
$$

> 校注　原页在本式和下一式中把减号后的 v ∈ V 排在了求和号右侧。这里已改排为求和下标，表示对所有顶点 v 的流入量 f(v, sᵢ) 求和。

<a id="b2"></a>

In G′, the flow f′ from the supersource to each original source s<sub>i</sub> is

<a id="b3"></a>

$$
\begin{aligned}f^{\prime}(s,s_{i})&=\sum_{v\in V}f(s_{i},v)-\sum_{v\in V}f(v,s_{i}),\end{aligned}
$$

<a id="b4"></a>

which is less than c(s, s<sub>i</sub>) = ∞, so that the capacity constraint holds. Since the flow into each source s<sub>i</sub> equals the flow out, flow conservation holds as well. A similar argument applies to the sinks and supersink.
