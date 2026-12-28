# Dijkstra 算法

原版第 553–555 页 · [English](../en/clrs-sup-2-l-22-4.md) · [目录](../目录.md)

<a id="b0"></a>

不允许有负权边。

<a id="b1"></a>

实质上是广度优先搜索的带权版本。

<a id="b2"></a>

- 用优先队列代替先进先出队列。

<a id="b3"></a>

- 以最短路径权重（v.d）为键。

<a id="b4"></a>

- 与广度优先搜索一样，可以用波的传播来理解。

<a id="b5"></a>

- 一列波从源点发出。

<a id="b6"></a>

- 某个顶点第一次接收到波时，就从这个顶点发出一列新的波。

<a id="b7"></a>

- 波到达相邻顶点所用的时间等于相应边的权重。（在广度优先搜索中，每列波到达每个相邻顶点都需要一个单位的时间。）

<a id="b8"></a>

有两个顶点集合。

<a id="b9"></a>

- S = 已确定最终最短路径权重的顶点集合，

<a id="b10"></a>

- Q = 优先队列 = V − S。

<a id="b11"></a>

```
DIJKSTRA(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  S = ∅
  Q = ∅
  for each vertex u ∈ G.V
    INSERT(Q, u)
  while Q ≠ ∅
    u = EXTRACT-MIN(Q)
    S = S ∪ {u}
    for each vertex v in G.Adj[u]
      RELAX(u, v, w)
      if the call of RELAX decreased v.d
        DECREASE-KEY(Q, v, v.d)
```

<a id="b12"></a>

- 这与 Prim 算法非常相似，只是这里计算的是 v.d，并以最短路径权重为键。

<a id="b13"></a>

- 可以把 Dijkstra 算法看作贪心算法，因为它总是从 V − S 中选出“最轻”的（或者说“最近”的？）顶点加入 S。

<a id="b14"></a>

![Diagram from Dijkstra’s algorithm](../../assets/supfig/c106.svg)

<a id="b15"></a>

加入 S 的顺序为 s, y, z, x。

<a id="b16"></a>

#### 正确性

<a id="b17"></a>

我们将证明，在 <strong>while</strong> 循环每次迭代开始时，对所有 v ∈ S 都有 v.d = δ(s, v)。算法在 S = V 时终止，因此对所有 v ∈ V 都有 v.d = δ(s, v)。

<a id="b18"></a>

证明对 <strong>while</strong> 循环的迭代次数，也就是对 |S| 进行归纳。基础情形有两个。其一，|S| = 0，此时 S = ∅，断言显然成立。其二，|S| = 1，此时 S = {s}，且 s.d = δ(s, s) = 0。

<a id="b19"></a>

归纳假设　对所有 v ∈ S 都有 v.d = δ(s, v)。

<a id="b20"></a>

归纳步骤　算法从 V − S 中取出顶点 u。因为算法会把 u 加入 S，所以必须证明在这一时刻 u.d = δ(s, u)。若不存在从 s 到 u 的路径，则根据无路径性质，结论成立。

<a id="b21"></a>

若存在从 s 到 u 的路径，

<a id="b22"></a>

- 设 y 是从 s 到 u 的一条最短路径上第一个不属于 S 的顶点。

<a id="b23"></a>

- 令 x ∈ S 为 y 在该最短路径上的前驱。

<a id="b24"></a>

- 可能有 y = u 或 x = s。

<a id="b25"></a>

![Diagram from Dijkstra’s algorithm](../../assets/supfig/c107.svg)

<a id="b26"></a>

- 在这条最短路径上，y 出现的位置不晚于 u，且所有边的权重都非负 ⇒ δ(s, y) ≤ δ(s, u)。

<a id="b27"></a>

- 在从 V − S 中取出 u 的那一刻，根据算法的选取方式，选中的是 u ⇒ u.d ≤ y.d。

<a id="b28"></a>

- 由上界性质 ⇒ δ(s, u) ≤ u.d。

<a id="b29"></a>

- x ∈ S ⇒ x.d = δ(s, x)。将 x 加入 S 时，已对边 (x, y) 进行松弛。由收敛性质 ⇒ 当时就已令 y.d = δ(s, y)。

<a id="b30"></a>

- 因此，有 δ(s, y) ≤ δ(s, u) ≤ u.d ≤ y.d 且 y.d = δ(s, y) ⇒ δ(s, y) =

<a id="b31"></a>

$$
δ(s,\allowbreak  u) = u.d = y.d .
$$

<a id="b32"></a>

- 故 u.d = δ(s, u)。由上界性质 ⇒ u.d 此后不再改变。∎

<a id="b33"></a>

#### 分析

<a id="b34"></a>

各执行 |V | 次 `INSERT` 和 `EXTRACT-MIN` 操作。`DECREASE-KEY` 操作的次数 ≤ |E|。

<a id="b35"></a>

与 Prim 算法一样，取决于优先队列的实现方式。

<a id="b36"></a>

- 若采用二叉堆，每次操作耗时 O(lg V) ⇒ O(E lg V)。

<a id="b37"></a>

- 若采用斐波那契堆：

<a id="b38"></a>

- 每次 `EXTRACT-MIN` 的摊还时间为 O(1)。

> 校注　本项的操作名应为 DECREASE-KEY。斐波那契堆中，减小键和插入的摊还时间为 O(1)，抽取最小值的摊还时间为 O(lg V)。下一项对插入采用了较宽松的上界。

<a id="b39"></a>

- 共有 Θ(V) 次 `INSERT` 和 `EXTRACT-MIN` 操作，每次操作的摊还时间为 O(lg V)。

<a id="b40"></a>

- 因此，运行时间为 O(V lg V + E)。
