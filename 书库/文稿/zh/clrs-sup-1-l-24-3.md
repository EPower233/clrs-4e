# Ford–Fulkerson 方法

原版第 262–267 页 · [English](../en/clrs-sup-1-l-24-3.md) · [目录](../目录.md)

<a id="b0"></a>

### 残量网络

<a id="b1"></a>

给定网络 G = (V, E) 中的流 f。

<a id="b2"></a>

考虑一对顶点 u, v ∈ V。

<a id="b3"></a>

从 u 到 v 还能直接推送多少流量？这个量就是剩余容量，

<a id="b4"></a>

$$
c_f(u,v)=\begin{cases}c(u,v)-f(u,v)&\text{若 }(u,v)\in E,\\f(v,u)&\text{若 }(v,u)\in E,\\0&\text{其他情况（即 }(u,v),(v,u)\notin E\text{）}.\end{cases}
$$

<a id="b5"></a>

残量网络为 G<sub>f</sub> = (V, E<sub>f</sub>)，其中

<a id="b6"></a>

$$
E_{f} = \{ (u,\allowbreak  v) \in  V \times  V: c_{f}(u,\allowbreak  v) > 0\} .
$$

<a id="b7"></a>

残量网络中的每条边都能容纳正的流量。

<a id="b8"></a>

在我们的例子中，

<a id="b9"></a>

![Diagram from The Ford-Fulkerson method](../../assets/supfig/c112.svg)

<a id="b10"></a>

每条边 (u, v) ∈ E<sub>f</sub> 都对应于一条边 (u, v) ∈ E 或 (v, u) ∈ E。

<a id="b11"></a>

因此，|E<sub>f</sub> | ≤ 2 |E|。

<a id="b12"></a>

残量网络与流网络类似，只是其中可能包含反向平行边（(u, v) 和 (v, u)）。可以在残量网络中定义流，它满足流的定义，只是所用的容量为 G<sub>f</sub> 中的 c<sub>f</sub>。

<a id="b13"></a>

给定 G 中的流 f 和 G<sub>f</sub> 中的流 f′，定义用 f′ 对 f 的增广 (f ↑ f′) 为如下函数 V × V → ℝ：

<a id="b14"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)-f'(v,u)&\text{若 }(u,v)\in E,\\0&\text{其他情况}\end{cases}
$$

<a id="b15"></a>

对所有 u, v ∈ V 均成立。

<a id="b16"></a>

直观解释：将 (u, v) 上的流量增加 f′(u, v)，同时减去 f′(v, u)，因为在残量网络的反向边上推送流量会使原网络中的流量减少。这也称为抵消。

<a id="b17"></a>

#### 引理

<a id="b18"></a>

给定流网络 G、G 中的流 f 及残量网络 G<sub>f</sub>，设 f′ 是 G<sub>f</sub> 中的流。则 f ↑ f′ 是 G 中的流，且其值满足 |f ↑ f′| = |f | + |f′|。

<a id="b19"></a>

> ［证明见教材。证明中有很多求和式，或许不值得花时间写到黑板上。］

<a id="b20"></a>

### 增广路径

<a id="b21"></a>

G<sub>f</sub> 中的一条简单路径 s ⇝ t。

<a id="b22"></a>

- 沿途每条边都能容纳更多流量。

<a id="b23"></a>

- 就像一连串的管道，还能通过它们把更多的流量从 s 输送到 t。

<a id="b24"></a>

沿增广路径 p 还能从 s 到 t 多推送多少流量？这个量就是 p 的剩余容量：

<a id="b25"></a>

c<sub>f</sub>(p) = min {c<sub>f</sub>(u, v): (u, v) 位于 p}.

<a id="b26"></a>

在我们的例子中，考虑增广路径 p = ⟨s, w, y, z, x, t⟩。

<a id="b27"></a>

最小剩余容量为 1。

<a id="b28"></a>

沿 p 再推送 1 个单位的流量后：［接着之前留在黑板上的 G 继续画。边 (y, w) 上有 f(y, w) = 0，这里将其略去，只标出 c(y, w) = 3。］

<a id="b29"></a>

![Diagram from The Ford-Fulkerson method](../../assets/supfig/c113.svg)

