# 练习 35.2-1 解答

原版第 407–408 页 · [English](../en/clrs-sup-3-s-35-2-1.md) · [目录](../目录.md)

[原题](clrs-35-2.md#b50)

<a id="b0"></a>

若 G 满足三角不等式，则对所有顶点 u, v, w ∈ V 都有 c(u, w) ≤ c(u, v) + c(v, w)。

<a id="b1"></a>

用反证法，假设存在一条边 (x, y) 满足 c(x, y) &lt; 0。任取顶点 z ∈ V。必有 c(z, y) ≤ c(z, x) + c(x, y)。由这个不等式得 c(z, y) − c(x, y) ≤ c(z, x)。由于 c(x, y) &lt; 0，因此 c(z, y) − c(x, y) &gt; c(z, y) + c(x, y)。于是 c(z, x) &gt; c(z, y) + c(x, y)。然而，由三角不等式又必有 c(z, x) ≤ c(z, y) + c(x, y)。由此产生矛盾，因此每条边 (u, v) ∈ E 都必须满足

<a id="b2"></a>

$$
c(u,\allowbreak  v) \ge  0 .
$$
