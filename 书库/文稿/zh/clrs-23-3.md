# 23.3 用于稀疏图的 Johnson 算法

原版第 858–864 页 · [English](../en/clrs-23-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 25.3 用于稀疏图的Johnson算法](../../references/clrs.pdf#page=423)

<a id="b0"></a>

Johnson 算法能在 <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>) 时间内找出所有顶点对之间的最短路径。对于稀疏图，它在渐近意义上比矩阵反复平方法和 Floyd-Warshall 算法都快。该算法要么返回所有顶点对之间的最短路径权重矩阵，要么报告输入图中包含负权环。Johnson 算法将[第 22 章](clrs-22.md)介绍的 Dijkstra 算法和 Bellman-Ford 算法都用作子程序。

<a id="b1"></a>

Johnson 算法采用重新赋权技术，具体做法如下。如果图 <em>G</em> = (<em>V</em>, <em>E</em>) 中所有边的权重 <em>w</em> 都非负，那么从每个顶点出发各运行一次 Dijkstra 算法，就能找出所有顶点对之间的最短路径。若用斐波那契堆实现最小优先队列，这一求解所有顶点对之间最短路径的算法的运行时间为 <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>)。若 <em>G</em> 有负权边但没有负权环，就先计算一组新的非负边权重，以便使用 Dijkstra 算法。这组新的边权重 <em>ŵ</em> 必须满足两条重要性质。

<a id="b2"></a>

1\. 对所有顶点对 <em>u, v</em> ∈ <em>V</em>，在权重函数为 <em>w</em> 时，路径 <em>p</em> 是从 <em>u</em> 到 <em>v</em> 的一条最短路径，当且仅当在权重函数为 <em>ŵ</em> 时，<em>p</em> 也是从 <em>u</em> 到 <em>v</em> 的一条最短路径。

<a id="b3"></a>

2\. 对所有边 (<em>u</em>, <em>v</em>)，新的权重 <em>ŵ</em>(<em>u</em>, <em>v</em>) 都非负。

<a id="b4"></a>

我们马上会看到，对 <em>G</em> 进行预处理以确定新的权重函数 <em>ŵ</em>，需要 <em>O</em>(<em>VE</em>) 时间。

<a id="b5"></a>

### 重新赋权时保持最短路径不变

<a id="b6"></a>

下面的引理说明如何重新赋予各条边权重，以满足上述第一个性质。用 δ 表示根据权重函数 <em>w</em> 得到的最短路径权重，用 δ̂ 表示根据权重函数 <em>ŵ</em> 得到的最短路径权重。

<a id="b7"></a>

> 引理 23.1（重新赋权不改变最短路径）

<a id="b8"></a>

给定带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 及其权重函数 <em>w</em> : <em>E</em> → ℝ，设 <em>h</em> : <em>V</em> → ℝ 为将顶点映射到实数的任意函数。对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，定义

<a id="b9"></a>

ŵ(u, v) = w(u, v) + h(u) − h(v).  (23.10)

<a id="b10"></a>

设 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 是从顶点 <em>v</em><sub>0</sub> 到顶点 <em>v</em><sub><em>k</em></sub> 的任意一条路径。则 <em>p</em> 在权重函数 <em>w</em> 下是从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的最短路径，当且仅当它在权重函数 <em>ŵ</em> 下也是最短路径。即 <em>w</em>(<em>p</em>) = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>k</em></sub>) 当且仅当 ŵ(p) = δ̂(v<sub>0</sub>, v<sub>k</sub>)。此外，在权重函数 <em>w</em> 下 <em>G</em> 含有负权环，当且仅当在权重函数 <em>ŵ</em> 下 <em>G</em> 含有负权环。

<a id="b11"></a>

证明　首先证明

<a id="b12"></a>

ŵ(p) = w(p) + h(v<sub>0</sub>) − h(v<sub>k</sub>).  (23.11)

<a id="b13"></a>

有

<a id="b14"></a>