<a id="b30"></a>

注意，G<sub>f</sub> 中现在已没有增广路径。为什么？因为在 G<sub>f</sub> 中，没有边正向跨越割 ({s, w}, {x, y, z, t})。因此，不存在从 s 到 t 的路径。

<a id="b31"></a>

我们断言，G 中所示的流是一个最大流。

<a id="b32"></a>

#### 引理

<a id="b33"></a>

给定流网络 G、G 中的流 f 和残量网络 G<sub>f</sub>。设 p 为 G<sub>f</sub> 中的一条增广路径。定义 f<sub>p</sub>: V × V → ℝ：

<a id="b34"></a>

$$
f_p(u,v)=\begin{cases}c_f(p)&\text{若 }(u,v)\text{ 在 }p\text{ 上},\\0&\text{其他情况}.\end{cases}
$$

<a id="b35"></a>

则 f<sub>p</sub> 是 G<sub>f</sub> 中的流，其值满足 |f<sub>p</sub>| = c<sub>f</sub>(p) &gt; 0。

<a id="b36"></a>

#### 推论

<a id="b37"></a>

给定流网络 G、G 中的流 f 和 G<sub>f</sub> 中的一条增广路径 p，按引理中的方式定义 f<sub>p</sub>。则 f ↑ f<sub>p</sub> 是 G 中的流，其值满足 |f ↑ f<sub>p</sub>| = |f | + |f<sub>p</sub>| &gt; |f |。

<a id="b38"></a>

#### 定理（最大流最小割定理）

<a id="b39"></a>

下列条件等价：

<a id="b40"></a>

1\. f 是最大流。

<a id="b41"></a>

2\. G<sub>f</sub> 中没有增广路径。

<a id="b42"></a>

3\. 存在某个割 (S, T)，使得 |f | = c(S, T)。

<a id="b43"></a>

#### 证明

<a id="b44"></a>

(1) ⇒ (2)：证明其逆否命题，即若 G<sub>f</sub> 中有增广路径，则 f 不是最大流。如果 G<sub>f</sub> 中有增广路径 p，根据上面的推论，f ↑ f<sub>p</sub> 是 G 中的流，其值为 |f | + |f<sub>p</sub>| &gt; |f |，因此 f 并非最大流。

<a id="b45"></a>

(2) ⇒ (3)：假设 G<sub>f</sub> 中没有增广路径。定义

<a id="b46"></a>

S = {v ∈ V: 存在路径 s ⇝ v，所在的图为 G<sub>f</sub>},

<a id="b47"></a>

$$
T = V - S.
$$

<a id="b48"></a>

必有 t ∈ T，否则就存在增广路径。因此，(S, T) 是一个割。考虑 u ∈ S 和 v ∈ T：

<a id="b49"></a>

- 若 (u, v) ∈ E，则必有 f(u, v) = c(u, v)，否则 (u, v) ∈ E<sub>f</sub> ⇒ v ∈ S。

<a id="b50"></a>

- 若 (v, u) ∈ E，则必有 f(v, u) = 0，否则 c<sub>f</sub>(u, v) = f(v, u) &gt; 0 ⇒

<a id="b51"></a>

$$
(u,\allowbreak  v) \in  E_{f} ⇒ v \in  S .
$$

<a id="b52"></a>

- 若 (u, v), (v, u) ∉ E，则必有 f(u, v) = f(v, u) = 0。

<a id="b53"></a>

那么，

<a id="b54"></a>

$$
\begin{aligned}f(S,T)&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)-\sum_{v\in T}\sum_{u\in S}0\\&=c(S,T).\end{aligned}
$$

<a id="b55"></a>

由引理，|f | = f(S, T) = c(S, T)。

<a id="b56"></a>

(3) ⇒ (1)：由前面的推论可知，任意流的值 ≤ 任意割的容量，因此 |f | ≤ c(S, T)。于是，|f | = c(S, T) ⇒ f 是最大流。（定理）∎

<a id="b57"></a>

### Ford-Fulkerson 算法

<a id="b58"></a>

反复沿增广路径增广流，直到不存在增广路径。

<a id="b59"></a>

