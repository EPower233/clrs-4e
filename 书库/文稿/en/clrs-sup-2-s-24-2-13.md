# Solution to Exercise 24.2-13

Source pages 621–622 · [中文](../zh/clrs-sup-2-s-24-2-13.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b148)

<a id="b0"></a>

Let (S, T) and (X, Y) be two cuts in G (and G′). Let c′ be the capacity function of G′. One way to define c′ is to add a small amount δ to the capacity of each edge in G. That is, if u and v are two vertices, we set

<a id="b1"></a>

$$
c'(u,\allowbreak  v) = c(u,\allowbreak  v) + δ.
$$

<a id="b2"></a>

Thus, if c(S, T) = c(X, Y) and (S, T) has fewer edges than (X, Y), then we would have c′(S, T) &lt; c′(X, Y). We have to be careful and choose a small δ, lest we change the relative ordering of two unequal capacities. That is, if c(S, T) &lt; c(X, Y), then no matter many more edges (S, T) has than (X, Y), we still need to have c′(S, T) &lt; c′(X, Y). With this definition of c′, a minimum cut in G′ will be a minimum cut in G that has the minimum number of edges.

<a id="b3"></a>

How should we choose the value of δ? Let m be the minimum difference between capacities of two unequal-capacity cuts in G. Choose δ = m/(2 |E|). For any cut (S, T), since the cut can have at most |E| edges, we can bound c′(S, T) by

<a id="b4"></a>

$$
c(S,\allowbreak  T) \le  c'(S,\allowbreak  T) \le  c(S,\allowbreak  T) + |E| \cdot  δ.
$$

<a id="b5"></a>

Let c(S, T) &lt; c(X, Y). We need to prove that c′(S, T) &lt; c′(X, Y). We have

<a id="b6"></a>

$$
\begin{aligned}c^{\prime}(S,T)&\le c(S,T)+|E|\cdot\delta\\&=c(S,T)+\frac{m}{2}\end{aligned}
$$

<a id="b7"></a>

$$
<c(X,Y)
$$

(since c(X, Y) − c(S, T) ≥ m)

<a id="b8"></a>

$$
\le  c'(X,\allowbreak  Y).
$$

<a id="b9"></a>

Because all capacities are integral, we can choose m = 1, obtaining δ = 1/2 |E|. To avoid dealing with fractional values, we can scale all capacities by 2 |E| to obtain

<a id="b10"></a>

$$
c'(u,\allowbreak  v) = 2 |E| \cdot  c(u,\allowbreak  v) + 1.
$$