$$
\begin{aligned}\hat w(p)&=\sum_{i=1}^k\hat w(v_{i-1},v_i)\\&=\sum_{i=1}^k(w(v_{i-1},v_i)+h(v_{i-1})-h(v_i))\\&=\sum_{i=1}^k w(v_{i-1},v_i)+h(v_0)-h(v_k)\qquad\text{(因为求和时中间项相消)}\\&=w(p)+h(v_0)-h(v_k).\end{aligned}
$$

<a id="b15"></a>

因此，对任意一条从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的路径 <em>p</em>，都有 <em>ŵ</em>(<em>p</em>) = <em>w</em>(<em>p</em>) + <em>h</em>(<em>v</em><sub>0</sub>) − <em>h</em>(<em>v</em><sub><em>k</em></sub>)。由于 <em>h</em>(<em>v</em><sub>0</sub>) 和 <em>h</em>(<em>v</em><sub><em>k</em></sub>) 与所选路径无关，如果从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的一条路径在权重函数 <em>w</em> 下短于另一条路径，那么在权重函数 <em>ŵ</em> 下它也更短。因此，<em>w</em>(<em>p</em>) = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>k</em></sub>) 当且仅当 ŵ(p) = δ̂(v<sub>0</sub>, v<sub>k</sub>)。

<a id="b16"></a>

最后证明，使用权重函数 <em>w</em> 时 <em>G</em> 中存在负权环，当且仅当使用权重函数 <em>ŵ</em> 时 <em>G</em> 中存在负权环。考虑任意一个环 <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>。由式 (23.11) 得

> 校注　英文原式右端最后一项印成了 +h(vₖ)。按式 (23.11) 及本页开头的路径权重公式，应为 −h(vₖ)，这样当 v₀ = vₖ 时两项才相消。

<a id="b17"></a>

<em>ŵ</em>(<em>c</em>) = <em>w</em>(<em>c</em>) + <em>h</em>(<em>v</em><sub>0</sub>) + <em>h</em>(<em>v</em><sub><em>k</em></sub>)<br>= <em>w</em>(<em>c</em>),

<a id="b18"></a>

因此，使用 <em>w</em> 时 <em>c</em> 的权重为负，当且仅当使用 <em>ŵ</em> 时它的权重为负。▪

<a id="b19"></a>

### 通过重新赋权使权重非负

<a id="b20"></a>