用通常的点号记法表示流属性，只是这次将它用于边上：(u, v).f。

<a id="b60"></a>

```
FORD-FULKERSON(G, s, t)
  for each edge (u, v) ∈ G.E
    (u, v).f = 0
  while there is an augmenting path p in G_{f}
    c_{f}(p) = min {c_{f}(u, v) : (u, v) is in p}
    for each edge (u, v) in p  // 用 c_{f}(p) 增广 f
      if (u, v) ∈ G.E
        (u, v).f = (u, v).f + c_{f}(p)
      else (v, u).f = (v, u).f − c_{f}(p)
  return f
```

<a id="b61"></a>

#### 分析

<a id="b62"></a>

若容量全为整数，每条增广路径使 |f | 的增加量 ≥ 1。若最大流为 f<sup>∗</sup>，则所需的迭代次数 ≤ |f<sup>∗</sup>| ⇒ 运行时间为 O(E |f<sup>∗</sup>|)。

<a id="b63"></a>

> ［这里只给出了粗略的论证，更严谨的解释见教材。］

<a id="b64"></a>

注意，这个运行时间不是输入规模的多项式。它取决于 |f<sup>∗</sup>|，而该值并非仅由 |V | 和 |E| 决定。

<a id="b65"></a>

若容量都是有理数，可以按比例放大为整数。

<a id="b66"></a>

若有无理数容量，`FORD-FULKERSON` 可能永远不会终止！

<a id="b67"></a>

### Edmonds-Karp 算法

<a id="b68"></a>

运行 `FORD-FULKERSON`，但通过对 G<sub>f</sub> 进行广度优先搜索来求增广路径。当所有边的权重 = 1 时，增广路径就是 G<sub>f</sub> 中的最短路径 s ⇝ t。

<a id="b69"></a>

Edmonds-Karp 算法的运行时间为 O(VE<sup>2</sup>)。

<a id="b70"></a>

为了证明这一点，需要考察 G<sub>f</sub> 中到各顶点的距离。

<a id="b71"></a>

令 δ<sub>f</sub>(u, v) = 在 G<sub>f</sub> 中各边权重均为 1 时从 u 到 v 的最短路径距离。

<a id="b72"></a>

#### 引理

<a id="b73"></a>

对所有 v ∈ V − {s, t}，δ<sub>f</sub>(s, v) 都随流的逐次增广而单调递增。

<a id="b74"></a>

证明　假设存在 v ∈ V − {s, t}，使得某次流的增广导致 δ<sub>f</sub>(s, v) 减小。下面将推出矛盾。

<a id="b75"></a>

考虑第一次使某个最短路径距离减小的增广。设 f 是此次增广前的流，f′ 是增广后的流。

<a id="b76"></a>

在此次增广使距离减小的顶点中，取 δ<sub>f</sub>′(s, v) 最小的顶点 v，于是 δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v)。

<a id="b77"></a>

设 G<sub>f</sub>′ 中从 s 到 v 的一条最短路径为 s ⇝ u → v，则 (u, v) ∈ E<sub>f</sub>′，且 δ<sub>f</sub>′(s, v) = δ<sub>f</sub>′(s, u) + 1。（或者说 δ<sub>f</sub>′(s, u) = δ<sub>f</sub>′(s, v) − 1。）

<a id="b78"></a>

由 δ<sub>f</sub>′(s, u) &lt; δ<sub>f</sub>′(s, v) 和 v 的选取方式可知，δ<sub>f</sub>′(s, u) ≥ δ<sub>f</sub>(s, u)。

<a id="b79"></a>

#### 断言

<a id="b80"></a>

$$
(u,\allowbreak  v) \notin  E_{f} .
$$

<a id="b81"></a>

断言的证明　若 (u, v) ∈ E<sub>f</sub>，则

<a id="b82"></a>

δ<sub>f</sub>(s, v) ≤ δ<sub>f</sub>(s, u) + 1（由三角不等式）

<a id="b83"></a>

$$
\begin{aligned}&\le\delta_{f^{\prime}}(s,u)+1\\&=\delta_{f^{\prime}}(s,v),\end{aligned}
$$

<a id="b84"></a>

