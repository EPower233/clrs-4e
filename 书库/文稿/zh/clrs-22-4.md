# 22.4 差分约束与最短路径

原版第 812–820 页 · [English](../en/clrs-22-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.4 差分约束和最短路径](../../references/clrs.pdf#page=401)

<a id="b0"></a>

[第 29 章](clrs-29.md)研究一般的线性规划问题，说明如何在一组线性不等式的约束下优化一个线性函数。本节考察线性规划的一种特殊情形，它可以归约为求单源最短路径。然后用 Bellman-Ford 算法求解得到的单源最短路径问题，也就解决了这个线性规划问题。

<a id="b1"></a>

### 线性规划

<a id="b2"></a>

在一般线性规划问题中，输入为一个 <em>m</em> × <em>n</em> 矩阵 <em>A</em>、一个 <em>m</em> 维向量 <em>b</em> 和一个 <em>n</em> 维向量 <em>c</em>。目标是找到一个含 <em>n</em> 个元素的向量 <em>x</em>，在满足 <em>Ax</em> ≤ <em>b</em> 给出的 <em>m</em> 个约束的条件下，使目标函数 ∑<sub>i=1</sub><sup>n</sup> c<sub>i</sub>x<sub>i</sub> 最大。

<a id="b3"></a>

求解线性规划最常用的方法是单纯形算法，[第 29.1 节](clrs-29-1.md)将讨论该算法。尽管单纯形算法的运行时间并不总是输入规模的多项式，但确实存在能在多项式时间内运行的其他线性规划算法。这里给出两个理由，说明为什么要了解如何建立线性规划问题。第一，如果知道能把给定问题表述为一个规模为多项式的线性规划问题，就立刻有了一个求解该问题的多项式时间算法。第二，对于线性规划的许多特殊情形，存在更快的算法。例如，单对顶点最短路径问题（[练习 22.4-4](clrs-22-4.md#b49)）和最大流问题（[练习 24.1-5](clrs-24-1.md#b35)）都是线性规划的特殊情形。

<a id="b4"></a>

有时目标函数并不重要，只需找到任意一个可行解，即满足 <em>Ax</em> ≤ <em>b</em> 的任意向量 <em>x</em>，或者确定不存在可行解即可。本节重点讨论一个这样的可行性问题。

<a id="b5"></a>

### 差分约束系统

<a id="b6"></a>

在差分约束系统中，线性规划矩阵 <em>A</em> 的每一行都含有一个 1 和一个 −1，<em>A</em> 中的其他所有元素都为 0。因此，<em>Ax</em> ≤ <em>b</em> 给出的约束是涉及 <em>n</em> 个未知量的 <em>m</em> 个差分约束，其中每个约束都是如下形式的简单线性不等式

<a id="b7"></a>

<em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub>,

<a id="b8"></a>

其中 1 ≤ <em>i</em>, <em>j</em> ≤ <em>n</em>, <em>i</em> ≠ <em>j</em>，且 1 ≤ <em>k</em> ≤ <em>m</em>。

<a id="b9"></a>

例如，考虑求一个满足下式的 5 维向量 <em>x</em> = (<em>x</em><sub><em>i</em></sub>) 的问题

<a id="b10"></a>

$$
\begin{pmatrix}1&-1&0&0&0\\1&0&0&0&-1\\0&1&0&0&-1\\-1&0&1&0&0\\-1&0&0&1&0\\0&0&-1&1&0\\0&0&-1&0&1\\0&0&0&-1&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\\x_5\end{pmatrix}\le\begin{pmatrix}0\\-1\\1\\5\\4\\-1\\-3\\-3\end{pmatrix}.
$$

<a id="b11"></a>

这个问题等价于为未知量 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, <em>x</em><sub>3</sub>, <em>x</em><sub>4</sub>, <em>x</em><sub>5</sub> 求出满足下列 8 个差分约束的值

<a id="b12"></a>

x<sub>1</sub> − x<sub>2</sub> ≤ 0,  (22.2)<br>x<sub>1</sub> − x<sub>5</sub> ≤ −1,  (22.3)<br>x<sub>2</sub> − x<sub>5</sub> ≤ 1,  (22.4)<br>x<sub>3</sub> − x<sub>1</sub> ≤ 5,  (22.5)<br>x<sub>4</sub> − x<sub>1</sub> ≤ 4,  (22.6)<br>x<sub>4</sub> − x<sub>3</sub> ≤ −1,  (22.7)<br>x<sub>5</sub> − x<sub>3</sub> ≤ −3,  (22.8)<br>x<sub>5</sub> − x<sub>4</sub> ≤ −3.  (22.9)

<a id="b13"></a>

该问题的一个解为 <em>x</em> = (−5, −3, 0, −1, −4)，逐一检查各个不等式即可直接验证。实际上，这个问题有多个解，另一个解为 <em>x</em>′ = (0, 2, 5, 4, 1)。这两个解之间存在一种关系，<em>x</em>′ 的每个分量都比 <em>x</em> 的对应分量大 5。这并非巧合。

<a id="b14"></a>

> 引理 22.8

<a id="b15"></a>

设 <em>x</em> = (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>) 为差分约束系统 A<em>x</em> ≤ <em>b</em> 的一个解，<em>d</em> 为任意常数。那么，<em>x</em> + <em>d</em> = (<em>x</em><sub>1</sub> + <em>d</em>, <em>x</em><sub>2</sub> + <em>d</em>, … , <em>x</em><sub><em>n</em></sub> + <em>d</em>) 也是 <em>Ax</em> ≤ <em>b</em> 的一个解。

<a id="b16"></a>

证明　对于每一对 <em>x</em><sub><em>i</em></sub> 和 <em>x</em><sub><em>j</em></sub>，都有 (<em>x</em><sub><em>j</em></sub> + <em>d</em>) − (<em>x</em><sub><em>i</em></sub> + <em>d</em>) = <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub>。因此，如果 <em>x</em> 满足 <em>Ax</em> ≤ <em>b</em>，那么 <em>x</em> + <em>d</em> 也满足。▪

<a id="b17"></a>

差分约束系统出现在各种应用中。例如，未知量 <em>x</em><sub><em>i</em></sub> 可以表示各个事件预定发生的时刻。每个约束都规定两个事件之间必须至少相隔多长时间，或至多相隔多长时间。这些事件可以是装配某件产品时要完成的各项工作。如果制造商在时刻 <em>x</em><sub>1</sub> 涂上一种需要 2 小时才能固化的黏合剂，必须等它固化后才能在时刻 <em>x</em><sub>2</sub> 安装某个零件，那么就有约束 <em>x</em><sub>2</sub> ≥ <em>x</em><sub>1</sub> + 2，或等价地，<em>x</em><sub>1</sub> − <em>x</em><sub>2</sub> ≤ −2。另一种情况是，制造商可能要求涂上黏合剂后就能安装零件，但最晚不得超过黏合剂固化到一半的时刻。这时就有一对约束 <em>x</em><sub>2</sub> ≥ <em>x</em><sub>1</sub> 和 <em>x</em><sub>2</sub> ≤ <em>x</em><sub>1</sub> + 1，或等价地，<em>x</em><sub>1</sub> − <em>x</em><sub>2</sub> ≤ 0 和 <em>x</em><sub>2</sub> − <em>x</em><sub>1</sub> ≤ 1。

<a id="b18"></a>

如果所有约束的右端都是非负数，即对于 <em>i</em> = 1, 2，…，<em>m</em> 都有 <em>b</em><sub><em>i</em></sub> ≥ 0，那么找一个可行解就很简单，只需把所有未知数 <em>x</em><sub><em>i</em></sub> 都设为同一个值。这样，所有差值都为 0，每个约束都得到满足。只有当至少一个约束满足 <em>b</em><sub><em>i</em></sub> &lt; 0 时，求差分约束系统的可行解这一问题才有意思。

<a id="b19"></a>

### 约束图

<a id="b20"></a>

可以从图论的角度解释差分约束系统。对于差分约束系统 <em>Ax</em> ≤ <em>b</em>，将线性规划中大小为 <em>m</em> × <em>n</em> 的矩阵 <em>A</em> 看作一个具有 <em>n</em> 个顶点和 <em>m</em> 条边的图的关联矩阵的转置（见[练习 20.1-7](clrs-20-1.md#b25)）。图中每个顶点 <em>v</em><sub><em>i</em></sub>（<em>i</em> = 1, 2，…，<em>n</em>）对应于 <em>n</em> 个未知变量中的一个 <em>x</em><sub><em>i</em></sub>。图中每条有向边对应于 <em>m</em> 个涉及两个未知数的不等式中的一个。

<a id="b21"></a>

更形式化地，给定差分约束系统 <em>Ax</em> ≤ <em>b</em>，相应的约束图是一个带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中

<a id="b22"></a>

<em>V</em> = {<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>n</em></sub>}

<a id="b23"></a>

以及

<a id="b24"></a>

<em>E</em> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) : <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> 是一个约束} ∪ {(<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>0</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>0</sub>, <em>v</em><sub>3</sub>), … , (<em>v</em><sub>0</sub>, <em>v</em><sub><em>n</em></sub>)}。

<a id="b25"></a>

约束图中额外加入了顶点 <em>v</em><sub>0</sub>，正如我们马上会看到的，这是为了保证图中有一个顶点能到达所有其他顶点。因此，顶点集 <em>V</em> 包含每个未知数 <em>x</em><sub><em>i</em></sub> 对应的一个顶点 <em>v</em><sub><em>i</em></sub>，再加上一个额外的顶点 <em>v</em><sub>0</sub>。边集 <em>E</em> 包含每个差分约束对应的一条边，另加每个未知数 <em>x</em><sub><em>i</em></sub> 对应的一条边 (<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>)。如果 <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> 是一个差分约束，那么边 (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) 的权重为 <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) = <em>b</em><sub><em>k</em></sub>。从 <em>v</em><sub>0</sub> 出发的每条边的权重都为 0。[图 22.8](clrs-22-4.md#b26) 展示了差分约束系统 (22.2)–(22.9) 的约束图。

<a id="b26"></a>

![Figure 22.8 The constraint graph corresponding to the system (22.2)–(22.9) of differenc…](../../assets/credC2/fig-22-8.svg)

<a id="b27"></a>

<strong>[图 22.8](clrs-22-4.md#b26)</strong> 差分约束系统 (22.2)–(22.9) 对应的约束图。每个顶点 <em>v</em><sub><em>i</em></sub> 内标有 δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) 的值。该系统的一个可行解为 <em>x</em> = (−5, −3, 0, −1, −4)。

<a id="b28"></a>

下面的定理说明如何通过求相应约束图中的最短路径权重来求解差分约束系统。

<a id="b29"></a>

> 定理 22.9

<a id="b30"></a>

给定差分约束系统 <em>Ax</em> ≤ <em>b</em>，设 <em>G</em> = (<em>V</em>, <em>E</em>) 是相应的约束图。如果 <em>G</em> 不含负权环，那么

<a id="b31"></a>

x = (δ(v<sub>0</sub>, v<sub>1</sub>), δ(v<sub>0</sub>, v<sub>2</sub>), δ(v<sub>0</sub>, v<sub>3</sub>), …, δ(v<sub>0</sub>, v<sub>n</sub>))  (22.10)

<a id="b32"></a>

是该系统的一个可行解。如果 <em>G</em> 含有负权环，那么该系统无可行解。

<a id="b33"></a>

证明　首先证明，如果约束图中没有负权环，那么式 (22.10) 给出了一个可行解。考虑任意边 (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em>。由三角不等式可知 δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>) ≤ δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) + <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>)，等价地有 δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>)−δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) ≤ <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>)。因此，令 <em>x</em><sub><em>i</em></sub> = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) 且 <em>x</em><sub><em>j</em></sub> = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>)，就满足了与边 (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) 对应的差分约束 <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>)。

