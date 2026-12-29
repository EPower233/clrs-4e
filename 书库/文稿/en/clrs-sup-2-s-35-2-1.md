# Solution to Exercise 35.2-1

Source pages 735–736 · [中文](../zh/clrs-sup-2-s-35-2-1.md) · [目录](../目录.md)

[Question](clrs-35-2.md#b50)

<a id="b0"></a>

If G satisfies the triangle inequality, then we have c(u, w) ≤ c(u, v) + c(v, w) for all vertices u, v, w ∈ V.

<a id="b1"></a>

Assume for sake of contradiction that there is an edge (x, y) with c(x, y) &lt; 0. Pick an arbitrary vertex z ∈ V. We must have c(z, y) ≤ c(z, x) + c(x, y). This inequality leads to c(z, y) − c(x, y) ≤ c(z, x). Since c(x, y) &lt; 0, we have c(z, y) − c(x, y) &gt; c(z, y) + c(x, y). Then, c(z, x) &gt; c(z, y) + c(x, y). By the triangle inequality, however, we must also have c(z, x) ≤ c(z, y) + c(x, y). Therefore we have reached a contradiction and every edge (u, v) ∈ E must have

<a id="b2"></a>

$$
c(u,\allowbreak  v) \ge  0 .
$$
