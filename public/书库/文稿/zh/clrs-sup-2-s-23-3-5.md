# 练习 23.3-5 解答

原版第 596 页 · [English](../en/clrs-sup-2-s-23-3-5.md) · [目录](../目录.md)

[原题](clrs-23-3.md#b34)

<a id="b0"></a>

$$
\begin{gathered} \text{若图 G 包含一个权重为 0 的环 }c\text{，则 }\textstyle\sum_{(u,v)\in c}w(u,v)=0.\ \text{我们还有}\\ \begin{aligned} \sum_{(u,v)\in c}\widehat w(u,v)&=\sum_{(u,v)\in c}(w(u,v)+h(u)-h(v))\\ &=\sum_{(u,v)\in c}w(u,v), \end{aligned} \end{gathered}
$$

<a id="b1"></a>

因为求和式中的每个顶点都分别以 h(u) 和 h(v) 的形式各出现一次。因此，$\sum_{(u,v)\in c}\hat{w}(u,v)=0$。由于对所有边 (u, v) ∈ E 都有 ŵ(u, v) ≥ 0，所以对所有边 (u, v) ∈ c 必有 ŵ(u, v) = 0。
