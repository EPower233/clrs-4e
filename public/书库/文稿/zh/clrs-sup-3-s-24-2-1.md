# 练习 24.2-1 解答

原版第 356 页 · [English](../en/clrs-sup-3-s-24-2-1.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b136)

<a id="b0"></a>

#### 引理

<a id="b1"></a>

1\. 若 v ∉ V<sub>l</sub>(u)，则 f(u, v) = 0。

<a id="b2"></a>

2\. 若 v ∉ V<sub>e</sub>(u)，则 f(v, u) = 0。

<a id="b3"></a>

3\. 若 v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u)，则 f′(u, v) = 0。

<a id="b4"></a>

4\. 若 v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u)，则 f′(v, u) = 0。

<a id="b5"></a>

#### 证明

<a id="b6"></a>

1\. 设 v ∉ V<sub>l</sub>(u) 为某个顶点。由 V<sub>l</sub>(u) 的定义，G 中不存在从 u 到 v 的边。因此，f(u, v) = 0。

<a id="b7"></a>

2\. 设 v ∉ V<sub>e</sub>(u) 为某个顶点。由 V<sub>e</sub>(u) 的定义，G 中不存在从 v 到 u 的边。因此，f(v, u) = 0。

<a id="b8"></a>

3\. 设 v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u) 为某个顶点。由 V<sub>l</sub>(u) 和 V<sub>e</sub>(u) 的定义，(u, v) 和 (v, u) 均不存在。因此适用剩余容量定义（式（24.2））中的第三种情况，有 c<sub>f</sub>(u, v) = 0。于是，

<a id="b9"></a>

$$
f'(u,\allowbreak  v) = 0 .
$$

<a id="b10"></a>

4\. 设 v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u) 为某个顶点。由式（24.2），有 c<sub>f</sub>(v, u) = 0，从而 f′(v, u) = 0。（引理证毕）∎

<a id="b11"></a>

由此可知，式（24.6）中的各个和式分别等于式（24.5）中的相应和式。
