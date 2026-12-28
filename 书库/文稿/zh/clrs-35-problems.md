# 思考题

原版第 1457–1463 页 · [English](../en/clrs-35-problems.md) · [目录](../目录.md)

<a id="b0"></a>

35-1 装箱

<a id="b1"></a>

给定由 <em>n</em> 个物品组成的集合，第 <em>i</em> 个物品的大小 <em>s</em><sub><em>i</em></sub> 满足 0 &lt; <em>s</em><sub><em>i</em></sub> &lt; 1。目标是用尽可能少的单位容量箱子装下所有物品。每个箱子都能装下物品集合中总大小不超过 1 的任意子集。

<a id="b2"></a>

a. 证明确定所需箱子最少个数的问题是 NP 难问题。（提示　从子集和问题出发进行归约。）

<a id="b3"></a>

首次适应启发式策略依次取出每件物品，把它放进第一个能装下它的箱子，具体做法如下。算法维护一个有序的箱子列表。用 <em>b</em> 表示列表中的箱子数，<em>b</em> 随算法的执行而增加。设 〈<em>B</em><sub>1</sub>, … , <em>B</em><sub><em>b</em></sub>〉 为箱子列表。初始时 <em>b</em> = 0，列表为空。算法依次取出每件物品 <em>i</em>，将其放入仍能装下它的编号最小的箱子中。如果没有箱子能装下物品 <em>i</em>，就将 <em>b</em> 加 1，启用一个新箱子 <em>B</em><sub><em>b</em></sub>，把物品 <em>i</em> 放入其中。令 S = ∑<sub>i=1</sub><sup>n</sup> s<sub>i</sub>。

<a id="b4"></a>

b. 说明最优方案所需的箱子数至少为 ⌈<em>S</em>⌉。

<a id="b5"></a>

c. 说明首次适应启发式算法所用的箱子中，至多有一个装得不超过一半。

<a id="b6"></a>

d. 证明首次适应启发式算法所用的箱子数不会超过 ⌈2<em>S</em>⌉。

<a id="b7"></a>

e. 证明首次适应启发式算法的近似比为 2。

<a id="b8"></a>

f. 给出首次适应启发式算法的一种高效实现，并分析其运行时间。

<a id="b9"></a>

35-2 近似计算最大团的大小

<a id="b10"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 为无向图。对任意 <em>k</em> ≥ 1，将 <em>G</em><sup>(<em>k</em>)</sup> 定义为无向图 (<em>V</em> <sup>(<em>k</em>)</sup>, <em>E</em><sup>(<em>k</em>)</sup>)，其中 <em>V</em> <sup>(<em>k</em>)</sup> 是由 <em>V</em> 中顶点组成的所有有序 <em>k</em> 元组的集合。<em>E</em><sup>(<em>k</em>)</sup> 的定义使得 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>) 与 (<em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>, … , <em>w</em><sub><em>k</em></sub>) 相邻当且仅当对每个 <em>i</em> = 1, 2，…，<em>k</em>，顶点 <em>v</em><sub><em>i</em></sub> 在 <em>G</em> 中与 <em>w</em><sub><em>i</em></sub> 相邻，或者 <em>v</em><sub><em>i</em></sub> = <em>w</em><sub><em>i</em></sub>。

<a id="b11"></a>

a. 证明 <em>G</em><sup>(<em>k</em>)</sup> 中最大团的大小等于 <em>G</em> 中最大团大小的 <em>k</em> 次幂。

<a id="b12"></a>

b. 说明如果存在求最大团的常数近似比算法，那么该问题就存在多项式时间近似方案。

<a id="b13"></a>

35-3 带权集合覆盖问题

<a id="b14"></a>

假设集合覆盖问题中的集合带有权重，即集合族 <em>ℱ</em> 中的每个集合 <em>S</em><sub><em>i</em></sub> 都有一个对应的权重 <em>w</em><sub><em>i</em></sub>。覆盖 𝒞 的权重为 ∑<sub>S<sub>i</sub>∈𝒞</sub> w<sub>i</sub>。目标是确定一个权重最小的覆盖。（[35.3 节](clrs-35-3.md)处理的是对所有 <em>i</em> 都有 <em>w</em><sub><em>i</em></sub> = 1 的情况。）

<a id="b15"></a>

