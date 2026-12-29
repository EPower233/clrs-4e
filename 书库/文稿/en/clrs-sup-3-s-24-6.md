# Solution to Problem 24-6

Source pages 372–373 · [中文](../zh/clrs-sup-3-s-24-6.md) · [目录](../目录.md)

[Question](clrs-24-problems.md#b34)

<a id="b0"></a>

<strong><em>a.</em></strong> Start with simple changes to the `INITIALIZE-SINGLE-SOURCE` and `RELAX` procedures:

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

And change lines 7, 11, and 12 in the `DIJKSTRA` procedure:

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

<strong><em>b.</em></strong> Imagine the flow augmentation process in reverse. Start with a maximum flow, and create a flow network G′ = (V, E′), where E′ comprises only the edges carrying a positive flow. Find a path p from s to t in G′, and reduce the flow on every edge in p by the minimum capacity of any edge in p. At least one edge in p will then have a flow of 0. Repeat this process, starting with G′, until all edges have a flow of 0. Since each step removes at least one edge, at most |E| steps suffice to reduce all flows to 0. These augmenting paths, at most |E| of them, produce the original maximum flow.

<a id="b6"></a>

<strong><em>c.</em></strong> Given a maximum flow f<sup>∗</sup> and a flow f, define the “remaining flow” f′ by f′(u, v) = f<sup>∗</sup>(u, v) − f(u, v) for all (u, v) ∈ G<sub>f</sub>. This remaining flow f′ is a flow in the residual graph G<sub>f</sub> with flow value |f′| = |f<sup>∗</sup>| − |f |. By part (b), therefore, we can split f′ into at most |E| individual augmenting paths in G<sub>f</sub>. The average residual capacity of these individual augmenting paths is at least (|f<sup>∗</sup>| − |f |)/ |E|. There must be at least one augmenting path whose residual capacity is at least the average, and so some augmenting path p has residual capacity c<sub>f</sub> ≥ (|f<sup>∗</sup>| − |f |)/ |E|.

<a id="b7"></a>

<strong><em>d.</em></strong> By part (c), going from f<sub>i</sub> to f<sub>i +1</sub> reduces the value of the remaining flow by at least (|f<sup>∗</sup>| − |f<sub>i</sub>|)/ |E|, so that

<a id="b8"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{i+1}|&\le(|f^{\ast}|-|f_{i}|)-\frac{(|f^{\ast}|-|f_{i}|)}{|E|}\\&=(|f^{\ast}|-|f_{i}|)\left(1-\frac{1}{|E|}\right).\end{aligned}
$$

<a id="b9"></a>

Let r<sub>i</sub> = |f<sup>∗</sup>| − |f<sub>i</sub>|, so that r<sub>i +1</sub> ≤ r<sub>i</sub>(1 − 1/ |E|) and r<sub>0</sub> = |f<sup>∗</sup>|. Iterating this formula starting from f<sub>0</sub> gives r<sub>i</sub> ≤ r<sub>0</sub>(1 − 1/ |E|)<sup>i</sup>, so that

<a id="b10"></a>

$$
|f^{\ast}|-|f_i|\le |f^{\ast}|\left(1-\frac{1}{|E|}\right)^i.
$$

<a id="b11"></a>

<strong><em>e.</em></strong> By inequality (3.14), 1 + x &lt; e<sup>x</sup> for all x ≠ 0. Thus, we have

<a id="b12"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{i}|&\le |f^{\ast}|\left(1-\frac{1}{|E|}\right)^{i}\\&<|f^{\ast}|\left(e^{-\frac{1}{|E|}}\right)^{i}\\&=|f^{\ast}|e^{-\frac{i}{|E|}}.\end{aligned}
$$

<a id="b13"></a>

<strong><em>f.</em></strong> Letting i = |E| ln |f<sup>∗</sup>| gives

<a id="b14"></a><a id="b15"></a>

$$
\begin{aligned}|f^{\ast}|-|f_{|E|\ln |f^{\ast}|}|&<|f^{\ast}|e^{-\frac{|E|\ln |f^{\ast}|}{|E|}}\\&=|f^{\ast}|e^{-\ln |f^{\ast}|}\\&=|f^{\ast}|\cdot\frac{1}{|f^{\ast}|}\\&= 1.\end{aligned}
$$

<a id="b16"></a>

Because all capacities are integer, that means after augmenting the flow at most |E| ln |f<sup>∗</sup>| times, we have $|f^{\ast}|-|f_{|E|\ln |f^{\ast}|}|=0$, so that the flow has achieved its maximum value.
