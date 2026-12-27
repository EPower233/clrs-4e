# 24.3 二分图最大匹配

原版第 897–902 页 · [English](../en/clrs-24-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 26.3 最大二分匹配](../../references/clrs.pdf#page=442)

<a id="b0"></a>

有些组合问题可以直接表述为最大流问题，如[第 24.1 节](clrs-24-1.md)中的多源多汇最大流问题。另一些组合问题表面上与流网络关系不大，实际上却可以归约为最大流问题。本节介绍这样一个问题，即在二分图中求最大匹配。为解决这个问题，我们将利用 Ford-Fulkerson 方法所保证的一条整数性性质。我们还将看到，如何用 Ford-Fulkerson 方法在 <em>O</em>(<em>VE</em>) 时间内求解图 <em>G</em> = (<em>V</em>, <em>E</em>) 上的二分图最大匹配问题。[第 25.1 节](clrs-25-1.md)将介绍一种专为解决该问题而设计的算法。

<a id="b1"></a>

### 二分图最大匹配问题

<a id="b2"></a>

给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，匹配是满足以下条件的边子集 <em>M</em> ⊆ <em>E</em>：对于所有顶点 <em>v</em> ∈ <em>V</em>，<em>M</em> 中至多有一条边与 <em>v</em> 关联。若 <em>M</em> 中有一条边与 <em>v</em> 关联，就称顶点 <em>v</em> ∈ <em>V</em> 被匹配 <em>M</em> 匹配，否则称 <em>v</em> 未匹配。最大匹配是基数最大的匹配，即满足以下条件的匹配 <em>M</em>：对于任意匹配 <em>M</em>′，都有 |<em>M</em>| ≥ |<em>M</em>′ |。本节只考虑求二分图的最大匹配。所谓二分图，是指顶点集可以划分为 <em>V</em> = <em>L</em> ∪ <em>R</em> 的图，其中 <em>L</em> 和 <em>R</em> 不相交，且 <em>E</em> 中的所有边都连接 <em>L</em> 和 <em>R</em> 中的顶点。我们进一步假定，<em>V</em> 中每个顶点都至少有一条与之关联的边。[图 24.8](clrs-24-3.md#b4) 说明了二分图中匹配的概念。

<a id="b3"></a>

求二分图的最大匹配有许多实际应用。例如，考虑将一组机器 <em>L</em> 与一组需要同时执行的任务 <em>R</em> 匹配起来。<em>E</em> 中的边 (<em>u</em>, <em>v</em>) 表示特定的机器 <em>u</em> ∈ <em>L</em> 能执行特定的任务 <em>v</em> ∈ <em>R</em>。最大匹配能让尽可能多的机器都有工作可做。

<a id="b4"></a>

![Figure 24.8 A bipartite graph G = (V, E) with vertex partition V = L ∪ R. (a) A matchin…](../../assets/clrs/i13561.jpg)

<a id="b5"></a>

<strong>[图 24.8](clrs-24-3.md#b4)</strong> 顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em> 的二分图 <em>G</em> = (<em>V</em>, <em>E</em>)。(a) 蓝色边表示一个基数为 2 的匹配。(b) 一个基数为 3 的最大匹配。(c) 对应的流网络 <em>G</em>′ 及其中的一个最大流。每条边的容量均为 1。蓝色边上的流量为 1，其余边上的流量均为 0。从 <em>L</em> 到 <em>R</em> 的蓝色边与图 (b) 中最大匹配的边相对应。

<a id="b6"></a>

### 寻找二分图最大匹配

<a id="b7"></a>

利用 Ford-Fulkerson 方法，可以在关于 |<em>V</em> | 和 |<em>E</em> | 的多项式时间内求出无向二分图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个最大匹配。诀窍是构造一个使流与匹配相对应的流网络，如[图 24.8](clrs-24-3.md#b4)(c) 所示。对于二分图 <em>G</em>，我们如下定义相应的流网络 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)。令源点 <em>s</em> 和汇点 <em>t</em> 为不在 <em>V</em> 中的两个新顶点，并令 <em>V</em>′ = <em>V</em> ∪ {<em>s</em>, <em>t</em>}。若 <em>G</em> 的顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em>，则 <em>G</em>′ 的有向边由 <em>E</em> 中的边按从 <em>L</em> 到 <em>R</em> 的方向定向后，再加上 |<em>V</em> | 条新的有向边组成：

<a id="b8"></a>

$E'=\{(s,u):u\in L\}\cup\{(u,v):u\in L,\ v\in R,\ \text{且}\ (u,v)\in E\}\cup\{(v,t):v\in R\}\,.$

<a id="b9"></a>

最后，将 <em>E</em>′ 中每条边的容量设为 1，就完成了构造。由于 <em>V</em> 中每个顶点都至少有一条与其关联的边，故 |<em>E</em>| ≥ |<em>V</em> |/2。于是 |<em>E</em>| ≤ |<em>E</em>′| = |<em>E</em>| + |<em>V</em>| ≤ 3 |<em>E</em> |，从而 |<em>E</em>′| = Θ(<em>E</em>)。

<a id="b10"></a>

下面的引理说明，<em>G</em> 中的一个匹配与 <em>G</em> 所对应的流网络 <em>G</em>′ 中的一个流直接对应。对于流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 上的流 <em>f</em>，若对所有 (<em>u</em>, <em>v</em>) ∈ <em>V</em> × <em>V</em>，<em>f</em> (<em>u</em>, <em>v</em>) 均为整数，就称其为整数流。

<a id="b11"></a>

> 引理 24.9

<a id="b12"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em> 的二分图，<em>G</em>′ = (<em>V</em>′, <em>E</em>′) 是其对应的流网络。若 <em>M</em> 是 <em>G</em> 中的一个匹配，则 <em>G</em>′ 中存在一个整数流 <em>f</em>，其值满足 |<em>f</em>| = |<em>M</em> |。反过来，若 <em>f</em> 是 <em>G</em>′ 中的一个整数流，则 <em>G</em> 中存在一个匹配 <em>M</em>，其基数满足 |<em>M</em>| = |<em>f</em> |，且它由满足 <em>f</em> (<em>u</em>, <em>v</em>) &gt; 0 的边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 组成。

<a id="b13"></a>

证明　首先证明，<em>G</em> 中的一个匹配 <em>M</em> 对应于 <em>G</em>′ 中的一个整数流 <em>f</em>。对 <em>f</em> 作如下定义。若 (<em>u</em>, <em>v</em>) ∈ <em>M</em>，则 <em>f</em> (<em>s</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>t</em>) = 1。对其他所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>′，定义 <em>f</em> (<em>u</em>, <em>v</em>) = 0。很容易验证，<em>f</em> 满足容量约束和流量守恒。

<a id="b14"></a>

直观地说，每条边 (<em>u</em>, <em>v</em>) ∈ <em>M</em> 对应于 <em>G</em>′ 中沿路径 <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em> 传送的 1 单位流量。此外，<em>M</em> 中各条边所确定的路径除 <em>s</em> 和 <em>t</em> 外没有公共顶点。穿过割 (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) 的净流量等于 |<em>M</em> |，因此由[引理 24.4](clrs-24-2.md#b65) 可知，流的值满足 |<em>f</em>| = |<em>M</em> |。

<a id="b15"></a>

为证明反向结论，设 <em>f</em> 为 <em>G</em>′ 中的一个整数流，并按引理中的表述，令

<a id="b16"></a>

$M=\{(u,v):u\in L,\ v\in R,\ \text{且}\ f(u,v)>0\}\,.$

<a id="b17"></a>

每个顶点 <em>u</em> ∈ <em>L</em> 都只有一条入边，即 (<em>s</em>, <em>u</em>)，其容量为 1。因此，流入每个 <em>u</em> ∈ <em>L</em> 的流量至多为 1 个单位。如果确有 1 单位的流量流入，那么由流量守恒可知，也必须有 1 单位的流量流出。此外，由于流 <em>f</em> 是整数流，对于每个 <em>u</em> ∈ <em>L</em>，这 1 单位的流量至多通过一条边流入，也至多通过一条边流出。因而，有 1 单位的流量流入 <em>u</em> 当且仅当恰好有一个顶点 <em>v</em> ∈ <em>R</em> 使得 <em>f</em> (<em>u</em>, <em>v</em>) = 1，并且每个 <em>u</em> ∈ <em>L</em> 至多有一条出边上的流量为正。对每个 <em>v</em> ∈ <em>R</em> 可以作对称的论证。因此，集合 <em>M</em> 是一个匹配。

<a id="b18"></a>

要看出 |<em>M</em>| = |<em>f</em> |，只需注意，对于满足 <em>u</em> ∈ <em>L</em> 和 <em>v</em> ∈ <em>R</em> 的边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>′，有

<a id="b19"></a>

$$
f(u,v)=\begin{cases}1&\text{若 }(u,v)\in M,\\0&\text{若 }(u,v)\notin M.\end{cases}
$$

<a id="b20"></a>

因此，穿过割 (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) 的净流量 <em>f</em> (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) 等于 |<em>M</em> |。由[引理 24.4](clrs-24-2.md#b65) 可得 |<em>f</em>| = <em>f</em> (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) = |<em>M</em> |。▪

<a id="b21"></a>

根据[引理 24.9](clrs-24-3.md#b11)，我们希望得出如下结论：二分图 <em>G</em> 中的一个最大匹配对应于其流网络 <em>G</em>′ 中的一个最大流，因此在 <em>G</em>′ 上运行最大流算法就能得到 <em>G</em> 中的一个最大匹配。这一推理唯一的障碍在于，尽管流的值 |<em>f</em> | 必定是整数，最大流算法返回的 <em>G</em>′ 中的流却可能有些 <em>f</em> (<em>u</em>, <em>v</em>) 不是整数。下面的定理说明，Ford-Fulkerson 方法产生的解不会出现这个问题。

<a id="b22"></a>

> 定理 24.10（整数性定理）

<a id="b23"></a>

若容量函数 <em>c</em> 只取整数值，则 Ford-Fulkerson 方法产生的最大流 <em>f</em> 的值 |<em>f</em> | 是整数。此外，对于所有顶点 <em>u</em> 和 <em>v</em>，<em>f</em> (<em>u</em>, <em>v</em>) 的值都是整数。

<a id="b24"></a>

证明　[练习 24.3-2](clrs-24-3.md#b32) 要求你对迭代次数用归纳法给出证明。▪

<a id="b25"></a>

现在可以证明[引理 24.9](clrs-24-3.md#b11) 的以下推论。

<a id="b26"></a>

> 推论 24.11

<a id="b27"></a>

二分图 <em>G</em> 中最大匹配 <em>M</em> 的基数，等于其对应的流网络 <em>G</em>′ 中最大流 <em>f</em> 的值。

<a id="b28"></a>

证明　沿用[引理 24.9](clrs-24-3.md#b11) 中的记号。假设 <em>M</em> 是 <em>G</em> 中的一个最大匹配，而 <em>G</em>′ 中与之对应的流 <em>f</em> 不是最大流。那么，<em>G</em>′ 中存在最大流 <em>f</em>′，使得 |<em>f</em>′| &gt; |<em>f</em> |。由于 <em>G</em>′ 中的容量均为整数，根据[定理 24.10](clrs-24-3.md#b22)，可以假设 <em>f</em>′ 是整数流。于是，<em>f</em>′ 对应于 <em>G</em> 中的一个匹配 <em>M</em>′，其基数满足 |<em>M</em>′| = |<em>f</em>′| &gt; |<em>f</em>| = |<em>M</em> |，与 <em>M</em> 是最大匹配的假设矛盾。用类似的方法可以证明，若 <em>f</em> 是 <em>G</em>′ 中的一个最大流，则与它对应的匹配是 <em>G</em> 中的一个最大匹配。▪

<a id="b29"></a>

因此，要求无向二分图 <em>G</em> 的一个最大匹配，可以先构造流网络 <em>G</em>′，在 <em>G</em>′ 上运行 Ford-Fulkerson 方法，再把得到的整数最大流转换为 <em>G</em> 的一个最大匹配。由于二分图中任意匹配的基数至多为 min {|<em>L</em>|, |<em>R</em>|} = <em>O</em>(<em>V</em>)，故 <em>G</em>′ 中最大流的值为 <em>O</em>(<em>V</em>)。于是，由 |<em>E</em>′| = Θ(<em>E</em>) 可知，求二分图的一个最大匹配需要 <em>O</em>(<em>VE</em>′) = <em>O</em>(<em>VE</em>) 时间。

<a id="b30"></a>

### 练习

<a id="b31"></a>

<strong>24.3-1</strong> 在[图 24.8](clrs-24-3.md#b4)(c) 的流网络上运行 Ford-Fulkerson 算法，画出每次增广流之后的残量网络。将 <em>L</em> 中的顶点从上到下编号为 1 至 5，将 <em>R</em> 中的顶点从上到下编号为 6 至 9。每次迭代都选取字典序最小的增广路径。

<a id="b32"></a>

<strong>24.3-2</strong> 对 Ford-Fulkerson 方法的迭代次数用归纳法证明[定理 24.10](clrs-24-3.md#b22)。

[答案](clrs-sup-3-s-24-3-2.md#b0) · [手册](clrs-sup-2-s-24-3-2.md#b0)

<a id="b33"></a>

<strong>24.3-3</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em> 的二分图，<em>G</em>′ 是其对应的流网络。对于 FORD-FULKERSON 执行过程中在 <em>G</em>′ 中找到的任意一条增广路径，给出其长度的一个较好的上界。

[答案](clrs-sup-3-s-24-3-3.md#b0) · [手册](clrs-sup-2-s-24-3-3.md#b0)
