# 思考题

原版第 958–961 页 · [English](../en/clrs-25-problems.md) · [目录](../目录.md)

<a id="b0"></a>

25-1 正则二分图中的完美匹配

[答案](clrs-sup-3-s-25-1.md#b0) · [手册](clrs-sup-2-s-25-1.md#b0)

<a id="b1"></a>

a. [思考题 20-3](clrs-20-problems.md#b20) 讨论了有向图中的欧拉回路。证明无向连通图 <em>G</em> = (<em>V</em>, <em>E</em>) 存在欧拉回路（即恰好经过每条边一次、但可以多次访问同一个顶点的回路），当且仅当 <em>V</em> 中每个顶点的度都为偶数。

<a id="b2"></a>

b. 假设 <em>G</em> 是无向连通图，且 <em>V</em> 中每个顶点的度都为偶数，仿照[思考题 20-3](clrs-20-problems.md#b20)(b)，给出一个运行时间为 <em>O</em>(<em>E</em>) 的算法，找出 <em>G</em> 的一条欧拉回路。

<a id="b3"></a>

c. [练习 25.1-6](clrs-25-1.md#b82) 指出，若 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个 <em>d</em> 正则二分图，则它包含 <em>d</em> 个互不相交的完美匹配。假设 <em>d</em> 恰为 2 的幂。给出一个算法，在 Θ(<em>E</em> lg <em>d</em>) 时间内找出 <em>d</em> 正则二分图中的全部 <em>d</em> 个互不相交的完美匹配。

<a id="b4"></a>

25-2 将匈牙利算法的运行时间降至 O(<em>n</em><sup><strong>3</strong></sup>)

[答案](clrs-sup-3-s-25-2.md#b0) · [手册](clrs-sup-2-s-25-2.md#b0)

<a id="b5"></a>

在本题中，你将说明如何把 FIND-AUGMENTING-PATH 过程的运行时间从 <em>O</em>(<em>n</em><sup>3</sup>) 降至 <em>O</em>(<em>n</em><sup>2</sup>)，从而把匈牙利算法的运行时间从 <em>O</em>(<em>n</em><sup>4</sup>) 降至 <em>O</em>(<em>n</em><sup>3</sup>)。[练习 25.3-5](clrs-25-3.md#b99) 表明，HUNGARIAN 的第 6 行和 FIND-AUGMENTING-PATH 的第 15 行都可以省去。现在你将说明如何把 FIND-AUGMENTING-PATH 的第 10 行每次执行的时间降至 <em>O</em>(<em>n</em>)。

<a id="b6"></a>

对每个顶点 <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>，定义一个新属性 <em>r</em>.<em>σ</em>，其中

<a id="b7"></a>

<em>r.σ</em> = min {<em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> − <em>w</em>(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>}.

<a id="b8"></a>

也就是说，<em>r</em>.<em>σ</em> 表示在有向相等子图 <em>G</em><sub><em>m,h</em></sub> 中，<em>r</em> 距离与某个顶点 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 相邻还有多远。起初，在将任何顶点放入 <em>F</em><sub><em>L</em></sub> 之前，对所有 <em>r</em> ∈ <em>R</em>，将 <em>r</em>.<em>σ</em> 设为 ∞。

<a id="b9"></a>

a. 说明如何根据 <em>σ</em> 属性在 <em>O</em>(<em>n</em>) 时间内计算出第 10 行的 <em>δ</em>。

<a id="b10"></a>

b. 说明在算出 <em>δ</em> 后，如何在 <em>O</em>(<em>n</em>) 时间内更新所有 <em>σ</em> 属性。

<a id="b11"></a>

c. 证明在每次调用 FIND-AUGMENTING-PATH 期间，随 <em>F</em><sub><em>L</em></sub> 的变化而更新所有 <em>σ</em> 属性总共需要 <em>O</em>(<em>n</em><sup>2</sup>) 时间。

<a id="b12"></a>

d. 由此得出，HUNGARIAN 过程可实现为在 <em>O</em>(<em>n</em><sup>3</sup>) 时间内完成。

<a id="b13"></a>

25-3 其他匹配问题

[答案](clrs-sup-3-s-25-3.md#b0) · [手册](clrs-sup-2-s-25-3.md#b0)

<a id="b14"></a>

匈牙利算法在完全二分图中寻找最大权重完美匹配。通过修改输入图、运行匈牙利算法，并在必要时修改输出，也可以用匈牙利算法求解其他图中的问题。说明如何用这种方式求解以下匹配问题。

<a id="b15"></a>

a. 给出一个算法，在不一定是完全二分图且所有边权都为正的带权二分图中找出一个最大权匹配。

<a id="b16"></a>

b. 重做 (a)，但允许边权为 0 或负数。

<a id="b17"></a>

c. 在不一定是二分图的有向图中，环覆盖是由边互不相交的有向环组成的集合，使每个顶点至多位于一个环上。给定非负边权 <em>w</em>(<em>u</em>, <em>v</em>)，设 <em>C</em> 是一个环覆盖中的边集，定义 <em>w</em>(<em>C</em>) = ∑<sub>(<em>u,v</em>)∈<em>C</em></sub> <em>w</em>(<em>u, v</em>) 为该环覆盖的权重。给出一个求最大权环覆盖的算法。

<a id="b18"></a>

25-4 分数匹配

<a id="b19"></a>

还可以定义分数匹配。给定图 <em>G</em> = (<em>V</em>, <em>E</em>)，定义分数匹配 <em>x</em> 为一个函数 <em>x</em> : <em>E</em> → \[0, 1\]（取值为 0 到 1 之间的实数，含两个端点），使得对于每个顶点 <em>u</em> ∈ <em>V</em> 都有 ∑<sub>(<em>u,v</em>)∈<em>E</em></sub> <em>x</em>(<em>u, v</em>) ≤ 1。分数匹配的值为 ∑<sub>(<em>u, v</em>)∈<em>E</em></sub> <em>x</em>(<em>u, v</em>)。分数匹配与匹配的定义相同，只是匹配还多一个约束，即对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都要求 <em>x</em>(<em>u</em>, <em>v</em>) ∈ {0, 1}。对于给定的图，用 <em>M</em><sup>\*</sup> 表示一个最大匹配，用 <em>x</em><sup>\*</sup> 表示一个值最大的分数匹配。

<a id="b20"></a>

a. 论证对于任意二分图，必有 $\sum_{(u,v)\in E}x^*(u,v)\ge |M^*|$。

<a id="b21"></a>

b. 证明对于任意二分图，必有 $\sum_{(u,v)\in E}x^*(e)\le |M^*|$。（提示　给出一种将值为整数的分数匹配转换为匹配的算法。）由此得出，二分图中分数匹配的最大值等于最大基数匹配的大小。

> 校注　原文第 b 问用 (u, v) 对边求和，被加项却写作 x\*(e)。按题目前文，e 就是求和中的边 (u, v)。

<a id="b22"></a>

c. 可以用同样的方式定义带权图中的分数匹配，此时匹配的值为 ∑<sub>(<em>u, v</em>)∈<em>E</em></sub> <em>w</em>(<em>u, v</em>) <em>x</em>(<em>u, v</em>)。推广前面各小题的结果，证明在带权二分图中，带权分数匹配的最大值等于最大权匹配的值。

<a id="b23"></a>

d. 在一般图中，类似的结论未必成立。举出一个较小的非二分图的例子，使其中值最大的分数匹配并非最大匹配。

<a id="b24"></a>

25-5 计算顶点标号

<a id="b25"></a>

给定一个完全二分图 <em>G</em> = (<em>V</em>, <em>E</em>)，每条边 (<em>l</em>, <em>r</em>) ∈ <em>E</em> 的权重为 <em>w</em>(<em>l</em>, <em>r</em>)。还给定了 <em>G</em> 的一个最大权完美匹配 <em>M</em><sup>\*</sup>。你希望求出一个可行顶点标号 <em>h</em>，使得 <em>M</em><sup>\*</sup> 是相等子图 <em>G</em><sub><em>h</em></sub> 中的一个完美匹配。也就是说，你要计算一个顶点标号 <em>h</em>，使得

<a id="b26"></a>

$\begin{aligned}l.h+r.h&\ge w(l,r)&&\text{对所有 }l\in L\ \text{和}\ r\in R,\qquad&\text{(25.6)}\\l.h+r.h&=w(l,r)&&\text{对所有 }(l,r)\in M^*\,.\qquad&\text{(25.7)}\end{aligned}$

<a id="b27"></a>

（条件 (25.6) 对所有边都成立，而更强的条件 (25.7) 对 <em>M</em><sup>\*</sup> 中的所有边都成立。）给出一个计算可行顶点标号 <em>h</em> 的算法，并证明其正确性。（提示　利用条件 (25.6)、(25.7) 与[第 22 章](clrs-22.md)证明的某些最短路径性质之间的相似之处，特别是三角不等式（[引理 22.10](clrs-22-5.md#b3)）和收敛性质（[引理 22.14](clrs-22-5.md#b24)）。）
