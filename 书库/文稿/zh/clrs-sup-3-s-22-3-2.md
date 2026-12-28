# 练习 22.3-2 解答

原版第 321–322 页 · [English](../en/clrs-sup-3-s-22-3-2.md) · [目录](../目录.md)

<a id="b0"></a>

在下图中，Dijkstra 算法给出的 z.d 值不正确。

<a id="b1"></a>

![Diagram from Solution to Exercise 22.3-2](../../assets/supfig/c186.svg)

<a id="b2"></a>

因为在 y.d = 1 时就松弛了边 (y, z)，而此时 y.d 尚未得到最终值 0，所以 z.d 得到的是 2，正确值应为 1。

<a id="b3"></a>

[定理 22.6](clrs-22-3.md#b10) 的证明不再成立，因为当边权可以为负时，可能出现 δ(s, y) &gt; δ(s, u)，从而无法得到关键不等式 δ(s, y) ≤ δ(s, u) ≤

<a id="b4"></a>

$$
u.d \le  y.d .
$$
