# 思考题

原版第 1127–1130 页 · [English](../en/clrs-29-problems.md) · [目录](../目录.md)

<a id="b0"></a>

29-1 线性不等式的可行性

<a id="b1"></a>

给定一组关于 <em>n</em> 个变量 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 的 <em>m</em> 个线性不等式，线性不等式可行性问题要判断是否存在一组变量取值，使所有不等式同时成立。

<a id="b2"></a>

a. 给定一个求解线性规划问题的算法，说明如何利用它求解线性不等式可行性问题。所用线性规划问题中的变量数和约束数应为 <em>n</em> 和 <em>m</em> 的多项式量级。

<a id="b3"></a>

b. 给定一个求解线性不等式可行性问题的算法，说明如何利用它求解线性规划问题。所用线性不等式可行性问题中的变量数和线性不等式数应为 <em>n</em> 和 <em>m</em> 的多项式量级，其中这两个量分别为线性规划中的变量数和约束数。

<a id="b4"></a>

29-2 互补松弛性

<a id="b5"></a>

互补松弛性描述了原问题的变量值与对偶问题的约束之间，以及对偶问题的变量值与原问题的约束之间的关系。设 <span style="text-decoration:overline"><em>x</em></span> 是式 (29.31)–(29.33) 给出的原线性规划的一个可行解，<span style="text-decoration:overline"><em>y</em></span> 是式 (29.34)–(29.36) 给出的对偶线性规划的一个可行解。互补松弛性指出，以下条件是 <span style="text-decoration:overline"><em>x</em></span> 和 <span style="text-decoration:overline"><em>y</em></span> 均为最优解的充分必要条件。

<a id="b6"></a>

$$
\sum_{i=1}^m a_{ij}\bar{y}_i=c_j\quad\text{或}\quad\bar{x}_j=0\quad\text{对于 }j=1,2,\ldots,n
$$

<a id="b7"></a>

以及

<a id="b8"></a>

$$
\sum_{j=1}^n a_{ij}\bar{x}_j=b_i\quad\text{或}\quad\bar{y}_i=0\quad\text{对于 }i=1,2,\ldots,m.
$$

<a id="b9"></a>

a. 验证式 (29.37)–(29.41) 中的线性规划满足互补松弛性。

<a id="b10"></a>

b. 证明任意原线性规划及其相应的对偶问题都满足互补松弛性。

<a id="b11"></a>

c. 证明式 (29.31)–(29.33) 给出的原线性规划的一个可行解 <span style="text-decoration:overline"><em>x</em></span> 是最优解，当且仅当存在一组值 <span style="text-decoration:overline"><em>y</em></span> = (<span style="text-decoration:overline"><em>y</em></span><sub>1</sub>, <span style="text-decoration:overline"><em>y</em></span><sub>2</sub>, … , <span style="text-decoration:overline"><em>y</em></span><sub><em>m</em></sub>) 满足以下条件。

<a id="b12"></a>

1\. <span style="text-decoration:overline"><em>y</em></span> 是式 (29.34)–(29.36) 给出的对偶线性规划的一个可行解。

<a id="b13"></a>

2\. 对所有满足 <span style="text-decoration:overline"><em>x</em></span><sub><em>j</em></sub> &gt; 0 的 <em>j</em>，都有 $\sum_{i=1}^m a_{ij}\bar y_i=c_j$，并且

<a id="b14"></a>

3\. 对所有满足 $\sum_{j=1}^n a_{ij}\bar x_j<b_i$ 的 <em>i</em>，都有 $\bar y_i=0$。

<a id="b15"></a>

29-3 整数线性规划

<a id="b16"></a>

整数线性规划问题是增加了变量 <em>x</em> 必须取整数值这一约束的线性规划问题。第 1098 页的[练习 34.5-3](clrs-34-5.md#b139) 表明，仅仅判定一个整数线性规划是否有可行解就是 NP 难的，这意味着目前还没有已知的多项式时间算法能解决这个问题。

<a id="b17"></a>

a. 证明弱对偶性（[引理 29.1](clrs-29-3.md#b29)）对整数线性规划成立。

<a id="b18"></a>

b. 证明对偶性（[定理 29.4](clrs-29-3.md#b43)）对整数线性规划并不总是成立。

<a id="b19"></a>

c. 给定一个标准形式的原线性规划，用 <em>P</em> 表示原线性规划的最优目标值，用 <em>D</em> 表示其对偶问题的最优目标值，用 <em>IP</em> 表示原问题的整数版本（即给原问题增加变量必须取整数值的约束）的最优目标值，用 <em>ID</em> 表示对偶问题的整数版本的最优目标值。假设原整数规划和对偶整数规划都可行且有界，证明

<a id="b20"></a>

<em>IP</em> ≤ <em>P</em> = <em>D</em> ≤ <em>ID</em>.

<a id="b21"></a>

29-4 法尔卡斯引理

<a id="b22"></a>

证明法尔卡斯引理，即[引理 29.3](clrs-29-3.md#b40)。

<a id="b23"></a>

29-5 最小费用循环流

<a id="b24"></a>

本题考虑[第 29.2 节](clrs-29-2.md)最小费用流问题的一种变体，其中没有需求、源点或汇点。与之前一样，输入包含一个流网络、容量约束 <em>c</em>(<em>u</em>, <em>v</em>) 和边费用 <em>a</em>(<em>u</em>, <em>v</em>)。如果一个流在每条边上都满足容量约束，在每个顶点处都满足流量守恒，则称它是可行的。目标是在所有可行流中找出费用最小的一个。我们称这个问题为最小费用循环流问题。

<a id="b25"></a>

a. 将最小费用循环流问题表述为一个线性规划。

<a id="b26"></a>

b. 假设对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有 <em>a</em>(<em>u</em>, <em>v</em>) &gt; 0。那么，最小费用循环流问题的最优解是什么样的？

<a id="b27"></a>

c. 将最大流问题表述为最小费用循环流问题的线性规划。也就是说，给定一个最大流问题实例 <em>G</em> = (<em>V</em>, <em>E</em>)，其源点为 <em>s</em>，汇点为 <em>t</em>，边容量为 <em>c</em>，请给出一个（可能不同的）网络 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，边容量为 <em>c</em>′，边费用为 <em>a</em>′，由此构造一个最小费用循环流问题，使得可以从它的解推导出最大流问题的解。

<a id="b28"></a>

d. 将单源最短路径问题表述为最小费用循环流问题的线性规划。
