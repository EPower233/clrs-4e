# 思考题

原版第 865–866 页 · [English](../en/clrs-23-problems.md) · [目录](../目录.md)

<a id="b0"></a>

23-1 动态图的传递闭包

[答案](clrs-sup-3-s-23-1.md#b0) · [手册](clrs-sup-2-s-23-1.md#b0)

<a id="b1"></a>

你希望在向 <em>E</em> 中插入边的同时维护有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的传递闭包。也就是说，每插入一条边，就更新迄今已插入的所有边的传递闭包。初始时 <em>G</em> 中没有边，用一个布尔矩阵表示传递闭包。

<a id="b2"></a>

a. 说明在 <em>G</em> 中加入一条新边时，如何在 <em>O</em>(<em>V</em><sup>2</sup>) 时间内更新图 <em>G</em> = (<em>V</em>, <em>E</em>) 的传递闭包 <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>)。

<a id="b3"></a>

b. 给出图 <em>G</em> 和边 <em>e</em> 的一个例子，使得将 <em>e</em> 插入 <em>G</em> 后，无论采用何种算法，更新传递闭包都需要 Ω(<em>V</em><sup>2</sup>) 时间。

<a id="b4"></a>

c. 给出一个在图中插入边时更新传递闭包的算法。对于任意包含 <em>r</em> 次插入的序列，你的算法的运行时间应为 ∑<sub>i=1</sub><sup>r</sup> t<sub>i</sub> = O(V<sup>3</sup>)，其中 <em>t</em><sub><em>i</em></sub> 是插入第 <em>i</em> 条边时更新传递闭包所用的时间。证明你的算法达到了这一时间界。

<a id="b5"></a>

23-2 <strong><em>ϵ</em></strong>-稠密图中的最短路径

<a id="b6"></a>

对于范围 0 &lt; <em>ϵ</em> ≤ 1 内的某个常数，若 |<em>E</em>| = Θ(<em>V</em><sup>1+<em>ϵ</em></sup>)，则称图 <em>G</em> = (<em>V</em>, <em>E</em>) 为 <strong><em>ϵ</em></strong>-稠密图。利用 <em>d</em> 叉最小堆（见第 179 页的[思考题 6-2](clrs-6-problems.md#b5)），可以在 <em>ϵ</em>-稠密图上达到与基于斐波那契堆的最短路径算法相同的运行时间，又无需采用那么复杂的数据结构。

<a id="b7"></a>

a. 对于含 <em>n</em> 个元素的 <em>d</em> 叉最小堆，用 <em>d</em> 和元素数目表示 INSERT、EXTRACT-MIN 和 DECREASE-KEY 操作的渐近运行时间，它们分别是多少？若对某个常数 0 &lt; <em>α</em> ≤ 1 选择 <em>d</em> = Θ(<em>n</em><sup><em>π</em></sup>)，这些运行时间又各是多少？将它们与斐波那契堆中相应操作的摊还代价进行比较。

<a id="b8"></a>

b. 说明如何在 <em>O</em>(<em>E</em>) 时间内计算无负权边的 <em>ϵ</em>-稠密有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的单源最短路径。（提示：将 <em>d</em> 选为 <em>ϵ</em> 的函数。）

<a id="b9"></a>

c. 说明如何在 <em>O</em>(<em>VE</em>) 时间内求解无负权边的 <em>ϵ</em>-稠密有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中所有顶点对之间的最短路径问题。

<a id="b10"></a>

d. 对于可能含有负权边但不含负权环的 <em>ϵ</em>-稠密有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，说明如何在 <em>O</em>(<em>VE</em>) 时间内求解所有顶点对之间的最短路径问题。
