# 29.2 将问题表述为线性规划

原版第 1110–1118 页 · [English](../en/clrs-29-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 29.2 将问题表达为线性规划](../../references/clrs.pdf#page=518)

<a id="b0"></a>

线性规划有许多应用。任何一本运筹学教材中都有大量线性规划的例子，而且在大多数商学院，线性规划已经成为传授给学生的一项标准工具。前面的选举情境就是一个典型例子。下面再举两个例子。

<a id="b1"></a>

- 一家航空公司希望为机组人员排班。美国联邦航空管理局规定了若干限制条件，例如限制每位机组人员可以连续工作的小时数，并要求同一机组在每个月内只能在一种机型上工作。航空公司希望用尽可能少的机组人员为全部航班安排机组。

<a id="b2"></a>

- 一家石油公司想决定在哪里钻井采油。在某个地点钻井需要相应的费用，而且根据地质勘测结果，可以预估能获得多少桶石油。公司用于开设新钻井的预算有限，希望在这笔预算内使预期探明的石油量最大。

<a id="b3"></a>

线性规划还可用来对图问题和组合问题建模并求解，本书中就有许多这样的问题。[第 22.4 节](clrs-22-4.md)已介绍了如何用线性规划的一个特例求解差分约束系统。本节将研究如何把若干图问题和网络流问题表述为线性规划。[第 35.4 节](clrs-35-4.md)还将用线性规划作为工具，求另一个图问题的近似解。

<a id="b4"></a>

在线性规划中，最重要的或许是能够识别出何时可以将一个问题表述为线性规划。一旦把问题表述为规模为多项式的线性规划，就能用椭球算法或内点法在多项式时间内求解。有好几种线性规划软件包都能高效地求解问题，因此问题一经表述为线性规划，就可以交给这样的软件包求解。

<a id="b5"></a>

我们将考察几个具体的线性规划问题。先从已经研究过的两个问题入手，即[第 22 章](clrs-22.md)的单源最短路径问题和[第 24 章](clrs-24.md)的最大流问题。然后介绍最小费用流问题。（虽然有一个不依赖线性规划的多项式时间算法可以求解最小费用流问题，但这里不介绍这一算法。）最后介绍多商品流问题，已知能在多项式时间内求解该问题的算法只有基于线性规划的算法。

<a id="b6"></a>

在第 VI 部分求解图问题时，我们使用了属性记号，如 <em>v</em>.<em>d</em> 和 (<em>u</em>, <em>v</em>).<em>f</em>。不过，线性规划通常使用带下标的变量，而非附有属性的对象。因此，在线性规划中表示变量时，我们用下标指明顶点和边。例如，将顶点 <em>v</em> 的最短路径权重从 <em>v</em>.<em>d</em> 改记为 <em>d</em><sub><em>v</em></sub>，将从顶点 <em>u</em> 到顶点 <em>v</em> 的流量从 (<em>u</em>, <em>v</em>).<em>f</em> 改记为 <em>f</em><sub><em>uv</em></sub>。对于作为问题输入给出的量，如边的权重或容量，仍使用 <em>w</em>(<em>u</em>, <em>v</em>) 和 <em>c</em>(<em>u</em>, <em>v</em>) 这样的记号。

<a id="b7"></a>

### 最短路径

<a id="b8"></a>

我们可以将单源最短路径问题表述为线性规划。这里将重点讨论如何表述单对顶点最短路径问题，把推广到更一般的单源最短路径问题留作[练习 29.2-2](clrs-29-2.md#b40)。

<a id="b9"></a>

在单对顶点最短路径问题中，输入包括一个带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)、将边映射到实数权重的权重函数 <em>w</em> : <em>E</em> → ℝ、源点 <em>s</em> 和目标顶点 <em>t</em>。目标是计算 <em>d</em><sub><em>t</em></sub> 的值，即从 <em>s</em> 到 <em>t</em> 的最短路径权重。要把这个问题表示为线性规划，就要确定一组变量和约束，刻画何时得到的是从 <em>s</em> 到 <em>t</em> 的一条最短路径。由三角不等式（第 633 页的[引理 22.10](clrs-22-5.md#b3)），对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，都有 <em>d</em><sub><em>v</em></sub> ≤ <em>d</em><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>)。源点最初被赋值 <em>d</em><sub><em>s</em></sub> = 0，且这一值始终不变。因此，下面的线性规划表示从 <em>s</em> 到 <em>t</em> 的最短路径权重：

<a id="b10"></a>

maximize d<sub>t</sub>  (29.22)

<a id="b11"></a>

约束条件为

<a id="b12"></a>

$\begin{aligned}d_v&\le d_u+w(u,v)&&\text{对每条边 }(u,v)\in E\qquad&\text{(29.23)}\\d_s&=0\,.&&\qquad&\text{(29.24)}\end{aligned}$

<a id="b13"></a>

这个线性规划要计算的是最短路径，却要最大化目标函数，你可能会感到惊讶。最小化目标函数是错误的，因为当所有边的权重都非负时，对所有 <em>v</em> ∈ <em>V</em> 设置 <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> = 0（回顾一下，变量名上方的横线表示该变量的一个特定取值），就能得到这个线性规划的一个最优解，却没有解决最短路径问题。之所以应当最大化，是因为最短路径问题的最优解将每个 <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> 设为 min {<span style="text-decoration:overline"><em>d</em></span><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>) : <em>u</em> ∈ <em>V</em> 且 (<em>u</em>, <em>v</em>) ∈ <em>E</em>}，于是 <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> 就是不超过集合 {<span style="text-decoration:overline"><em>d</em></span><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>)} 中任何值的最大值。因此，在这些约束下，对从 <em>s</em> 到 <em>t</em> 的一条最短路径上的所有顶点 <em>v</em>，将 <em>d</em><sub><em>v</em></sub> 最大化是合理的，而最大化 <em>d</em><sub><em>t</em></sub> 就能达到这个目标。

