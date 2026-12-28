# Solution to Exercise 24.1-2

Source page 351 · [中文](../zh/clrs-sup-3-s-24-1-2.md) · [目录](../目录.md)

<a id="b0"></a>

Let f be a flow in original multiple-source, multiple-sink network G and f′ be a flow in the corresponding single-source, single sink network G′. The value |f | of the flow in G is just the sum of the flow values from the individual sources:

<a id="b1"></a>

$$
|f|=\sum_{s_i}\left(\sum_{v\in V}f(s_i,v)-\sum v\in V\,f(v,s_i)\right).
$$

> 校注　本式和下一式中，减号后面的 v ∈ V 都应排在求和号下方，表示对所有顶点 v 的流入量 f(v, sᵢ) 求和。

<a id="b2"></a>

In G′, the flow f′ from the supersource to each original source s<sub>i</sub> is

<a id="b3"></a>

$$
f^{\prime}(s,s_{i})=\sum_{v\in V}f(s_{i},v)-\sum v\in Vf(v,s_{i}),
$$

<a id="b4"></a>

which is less than c(s, s<sub>i</sub>) = ∞, so that the capacity constraint holds. Since the flow into each source s<sub>i</sub> equals the flow out, flow conservation holds as well. A similar argument applies to the sinks and supersink.