<a id="b34"></a>

现在证明，如果约束图中含有负权环，那么差分约束系统无可行解。不失一般性，设该负权环为 <em>c</em> = 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub>1</sub> = <em>v</em><sub><em>k</em></sub>。（顶点 <em>v</em><sub>0</sub> 不可能在环 <em>c</em> 上，因为它没有入边。）环 <em>c</em> 对应于以下差分约束。

<a id="b35"></a>

<em>x</em><sub>2</sub> − <em>x</em><sub>1</sub> ≤ <em>w</em>(<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>),<br><em>x</em><sub>3</sub> − <em>x</em><sub>2</sub> ≤ <em>w</em>(<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>),

<a id="b36"></a>

⋮

<a id="b37"></a>

<em>x</em><sub><em>k</em>−1</sub> − <em>x</em><sub><em>k</em>−2</sub> ≤ <em>w</em>(<em>v</em><sub><em>k</em>−2</sub>, <em>v</em><sub><em>k</em>−1</sub>),

<a id="b38"></a>

<em>x</em><sub><em>k</em></sub> − <em>x</em><sub><em>k</em>−1</sub> ≤ <em>w</em>(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>).

<a id="b39"></a>

假设存在一个满足这 <em>k</em> 个不等式的解 <em>x</em>，然后导出矛盾。这个解也必须满足将这 <em>k</em> 个不等式相加所得的不等式。将各不等式的左端相加时，每个未知数 <em>x</em><sub><em>i</em></sub> 都被加上一次，又被减去一次（记住，由 <em>v</em><sub>1</sub> = <em>v</em><sub><em>k</em></sub> 可知 <em>x</em><sub>1</sub> = <em>x</em><sub><em>k</em></sub>），因此左端之和为 0。右端之和为环的权重 <em>w</em>(<em>c</em>)，于是得到 0 ≤ <em>w</em>(<em>c</em>)。但由于 <em>c</em> 是负权环，<em>w</em>(<em>c</em>) &lt; 0，因此得到矛盾 0 ≤ <em>w</em>(<em>c</em>) &lt; 0。▪

