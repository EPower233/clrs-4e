# 思考题 24-6 解答

原版第 372–373 页 · [English](../en/clrs-sup-3-s-24-6.md) · [目录](../目录.md)

[原题](clrs-24-problems.md#b34)

<a id="b0"></a>

a. 先对 `INITIALIZE-SINGLE-SOURCE` 和 `RELAX` 过程做如下简单修改：

<a id="b1"></a>

```
INITIALIZE-SINGLE-SOURCE(G, s)
  for each vertex v ∈ G.V
    v.d = 0
    v.π = NIL
  s.d = ∞
```

<a id="b2"></a>

```
RELAX(u, v, w)
  if v.d < min {u.d, c(u, v)}
    v.d = min {u.d, c(u, v)}
    v.π = u
```

<a id="b3"></a>

再修改 `DIJKSTRA` 过程的第 7、11 和 12 行：

<a id="b4"></a>

```
DIJKSTRA(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  S = ∅
  Q = ∅
  for each vertex u ∈ G.V
    INSERT(Q, u)
  while Q ≠ ∅
    u = EXTRACT-MAX(Q)
    S = S ∪ {u}
    for each vertex v in G.Adj[u]
      RELAX(u, v, w)
      if the call of RELAX increased v.d
        INCREASE-KEY(Q, v, v.d)
```

<a id="b5"></a>

b. 设想将流的增广过程反过来进行。从一个最大流出发，构造流网络 G′ = (V, E′)，其中 E′ 只包含流量为正的边。在 G′ 中找出一条从 s 到 t 的路径 p，并将 p 上每条边的流量都减去 p 上各边容量的最小值。此时 p 上至少有一条边的流量变为 0。从 G′ 开始重复这一过程，直到所有边的流量都为 0。由于每步至少删除一条边，至多经过 |E| 步即可将所有流量减至 0。利用这些至多 |E| 条增广路径，就能得到原来的最大流。

<a id="b6"></a>

c. 给定最大流 f<sup>∗</sup> 和流 f，对所有 (u, v) ∈ G<sub>f</sub> 令 f′(u, v) = f<sup>∗</sup>(u, v) − f(u, v)，以此定义“剩余流”f′。这个剩余流 f′ 是残量图 G<sub>f</sub> 中的一个流，其值为 |f′| = |f<sup>∗</sup>| − |f |。因此，由 (b) 问，可将 f′ 分解为 G<sub>f</sub> 中至多 |E| 条增广路径。这些增广路径的平均剩余容量至少为 (|f<sup>∗</sup>| − |f |)/ |E|。必有至少一条增广路径的剩余容量不低于平均值，因此存在某条增广路径 p，其剩余容量满足 c<sub>f</sub> ≥ (|f<sup>∗</sup>| − |f |)/ |E|。

<a id="b7"></a>

d. 由 (c) 问，从 f<sub>i</sub> 变为 f<sub>i +1</sub> 时，剩余流的值至少减少 (|f<sup>∗</sup>| − |f<sub>i</sub>|)/ |E|，因此

<a id="b8"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{i+1}|&\le(|f^{\ast}|-|f_{i}|)-\frac{(|f^{\ast}|-|f_{i}|)}{|E|}\\&=(|f^{\ast}|-|f_{i}|)\left(1-\frac{1}{|E|}\right).\end{aligned}
$$

<a id="b9"></a>

令 r<sub>i</sub> = |f<sup>∗</sup>| − |f<sub>i</sub>|，则 r<sub>i +1</sub> ≤ r<sub>i</sub>(1 − 1/ |E|) 且 r<sub>0</sub> = |f<sup>∗</sup>|。从 f<sub>0</sub> 开始迭代使用此公式，得到 r<sub>i</sub> ≤ r<sub>0</sub>(1 − 1/ |E|)<sup>i</sup>，因此

<a id="b10"></a>

$$
|f^{\ast}|-|f_i|\le |f^{\ast}|\left(1-\frac{1}{|E|}\right)^i.
$$

<a id="b11"></a>

e. 根据不等式（3.14），对所有 x ≠ 0 都有 1 + x &lt; e<sup>x</sup>。因此有

<a id="b12"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{i}|&\le |f^{\ast}|\left(1-\frac{1}{|E|}\right)^{i}\\&<|f^{\ast}|\left(e^{-\frac{1}{|E|}}\right)^{i}\\&=|f^{\ast}|e^{-\frac{i}{|E|}}.\end{aligned}
$$

<a id="b13"></a>

f. 令 i = |E| ln |f<sup>∗</sup>|，得到

<a id="b14"></a><a id="b15"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{|E|\ln |f^{\ast}|}|&<|f^{\ast}|e^{-\frac{|E|\ln |f^{\ast}|}{|E|}}\\&=|f^{\ast}|e^{-\ln |f^{\ast}|}\\&=|f^{\ast}|\cdot\frac{1}{|f^{\ast}|}\\&= 1.\end{aligned}
$$

<a id="b16"></a>

由于所有容量均为整数，这意味着至多将流增广 |E| ln |f<sup>∗</sup>| 次后就有 $|f^{\ast}|-|f_{|E|\ln |f^{\ast}|}|=0$，此时流已达到最大值。