这与 δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v) 矛盾。（断言）∎

<a id="b85"></a>

怎么可能既有 (u, v) ∉ E<sub>f</sub> 又有 (u, v) ∈ E<sub>f</sub>′ 呢？

<a id="b86"></a>

此次增广必定增加了从 v 到 u 的流量。

<a id="b87"></a>

由于 Edmonds-Karp 算法沿最短路径进行增广，G<sub>f</sub> 中从 s 到 u 的这条最短路径以 (v, u) 为最后一条边。

<a id="b88"></a>

因此，

<a id="b89"></a>

$$
\begin{aligned}\delta_{f}(s,v)&=\delta_{f}(s,u)-1\\&\le\delta_{f^{\prime}}(s,u)-1\\&=\delta_{f^{\prime}}(s,v)-2,\end{aligned}
$$

<a id="b90"></a>

这与 δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v) 矛盾。

<a id="b91"></a>

因此，这样的 v 不可能存在。（引理）∎

<a id="b92"></a>

#### 定理

<a id="b93"></a>

Edmonds-Karp 算法执行 O(VE) 次增广。

<a id="b94"></a>

证明　假设 p 是一条增广路径，且 c<sub>f</sub>(u, v) = c<sub>f</sub>(p)。则称 (u, v) 为 G<sub>f</sub> 中的一条关键边。沿 p 增广后，这条边就从残量网络中消失。

<a id="b95"></a>

任意增广路径上的关键边数都 ≥ 1。

<a id="b96"></a>

下面证明，|E| 条边中的每一条成为关键边的次数都 ≤ |V | /2。

<a id="b97"></a>

考虑满足 (u, v) ∈ E 或 (v, u) ∈ E 的顶点 u, v ∈ V。由于增广路径都是最短路径，当 (u, v) 第一次成为关键边时，有 δ<sub>f</sub>(s, v) =

<a id="b98"></a>

$$
δ_{f}(s,\allowbreak  u) + 1 .
$$

<a id="b99"></a>

对流进行增广，于是 (u, v) 从残量网络中消失。只有从 u 到 v 的流量减少时，这条边才可能重新出现在残量网络中。而要使流量减少，(v, u) 必须位于 G<sub>f</sub>′ 的一条增广路径上，此时 δ<sub>f</sub>′(s, u) = δ<sub>f</sub>′(s, v) + 1。（f′ 是此时的流。）

<a id="b100"></a>

根据引理，δ<sub>f</sub>(s, v) ≤ δ<sub>f</sub>′(s, v) ⇒

<a id="b101"></a>

$$
\begin{aligned}\delta_{f^{\prime}}(s,u)&=\delta_{f^{\prime}}(s,v)+1\\&\ge\delta_{f}(s,v)+1\\&=\delta_{f}(s,u)+2.\end{aligned}
$$

<a id="b102"></a>

因此，从 (u, v) 成为关键边到下一次成为关键边，s 到 u 的距离增量 ≥ 2。初始时，到 u 的距离 ≥ 0，而且增广路径上不能以 s、u 和 t 为中间顶点。

<a id="b103"></a>

所以，在从源点无法到达 u 之前，它与源点的距离 ≤ |V | − 2 ⇒ (u, v) 第一次成为关键边之后，再次成为关键边的次数 ≤ (|V | − 2)/2 = |V | /2 − 1 ⇒ (u, v) 成为关键边的总次数 ≤ |V | /2。

<a id="b104"></a>

在残量网络中，可能有边相连的顶点对共 O(E) 对，因此 Edmonds-Karp 算法执行期间各边成为关键边的总次数为 O(VE)。每条增广路径上的关键边数 ≥ 1，因此增广次数为 O(VE)。（定理证毕）∎

<a id="b105"></a>

用广度优先搜索找出每条增广路径需要 O(E) 时间 ⇒ O(VE<sup>2</sup>) 为总运行时间。

<a id="b106"></a>

还能得到更好的界。\[教材前 3 版介绍的推送重贴标签算法给出了 O(V<sup>3</sup>) 的时间界。第 4 版删去了介绍该算法的两节，但仍可在麻省理工学院出版社为本书开设的网站上查阅。\]
