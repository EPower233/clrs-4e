# 22.1 Bellman–Ford 算法

原版第 794–800 页 · [English](../en/clrs-22-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.1 Bellman-Ford算法](../../references/clrs.pdf#page=393)

<a id="b0"></a>

Bellman-Ford 算法解决边权重可能为负的一般情形下的单源最短路径问题。给定一个带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其源点为 <em>s</em>，权重函数为 <em>w</em> : <em>E</em> → ℝ，Bellman-Ford 算法返回一个布尔值，指示是否存在从源点可达的负权环。若存在这样的环，算法就指出问题无解。若不存在这样的环，算法就给出最短路径及其权重。

<a id="b1"></a>

过程 BELLMAN-FORD 对边进行松弛，逐步减小从源点 <em>s</em> 到每个顶点 <em>v</em> ∈ <em>V</em> 的最短路径权重的估计值 <em>v</em>.<em>d</em>，直至它达到实际的最短路径权重 δ(<em>s</em>, <em>v</em>)。算法返回 TRUE 当且仅当图中不存在从源点可达的负权环。

<a id="b2"></a>

```
BELLMAN-FORD(G, w, s)
1  INITIALIZE-SINGLE-SOURCE(G, s)
2  for i = 1 to |G.V| − 1
3      for each edge (u, v) ∈ G.E
4          RELAX(u, v, w)
5  for each edge (u, v) = G.E
6      if v.d > u.d + w(u, v)
7          return FALSE
8  return TRUE
```

<a id="b3"></a>

[图 22.4](clrs-22-1.md#b4) 展示了 Bellman-Ford 算法在一个含 5 个顶点的图上的执行过程。第 1 行初始化所有顶点的 <em>d</em> 和 π 值之后，算法对图中的边遍历 |<em>V</em>| − 1 趟。每一趟就是第 2～4 行 <strong>for</strong> 循环的一次迭代，对图中每条边各做一次松弛。[图 22.4](clrs-22-1.md#b4)(b)～(e) 依次给出了 4 趟遍历中每一趟结束后算法的状态。完成 |<em>V</em>| − 1 趟遍历后，第 5～8 行检查是否存在负权环并返回相应的布尔值。（稍后将看到这一检查为什么有效。）

<a id="b4"></a>

![Figure 22.4 The execution of the Bellman-Ford algorithm. The source is vertex s. The d …](../../assets/credA/i12311.svg)

<a id="b5"></a>

<strong>[图 22.4](clrs-22-1.md#b4)</strong> Bellman-Ford 算法的执行过程。源点为顶点 <em>s</em>。顶点内标出了 <em>d</em> 值，蓝色边表示前驱值，即若边 (<em>u</em>, <em>v</em>) 为蓝色，则 <em>v</em>.π = <em>u</em>。在这个例子中，每一趟都按 (<em>t</em>, <em>x</em>), (<em>t</em>, <em>y</em>), (<em>t</em>, <em>z</em>), (<em>x</em>, <em>t</em>), (<em>y</em>, <em>x</em>), (<em>y</em>, <em>z</em>), (<em>z</em>, <em>x</em>), (<em>z</em>, <em>s</em>), (<em>s</em>, <em>t</em>), (<em>s</em>, <em>y</em>) 的顺序对各边进行松弛。（a）即将开始第一趟遍历各边时的情形。（b）～（e）依次给出每一趟遍历各边之后的情形。每一趟中最短路径估计值和前驱发生变化的顶点用橙色突出显示。(e) 中的 <em>d</em> 和 π 值是最终值。在此例中，Bellman-Ford 算法返回 TRUE。

<a id="b6"></a>

当图采用邻接表表示时，Bellman-Ford 算法的运行时间为 <em>O</em>(<em>V</em><sup>2</sup> + <em>VE</em>)，因为第 1 行的初始化耗时 Θ(<em>V</em>)，第 2～4 行对边做 |<em>V</em>| − 1 趟遍历，每趟耗时 Θ(<em>V</em> + <em>E</em>)（检查 |<em>V</em>| 个邻接表以找到全部 |<em>E</em>| 条边），而第 5～7 行的 <strong>for</strong> 循环耗时 <em>O</em>(<em>V</em> + <em>E</em>)。有时遍历边的趟数少于 |<em>V</em>| − 1 就足够了（见[练习 22.1-3](clrs-22-1.md#b31)），这就是我们将时间写为 <em>O</em>(<em>V</em><sup>2</sup>+<em>VE</em>) 而非 Θ(<em>V</em><sup>2</sup>+<em>VE</em>) 的原因。在常见的 |<em>E</em>| = Ω(<em>V</em>) 的情形下，运行时间可以写成 <em>O</em>(<em>VE</em>)。[练习 22.1-5](clrs-22-1.md#b33) 要求你使 Bellman-Ford 算法即使在 |<em>E</em>| = <em>o</em>(<em>V</em>) 时也能在 <em>O</em>(<em>VE</em>) 时间内完成。

<a id="b7"></a>

为了证明 Bellman-Ford 算法的正确性，我们先证明，若没有负权环，算法能正确计算出从源点到所有可达顶点的最短路径权重。

<a id="b8"></a>

> 引理 22.2

<a id="b9"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，源点为 <em>s</em>，权重函数为 <em>w</em> : <em>E</em> → ℝ，并假设 <em>G</em> 中不存在从 <em>s</em> 可达的负权环。那么，当 BELLMAN-FORD 的第 2～4 行 <strong>for</strong> 循环完成 |<em>V</em>| − 1 次迭代后，对从 <em>s</em> 可达的所有顶点 <em>v</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

<a id="b10"></a>

证明　我们利用路径松弛性质证明该引理。任取一个从 <em>s</em> 可达的顶点 <em>v</em>，设 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 是从 <em>s</em> 到 <em>v</em> 的任意一条最短路径，其中 <em>v</em><sub>0</sub> = <em>s</em> 且 <em>v</em><sub><em>k</em></sub> = <em>v</em>。由于最短路径是简单路径，<em>p</em> 至多有 |<em>V</em>| − 1 条边，因此 <em>k</em> ≤ |<em>V</em>| − 1。第 2～4 行的 <strong>for</strong> 循环共迭代 |<em>V</em>| − 1 次，每次都对全部 |<em>E</em>| 条边进行松弛。对于 <em>i</em> = 1, 2, … , <em>k</em>，第 <em>i</em> 次迭代中进行松弛的边包括 (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。因此，由路径松弛性质可得 <em>v</em>.<em>d</em> = <em>v</em><sub><em>k</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>) = δ(<em>s</em>, <em>v</em>)。▪

<a id="b11"></a>

> 推论 22.3

<a id="b12"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，源点为 <em>s</em>，权重函数为 <em>w</em> : <em>E</em> → ℝ。那么，对每个顶点 <em>v</em> ∈ <em>V</em>，存在从 <em>s</em> 到 <em>v</em> 的路径，当且仅当在 <em>G</em> 上运行 BELLMAN-FORD 终止时有 <em>v</em>.<em>d</em> &lt; ∞。

<a id="b13"></a>

证明　留作[练习 22.1-2](clrs-22-1.md#b30)。▪

<a id="b14"></a>

> 定理 22.4（Bellman-Ford 算法的正确性）

<a id="b15"></a>

在源点为 <em>s</em>、权重函数为 <em>w</em> : <em>E</em> → ℝ 的带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 BELLMAN-FORD。若 <em>G</em> 中不存在从 <em>s</em> 可达的负权环，则算法返回 TRUE, <em>v</em>.<em>d</em> = δ(<em>s</em>, v) 对所有顶点 <em>v</em> ∈ <em>V</em> 都成立，且前驱子图 <em>G</em><sub>π</sub> 是一棵以 <em>s</em> 为根的最短路径树。若 <em>G</em> 中存在从 <em>s</em> 可达的负权环，则算法返回 FALSE。

<a id="b16"></a>

证明　假设图 <em>G</em> 中不存在从源点 s 可达的负权环。先证明以下断言：算法终止时，对所有顶点 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。若从 <em>s</em> 可达顶点 <em>v</em>，则[引理 22.2](clrs-22-1.md#b8) 证明了这一断言。若从 <em>s</em> 不可达 <em>v</em>，则由无路径性质可得这一断言。因此断言得证。结合前驱子图性质和该断言可知，<em>G</em><sub>π</sub> 是一棵最短路径树。现在用这一断言证明 BELLMAN-FORD 返回 TRUE。算法终止时，对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，都有

<a id="b17"></a>

<em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>) <br> ≤ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>)（由三角不等式）<br> = <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，

<a id="b18"></a>

因此，第 6 行的测试没有一次会使 BELLMAN-FORD 返回 FALSE。故算法返回 TRUE。

<a id="b19"></a>

现在假设图 <em>G</em> 中存在一个从源点 <em>s</em> 可达的负权环。设这个环为 <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>，此时有

<a id="b20"></a>

$$
\sum_{i=1}^kw(v_{i-1},v_i)<0\,.\tag{22.1}
$$

<a id="b21"></a>

为了用反证法证明，假设 Bellman-Ford 算法返回 TRUE。于是，对 <em>i</em> = 1, 2, … , <em>k</em>，都有 <em>v</em><sub><em>i</em></sub>.<em>d</em> ≤ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。沿环 <em>c</em> 将这些不等式相加，得到

<a id="b22"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&\le\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i).\end{aligned}
$$

<a id="b23"></a>

由于 <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>，<em>c</em> 中的每个顶点在求和式 ∑<sub>i=1</sub><sup>k</sup> v<sub>i</sub>.d 和 ∑<sub>i=1</sub><sup>k</sup> v<sub>i−1</sub>.d 中都恰好出现一次，因此

<a id="b24"></a>

$$
\sum_{i=1}^k v_i.d=\sum_{i=1}^k v_{i-1}.d.
$$

<a id="b25"></a>

此外，由[推论 22.3](clrs-22-1.md#b11) 可知，对 <em>i</em> = 1, 2，…，<em>k</em>，<em>v</em><sub><em>i</em></sub>.<em>d</em> 都是有限值。因此，

<a id="b26"></a>

$$
0\le\sum_{i=1}^k w(v_{i-1},v_i),
$$

<a id="b27"></a>

这与不等式 (22.1) 矛盾。由此可知，若图 <em>G</em> 中不存在从源点可达的负权环，Bellman-Ford 算法就返回 TRUE，否则返回 FALSE。▪

<a id="b28"></a>

### 练习

<a id="b29"></a>

<strong>22.1-1</strong> 在[图 22.4](clrs-22-1.md#b4) 的有向图上运行 Bellman-Ford 算法，以顶点 <em>z</em> 为源点。每一趟都按与图中相同的顺序对边进行松弛，并给出每一趟结束后的 <em>d</em> 值和 π 值。然后将边 (<em>z</em>, <em>x</em>) 的权重改为 4，以 <em>s</em> 为源点再次运行算法。

<a id="b30"></a>

<strong>22.1-2</strong> 证明[推论 22.3](clrs-22-1.md#b11)。

[答案](clrs-sup-3-s-22-1-2.md#b0) · [手册](clrs-sup-2-s-22-1-2.md#b0)

<a id="b31"></a>

<strong>22.1-3</strong> 给定一个没有负权环的带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)。对每个顶点 <em>v</em> ∈ <em>V</em>，考察从源点 <em>s</em> 到 <em>v</em> 的所有最短路径中的最少边数，设 <em>m</em> 为这些最少边数中的最大值。（这里的最短路径以权重衡量，不以边数衡量。）请对 Bellman-Ford 算法做一个简单改动，使其即使事先不知道 <em>m</em>，也能在 <em>m</em> + 1 趟内终止。

[答案](clrs-sup-3-s-22-1-3.md#b0) · [手册](clrs-sup-2-s-22-1-3.md#b0)

<a id="b32"></a>

<strong>22.1-4</strong> 修改 Bellman-Ford 算法，使之对所有满足下述条件的顶点 <em>v</em> 都将 <em>v</em>.<em>d</em> 设为 −∞：从源点到 <em>v</em> 的某条路径上存在负权环。

[答案](clrs-sup-3-s-22-1-4.md#b0) · [手册](clrs-sup-2-s-22-1-4.md#b0)

<a id="b33"></a>

<strong>22.1-5</strong> 假设 Bellman-Ford 算法的输入图用一个包含 |<em>E</em>| 条边的表表示，每条边都标明起点、终点和权重。论证即使没有 |<em>E</em>| = Ω(<em>V</em>) 这一约束，Bellman-Ford 算法的运行时间也为 <em>O</em>(<em>VE</em>)。修改 Bellman-Ford 算法，使得当输入图采用邻接表表示时，算法在所有情况下都能在 <em>O</em>(<em>VE</em>) 时间内完成。

[答案](clrs-sup-3-s-22-1-5.md#b0) · [手册](clrs-sup-2-s-22-1-5.md#b0)

<a id="b34"></a>

<strong>22.1-6</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ。给出一个运行时间为 <em>O</em>(<em>VE</em>) 的算法，对所有顶点 <em>v</em> ∈ <em>V</em> 求出 δ<sup>\*</sup>(<em>v</em>) = min {δ(<em>u</em>, <em>v</em>) : <em>u</em> ∈ <em>V</em>}。

[答案](clrs-sup-3-s-22-1-6.md#b0) · [手册](clrs-sup-2-s-22-1-6.md#b0)

<a id="b35"></a>

<strong>22.1-7</strong> 假设带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中存在负权环。给出一个高效算法，列出其中一个负权环上的顶点。证明算法的正确性。

[答案](clrs-sup-3-s-22-1-7.md#b0) · [手册](clrs-sup-2-s-22-1-7.md#b0)