<a id="b14"></a>

这个线性规划有 |<em>V</em>| 个变量 <em>d</em><sub><em>v</em></sub>，每个顶点 <em>v</em> ∈ <em>V</em> 对应一个变量。它还有 |<em>E</em>| + 1 个约束，每条边对应一个约束，另有一个约束要求源点的最短路径权重始终为 0。

<a id="b15"></a>

### 最大流

<a id="b16"></a>

接下来，把最大流问题表示为线性规划。回顾一下，输入是一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有非负容量 <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0，另有两个指定顶点，即源点 <em>s</em> 和汇点 <em>t</em>。根据[第 24.1 节](clrs-24-1.md)的定义，流是满足容量约束和流量守恒的非负实值函数 <em>f</em> : <em>V</em> × <em>V</em> → ℝ。最大流是满足这些约束且使流的值最大的流，而流的值就是流出源点的总流量减去流入源点的总流量。因此，流满足线性约束，流的值是一个线性函数。再回顾一下我们的两个假设：若 (<em>u</em>, <em>v</em>) ∉ <em>E</em>，则 <em>c</em>(<em>u</em>, <em>v</em>) = 0，且图中没有反向平行边。于是，最大流问题可以表示为如下线性规划：

<a id="b17"></a>

最大化 <math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><msub><mi>f</mi><mrow><mi>s</mi><mi>v</mi></mrow></msub></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><msub><mi>f</mi><mrow><mi>v</mi><mi>s</mi></mrow></msub></math>(29.25)

<a id="b18"></a>

约束条件为

<a id="b19"></a>

$$
\begin{aligned}f_{uv}&\le c(u,v)&&\text{对于每一对 }u,v\in V&&(29.26)\\\sum_{v\in V}f_{vu}&=\sum_{v\in V}f_{uv}&&\text{对于每个 }u\in V-\{s,t\}&&(29.27)\\f_{uv}&\ge0&&\text{对于每一对 }u,v\in V.&&(29.28)\end{aligned}
$$