<a id="b40"></a>

### 求解差分约束系统

<a id="b41"></a>

[定理 22.9](clrs-22-4.md#b29) 提示了如何用 Bellman-Ford 算法求解差分约束系统。由于约束图中有从源顶点 <em>v</em><sub>0</sub> 到其他所有顶点的边，因此约束图中的任何负权环都可以从 <em>v</em><sub>0</sub> 到达。如果 Bellman-Ford 算法返回 TRUE，那么最短路径权重就给出了该系统的一个可行解。例如，在[图 22.8](clrs-22-4.md#b26) 中，最短路径权重给出可行解 <em>x</em> = (−5, −3, 0, −1, −4)，而由[引理 22.8](clrs-22-4.md#b14) 可知，对任意常数 <em>d</em>，<em>x</em> = (<em>d</em> − 5, <em>d</em> − 3, <em>d</em>, <em>d</em> − 1, <em>d</em> − 4) 也是可行解。如果 Bellman-Ford 算法返回 FALSE，则该差分约束系统没有可行解。

<a id="b42"></a>

一个关于 <em>n</em> 个未知数、含有 <em>m</em> 个约束的差分约束系统会产生一个具有 <em>n</em> + 1 个顶点和 <em>n</em> + <em>m</em> 条边的图。因此，Bellman-Ford 算法提供了一种在 <em>O</em>((<em>n</em> + 1) (<em>n</em> + <em>m</em>)) = <em>O</em>(<em>n</em><sup>2</sup> + <em>nm</em>) 时间内求解该系统的方法。[练习 22.4-5](clrs-22-4.md#b50) 要求你修改算法，使其即使在 <em>m</em> 远小于 <em>n</em> 时也能在 <em>O</em>(<em>nm</em>) 时间内运行。

<a id="b43"></a>

### 练习

<a id="b44"></a>

<strong>22.4-1</strong> 求出以下差分约束系统的一个可行解，或判定其不存在可行解。

<a id="b45"></a>

$\begin{aligned}x_1-x_2&\le 1\,,\\x_1-x_4&\le -4\,,\\x_2-x_3&\le 2\,,\\x_2-x_5&\le 7\,,\\x_2-x_6&\le 5\,,\\x_3-x_6&\le 10\,,\\x_4-x_2&\le 2\,,\\x_5-x_1&\le -1\,,\\x_5-x_4&\le 3\,,\\x_6-x_3&\le -8\,.\end{aligned}$

<a id="b46"></a>

<strong>22.4-2</strong> 求出以下差分约束系统的一个可行解，或判定其不存在可行解。

> 校注　英文原页把第五个约束拆到了两页，前页末的 ≤ 3 与次页首的 x₄ − x₁ 应合读为 x₄ − x₁ ≤ 3。

<a id="b47"></a>

$\begin{aligned}x_1-x_2&\le 4\,,\\x_1-x_5&\le 5\,,\\x_2-x_4&\le -6\,,\\x_3-x_2&\le 1\,,\\x_4-x_1&\le 3\,,\\x_4-x_3&\le 5\,,\\x_4-x_5&\le 10\,,\\x_5-x_3&\le -4\,,\\x_5-x_4&\le -8\,.\end{aligned}$

<a id="b48"></a>

<strong>22.4-3</strong> 在约束图中，从新增顶点 <em>v</em><sub>0</sub> 出发的最短路径权重有可能为正吗？请解释。

[答案](clrs-sup-3-s-22-4-3.md#b0) · [手册](clrs-sup-2-s-22-4-3.md#b0)

<a id="b49"></a>

<strong>22.4-4</strong> 将单对顶点最短路径问题表示为一个线性规划。

[答案](clrs-sup-3-s-22-4-4.md#b0) · [手册](clrs-sup-2-s-22-4-4.md#b0)

<a id="b50"></a>

<strong>22.4-5</strong> 说明如何对 Bellman-Ford 算法稍作修改，使其在求解含有 <em>n</em> 个未知数、<em>m</em> 个不等式的差分约束系统时，运行时间为 <em>O</em>(<em>nm</em>)。

[答案](clrs-sup-3-s-22-4-5.md#b0) · [手册](clrs-sup-2-s-22-4-5.md#b0)

<a id="b51"></a>

<strong>22.4-6</strong> 考虑在差分约束系统中加入形如 <em>x</em><sub><em>i</em></sub> = <em>x</em><sub><em>j</em></sub> + <em>b</em><sub><em>k</em></sub> 的等式约束。说明如何求解这种约束系统。

[答案](clrs-sup-3-s-22-4-6.md#b0) · [手册](clrs-sup-2-s-22-4-6.md#b0)

<a id="b52"></a>

<strong>22.4-7</strong> 说明如何使用类似 Bellman-Ford 的算法，在没有额外顶点 <em>v</em><sub>0</sub> 的约束图上求解差分约束系统。

[答案](clrs-sup-3-s-22-4-7.md#b0) · [手册](clrs-sup-2-s-22-4-7.md#b0)

<a id="b53"></a>

★ 22.4-8 设 <em>Ax</em> ≤ <em>b</em> 是一个含 <em>n</em> 个未知数、由 <em>m</em> 个差分约束组成的系统。证明在相应的约束图上运行 Bellman-Ford 算法，可以在满足 <em>Ax</em> ≤ <em>b</em> 且对所有 <em>x</em><sub><em>i</em></sub> 都有 <em>x</em><sub><em>i</em></sub> ≤ 0 的条件下，使 ∑<sub>i=1</sub><sup>n</sup> x<sub>i</sub> 最大。

<a id="b54"></a>

★ 22.4-9 证明在差分约束系统 <em>Ax</em> ≤ <em>b</em> 的约束图上运行 Bellman-Ford 算法，能在满足 <em>Ax</em> ≤ <em>b</em> 的条件下使 (max {<em>x</em><sub><em>i</em></sub>}−min {<em>x</em><sub><em>i</em></sub>}) 最小。解释将该算法用于安排施工作业时，这一事实可能有什么用处。

<a id="b55"></a>

<strong>22.4-10</strong> 假设线性规划 <em>Ax</em> ≤ <em>b</em> 的矩阵 <em>A</em> 中的每一行都对应于一个差分约束、一个形如 <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> 的单变量约束，或一个形如 −<em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> 的单变量约束。说明如何改造 Bellman-Ford 算法来求解这种约束系统。

[答案](clrs-sup-3-s-22-4-10.md#b0) · [手册](clrs-sup-2-s-22-4-10.md#b0)

<a id="b56"></a>

<strong>22.4-11</strong> 给出一个高效算法，求解差分约束系统 <em>Ax</em> ≤ <em>b</em>，其中 <em>b</em> 的所有元素均为实数，而所有未知数 <em>x</em><sub><em>i</em></sub> 都必须是整数。

[答案](clrs-sup-3-s-22-4-11.md#b0) · [手册](clrs-sup-2-s-22-4-11.md#b0)

<a id="b57"></a>

★ 22.4-12 给出一个高效算法，求解差分约束系统 <em>Ax</em> ≤ <em>b</em>，其中 <em>b</em> 的所有元素均为实数，而未知数 <em>x</em><sub><em>i</em></sub> 中某个指定子集内的未知数必须是整数，该子集不一定包含所有未知数。
