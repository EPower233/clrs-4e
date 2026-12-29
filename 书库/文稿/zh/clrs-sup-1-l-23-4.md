# Johnson 算法

原版第 255–257 页 · [English](../en/clrs-sup-1-l-23-4.md) · [目录](../目录.md)

[教材](clrs-23-3.md#b0)

<a id="b0"></a>

#### 思路

<a id="b1"></a>

若图是稀疏的，从每个顶点出发各运行一次 Dijkstra 算法就很划算。

<a id="b2"></a><a id="b3"></a>

若用斐波那契堆实现优先队列，运行时间降至 O(V<sup>2</sup> lg V + VE)。在下列条件下，这优于 `FLOYD-WARSHALL` 的 Θ(V<sup>3</sup>) 运行时间：$E = o(V^{2})$。

<a id="b4"></a>

但 Dijkstra 算法要求所有边的权重都非负。

<a id="b5"></a>

Donald Johnson 找到了构造等价图的方法，使图中所有边的权重都 ≥ 0。

<a id="b6"></a>

### 重新赋权

<a id="b7"></a>

计算新的权重函数 ŵ，使其满足以下条件。

<a id="b8"></a>

1\. 对于所有 u, v ∈ V，使用 w 时 p 是一条最短路径 u ⇝ v，当且仅当使用 ŵ 时 p 是一条最短路径 u ⇝ v。

<a id="b9"></a>

2\. 对所有的边，都有 (u, v) ∈ E,ŵ(u, v) ≥ 0。

<a id="b10"></a>

性质 (1) 说明，只需用 ŵ 来求最短路径。性质 (2) 说明，可以从每个顶点出发运行 Dijkstra 算法来做到这一点。

<a id="b11"></a>

如何构造 ŵ 呢？

<a id="b12"></a>

下面的引理说明，满足性质 (1) 并不难。

<a id="b13"></a>

#### 引理（重新赋权不改变最短路径）

<a id="b14"></a>

给定带权有向图 G = (V, E), w: E → ℝ。令 h 为满足 h: V → ℝ 的任意函数。对于所有 (u, v) ∈ E，定义

<a id="b15"></a>

$$
\hat{w}(u,v)=w(u,v)+h(u)-h(v).
$$

<a id="b16"></a>

设 p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ 是任意一条路径 v<sub>0</sub> ⇝ v<sub>k</sub>。

<a id="b17"></a>

那么，在权重函数 w 下，p 是一条最短路径 v<sub>0</sub> ⇝ v<sub>k</sub>，当且仅当在权重函数 ŵ 下，p 是一条最短路径 v<sub>0</sub> ⇝ v<sub>k</sub>。（形式化地说，w(p) = δ(v<sub>0</sub>, v<sub>k</sub>) 当且仅当 ŵ =δ̂(v<sub>0</sub>, v<sub>k</sub>)，其中 δ̂ 是采用权重函数 ŵ 时的最短路径权重。）

<a id="b18"></a>

另外，在权重函数 w 下 G 有负权环，当且仅当在权重函数 ŵ 下 G 有负权环。

<a id="b19"></a>

证明　首先证明 ŵ(p) = w(p) + h(v<sub>0</sub>) − h(v<sub>k</sub>)。

<a id="b20"></a>

$$
\begin{aligned}\hat w(p)&=\sum_{i=1}^k\hat w(v_{i-1},v_i)\\&=\sum_{i=1}^k(w(v_{i-1},v_i)+h(v_{i-1})-h(v_i))\end{aligned}
$$

<a id="b21"></a>

$$
=\sum^{k}_{i=1}w(v_{i-1},v_{i})+h(v_{0})-h(v_{k})
$$

（求和时中间各项相消）

<a id="b22"></a>

$$
= w(p) + h(v_{0}) - h(v_{k}).
$$

<a id="b23"></a>

因此，任意路径 v<sub>0</sub><sup>p</sup>⇝ v<sub>k</sub> 都满足 ŵ(p) = w(p) + h(v<sub>0</sub>) − h(v<sub>k</sub>)。由于 h(v<sub>0</sub>) 和 h(v<sub>k</sub>) 不取决于从 v<sub>0</sub> 到 v<sub>k</sub> 具体走哪条路径，如果用 w 时某条路径 v<sub>0</sub> ⇝ v<sub>k</sub> 比另一条路径短，那么用 ŵ 时它也更短。

<a id="b24"></a>

现在证明，使用 w 时存在负权环，当且仅当使用 ŵ 时存在负权环。

<a id="b25"></a>

- 设环 c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩，其中 v<sub>0</sub> = v<sub>k</sub>。

<a id="b26"></a>

- 那么

<a id="b27"></a>

$$
\hat{w}(c)=w(c)+h(v_{0})-h(v_{k})
$$

<a id="b28"></a>

$$
=w(c)
$$

（因为 v<sub>0</sub> = v<sub>k</sub>）。

<a id="b29"></a>

因此，使用 w 时 c 是负权环，当且仅当使用 ŵ 时它也是负权环。（引理证毕）∎

<a id="b30"></a>

所以，现在要满足性质 (2)，只需找到一个函数 h: V → ℝ，使得算出的 ŵ(u, v) = w(u, v) + h(u) − h(v) 满足权重 ≥ 0。

<a id="b31"></a>

采用处理差分约束时的做法。

<a id="b32"></a>

- G′ = (V′, E′)

<a id="b33"></a>

- V′ = V ∪ {s}，其中 s 是一个新顶点。

<a id="b34"></a>

- E′ = E ∪ {(s, v): v ∈ V}.

<a id="b35"></a>

- 对所有 v ∈ V，令 w(s, v) = 0。

<a id="b36"></a>

- 由于没有边进入 s，G′ 与 G 所含的环完全相同。特别地，G′ 有负权环当且仅当 G 有负权环。

<a id="b37"></a>

对所有 v ∈ V，定义 h(v) = δ(s, v)。

<a id="b38"></a>

#### 断言

<a id="b39"></a>

$$
\hat{w}(u,v)=w(u,v)+h(u)-h(v)\ge0.
$$

<a id="b40"></a>

断言的证明　由三角不等式得，

<a id="b41"></a>

$$
\begin{aligned}\delta(s,v)&\le\delta(s,u)+w(u,v)\\h(v)&\le h(u)+w(u,v).\end{aligned}
$$

<a id="b42"></a>

因此，w(u, v) + h(u) − h(v) ≥ 0。（断言证毕）∎

<a id="b43"></a>

### Johnson 算法

<a id="b44"></a>

```
JOHNSON(G, w)
  compute G′, where G′.V = G.V ∪ {s},
    G′.E = G.E ∪ {(s, v) : v ∈ G.V}, and
    w(s, v) = 0 for all v ∈ G.V
  if BELLMAN-FORD(G′, w, s) == FALSE
    print “the input graph contains a negative-weight cycle”
  else for each vertex v ∈ G′.V
      set h(v) to the value of δ(s, v)
        computed by the Bellman-Ford algorithm
    for each edge (u, v) ∈ G′.E
      ŵ(u, v) = w(u, v) + h(u) − h(v)
    let D = (d_{uv}) be a new n × n matrix
    for each vertex u ∈ G.V
      run DIJKSTRA(G,ŵ, u) to compute δ̂(u, v) for all v ∈ G.V
      for each vertex v ∈ G.V
        d_{uv} =δ̂(u, v) + h(v) − h(u)
    return D
```

<a id="b45"></a>

#### 时间

<a id="b46"></a>

- 构造 G′ 需要 Θ(V + E) 时间。

<a id="b47"></a>

- 运行 `BELLMAN-FORD` 需要 O(VE) 时间。

<a id="b48"></a>

- 计算 ŵ 需要 Θ(E) 时间。

<a id="b49"></a>

- 用斐波那契堆运行 |V | 次 Dijkstra 算法，需要 O(V<sup>2</sup> lg V + VE) 时间。

<a id="b50"></a>

- 计算矩阵 D 需要 Θ(V<sup>2</sup>) 时间。

<a id="b51"></a>

总时间为 O(V<sup>2</sup> lg V + VE)。