说明如何自然地推广求集合覆盖的贪心启发式策略，使之能为加权集合覆盖问题的任意实例给出近似解。设 <em>d</em> 为所有集合 <em>S</em><sub><em>i</em></sub> 中的最大规模，证明你的启发式策略的近似比为 H(d) = ∑<sub>i=1</sub><sup>d</sup> 1/i。

<a id="b16"></a>

35-4 最大匹配

[答案](clrs-sup-3-s-35-4.md#b0) · [手册](clrs-sup-2-s-35-4.md#b0)

<a id="b17"></a>

回顾一下，无向图 <em>G</em> 的一个匹配是一个边集，其中任意两条边都不与同一个顶点关联。[第 25.1 节](clrs-25-1.md)说明了如何在二分图中求最大匹配，即 <em>G</em> 中没有其他匹配比它包含更多边的匹配。本题考察一般无向图中的匹配，不要求图是二分图。

<a id="b18"></a>

a. 举出一个无向图 <em>G</em> 及 <em>G</em> 中一个并非最大匹配的极大匹配 <em>M</em>，以说明极大匹配未必是最大匹配。（提示　只需四个顶点就能找到这样的图。）

<a id="b19"></a>

b. 考虑一个连通无向图 <em>G</em> = (<em>V</em>, <em>E</em>)。给出一个运行时间为 <em>O</em>(<em>E</em>) 的贪心算法，求 <em>G</em> 中的一个极大匹配。

<a id="b20"></a>

本题着重讨论求最大匹配的多项式时间近似算法。目前已知最快的最大匹配算法需要超线性时间（仍是多项式时间），而这里的近似算法只需要线性时间。你将证明，(b) 部分求极大匹配的线性时间贪心算法是求最大匹配的 2 近似算法。

<a id="b21"></a>

c. 证明 <em>G</em> 中最大匹配的大小是 <em>G</em> 的任意顶点覆盖的大小的下界。

<a id="b22"></a>

d. 考虑 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个极大匹配 <em>M</em>。令 <em>T</em> = {<em>v</em> ∈ <em>V</em>: <em>M</em> 中有某条边与 <em>v</em> 关联}。由 <em>G</em> 中不属于 <em>T</em> 的顶点诱导出的 <em>G</em> 的子图有什么性质？

<a id="b23"></a>

e. 由 (d) 部分得出 2 |<em>M</em>| 是 <em>G</em> 的某个顶点覆盖的大小。

<a id="b24"></a>

f. 利用 (c) 和 (e) 两部分，证明 (b) 部分的贪心算法是求最大匹配的 2 近似算法。

<a id="b25"></a>

35-5 并行机调度

<a id="b26"></a>

并行机调度问题的输入分为两部分。一部分是 <em>n</em> 个作业 <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>，…，<em>J</em><sub><em>n</em></sub>，其中每个作业 <em>J</em><sub><em>k</em></sub> 都有相应的非负处理时间 <em>p</em><sub><em>k</em></sub>。另一部分是 <em>m</em> 台完全相同的机器 <em>M</em><sub>1</sub>, <em>M</em><sub>2</sub>，…，<em>M</em><sub><em>m</em></sub>。任何作业都可以在任意一台机器上运行。调度为每个作业 <em>J</em><sub><em>k</em></sub> 指定运行它的机器和运行时段。每个作业 <em>J</em><sub><em>k</em></sub> 必须在某台机器 <em>M</em><sub><em>i</em></sub> 上连续运行 <em>p</em><sub><em>k</em></sub> 个时间单位，在此期间，其他任何作业都不能在 <em>M</em><sub><em>i</em></sub> 上运行。用 <em>C</em><sub><em>k</em></sub> 表示作业 <em>J</em><sub><em>k</em></sub> 的完成时间，即作业 <em>J</em><sub><em>k</em></sub> 处理完毕的时刻。给定一个调度，定义 <em>C</em><sub>max</sub> = max {<em>C</em><sub><em>j</em></sub> : 1 ≤ <em>j</em> ≤ <em>n</em>} 为该调度的最大完工时间。目标是找出最大完工时间最短的调度。

<a id="b27"></a>

例如，考虑一个包含两台机器 <em>M</em><sub>1</sub> 和 <em>M</em><sub>2</sub> 以及四个作业 <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, <em>J</em><sub>3</sub> 和 <em>J</em><sub>4</sub> 的输入，其中 <em>p</em><sub>1</sub> = 2, <em>p</em><sub>2</sub> = 12, <em>p</em><sub>3</sub> = 4，<em>p</em><sub>4</sub> = 5。一种可能的调度是在机器 <em>M</em><sub>1</sub> 上先运行作业 <em>J</em><sub>1</sub>，再运行作业 <em>J</em><sub>2</sub>，在机器 <em>M</em><sub>2</sub> 上先运行作业 <em>J</em><sub>4</sub>，再运行作业 <em>J</em><sub>3</sub>。在这个调度中，<em>C</em><sub>1</sub> = 2, <em>C</em><sub>2</sub> = 14, <em>C</em><sub>3</sub> = 9, <em>C</em><sub>4</sub> = 5，<em>C</em><sub>max</sub> = 14。一种最优调度是在机器 <em>M</em><sub>1</sub> 上运行作业 <em>J</em><sub>2</sub>，在机器 <em>M</em><sub>2</sub> 上运行作业 <em>J</em><sub>1</sub>, <em>J</em><sub>3</sub> 和 <em>J</em><sub>4</sub>。在这个调度中，<em>C</em><sub>1</sub> = 2, <em>C</em><sub>2</sub> = 12, <em>C</em><sub>3</sub> = 6，<em>C</em><sub>4</sub> = 11，因此 <em>C</em><sub>max</sub> = 12。

<a id="b28"></a>

给定并行机调度问题的输入，用 C<sub>max</sub><sup>\*</sup> 表示最优调度的最大完工时间。

<a id="b29"></a>

a. 证明最优调度的最大完工时间不小于最长的作业处理时间，即

<a id="b30"></a>

C<sub>max</sub><sup>\*</sup> ≥ max {p<sub>k</sub> : 1 ≤ k ≤ n}.

<a id="b31"></a>

<strong>b.</strong> 证明最优调度的最大完工时间不小于机器的平均负载，即

<a id="b32"></a>

$$
C_{\max}^*\ge\frac1m\sum_{k=1}^n p_k.
$$

<a id="b33"></a>

考虑以下用于并行机调度的贪心算法。每当有机器空闲时，就任选一个尚未调度的作业，安排它在该机器上运行。

<a id="b34"></a>

c. 写出实现这一贪心算法的伪代码。你的算法的运行时间是多少？

<a id="b35"></a>

d. 对贪心算法返回的调度，证明

<a id="b36"></a>

$$
C_{\max}\le\frac1m\sum_{k=1}^n p_k+\max\{p_k:1\le k\le n\}.
$$

<a id="b37"></a>

由此得出该算法是一个多项式时间 2 近似算法。

<a id="b38"></a>

35-6 近似计算最大生成树

<a id="b39"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向图，每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的权重 <em>w</em>(<em>u, v</em>) 各不相同。对每个顶点 <em>v</em> ∈ <em>V</em>，用 max(<em>v</em>) 表示与该顶点关联的权重最大的边。设 <em>S</em><sub><em>G</em></sub>= {max(<em>v</em>) : <em>v</em> ∈ <em>V</em>} 为各顶点关联的最大权重边组成的集合，<em>T</em><sub><em>G</em></sub> 为 <em>G</em> 的最大权重生成树，即总权重最大的生成树。对边集的任意子集 <em>E</em>′ ⊆ <em>E</em>，定义 <em>w</em>(<em>E</em>′) = Σ<sub>(<em>u</em>,<em>v</em>)∈<em>E′</em></sub> <em>w</em>(<em>u, v</em>)。

<a id="b40"></a>

a. 举出一个至少有 4 个顶点且满足 <em>S</em><sub><em>G</em></sub> = <em>T</em><sub><em>G</em></sub> 的图。

<a id="b41"></a>

b. 举出一个至少有 4 个顶点且满足 <em>S</em><sub><em>G</em></sub> ≠ <em>T</em><sub><em>G</em></sub> 的图。

<a id="b42"></a>

c. 证明对任意图 <em>G</em> 都有 <em>S</em><sub><em>G</em></sub> ⊆ <em>T</em><sub><em>G</em></sub>。

<a id="b43"></a>

d. 证明对任意图 <em>G</em> 都有 <em>w</em>(<em>S</em><sub><em>G</em></sub>) ≥ <em>w</em>(<em>T</em><sub><em>G</em></sub>)/2。

<a id="b44"></a>

e. 给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，求最大生成树的一个 2 近似解。

<a id="b45"></a>

35-7 0-1 背包问题的近似算法

<a id="b46"></a>

回顾[第 15.2 节](clrs-15-2.md)的背包问题。输入包括 <em>n</em> 件物品，其中第 <em>i</em> 件物品价值 <em>v</em><sub><em>i</em></sub> 美元，重 <em>w</em><sub><em>i</em></sub> 磅。输入还包括背包的容量 <em>W</em> 磅。这里进一步假设每件物品的重量 <em>w</em><sub><em>i</em></sub> 至多为 <em>W</em>，并且各物品按价值单调递减的顺序编号，即 <em>v</em><sub>1</sub> ≥ <em>v</em><sub>2</sub> ≥ ⋯ ≥ <em>v</em><sub><em>n</em></sub>。

<a id="b47"></a>

在 0-1 背包问题中，目标是找出物品的一个子集，使总重量至多为 <em>W</em> 且总价值最大。分数背包问题与 0-1 背包问题相似，区别在于每件物品都可以只取一部分装入背包，无须在全取与不取之间二选一。若装入物品 <em>i</em> 的比例为 <em>x</em><sub><em>i</em></sub>，其中 0 ≤ <em>x</em><sub><em>i</em></sub> ≤ 1，则背包的重量增加 <em>x</em><sub><em>i</em></sub><em>w</em><sub><em>i</em></sub>，价值增加 <em>x</em><sub><em>i</em></sub><em>v</em><sub><em>i</em></sub>。本题的目标是为 0-1 背包问题设计一个多项式时间 2 近似算法。

<a id="b48"></a>

为了设计一个多项式时间算法，考虑 0-1 背包问题的受限实例。给定背包问题的一个实例 <em>I</em>，对 <em>j</em> = 1, 2，…，<em>n</em>，删去物品 1，2，…，<em>j</em> − 1，并要求解中包含物品 <em>j</em>（无论是分数背包问题还是 0-1 背包问题，都必须装入整件物品 <em>j</em>），从而构造出受限实例 <em>I</em><sub><em>j</em></sub>。实例 <em>I</em><sub>1</sub> 中不删去任何物品。对实例 <em>I</em><sub><em>j</em></sub>，用 <em>P</em><sub><em>j</em></sub> 表示 0-1 背包问题的一个最优解，用 <em>Q</em><sub><em>j</em></sub> 表示分数背包问题的一个最优解。

<a id="b49"></a>

a. 论证 0-1 背包问题的实例 <em>I</em> 的一个最优解是 {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>n</em></sub>} 中的某一个。

<a id="b50"></a>

b. 证明为了求出实例 <em>I</em><sub><em>j</em></sub> 的分数背包问题的一个最优解 <em>Q</em><sub><em>j</em></sub>，可以先装入物品 <em>j</em>，再采用贪心算法，每一步都在集合 {<em>j</em> + 1, <em>j</em> + 2, … , <em>n</em>} 中尚未选择的物品里，选取每磅价值 <em>v</em><sub><em>i</em></sub>/<em>w</em><sub><em>i</em></sub> 最高的物品，尽可能多地装入背包。

<a id="b51"></a>

c. 证明实例 <em>I</em><sub><em>j</em></sub> 的分数背包问题总有一个最优解 <em>Q</em><sub><em>j</em></sub>，其中至多有一件物品只装入了一部分。也就是说，除可能有一件物品例外，其他每件物品要么全部装入背包，要么一点也不装。

<a id="b52"></a>

d. 给定实例 <em>I</em><sub><em>j</em></sub> 的分数背包问题的一个最优解 <em>Q</em><sub><em>j</em></sub>，从 <em>Q</em><sub><em>j</em></sub> 中删去所有只装入了一部分的物品，从而由 <em>Q</em><sub><em>j</em></sub> 得到解 <em>R</em><sub><em>j</em></sub>。用 <em>v</em>(<em>S</em>) 表示解 <em>S</em> 中所取物品的总价值。证明 <em>v</em>(<em>R</em><sub><em>j</em></sub>) ≥ <em>v</em>(<em>Q</em><sub><em>j</em></sub>)/2 ≥ <em>v</em>(<em>P</em><sub><em>j</em></sub>)/2。

<a id="b53"></a>

e. 给出一个多项式时间算法，从集合 {<em>R</em><sub>1</sub>, <em>R</em><sub>2</sub>, … , <em>R</em><sub><em>n</em></sub>} 中返回一个价值最大的解，并证明你的算法是求解 0-1 背包问题的多项式时间 2 近似算法。
