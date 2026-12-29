# 练习 24.2-13 解答

原版第 361–362 页 · [English](../en/clrs-sup-3-s-24-2-13.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b148)

<a id="b0"></a>

设 (S, T) 和 (X, Y) 是 G（也是 G′）中的两个割。设 c′ 为 G′ 的容量函数。定义 c′ 的一种办法是给 G 中每条边的容量增加一个小量 δ。也就是说，若 u 和 v 为两个顶点，则置

<a id="b1"></a>

$$
c'(u,\allowbreak  v) = c(u,\allowbreak  v) + δ.
$$

<a id="b2"></a>

这样，若 c(S, T) = c(X, Y)，且 (S, T) 的边数少于 (X, Y)，就有 c′(S, T) &lt; c′(X, Y)。必须谨慎选择足够小的 δ，以免改变两个不相等的容量之间的大小关系。也就是说，若 c(S, T) &lt; c(X, Y)，则无论 (S, T) 比 (X, Y) 多多少条边，都仍需满足 c′(S, T) &lt; c′(X, Y)。按这种方式定义 c′，G′ 中的最小割就会是 G 中边数最少的最小割。

<a id="b3"></a>

如何选择 δ 的值？设 m 为 G 中两个容量不等的割之间的最小容量差。取 δ = m/(2 |E|)。对任意割 (S, T)，由于它至多有 |E| 条边，可以给出 c′(S, T) 的如下上界：

<a id="b4"></a>

$$
c(S,\allowbreak  T) \le  c'(S,\allowbreak  T) \le  c(S,\allowbreak  T) + |E| \cdot  δ.
$$

<a id="b5"></a>

设 c(S, T) &lt; c(X, Y)。需要证明 c′(S, T) &lt; c′(X, Y)。我们有

<a id="b6"></a>

$$
\begin{aligned}c^{\prime}(S,T)&\le c(S,T)+|E|\cdot\delta\\&=c(S,T)+\frac{m}{2}\end{aligned}
$$

<a id="b7"></a>

$$
<c(X,Y)
$$

（因为 c(X, Y) − c(S, T) ≥ m）

<a id="b8"></a>

$$
\le  c'(X,\allowbreak  Y).
$$

<a id="b9"></a>

由于所有容量均为整数，可以取 m = 1，得到 δ = 1/2 |E|。为避免处理分数，可将所有容量放大 2 |E| 倍，得到

<a id="b10"></a>

$$
c'(u,\allowbreak  v) = 2 |E| \cdot  c(u,\allowbreak  v) + 1.
$$