<a id="b20"></a>

这个线性规划有 |<em>V</em>|<sup>2</sup> 个变量，分别对应每对顶点间的流量，另有 2 |<em>V</em>|<sup>2</sup> + |<em>V</em>| − 2 个约束。

<a id="b21"></a>

求解规模较小的线性规划通常效率更高。为使记号简洁，式 (29.25)–(29.28) 中的线性规划对每一对满足 (<em>u</em>, <em>v</em>) ∉ <em>E</em> 的顶点 <em>u</em>, <em>v</em>，都将流量和容量设为 0。若将该线性规划改写为只含 <em>O</em>(<em>V</em> + <em>E</em>) 个约束的形式，效率会更高。[练习 29.2-4](clrs-29-2.md#b42) 要求你完成这一改写。

<a id="b22"></a>

### 最小费用流

<a id="b23"></a>

本节到目前为止，我们用线性规划求解的问题都有已知的高效算法。事实上，针对特定问题设计的高效算法，如求解单源最短路径问题的 Dijkstra 算法，无论在理论上还是在实践中，往往都比线性规划更高效。

<a id="b24"></a>

线性规划真正的威力来自它解决新问题的能力。回顾本章开头那位政治人物面对的问题。如何在不过多花钱的情况下获得足够的选票，本书中已经研究过的算法都解决不了这个问题，但线性规划却能解决。书籍中有大量这类可以用线性规划解决的现实问题。对于一些问题的变体，我们可能还不知道求解它们的高效算法，此时线性规划也特别有用。

<a id="b25"></a>

![Figure 29.3 (a) An example of a minimum-cost-flow problem. Capacities are denoted by c …](../../assets/clrs/i16423.jpg)

<a id="b26"></a>

[图 29.3](clrs-29-2.md#b25)　（a）最小费用流问题的一个例子。容量用 <em>c</em> 表示，费用用 <em>a</em> 表示。顶点 <em>s</em> 为源点，顶点 <em>t</em> 为汇点。目标是从 <em>s</em> 向 <em>t</em> 输送 4 个单位的流量。（b）该最小费用流问题的一个解，其中从 <em>s</em> 向 <em>t</em> 输送了 4 个单位的流量。每条边的流量和容量均按“流量/容量”的形式标出。

<a id="b27"></a>

例如，考虑最大流问题的如下推广。假设对每条边 (<em>u</em>, <em>v</em>)，除了给定容量 <em>c</em>(<em>u</em>, <em>v</em>) 外，还给定一个实数费用 <em>a</em>(<em>u</em>, <em>v</em>)。与最大流问题一样，假设若 (<em>u</em>, <em>v</em>) ∉ <em>E</em> 则 <em>c</em>(<em>u</em>, <em>v</em>) = 0，且没有反向平行边。若沿边 (<em>u</em>, <em>v</em>) 输送 <em>f</em><sub><em>uv</em></sub> 个单位的流量，就要支付费用 <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>。此外还给定了流量需求 <em>d</em>。你希望从 <em>s</em> 向 <em>t</em> 输送 <em>d</em> 个单位的流量，同时使该流产生的总费用 ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub> 最小。这个问题称为最小费用流问题。

<a id="b28"></a>

[图 29.3](clrs-29-2.md#b25)(a) 给出了最小费用流问题的一个例子，目标是以最低的总费用从 <em>s</em> 向 <em>t</em> 输送 4 个单位的流量。任何一个给定的合法流，即满足约束 (29.26)–(29.28) 的函数 <em>f</em>，产生的总费用都是 ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>。哪一个流量为 4 个单位的流可以使该费用最小呢？[图 29.3](clrs-29-2.md#b25)(b) 给出了一个最优解，其总费用为 ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub> = (2 · 2) + (5 · 2) + (3 · 1) + (7 · 1) + (1 · 3) = 27。

<a id="b29"></a>

对于最小费用流问题，有一些专门设计的多项式时间算法，但它们超出了本书的范围。不过，最小费用流问题可以表示为线性规划。这个线性规划与最大流问题的线性规划相似，只是增加了一条约束，要求流的值恰好为 <em>d</em> 个单位，并将目标函数改为使费用最小：

<a id="b30"></a>

$$
\text{最小化}\quad\sum_{(u,v)\in E}a(u,v)\cdot f_{uv}\tag{29.29}
$$

<a id="b31"></a>

约束条件为

<a id="b32"></a>

$$
\begin{aligned}f_{uv}&\le c(u,v)&&\text{对于每一对 }u,v\in V\\\sum_{v\in V}f_{vu}-\sum_{v\in V}f_{uv}&=0&&\text{对于每个 }u\in V-\{s,t\}\\\sum_{v\in V}f_{sv}-\sum_{v\in V}f_{vs}&=d\\f_{uv}&\ge0&&\text{对于每一对 }u,v\in V.\end{aligned}\tag{29.30}
$$

<a id="b33"></a>

### 多商品流

<a id="b34"></a>

作为最后一个例子，我们再考虑一个流问题。假设[第 24.1 节](clrs-24-1.md)中的幸运冰球公司决定扩充产品线，除了运送冰球，还要运送冰球杆和冰球头盔。每种装备都有自己的生产工厂和仓库，每天都必须从工厂运到仓库。冰球杆在温哥华制造，需求地是萨斯卡通；头盔在埃德蒙顿制造，必须运往里贾纳。然而，运输网络的容量不变，不同的物品（即商品）必须共用同一个网络。

<a id="b35"></a>

这个例子是多商品流问题的一个实例。该问题的输入仍是有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有非负容量 <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0。和最大流问题一样，默认对 (<em>u</em>, <em>v</em>) ∉ <em>E</em> 有 <em>c</em>(<em>u</em>, <em>v</em>) = 0，并且图中没有反向平行边。此外，有 <em>k</em> 种不同的商品 <em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>，…，<em>K</em><sub><em>k</em></sub>，第 <em>i</em> 种商品由三元组 <em>K</em><sub><em>i</em></sub> = (<em>s</em><sub><em>i</em></sub>, <em>t</em><sub><em>i</em></sub>, <em>d</em><sub><em>i</em></sub>) 指定。其中，顶点 <em>s</em><sub><em>i</em></sub> 是商品 <em>i</em> 的源点，顶点 <em>t</em><sub><em>i</em></sub> 是商品 <em>i</em> 的汇点，<em>d</em><sub><em>i</em></sub> 是商品 <em>i</em> 的需求量，即所要求的该商品从 <em>s</em><sub><em>i</em></sub> 到 <em>t</em><sub><em>i</em></sub> 的流值。我们将商品 <em>i</em> 的流定义为满足流量守恒和容量约束的实值函数，记作 <em>f</em><sub><em>i</em></sub>（因此 <em>f</em><sub><em>iuv</em></sub> 就是商品 <em>i</em> 从顶点 <em>u</em> 流向顶点 <em>v</em> 的流量）。我们将总流量 <em>f</em><sub><em>uv</em></sub> 定义为各种商品的流量之和，即 f<sub>uv</sub> = ∑<sub>i=1</sub><sup>k</sup> f<sub>iuv</sub>。边 (<em>u</em>, <em>v</em>) 上的总流量不得超过边 (<em>u</em>, <em>v</em>) 的容量。这个问题没有目标函数，所问的只是是否存在这样的流。因此，该问题的线性规划有一个“空”目标函数：

<a id="b36"></a>

$$
\begin{aligned}&\text{最小化}&0\\&\text{约束条件}\\&&\sum_{i=1}^k f_{iuv}&\le c(u,v)&&\text{对于每一对 }u,v\in V\\&&\sum_{v\in V}f_{iuv}-\sum_{v\in V}f_{ivu}&=0&&\begin{aligned}&\text{对于每个 }i=1,2,\ldots,k\text{ 和}\\&\text{每个 }u\in V-\{s_i,t_i\}\end{aligned}\\&&\sum_{v\in V}f_{i,s_i,v}-\sum_{v\in V}f_{i,v,s_i}&=d_i&&\text{对于每个 }i=1,2,\ldots,k\\&&f_{iuv}&\ge0&&\begin{aligned}&\text{对于每一对 }u,v\in V\text{ 和}\\&\text{每个 }i=1,2,\ldots,k.\end{aligned}\end{aligned}
$$

<a id="b37"></a>

目前已知的求解这个问题的唯一多项式时间算法，是先把问题表示为线性规划，再用多项式时间的线性规划算法求解。

<a id="b38"></a>

### 练习

<a id="b39"></a>

<strong>29.2-1</strong> 对于第 609 页[图 22.2](clrs-22.md#b37)(a) 中求从顶点 <em>s</em> 到顶点 <em>x</em> 的最短路径的问题，具体写出相应的线性规划。

<a id="b40"></a>

<strong>29.2-2</strong> 给定图 <em>G</em>，写出求解单源最短路径问题的线性规划。所得解应具有如下性质：对每个顶点 <em>v</em> ∈ <em>V</em>，<em>d</em><sub><em>v</em></sub> 都是从源顶点 <em>s</em> 到 <em>v</em> 的最短路径权重。

<a id="b41"></a>

<strong>29.2-3</strong> 具体写出求[图 24.1](clrs-24-1.md#b3)(a) 中最大流所对应的线性规划。

<a id="b42"></a>

<strong>29.2-4</strong> 改写求最大流的线性规划 (29.25)–(29.28)，使其只使用 <em>O</em>(<em>V</em> + <em>E</em>) 个约束。

<a id="b43"></a>

<strong>29.2-5</strong> 给定二分图 <em>G</em> = (<em>V</em>, <em>E</em>)，写出求解二分图最大匹配问题的线性规划。

<a id="b44"></a>

<strong>29.2-6</strong> 将某个具体问题建模为线性规划的方法可能不止一种。本练习给出最大流问题的另一种表述。设 <em>P</em> = {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>p</em></sub>} 为从源点 <em>s</em> 到汇点 <em>t</em> 的所有可能的有向简单路径构成的集合。使用决策变量 <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>p</em></sub>，其中 <em>x</em><sub><em>i</em></sub> 表示路径 <em>i</em> 上的流量，为最大流问题建立一个线性规划。从 <em>s</em> 到 <em>t</em> 的有向简单路径数 <em>p</em> 的一个上界是多少？

<a id="b45"></a>

<strong>29.2-7</strong> 在最小费用多商品流问题中，输入为有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有非负容量 <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0 和费用 <em>a</em>(<em>u</em>, <em>v</em>)。与多商品流问题一样，有 <em>k</em> 种不同的商品 <em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>，…，<em>K</em><sub><em>k</em></sub>，其中商品 <em>i</em> 由三元组 <em>K</em><sub><em>i</em></sub> = (<em>s</em><sub><em>i</em></sub>, <em>t</em><sub><em>i</em></sub>, <em>d</em><sub><em>i</em></sub>) 指定。商品 <em>i</em> 的流 <em>f</em><sub><em>i</em></sub> 以及边 (<em>u</em>, <em>v</em>) 上的总流量 <em>f</em><sub><em>uv</em></sub> 的定义与多商品流问题相同。若每条边 (<em>u</em>, <em>v</em>) 上的总流量都不超过边 (<em>u</em>, <em>v</em>) 的容量，就称这个流为可行流。一个流的费用为 ∑<sub><em>u</em>,<em>v</em>∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>，目标是找出费用最小的可行流。将这一问题表示为线性规划。
