# 22.3 Dijkstra 算法

原版第 804–812 页 · [English](../en/clrs-22-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.3 Dijkstra算法](../../references/clrs.pdf#page=397)

<a id="b0"></a>

Dijkstra 算法求解带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上的单源最短路径问题，但要求所有边的权重都非负，即对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有 <em>w</em>(<em>u</em>, <em>v</em>) ≥ 0。我们将看到，若实现得当，Dijkstra 算法的运行时间短于 Bellman-Ford 算法。

<a id="b1"></a>

可以把 Dijkstra 算法看作广度优先搜索在带权图上的推广。从源点向外发出一波波浪，每当波浪第一次到达某个顶点，就从该顶点再发出一波新的波浪。在广度优先搜索中，波浪通过每条边似乎都只需单位时间，而在带权图中，波浪通过一条边所需的时间由该边的权重给出。由于带权图中的最短路径所含的边未必最少，仅用一个简单的先进先出队列就不足以选出下一个发出波浪的顶点。

<a id="b2"></a>

Dijkstra 算法维护一个顶点集合 <em>S</em>，其中各个顶点从源点 <em>s</em> 出发的最终最短路径权重都已确定。算法反复选出最短路径估计值最小的顶点 <em>u</em> ∈ <em>V</em> – <em>S</em>，将 <em>u</em> 加入 <em>S</em>，并松弛离开 <em>u</em> 的所有边。DIJKSTRA 过程将广度优先搜索中的先进先出队列替换为以各顶点的 <em>d</em> 值为键的顶点最小优先队列 <em>Q</em>。

<a id="b3"></a>

```
DIJKSTRA(G, w, s)
 1  INITIALIZE-SINGLE-SOURCE(G, s)
 2  S = Ø
 3  Q = Ø
 4  for each vertex u ∈ G.V
 5      INSERT(Q, u)
 6  while Q ≠ Ø
 7      u = EXTRACT-MIN(Q)
 8      S = S ∪ {u}
 9      for each vertex v in G.Adj[u]
10          RELAX(u, v, w)
11          if the call of RELAX decreased v.d
12              DECREASE-KEY(Q, v, v.d)
```

<a id="b4"></a>

Dijkstra 算法按[图 22.6](clrs-22-3.md#b5) 所示的方式松弛各条边。第 1 行按通常的方式初始化 <em>d</em> 值和 π 值，第 2 行将集合 <em>S</em> 初始化为空集。算法维持这样一个不变式：在第 6～12 行的 <strong>while</strong> 循环每次迭代开始时，都有 <em>Q</em> = <em>V</em> − <em>S</em>。第 3～5 行初始化最小优先队列 <em>Q</em>，使其包含 <em>V</em> 中的所有顶点。由于此时 <em>S</em> = Ø，故第一次到达第 6 行时不变式成立。第 6～12 行的 <strong>while</strong> 循环每次迭代时，第 7 行从 <em>Q</em> = <em>V</em> − <em>S</em> 中取出一个顶点 <em>u</em>，第 8 行将其加入集合 <em>S</em>，从而维持不变式。（第一次执行循环时，<em>u</em> = <em>s</em>。）因此，在 <em>V</em> − <em>S</em> 的所有顶点中，顶点 <em>u</em> 的最短路径估计值最小。然后，第 9～12 行松弛离开 <em>u</em> 的每一条边 (<em>u</em>, <em>v</em>)。若经由 <em>u</em> 能改进迄今找到的通往 <em>v</em> 的最短路径，就更新估计值 <em>v</em>.<em>d</em> 和前驱 <em>v</em>.π。每当一次松弛改变了 <em>d</em> 和 π 的值，第 12 行就调用 DECREASE-KEY 来更新最小优先队列。第 4～5 行的 <strong>for</strong> 循环结束后，算法不再向 <em>Q</em> 中插入顶点，每个顶点都恰好从 <em>Q</em> 中取出一次并加入 <em>S</em> 一次，因此第 6～12 行的 <strong>while</strong> 循环恰好迭代 |<em>V</em> | 次。

<a id="b5"></a>

![Figure 22.6 The execution of Dijkstra’s algorithm. The source s is the leftmost vertex.…](../../assets/credA/i12349.svg)

<a id="b6"></a>

<strong>[图 22.6](clrs-22-3.md#b5)</strong> Dijkstra 算法的执行过程。最左边的顶点是源点 <em>s</em>。顶点内部标有最短路径估计值，蓝色边表示前驱的取值。蓝色顶点属于集合 <em>S</em>，棕色顶点在最小优先队列 <em>Q</em> = <em>V</em> − <em>S</em> 中。(a) 第 6～12 行的 <strong>while</strong> 循环即将开始第一次迭代时的情形。(b)～(f) <strong>while</strong> 循环各次迭代结束后的情形。各分图中，用橙色突出显示的顶点是在第 7 行选作顶点 <em>u</em> 的顶点，每条用橙色突出显示的边在被松弛时都使一个 <em>d</em> 值及相应的前驱发生了变化。图 (f) 所示的 <em>d</em> 值和前驱是最终结果。

<a id="b7"></a>

Dijkstra 算法总是选择 <em>V</em> − <em>S</em> 中“最轻”或“最近”的顶点加入集合 <em>S</em>，因此可以把它看作采用了贪心策略。[第 15 章](clrs-15.md)详细介绍了贪心策略，不过即使没读过那一章，也能理解 Dijkstra 算法。一般来说，贪心策略并不总能得到最优结果，但正如下面的定理及其推论所示，Dijkstra 算法确实能算出最短路径。关键在于证明，每当它把顶点 <em>u</em> 加入集合 <em>S</em> 时，都有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)。

<a id="b8"></a>

![Figure 22.7 The proof of Theorem 22.6. Vertex u is selected to be added into set S in l…](../../assets/clrs/i12353.jpg)

<a id="b9"></a>

<strong>[图 22.7](clrs-22-3.md#b8)</strong> [定理 22.6](clrs-22-3.md#b10) 的证明示意图。DIJKSTRA 的第 7 行选出顶点 <em>u</em>，准备把它加入集合 <em>S</em>。顶点 <em>y</em> 是从源点 <em>s</em> 到顶点 <em>u</em> 的一条最短路径上第一个不属于集合 <em>S</em> 的顶点，<em>x</em> ∈ <em>S</em> 是这条最短路径上 <em>y</em> 的前驱。从 <em>y</em> 到 <em>u</em> 的子路径可能重新进入集合 <em>S</em>，也可能不再进入。

<a id="b10"></a>

> 定理 22.6（Dijkstra 算法的正确性）

<a id="b11"></a>

在带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 Dijkstra 算法，设权重函数 <em>w</em> 非负，源顶点为 <em>s</em>。算法终止时，对所有顶点 <em>u</em> ∈ <em>V</em> 都有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)。

<a id="b12"></a>

证明　我们将证明，在第 6～12 行的 <strong>while</strong> 循环每次迭代开始时，对所有 <em>v</em> ∈ <em>S</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。算法在 <em>S</em> = <em>V</em> 时终止，因而此时对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

<a id="b13"></a>

我们对 <strong>while</strong> 循环已执行的迭代次数用归纳法进行证明。在每次迭代开始时，已完成的迭代次数等于 |<em>S</em> |。归纳的基本情形有两种。当 |<em>S</em>| = 0 时，<em>S</em> = Ø，断言显然成立；当 |<em>S</em>| = 1 时，<em>S</em> = {<em>s</em>} 且 <em>s</em>.<em>d</em> = δ(<em>s</em>, <em>s</em>) = 0。

<a id="b14"></a>

对于归纳步，归纳假设是对所有 <em>v</em> ∈ <em>S</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。算法从 <em>V</em> − <em>S</em> 中取出顶点 <em>u</em>。由于算法把 <em>u</em> 加入 <em>S</em>，我们需要证明此时 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)。若不存在从 <em>s</em> 到 <em>u</em> 的路径，则由无路径性质即可得证。若存在从 <em>s</em> 到 <em>u</em> 的路径，则如[图 22.7](clrs-22-3.md#b8) 所示，设 <em>y</em> 是从 <em>s</em> 到 <em>u</em> 的一条最短路径上第一个不属于 <em>S</em> 的顶点，<em>x</em> ∈ <em>S</em> 是 <em>y</em> 在这条最短路径上的前驱。（可能有 <em>y</em> = <em>u</em> 或 <em>x</em> = <em>s</em>。）由于在这条最短路径上 <em>y</em> 的出现不晚于 <em>u</em>，且所有边的权重均非负，因此有 δ(<em>s</em>, <em>y</em>) ≤ δ(<em>s</em>, <em>u</em>)。由于第 7 行调用 EXTRACT-MIN 返回的 <em>u</em> 是 <em>V</em> − <em>S</em> 中 <em>d</em> 值最小的顶点，故还有 <em>u</em>.<em>d</em> ≤ <em>y</em>.<em>d</em>，而由上界性质可得 δ(<em>s</em>, <em>u</em>) ≤ <em>u</em>.<em>d</em>。

<a id="b15"></a>

由于 <em>x</em> ∈ <em>S</em>，根据归纳假设有 <em>x</em>.<em>d</em> = δ(<em>s</em>, <em>x</em>)。在 <strong>while</strong> 循环将 <em>x</em> 加入 <em>S</em> 的那次迭代中，边 (<em>x</em>, <em>y</em>) 已被松弛。由收敛性质可知，<em>y</em>.<em>d</em> 当时就已取得 δ(<em>s</em>, <em>y</em>) 的值。于是有

<a id="b16"></a>

$\delta(s,y)\le\delta(s,u)\le u.d\le y.d\quad\text{且}\quad y.d=\delta(s,y),$

<a id="b17"></a>

从而

<a id="b18"></a>

δ(<em>s</em>, <em>y</em>) = δ(<em>s</em>, <em>u</em>) = <em>u.d</em> = <em>y.d</em>.

<a id="b19"></a>

因此，<em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)，并且由上界性质可知，此值以后再也不会改变。▪

<a id="b20"></a>

> 推论 22.7

<a id="b21"></a>

在带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 Dijkstra 算法，设权重函数 <em>w</em> 非负，源顶点为 <em>s</em>。运行结束后，前驱子图 <em>G</em><sub>π</sub> 是一棵以 <em>s</em> 为根的最短路径树。

<a id="b22"></a>

证明　由[定理 22.6](clrs-22-3.md#b10) 和前驱子图性质立即可得。▪

<a id="b23"></a>

### 分析

<a id="b24"></a>

Dijkstra 算法的运行速度如何？它通过调用三种优先队列操作来维护最小优先队列 <em>Q</em>，即 INSERT（第 5 行）、EXTRACT-MIN（第 7 行）和 DECREASE-KEY（第 12 行）。算法对每个顶点各调用一次 INSERT 和 EXTRACT-MIN。由于每个顶点 <em>u</em> ∈ <em>V</em> 都恰好被加入集合 <em>S</em> 一次，在算法执行过程中，第 9～12 行的 <strong>for</strong> 循环恰好检查邻接表 Adj\[<em>u</em>\] 中的每条边一次。由于所有邻接表中的边总数为 |<em>E</em>|，这个 <strong>for</strong> 循环共迭代 |<em>E</em>| 次，因此算法总共至多调用 DECREASE-KEY 计 |<em>E</em>| 次。（请再次注意，这里使用的是聚合分析。）

<a id="b25"></a>

与 Prim 算法一样，Dijkstra 算法的运行时间取决于最小优先队列 <em>Q</em> 的具体实现。一种简单的实现方法是利用顶点从 1 到 |<em>V</em>| 编号这一点，直接将 <em>v</em>.<em>d</em> 存放在数组的第 <em>v</em> 项中。每次 INSERT 和 DECREASE-KEY 操作需要 <em>O</em>(1) 时间，每次 EXTRACT-MIN 操作需要 <em>O</em>(<em>V</em>) 时间（因为必须搜索整个数组），总时间为 <em>O</em>(<em>V</em><sup>2</sup> + <em>E</em>) = <em>O</em>(<em>V</em><sup>2</sup>)。

<a id="b26"></a>

如果图足够稀疏，具体来说，若 <em>E</em> = <em>o</em>(<em>V</em><sup>2</sup>/lg <em>V</em>)，那么可以用二叉最小堆来实现最小优先队列，从而缩短运行时间。实现中要包括在顶点与相应堆元素之间进行映射的方法。这样，每次 EXTRACT-MIN 操作就需要 <em>O</em>(lg <em>V</em>) 时间。和前面一样，这样的操作共有 |<em>V</em>| 次。构建二叉最小堆的时间为 <em>O</em>(<em>V</em>)。（如[第 21.2 节](clrs-21-2.md)所述，甚至无须调用 BUILD-MIN-HEAP。）每次 DECREASE-KEY 操作需要 <em>O</em>(lg <em>V</em>) 时间，这样的操作仍然至多有 |<em>E</em>| 次。因此，总运行时间为 <em>O</em>((<em>V</em> + <em>E</em>) lg <em>V</em>)，在 |<em>E</em>| = Ω(<em>V</em>) 这一典型情况下就是 <em>O</em>(<em>E</em> lg <em>V</em>)。若 <em>E</em> = <em>o</em>(<em>V</em><sup>2</sup>/lg <em>V</em>)，这个运行时间优于耗时 <em>O</em>(<em>V</em><sup>2</sup>) 的直接实现。

<a id="b27"></a>

用斐波那契堆（见第 478 页）实现最小优先队列，可以将运行时间改进到 <em>O</em>(<em>V</em> lg <em>V</em> + <em>E</em>)。在 |<em>V</em>| 次 EXTRACT-MIN 操作中，每次的摊还代价为 <em>O</em>(lg <em>V</em>)，而至多 |<em>E</em>| 次 DECREASE-KEY 调用中的每一次只需 <em>O</em>(1) 摊还时间。从历史上看，促成斐波那契堆问世的是这样一个观察结果：Dijkstra 算法调用 DECREASE-KEY 的次数通常远多于调用 EXTRACT-MIN 的次数，因此，只要有办法在不增加 EXTRACT-MIN 摊还时间的前提下，将每次 DECREASE-KEY 操作的摊还时间降至 <em>o</em>(lg <em>V</em>)，就能得到一种渐近速度快于二叉堆实现的算法。

<a id="b28"></a>

Dijkstra 算法既类似于广度优先搜索（见[第 20.2 节](clrs-20-2.md)），也类似于计算最小生成树的 Prim 算法（见[第 21.2 节](clrs-21-2.md)）。它与广度优先搜索的相似之处在于，集合 <em>S</em> 对应于广度优先搜索中黑色顶点组成的集合。正如 <em>S</em> 中的顶点都已有最终的最短路径权重，广度优先搜索中的黑色顶点也都有正确的广度优先距离。Dijkstra 算法与 Prim 算法的相似之处在于，两者都使用最小优先队列找出给定集合之外“最轻”的顶点，将其加入该集合，并相应地调整集合外其余顶点的权重。这里的给定集合在 Dijkstra 算法中是集合 <em>S</em>，在 Prim 算法中则是正在生长的树。

<a id="b29"></a>

### 练习

<a id="b30"></a>

<strong>22.3-1</strong> 在[图 22.2](clrs-22.md#b37) 所示有向图上运行 Dijkstra 算法，先以顶点 <em>s</em> 为源点，再以顶点 <em>z</em> 为源点。仿照[图 22.6](clrs-22-3.md#b5)，给出 <strong>while</strong> 循环每次迭代后各顶点的 <em>d</em> 和 π 值以及集合 <em>S</em> 中的顶点。

<a id="b31"></a>

<strong>22.3-2</strong> 给出一个含负权边的简单有向图例子，使 Dijkstra 算法产生错误的答案。允许负权边时，为什么[定理 22.6](clrs-22-3.md#b10) 的证明就不成立了？

[答案](clrs-sup-3-s-22-3-2.md#b0) · [手册](clrs-sup-2-s-22-3-2.md#b0)

<a id="b32"></a>

<strong>22.3-3</strong> 假设将 Dijkstra 算法的第 6 行改为

[答案](clrs-sup-3-s-22-3-3.md#b0) · [手册](clrs-sup-2-s-22-3-3.md#b0)

<a id="b33"></a>

6 <strong>while</strong> |<em>Q</em>| &gt; 1

<a id="b34"></a>

这一改动使 <strong>while</strong> 循环的执行次数从 |<em>V</em>| 次变为 |<em>V</em>| − 1 次。修改后的算法正确吗？

<a id="b35"></a>

<strong>22.3-4</strong> 修改 DIJKSTRA 过程，使优先队列 <em>Q</em> 更像 BFS 过程中的队列，只包含到目前为止从源点 <em>s</em> 已经到达的顶点，即 <em>Q</em> ⊆ <em>V</em> − <em>S</em>，且 <em>v</em> ∈ <em>Q</em> 蕴含 <em>v</em>.<em>d</em> ≠ ∞。

[答案](clrs-sup-3-s-22-3-4.md#b0) · [手册](clrs-sup-2-s-22-3-4.md#b0)

<a id="b36"></a>

<strong>22.3-5</strong> Gaedel 教授编写了一个程序，声称实现了 Dijkstra 算法。该程序为每个顶点 <em>v</em> ∈ <em>V</em> 生成 <em>v</em>.<em>d</em> 和 <em>v</em>.π。给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法来检查教授的程序输出。该算法应判断 <em>d</em> 和 π 属性是否与某棵最短路径树的相应属性一致。可以假设所有边的权重均非负。

[答案](clrs-sup-3-s-22-3-5.md#b0) · [手册](clrs-sup-2-s-22-3-5.md#b0)

<a id="b37"></a>

<strong>22.3-6</strong> Newman 教授认为他找到了 Dijkstra 算法正确性的一种更简单的证明。他声称，对于图中的每条最短路径，Dijkstra 算法都会按各条边在路径上出现的次序对它们进行松弛，因此路径松弛性质适用于从源点可达的每个顶点。构造一个有向图，使 Dijkstra 算法对某条最短路径上的边进行松弛的次序与这些边在路径上的次序不同，从而说明教授错了。

[答案](clrs-sup-3-s-22-3-6.md#b0) · [手册](clrs-sup-2-s-22-3-6.md#b0)

<a id="b38"></a>

<strong>22.3-7</strong> 考虑一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有一个关联值 <em>r</em>(<em>u</em>, <em>v</em>)，它是范围 0 ≤ <em>r</em>(<em>u</em>, <em>v</em>) ≤ 1 内的实数，表示从顶点 <em>u</em> 到顶点 <em>v</em> 的通信信道的可靠性。将 <em>r</em>(<em>u</em>, <em>v</em>) 解释为从 <em>u</em> 到 <em>v</em> 的信道不会发生故障的概率，并假设这些事件相互独立。给出一个高效算法，找出两个给定顶点之间最可靠的路径。

[答案](clrs-sup-3-s-22-3-7.md#b0) · [手册](clrs-sup-2-s-22-3-7.md#b0)

<a id="b39"></a>

<strong>22.3-8</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 为加权有向图，其正权重函数为 <em>w</em> : <em>E</em> → {1, 2, … , <em>W</em>}，其中 <em>W</em> 为某个正整数，并假设从源顶点 <em>s</em> 到任意两个不同顶点的最短路径权重都不相同。现在将每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 替换为 <em>w</em>(<em>u</em>, <em>v</em>) 条串联的单位权重边，由此定义一个无权有向图 <em>G</em>′ = (<em>V</em> ∪ <em>V</em>′, <em>E</em>′)。<em>G</em>′ 有多少个顶点？假设现在对 <em>G</em>′ 进行广度优先搜索。证明在对 <em>G</em>′ 进行广度优先搜索时，将 <em>V</em> 中的顶点着为黑色的顺序，与在 <em>G</em> 上运行 Dijkstra 算法时从优先队列中提取 <em>V</em> 中各顶点的顺序相同。

<a id="b40"></a>

<strong>22.3-9</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 为加权有向图，其非负权重函数为 <em>w</em> : <em>E</em> → {0, 1, … , <em>W</em>}，其中 <em>W</em> 为某个非负整数。修改 Dijkstra 算法，使其在 <em>O</em>(<em>W V</em> + <em>E</em>) 时间内计算出从给定源顶点 <em>s</em> 出发的最短路径。

[答案](clrs-sup-3-s-22-3-9.md#b0) · [手册](clrs-sup-2-s-22-3-9.md#b0)

<a id="b41"></a>

<strong>22.3-10</strong> 修改你在[练习 22.3-9](clrs-22-3.md#b40) 中给出的算法，使其运行时间为 <em>O</em>((<em>V</em> + <em>E</em>) lg <em>W</em>)。（提示：在任意时刻，<em>V</em> − <em>S</em> 中能有多少个不同的最短路径估计值？）

[答案](clrs-sup-3-s-22-3-10.md#b0) · [手册](clrs-sup-2-s-22-3-10.md#b0)

<a id="b42"></a>

<strong>22.3-11</strong> 假设给定一个加权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中从源顶点 <em>s</em> 出发的边可以有负权重，其他所有边的权重都非负，并且不存在负权环。说明 Dijkstra 算法能正确地找出该图中从 <em>s</em> 出发的最短路径。

[答案](clrs-sup-3-s-22-3-11.md#b0) · [手册](clrs-sup-2-s-22-3-11.md#b0)

<a id="b43"></a>

<strong>22.3-12</strong> 假设有一个加权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，所有边的权重都是区间 \[<em>C</em>, 2<em>C</em>\] 内的正实数，其中 <em>C</em> 为某个正常数。修改 Dijkstra 算法，使其运行时间为 <em>O</em>(<em>V</em> + <em>E</em>)。

[答案](clrs-sup-3-s-22-3-12.md#b0) · [手册](clrs-sup-2-s-22-3-12.md#b0)