下一个目标是确保第二条性质成立，即对所有边 (<em>u</em>, <em>v</em>) = <em>E</em>，<em>ŵ</em>(<em>u</em>, <em>v</em>) 都必须非负。给定带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 及其权重函数 <em>w</em> : <em>E</em> → ℝ，我们来看看如何构造一个新图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，其中选取一个新顶点 <em>s</em> ∉ <em>V</em>，令 <em>V</em>′ = <em>V</em> ∪ {<em>s</em>} 且 <em>E</em>′ = <em>E</em> ∪ {(<em>s</em>, <em>v</em>) : <em>v</em> = <em>V</em> }。为了纳入新顶点 <em>s</em>，扩展权重函数 <em>w</em>，使得对所有 <em>v</em> ∈ <em>V</em> 都有 <em>w</em>(<em>s</em>, <em>v</em>) = 0。由于没有边进入 <em>s</em>，<em>G</em>′ 中除以 <em>s</em> 为源点的最短路径外，其他最短路径都不含 <em>s</em>。此外，<em>G</em>′ 中没有负权环当且仅当 <em>G</em> 中没有负权环。[图 23.6](clrs-23-3.md#b24)(a) 给出了[图 23.1](clrs-23-1.md#b34) 中的图 <em>G</em> 所对应的图 <em>G</em>′。

<a id="b21"></a>

现在假设 <em>G</em> 和 <em>G</em>′ 都没有负权环。对所有 <em>v</em> ∈ <em>V</em>′，定义函数 <em>h</em>(<em>v</em>) = δ(<em>s</em>, <em>v</em>)。由三角不等式（第 633 页的[引理 22.10](clrs-22-5.md#b3)）可知，对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ 都有 <em>h</em>(<em>v</em>) ≤ <em>h</em>(<em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>)。因此，按式 (23.10) 定义重新赋权后的边权重 <em>ŵ</em>，就有 <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) + <em>h</em>(<em>u</em>) − <em>h</em>(<em>v</em>) ≥ 0，从而满足第二条性质。[图 23.6](clrs-23-3.md#b24)(b) 给出了对[图 23.6](clrs-23-3.md#b24)(a) 中的图 <em>G</em>′ 的边重新赋权后的结果。

<a id="b22"></a>

### 计算所有顶点对之间的最短路径

<a id="b23"></a>

Johnson 算法以 Bellman-Ford 算法（[第 22.1 节](clrs-22-1.md)）和 Dijkstra 算法（[第 22.3 节](clrs-22-3.md)）为子程序，计算所有顶点对之间的最短路径。伪代码见第 666 页的 JOHNSON 过程。它隐含地假设边存储在邻接表中。算法要么返回通常的 |<em>V</em>| × |<em>V</em>| 矩阵 <em>D</em> = (<em>d</em><sub><em>ij</em></sub>)，其中 <em>d</em><sub><em>ij</em></sub> = δ(<em>i</em>, <em>j</em>)，要么报告输入图含有负权环。与大多数求解所有顶点对之间最短路径的算法一样，它假设顶点从 1 到 |<em>V</em>| 编号。

<a id="b24"></a>

![Figure 23.6 Johnson’s all-pairs shortest-paths algorithm run on the graph of Figure 23.…](../../assets/credB1/fig-23-6.svg)

<a id="b25"></a>

<strong>[图 23.6](clrs-23-3.md#b24)</strong> 在[图 23.1](clrs-23-1.md#b34) 中的图上运行 Johnson 的所有顶点对最短路径算法。顶点编号标在顶点外面。(a) 采用原权重函数 <em>w</em> 的图 <em>G</em>′。新增顶点 <em>s</em> 为蓝色。每个顶点 <em>v</em> 内标有 <em>h</em>(<em>v</em>) = δ(<em>s</em>, <em>v</em>)。(b) 用权重函数 <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) + <em>h</em>(<em>u</em>) − <em>h</em>(<em>v</em>) 为每条边 (<em>u</em>, <em>v</em>) 重新赋权后的情形。(c)～(g) 采用权重函数 <em>ŵ</em>，依次以 <em>G</em> 中每个顶点为源点运行 Dijkstra 算法的结果。各图中的源顶点 <em>u</em> 为蓝色，蓝色边属于算法算出的最短路径树。每个顶点 <em>v</em> 内标有 δ̂(u, v) 和 δ(<em>u</em>, <em>v</em>) 的值，用斜线隔开。<em>d</em><sub><em>uv</em></sub> = δ(<em>u</em>, <em>v</em>) 的值等于 δ̂(u, v) + h(v) − h(u)。

<a id="b26"></a>

```
JOHNSON(G, w)
 1  compute G′, where G′.V = G.V ∪ {s}, G′.E = G.E ∪ {(s, v) : v ∈ G.V}, and w(s, v) = 0 for all v ∈ G.V
 2  if BELLMAN-FORD(G′, w, s) == FALSE
 3      print “the input graph contains a negative-weight cycle”
 4  else for each vertex v ∈ G′.V
 5          set h(v) to the value of δ(s, v) computed by the Bellman-Ford algorithm
 6      for each edge (u, v) ∈ G′.E
 7          ŵ(u, v) = w(u, v) + h(u) − h(v)
 8      let D = (d_{uv}) be a new n × n matrix
 9      for each vertex u ∈ G.V
10          run DIJKSTRA(G, ŵ, u) to compute δ̂(u, v) for all v ∈ G.V
11          for each vertex v ∈ G.V
12              d_{uv} = δ̂(u, v) + h(v) − h(u)
13  return D
```

<a id="b27"></a>

JOHNSON 过程直接执行前面说明的各项操作。第 1 行生成 <em>G</em>′。第 2 行以 <em>s</em> 为源顶点，采用权重函数 <em>w</em>，在 <em>G</em>′ 上运行 Bellman-Ford 算法。若 <em>G</em>′ 含有负权环，因而 <em>G</em> 也含有负权环，第 3 行就报告这一问题。第 4～12 行假设 <em>G</em>′ 不含负权环。第 4～5 行对所有 <em>v</em> ∈ <em>V</em>′，将 <em>h</em>(<em>v</em>) 置为 Bellman-Ford 算法计算出的最短路径权重 δ(<em>s</em>, <em>v</em>)。第 6～7 行计算新权重 <em>ŵ</em>。第 9～12 行的 <strong>for</strong> 循环分别从 <em>V</em> 中的每个顶点出发调用一次 Dijkstra 算法，从而对每一对顶点 <em>u</em>, <em>v</em> ∈ <em>V</em> 算出最短路径权重 δ̂(u, v)。第 12 行将由式 (23.11) 算出的正确最短路径权重 δ(<em>u</em>, <em>v</em>) 存入矩阵的表项 <em>d</em><sub><em>uv</em></sub>。最后，第 13 行返回填充完毕的矩阵 <em>D</em>。[图 23.6](clrs-23-3.md#b24) 展示了 Johnson 算法的执行过程。

<a id="b28"></a>

如果 Dijkstra 算法中的最小优先队列用斐波那契堆实现，则 Johnson 算法的运行时间为 <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>)。采用更简单的二叉最小堆实现，运行时间为 <em>O</em>(<em>VE</em> lg <em>V</em>)，对于稀疏图，仍然在渐近意义上快于 Floyd-Warshall 算法。

<a id="b29"></a>

### 练习

<a id="b30"></a>

<strong>23.3-1</strong> 用 Johnson 算法找出[图 23.2](clrs-23-1.md#b46) 所示的图中所有顶点对之间的最短路径。给出算法算出的 <em>h</em> 和 <em>ŵ</em> 的值。

<a id="b31"></a>

<strong>23.3-2</strong> 将新顶点 <em>s</em> 加入 <em>V</em> 得到 <em>V</em>′ 的目的是什么？

[答案](clrs-sup-3-s-23-3-2.md#b0) · [手册](clrs-sup-2-s-23-3-2.md#b0)

<a id="b32"></a>

<strong>23.3-3</strong> 假设对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有 <em>w</em>(<em>u</em>, <em>v</em>) ≥ 0。权重函数 <em>w</em> 和 <em>ŵ</em> 之间有什么关系？

[答案](clrs-sup-3-s-23-3-3.md#b0) · [手册](clrs-sup-2-s-23-3-3.md#b0)

<a id="b33"></a>

<strong>23.3-4</strong> Greenstreet 教授声称，有一种比 Johnson 算法所用方法更简单的边重新赋权方法。令 <em>w</em><sup>\*</sup> = min {<em>w</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}，只需对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 定义 <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) − <em>w</em><sup>\*</sup> 即可。教授的重新赋权方法错在哪里？

[答案](clrs-sup-3-s-23-3-4.md#b0) · [手册](clrs-sup-2-s-23-3-4.md#b0)

<a id="b34"></a>

<strong>23.3-5</strong> 证明，若 <em>G</em> 含有一个权重为 0 的环 <em>c</em>，则对 <em>c</em> 中的每条边 (<em>u</em>, <em>v</em>)，都有 <em>ŵ</em>(<em>u</em>, <em>v</em>) = 0。

[答案](clrs-sup-3-s-23-3-5.md#b0) · [手册](clrs-sup-2-s-23-3-5.md#b0)

<a id="b35"></a>

<strong>23.3-6</strong> Michener 教授声称，JOHNSON 的第 1 行无需创建新的源顶点。他建议直接取 <em>G</em>′ = <em>G</em>，并任选一个顶点作为 <em>s</em>。给出一个带权有向图 <em>G</em> 的例子，使得把教授的想法用于 JOHNSON 后会得到错误的答案。假设 ∞ − ∞ 无定义，特别地，它不等于 0。然后证明，如果 <em>G</em> 是强连通的（从任一顶点都可以到达其他每个顶点），那么按教授的建议修改后的 JOHNSON 返回的结果是正确的。

[答案](clrs-sup-3-s-23-3-6.md#b0) · [手册](clrs-sup-2-s-23-3-6.md#b0)
