# Solution to Exercise 23.3-5

Source page 347 · [中文](../zh/clrs-sup-3-s-23-3-5.md) · [目录](../目录.md)

[Question](clrs-23-3.md#b34)

<a id="b0"></a>

$$
\begin{gathered} \text{If G contains a 0-weight cycle }c\text{, then }\textstyle\sum_{(u,v)\in c}w(u,v)=0.\ \text{We also have}\\ \begin{aligned} \sum_{(u,v)\in c}\widehat w(u,v)&=\sum_{(u,v)\in c}(w(u,v)+h(u)-h(v))\\ &=\sum_{(u,v)\in c}w(u,v), \end{aligned} \end{gathered}
$$

<a id="b1"></a>

because each vertex appears once in the summation as h(u) and once as h(v). Thus, $\sum_{(u,v)\in c}\hat{w}(u,v)=0$. Since ŵ(u, v) ≥ 0 for all edges (u, v) ∈ E, we must have ŵ(u, v) = 0 for all edges (u, v) ∈ c.
