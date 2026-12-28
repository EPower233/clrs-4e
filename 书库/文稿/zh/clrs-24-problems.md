# 思考题

原版第 902–908 页 · [English](../en/clrs-24-problems.md) · [目录](../目录.md)

<a id="b0"></a>

24-1 逃逸问题

[答案](clrs-sup-3-s-24-1.md#b0) · [手册](clrs-sup-2-s-24-1.md#b0)

<a id="b1"></a>

如[图 24.9](clrs-24-problems.md#b3) 所示，<em>n</em>×<em>n</em> 网格是一个无向图，其顶点排列成 <em>n</em> 行 <em>n</em> 列。用 (<em>i</em>, <em>j</em>) 表示第 <em>i</em> 行第 <em>j</em> 列的顶点。除边界顶点外，网格中的每个顶点都恰好有四个邻居。边界顶点是满足 <em>i</em> = 1, <em>i</em> = <em>n</em>, <em>j</em> = 1 或 <em>j</em> = <em>n</em> 的点 (<em>i</em>, <em>j</em>)。

<a id="b2"></a>

给定网格中的 <em>m</em> ≤ <em>n</em><sup>2</sup> 个起点 (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>)，…，(<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>)，逃逸问题就是判定是否存在 <em>m</em> 条顶点互不相交的路径，分别从这些起点通向边界上任意 <em>m</em> 个不同的点。例如，[图 24.9](clrs-24-problems.md#b3)(a) 中的网格可以逃逸，而[图 24.9](clrs-24-problems.md#b3)(b) 中的网格不能逃逸。

<a id="b3"></a>

![Figure 24.9 Grids for the escape problem. Starting points are blue, and other grid vert…](../../assets/clrs/i13580.jpg)

<a id="b4"></a>

<strong>[图 24.9](clrs-24-problems.md#b3)</strong> 逃逸问题的网格。起点为蓝色，网格中的其他顶点为浅棕色。(a) 一个可以逃逸的网格，蓝色路径给出了逃逸方案。(b) 一个无法逃逸的网格。

<a id="b5"></a>

a. 考虑一个顶点和边都有容量的流网络。也就是说，进入任一给定顶点的正流量之和都受到容量约束。说明如何将求具有边容量和顶点容量的网络中的最大流问题，归约为规模相当的流网络上的普通最大流问题。

<a id="b6"></a>

b. 描述一个求解逃逸问题的高效算法，并分析其运行时间。

<a id="b7"></a>

24-2 最小路径覆盖

[答案](clrs-sup-3-s-24-2.md#b0) · [手册](clrs-sup-2-s-24-2.md#b0)

<a id="b8"></a>

有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个路径覆盖是由顶点互不相交的路径组成的集合 <em>P</em>，使得 <em>V</em> 中的每个顶点都恰好包含在 <em>P</em> 中的一条路径上。路径可以从任意顶点开始，在任意顶点结束，长度也可以任意，包括 0。<em>G</em> 的最小路径覆盖是包含路径数最少的路径覆盖。

<a id="b9"></a>

a. 给出一个高效算法，求出有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个最小路径覆盖。（提示　假设 <em>V</em> = {1, 2, …, <em>n</em>}，基于图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′) 构造一个流网络，其中

<a id="b10"></a>

<em>V</em>′ = {<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>n</em></sub>} ∪ {<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, …, <em>y</em><sub><em>n</em></sub>},<br><em>E</em>′ = {(<em>x</em><sub>0</sub>, <em>x</em><sub><em>i</em></sub>) : <em>i</em> ∈ <em>V</em> } ∪ {(<em>y</em><sub><em>i</em></sub>, <em>y</em><sub>0</sub>) : <em>i</em> ∈ <em>V</em> } ∪ {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>j</em></sub>) : (<em>i</em>, <em>j</em>) ∈ <em>E</em>},

<a id="b11"></a>

然后运行一个最大流算法。）

<a id="b12"></a>

b. 你的算法对含有环的有向图也适用吗？请解释。

<a id="b13"></a>

24-3 聘请咨询专家

[答案](clrs-sup-3-s-24-3.md#b0) · [手册](clrs-sup-2-s-24-3.md#b0)

<a id="b14"></a>

菲耶里教授想开办一家面向食品行业的咨询公司。他确定了 <em>n</em> 个重要的食品类别，用集合 <em>C</em> = {<em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, …, <em>C</em><sub><em>n</em></sub>} 表示。对于每个类别 <em>C</em><sub><em>k</em></sub>，他可以花 <em>e</em><sub><em>k</em></sub> &gt; 0 美元聘请一名该类别的专家。咨询公司已经物色到一批可能承接的项目 <em>J</em> = {<em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, …, <em>J</em><sub><em>m</em></sub>}。为了完成项目 <em>J</em><sub><em>i</em></sub>，公司必须已在类别子集 <em>R</em><sub><em>i</em></sub> ⊆ <em>C</em> 中的每个类别聘请了专家。每名专家可以同时参与多个项目。如果公司决定承接项目 <em>J</em><sub><em>i</em></sub>，就必须已聘请了 <em>R</em><sub><em>i</em></sub> 中所有类别的专家，并可获得 <em>p</em><sub><em>i</em></sub> &gt; 0 美元的收入。

<a id="b15"></a>

菲耶里教授的任务是确定应该聘请哪些类别的专家、承接哪些项目，才能使净收益最大。净收益等于承接项目的总收入减去聘请专家的总费用。

<a id="b16"></a>

考虑如下流网络 <em>G</em>。它包含源顶点 <em>s</em>、顶点 <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>，…，<em>C</em><sub><em>n</em></sub>、顶点 <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>，…，<em>J</em><sub><em>m</em></sub> 以及汇顶点 <em>t</em>。对于 <em>k</em> = 1, 2，…，<em>n</em>，流网络包含一条容量为 <em>c</em>(<em>s</em>, <em>C</em><sub><em>k</em></sub>) = <em>e</em><sub><em>k</em></sub> 的边 (<em>s</em>, <em>C</em><sub><em>k</em></sub>)。对于 <em>i</em> = 1, 2，…，<em>m</em>，流网络包含一条容量为 <em>c</em>(<em>J</em><sub><em>i</em></sub>, <em>t</em>) = <em>p</em><sub><em>i</em></sub> 的边 (<em>J</em><sub><em>i</em></sub>, <em>t</em>)。对于 <em>k</em> = 1, 2，…，<em>n</em> 和 <em>i</em> = 1, 2，…，<em>m</em>，如果 <em>C</em><sub><em>k</em></sub> ∈ <em>R</em><sub><em>i</em></sub>，那么 <em>G</em> 包含一条容量为 <em>c</em>(<em>C</em><sub><em>k</em></sub>, <em>J</em><sub><em>i</em></sub>) = ∞ 的边 (<em>C</em><sub><em>k</em></sub>, <em>J</em><sub><em>i</em></sub>)。

<a id="b17"></a>

a. 证明对于 <em>G</em> 的一个有限容量的割 (<em>S</em>, <em>T</em>)，如果 <em>J</em><sub><em>i</em></sub> ∈ <em>T</em>，那么对每个 <em>C</em><sub><em>k</em></sub> ∈ <em>R</em><sub><em>i</em></sub> 都有 <em>C</em><sub><em>k</em></sub> ∈ <em>T</em>。

<a id="b18"></a>

b. 说明如何根据 <em>G</em> 的最小割的容量和给定的各个 <em>p</em><sub><em>i</em></sub> 值确定最大净收益。

<a id="b19"></a>

c. 给出一个高效算法，确定应接受哪些工作、雇用哪些专家。用 <em>m</em>, <em>n</em> 和 r = ∑<sub>i=1</sub><sup>m</sup> |R<sub>i</sub>| 分析算法的运行时间。

<a id="b20"></a>

24-4 更新最大流

[答案](clrs-sup-3-s-24-4.md#b0) · [手册](clrs-sup-2-s-24-4.md#b0)

<a id="b21"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个源点为 <em>s</em>、汇点为 <em>t</em>、容量均为整数的流网络。假设已给出 <em>G</em> 中的一个最大流。

<a id="b22"></a>

a. 假设只有一条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的容量增加了 1。给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法来更新最大流。

<a id="b23"></a>

b. 假设只有一条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的容量减少了 1。给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法来更新最大流。

<a id="b24"></a>

24-5 用缩放法求最大流

[答案](clrs-sup-3-s-24-5.md#b0) · [手册](clrs-sup-2-s-24-5.md#b0)

<a id="b25"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个源点为 <em>s</em>、汇点为 <em>t</em> 的流网络，每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的容量 <em>c</em>(<em>u</em>, <em>v</em>) 都是整数。令 <em>C</em> = max {<em>c</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}。

<a id="b26"></a>

a. 论证 <em>G</em> 的最小割的容量至多为 <em>C</em> |<em>E</em>|。

<a id="b27"></a>

b. 对于给定的数 <em>K</em>，说明如何在 <em>O</em>(<em>E</em>) 时间内找出一条容量至少为 <em>K</em> 的增广路径（如果存在这样的路径）。

<a id="b28"></a>

过程 [MAX-FLOW-BY-SCALING](clrs-24-problems.md#b32) 对基本过程 FORD-FULKERSON-METHOD 作了修改，用来计算 <em>G</em> 中的最大流。

<a id="b29"></a>

c. 论证 MAX-FLOW-BY-SCALING 返回的是一个最大流。

<a id="b30"></a>

d. 证明每次执行第 4 行时，残量网络 <em>G</em><sub><em>f</em></sub> 的最小割的容量都小于 2<em>K</em> |<em>E</em>|。

<a id="b31"></a>

e. 论证对于 <em>K</em> 的每个取值，第 5–6 行的内层 <strong>while</strong> 循环都执行 <em>O</em>(<em>E</em>) 次。

<a id="b32"></a>

```
MAX-FLOW-BY-SCALING (G, s, t)
1  C = max {c(u, v) : (u, v) ∈ E}
2  initialize flow f to 0
3  K = 2^{⌊lg C⌋}
4  while K ≥ 1
5      while there exists an augmenting path p of capacity at least K
6          augment flow f along p
7      K = K/2
8  return f
```

<a id="b33"></a>

f. 由此得出，可以使 MAX-FLOW-BY-SCALING 的运行时间为 <em>O</em>(<em>E</em><sup>2</sup> lg <em>C</em>)。

<a id="b34"></a>

24-6 最宽增广路径

[答案](clrs-sup-3-s-24-6.md#b0) · [手册](clrs-sup-2-s-24-6.md#b0)

<a id="b35"></a>

Edmonds-Karp 算法通过始终在残量网络中选择一条最短增广路径来实现 Ford-Fulkerson 算法。现在假设 Ford-Fulkerson 算法改为选择一条最宽增广路径，即剩余容量最大的增广路径。假设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个源点为 <em>s</em>、汇点为 <em>t</em> 的流网络，所有容量均为整数，且最大容量为 <em>C</em>。在本题中，你将证明，选择最宽增广路径，至多经过 |<em>E</em>| ln |<em>f</em><sup>\*</sup>| 次增广就能找到一个最大流 <em>f</em><sup>\*</sup>。

<a id="b36"></a>

a. 说明如何调整 Dijkstra 算法，以找出残量网络中的一条最宽增广路径。

<a id="b37"></a>

b. 证明沿着至多 |<em>E</em>| 条从 <em>s</em> 到 <em>t</em> 的路径依次对流进行增广，就能得到 <em>G</em> 中的一个最大流。

<a id="b38"></a>

c. 给定流 <em>f</em>，论证残量网络 <em>G</em><sub><em>f</em></sub> 中存在一条增广路径 <em>p</em>，其剩余容量满足 <em>c</em><sub><em>f</em></sub> (<em>p</em>) ≥ (|<em>f</em><sup>\*</sup>| − |<em>f</em>|) /|<em>E</em>|。

<a id="b39"></a>

d. 假设每条增广路径都是最宽增广路径，令 <em>f</em><sub><em>i</em></sub> 为沿第 <em>i</em> 条增广路径增广后的流，其中初始流 <em>f</em><sub>0</sub> 对所有边 (<em>u</em>, <em>v</em>) 都满足 <em>f</em> (<em>u</em>, <em>v</em>) = 0。证明 |<em>f</em><sup>\*</sup>| − |<em>f</em><sub><em>i</em></sub>| ≤ |<em>f</em><sup>\*</sup>| (1 − 1/|<em>E</em>|)<sup><em>i</em></sup>。

<a id="b40"></a>

e. 证明 |<em>f</em><sup>\*</sup> | − |<em>f</em><sub><em>i</em></sub>| &lt; |<em>f</em><sup>\*</sup>| <em>e</em><sup>−<em>i</em>/|<em>E</em>|</sup>。

<a id="b41"></a>

f. 由此得出结论，对流至多进行 |<em>E</em>| ln |<em>f</em><sup>\*</sup>| 次增广后，所得的流就是最大流。

<a id="b42"></a>

24-7 全局最小割

<a id="b43"></a>

无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个全局割是将 <em>V</em> 划分（见第 1156 页）为两个非空集合 <em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub>。这个定义与本章一直使用的割的定义相似，区别在于不再有指定的顶点 <em>s</em> 和 <em>t</em>。对于满足 <em>u</em> ∈ <em>V</em><sub>1</sub> 和 <em>v</em> ∈ <em>V</em><sub>2</sub> 的任意边 (<em>u</em>, <em>v</em>)，称它跨越该割。

<a id="b44"></a>

可以把割的这一定义推广到多重图 <em>G</em> = (<em>V</em>, <em>E</em>)（见第 1167 页）。用 <em>c</em>(<em>u</em>, <em>v</em>) 表示多重图中以 <em>u</em> 和 <em>v</em> 为端点的边数。多重图中的全局割仍然是顶点集的一个划分，全局割 (<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) 的值为 c(V<sub>1</sub>, V<sub>2</sub>) = ∑<sub>u∈V<sub>1</sub>,v∈V<sub>2</sub></sub> c(u, v)。全局最小割问题的解是使 <em>c</em>(<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) 最小的割 (<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>)。用 <em>μ</em>(<em>G</em>) 表示图或多重图 <em>G</em> 中全局最小割的值。

<a id="b45"></a>

a. 说明如何通过求解 $\binom{|V|}{2}$ 个最大流问题来找出图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个全局最小割。每次选用不同的一对顶点作为源点和汇点，然后取求得的各个割的值中的最小值。

<a id="b46"></a>

b. 给出一个只需求解 Θ(<em>V</em>) 个最大流问题就能找出一个全局最小割的算法。你的算法的运行时间是多少？

<a id="b47"></a>

本题余下部分将设计一种无须计算任何最大流的全局最小割算法。该算法采用第 1168 页定义的边收缩概念，但有一个关键区别。算法维护一个多重图，收缩边 (<em>u</em>, <em>v</em>) 时创建一个新顶点 <em>x</em>，对于其他任意顶点 <em>y</em> ∈ <em>V</em>，<em>x</em> 与 <em>y</em> 之间的边数为 <em>c</em>(<em>u</em>, <em>y</em>) + <em>c</em>(<em>v</em>, <em>y</em>)。算法不保留自环，因此将 <em>c</em>(<em>x</em>, <em>x</em>) 设为 0。用 <em>G</em>/(<em>u</em>, <em>v</em>) 表示在多重图 <em>G</em> 中收缩边 (<em>u</em>, <em>v</em>) 后得到的多重图。

<a id="b48"></a>

考察收缩一条边时最小割可能发生什么变化。假设在任何时刻，多重图 <em>G</em> 中的最小割都是唯一的。稍后我们将去掉这一假设。

<a id="b49"></a>

c. 证明对任意边 (<em>u</em>, <em>v</em>)，都有 <em>μ</em>(<em>G</em>/(<em>u</em>, <em>v</em>)) ≤ <em>μ</em>(<em>G</em>)。在什么条件下有 <em>μ</em>(<em>G</em>/(<em>u</em>, <em>v</em>)) &lt; <em>μ</em>(<em>G</em>)？

<a id="b50"></a>

接下来，你将证明，若均匀随机地选取一条边，它属于最小割的概率很小。

<a id="b51"></a>

d. 证明对于任意多重图 <em>G</em> = (<em>V</em>, <em>E</em>)，全局最小割的值不超过顶点的平均度数，即 <em>μ</em>(<em>G</em>) ≤ 2 |<em>E</em>|/|<em>V</em>|，其中 |<em>E</em>| 表示多重图中的边的总数。

<a id="b52"></a>

e. 利用 (c) 和 (d) 的结果，证明若均匀随机地选取一条边 (<em>u</em>, <em>v</em>)，则 (<em>u</em>, <em>v</em>) 属于最小割的概率至多为 2/<em>V</em>。

<a id="b53"></a>

考虑这样一个算法，它反复随机选取一条边并将其收缩，直到多重图恰好剩下两个顶点，记为 <em>u</em> 和 <em>v</em>。此时，多重图对应于原图中的一个割，其中顶点 <em>u</em> 代表原图中割的一侧的所有结点，<em>v</em> 代表另一侧的所有顶点。<em>c</em>(<em>u</em>, <em>v</em>) 给出的边数恰好等于原图中跨越相应割的边数。我们称这一算法为收缩算法。

<a id="b54"></a>

f. 假设收缩算法终止时所得多重图中仅有顶点 <em>u</em> 和 <em>v</em>。证明 $\Pr\{c(u,v)=\mu(G)\}=\Omega\left(1/\binom{|V|}{2}\right)$。

<a id="b55"></a>

g. 证明如果重复运行收缩算法 $\binom{|V|}{2}\ln|V|$ 次，则至少有一次运行返回最小割的概率至少为 1 − 1/|<em>V</em>|。

<a id="b56"></a>

h. 给出收缩算法的一种详细实现，使其运行时间为 <em>O</em>(<em>V</em><sup>2</sup>)。

<a id="b57"></a>

i. 综合前面各小题的结果，并去掉最小割必须唯一的假设，得出以下结论。将收缩算法运行 $\binom{|V|}{2}\ln|V|$ 次，就能得到一个运行时间为 <em>O</em>(<em>V</em><sup>4</sup> lg <em>V</em>)、以至少 1 − 1/<em>V</em> 的概率返回一个最小割的算法。
