# 35.4 随机化与线性规划

原版第 1443–1449 页 · [English](../en/clrs-35-4.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-35-5.md#b0) · [手册](clrs-sup-2-l-35-5.md#b0)

参校 · 中文第 3 版 · 35.4 随机化和线性规划 · 第 675 页

<a id="b0"></a>

本节研究设计近似算法的两种实用技术，即随机化和线性规划。首先为 3-CNF 可满足性问题的一个优化版本介绍一种简单的随机化算法，然后说明如何基于线性规划为顶点覆盖问题的一个加权版本设计近似算法。对于这两种强有力的技术，本节所述仅限于皮毛。本章注记列出了深入学习这些领域的参考文献。

<a id="b1"></a>

### MAX-3-CNF 可满足性问题的随机化近似算法

<a id="b2"></a>

正如有些随机化算法计算精确解一样，也有些随机化算法计算近似解。对于一个问题，如果对任意规模为 <em>n</em> 的输入，随机化算法所得解的期望代价 <em>C</em> 与最优解的代价 <em>C</em><sup>\*</sup> 相差不超过一个因子 <em>ρ</em>(<em>n</em>)，就称该随机化算法的近似比为 <em>ρ</em>(<em>n</em>)，即

<a id="b3"></a>

$$
\max\left\{\frac{C}{C^*},\frac{C^*}{C}\right\}\le\rho(n).\tag{35.11}
$$

<a id="b4"></a>

我们把近似比达到 <em>ρ</em>(<em>n</em>) 的随机化算法称为随机化 <strong><em>ρ</em></strong>(<em>n</em>) 近似算法。换句话说，随机化近似算法与确定性近似算法的区别只在于前者的近似比是针对期望代价而言的。

<a id="b5"></a>

按 [34.4 节](clrs-34-4.md)的定义，3-CNF 可满足性问题的一个具体实例可能可满足，也可能不可满足。要使它可满足，必须存在一组变量赋值，使每个子句的值都为 1。如果一个实例不可满足，你或许想转而了解它离可满足有多“近”，也就是找出一组变量赋值，使尽可能多的子句得到满足。我们称所得的最大化问题为 MAX-3-CNF 可满足性问题。MAX-3-CNF 可满足性问题与 3-CNF 可满足性问题的输入相同，目标是返回一组变量赋值，使得值为 1 的子句数最多。将各变量以 1/2 的概率随机置为 1、以 1/2 的概率随机置为 0，竟能得到一个随机化 8/7 近似算法，这也许会让你感到意外。马上就能看到其中的原因。回想一下，[34.4 节](clrs-34-4.md)中 3-CNF 可满足性的定义要求每个子句恰好由 3 个互异的文字组成。现在进一步假设没有子句同时包含某个变量及其否定。[练习 35.4-1](clrs-35-4.md#b39) 要求你去掉最后这个假设。

<a id="b6"></a>

> 定理 35.5

<a id="b7"></a>

给定 MAX-3-CNF 可满足性问题的一个实例，它有 <em>n</em> 个变量 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 和 <em>m</em> 个子句。将每个变量相互独立地以 1/2 的概率置为 1、以 1/2 的概率置为 0 的随机化算法是一个随机化 8/7 近似算法。

<a id="b8"></a>

证明　假设对每个变量独立地以 1/2 的概率将其置为 1，以 1/2 的概率将其置为 0。对于 <em>i</em> = 1, 2，…，<em>m</em>，定义指示随机变量

<a id="b9"></a>

<em>Y</em><sub><em>i</em></sub> = I {子句 <em>i</em> 得到满足}，

<a id="b10"></a>

这样，只要第 <em>i</em> 个子句中至少有一个文字被置为 1，就有 <em>Y</em><sub><em>i</em></sub> = 1。由于同一子句中没有文字重复出现，而且我们假设变量及其否定不在同一子句中出现，因此每个子句中 3 个文字的取值相互独立。仅当一个子句的 3 个文字都被置为 0 时，该子句才不会得到满足，因而 Pr {子句 <em>i</em> 未得到满足} = (1/2)<sup>3</sup> = 1/8。于是有 Pr {子句 <em>i</em> 得到满足} = 1 − 1/8 = 7/8，再由第 130 页的[引理 5.1](clrs-5-2.md#b7) 可得 E\[<em>Y</em><sub><em>i</em></sub>\] = 7/8。设 <em>Y</em> 为得到满足的子句总数，则 <em>Y</em> = <em>Y</em><sub>1</sub> + <em>Y</em><sub>2</sub> + ⋯ + <em>Y</em><sub><em>m</em></sub>。于是有

<a id="b11"></a>

$$
\begin{aligned}\mathrm E\,[Y]&=\mathrm E\left[\sum_{i=1}^mY_i\right]\\&=\sum_{i=1}^m\mathrm E\,[Y_i]&&\text{(由期望的线性性质)}\\&=\sum_{i=1}^m \frac{7}{8}\\&=\frac{7m}{8}.\end{aligned}
$$

<a id="b12"></a>

由于 <em>m</em> 是得到满足的子句数的上界，因此近似比至多为 <em>m</em>/(7<em>m</em>/8) = 8/7。▪

<a id="b13"></a>

### 用线性规划近似求解带权顶点覆盖问题

<a id="b14"></a>

最小权重顶点覆盖问题以无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 为输入，其中每个顶点 <em>v</em> ∈ <em>V</em> 都有一个对应的正权重 <em>w</em>(<em>v</em>)。顶点覆盖 <em>V</em>′ ⊆ <em>V</em> 的权重 <em>w</em>(<em>V</em>′) 是其中各顶点的权重之和，即 <em>w</em>(<em>V</em>′) = Σ<sub><em>v</em>∈<em>V′</em></sub> <em>w</em>(<em>v</em>)。目标是找出一个权重最小的顶点覆盖。

<a id="b15"></a>

[35.1 节](clrs-35-1.md)用于无权顶点覆盖问题的近似算法在这里行不通，因为对加权问题而言，它返回的解可能与最优解相差甚远。我们将先用一个线性规划计算最小权重顶点覆盖的权重的下界，再对这个解进行“舍入”，利用它得到一个顶点覆盖。

<a id="b16"></a>

首先为每个顶点 <em>v</em> ∈ <em>V</em> 关联一个变量 <em>x</em>(<em>v</em>)，并要求对每个 <em>v</em> ∈ <em>V</em>，<em>x</em>(<em>v</em>) 只能等于 0 或 1。顶点覆盖包含 <em>v</em> 当且仅当 <em>x</em>(<em>v</em>) = 1。于是，对于任意边 (<em>u</em>, <em>v</em>)，<em>u</em> 和 <em>v</em> 中至少有一个必须属于顶点覆盖这一约束可以表示为 <em>x</em>(<em>u</em>) + <em>x</em>(<em>v</em>) ≥ 1。从这一角度出发，就得到了下面这个用来寻找最小权重顶点覆盖的 0-1 整数规划：

<a id="b17"></a>

最小化 <math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>(35.12)

<a id="b18"></a>

约束条件为

<a id="b19"></a>

$$
\begin{aligned}x(u)+x(v)&\ge 1&&\text{对每条边 }(u,v)\in E\qquad&\text{(35.13)}\\x(v)&\in\{0,1\}&&\text{对每个 }v\in V\,.\qquad&\text{(35.14)}\end{aligned}
$$

<a id="b20"></a>

在所有权重 <em>w</em>(<em>v</em>) 都等于 1 的特殊情况下，这一表述就是 NP 难的顶点覆盖问题的优化版本。去掉约束 <em>x</em>(<em>v</em>) ∈ {0, 1}，代之以 0 ≤ <em>x</em>(<em>v</em>) ≤ 1，得到如下线性规划

<a id="b21"></a>

$$
\text{最小化}\quad\sum_{v\in V}w(v)\,x(v)\tag{35.15}
$$

<a id="b22"></a>

约束条件为

<a id="b23"></a>

$$
\begin{aligned}x(u)+x(v)&\ge 1&&\text{对每条边 }(u,v)\in E\qquad&\text{(35.16)}\\x(v)&\le 1&&\text{对每个 }v\in V\qquad&\text{(35.17)}\\x(v)&\ge 0&&\text{对每个 }v\in V\,.\qquad&\text{(35.18)}\end{aligned}
$$

<a id="b24"></a>

称这一线性规划为线性规划松弛。式 (35.12)–(35.14) 所给的 0-1 整数规划的任何可行解也是式 (35.15)–(35.18) 所给的线性规划松弛的可行解。因此，线性规划松弛的最优解的值是 0-1 整数规划最优解的值的一个下界，从而也是最小权重顶点覆盖问题的最优权重的一个下界。

<a id="b25"></a>

过程 [APPROX-MIN-WEIGHT-VC](clrs-35-4.md#b28) 从线性规划松弛的一个解出发，用它构造最小权重顶点覆盖问题的一个近似解。具体过程如下。第 1 行将顶点覆盖初始化为空集。第 2 行建立式 (35.15)–(35.18) 中的线性规划松弛，并求解该线性规划。最优解给每个顶点 <em>v</em> 赋予一个相应的值 <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>)，其中 0 ≤ <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) ≤ 1。第 3～5 行利用这个值来选择要加入顶点覆盖 <em>C</em> 的顶点。顶点覆盖 <em>C</em> 包含顶点 <em>v</em> 当且仅当 <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) ≥ 1/2。实际上，该过程将线性规划松弛的解中每个取分数值的变量都“舍入”为 0 或 1，从而得到式 (35.12)–(35.14) 中 0-1 整数规划的一个解。最后，第 6 行返回顶点覆盖 <em>C</em>。

<a id="b26"></a>

> 定理 35.6

<a id="b27"></a>

算法 APPROX-MIN-WEIGHT-VC 是求解最小权重顶点覆盖问题的多项式时间 2 近似算法。

<a id="b28"></a>

```
APPROX-MIN-WEIGHT-VC (G, w)
1  C = Ø
2  compute  x, an optimal solution to the linear-programming relaxation in lines (35.15)–(35.18)
3  for each vertex v ∈ V
4      if x(v) ≥ 1/2
5          C = C ∪ {v}
6  return C
```

<a id="b29"></a>

证明　由于第 2 行的线性规划可以用多项式时间算法求解，且第 3～5 行的 <strong>for</strong> 循环在多项式时间内运行，所以 APPROX-MIN-WEIGHT-VC 是多项式时间算法。

<a id="b30"></a>

还需证明 APPROX-MIN-WEIGHT-VC 是一个 2 近似算法。设 <em>C</em><sup>\*</sup> 是最小权重顶点覆盖问题的一个最优解，<em>z</em><sup>\*</sup> 是式 (35.15)– (35.18) 所给线性规划松弛的最优解的值。由于最优顶点覆盖是线性规划松弛的可行解，<em>z</em><sup>\*</sup> 必为 <em>w</em>(<em>C</em><sup>\*</sup>) 的下界，即

<a id="b31"></a>

$$
z^{*} \le  w(C^{*}).\tag{35.19}
$$

<a id="b32"></a>

接下来，我们断言，第 3～5 行将变量 <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) 的分数值舍入后得到的集合 <em>C</em> 是顶点覆盖，且满足 <em>w</em>(<em>C</em>) ≤ 2<em>z</em><sup>\*</sup>。为看出 <em>C</em> 是顶点覆盖，考虑任意一条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>。由约束 (35.16) 可知 <em>x</em>(<em>u</em>) + <em>x</em>(<em>v</em>) ≥ 1，这意味着 <span style="text-decoration:overline"><em>x</em></span>(<em>u</em>) 和 <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) 中至少有一个不小于 1/2。因此，顶点覆盖至少包含 <em>u</em> 和 <em>v</em> 中的一个，所以每条边都得到覆盖。

<a id="b33"></a>

现在考察该覆盖的权重。有

<a id="b34"></a>

$$
\begin{aligned}z^*&=\sum_{v\in V}w(v)\,\bar{x}(v)\\&\ge\sum_{v\in V:\,\bar{x}(v)\ge\frac{1}{2}}w(v)\,\bar{x}(v)\\&\ge\sum_{v\in V:\,\bar{x}(v)\ge\frac{1}{2}}w(v)\cdot\frac12\\&=\sum_{v\in C}w(v)\cdot\frac12\\&=\frac12\sum_{v\in C}w(v)\\&=\frac12 w(C).\end{aligned}\tag{35.20}
$$

<a id="b35"></a>

联立不等式 (35.19) 和 (35.20) 得到

<a id="b36"></a>

$$
w(C)\le 2z^*\le 2w(C^*),
$$

<a id="b37"></a>

因而 APPROX-MIN-WEIGHT-VC 是一个 2 近似算法。▪

<a id="b38"></a>

### 练习

<a id="b39"></a>

<strong>35.4-1</strong> 证明即使允许一个子句同时包含某个变量及其否定，仍然可以通过以 1/2 的概率将每个变量随机置为 1、以 1/2 的概率置为 0，得到一个随机化 8/7 近似算法。

<a id="b40"></a>

<strong>35.4-2</strong> MAX-CNF 可满足性问题与 MAX-3-CNF 可满足性问题类似，只是不要求每个子句恰含 3 个文字。给出求解 MAX-CNF 可满足性问题的随机化 2 近似算法。

<a id="b41"></a>

<strong>35.4-3</strong> 在 MAX-CUT 问题中，输入是一个无权无向图 <em>G</em> = (<em>V</em>, <em>E</em>)。如[第 21 章](clrs-21.md)那样定义割 (<em>S</em>, <em>V</em> − <em>S</em>)，并把割的权重定义为横跨该割的边数。目标是找出一个权重最大的割。假设对每个顶点 <em>v</em> 都独立地随机做出选择，以 1/2 的概率将它放入 <em>S</em>，以 1/2 的概率将它放入 <em>V</em> −<em>S</em>。证明该算法是随机化 2 近似算法。

<a id="b42"></a>

<strong>35.4-4</strong> 证明式 (35.17) 中的约束是多余的。也就是说，从式 (35.15)– (35.18) 所给的线性规划松弛中去掉这些约束后，所得线性规划的任意最优解 <em>x</em> 都必定对每个 <em>v</em> ∈ <em>V</em> 满足 <em>x</em>(<em>v</em>) ≤ 1。

[答案](clrs-sup-3-s-35-4-4.md#b0) · [手册](clrs-sup-2-s-35-4-4.md#b0)
