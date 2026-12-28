# 24.2 Ford–Fulkerson 方法

原版第 876–897 页 · [English](../en/clrs-24-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 26.2 Ford-Fulkerson方法 · 第 432 页

<a id="b0"></a>

本节介绍求解最大流问题的 Ford-Fulkerson 方法。之所以称它为“方法”而非“算法”，是因为它包括多种运行时间不同的实现。Ford-Fulkerson 方法依赖三个重要概念，即残量网络、增广路径和割。这些概念的用途超出了该方法本身，与许多流算法和流问题都有关。它们是重要的最大流最小割定理（[定理 24.6](clrs-24-2.md#b83)）不可或缺的基础，该定理用流网络的割来刻画最大流的值。本节最后将给出 Ford-Fulkerson 方法的一种具体实现，并分析其运行时间。

<a id="b1"></a>

Ford-Fulkerson 方法通过迭代增加流的值。起初，对所有 <em>u</em>, <em>v</em> ∈ <em>V</em> 都置 <em>f</em> (<em>u</em>, <em>v</em>) = 0，得到一个值为 0 的初始流。每次迭代都在相应的“残量网络”<em>G</em><sub><em>f</em></sub> 中找出一条“增广路径”，借此增加 <em>G</em> 中流的值。<em>G</em><sub><em>f</em></sub> 中增广路径上的各条边指明，为了增加流的值，应当更新 <em>G</em> 中哪些边上的流量。尽管 Ford-Fulkerson 方法的每次迭代都会增加流的值，但我们将看到，<em>G</em> 中任意一条特定边上的流量可能增大，也可能减小。减少某条边上的流量看似有违直觉，却可能使其他边上的流量得以增加，从而让更多的流量从源点到达汇点。过程 FORD-FULKERSON-METHOD 给出的 Ford-Fulkerson 方法反复对流进行增广，直到残量网络中不再有增广路径。最大流最小割定理表明，这一过程终止时得到的就是最大流。

<a id="b2"></a>

```
FORD-FULKERSON-METHOD (G, s, t)
1  initialize flow f to 0
2  while there exists an augmenting path p in the residual network G_{f}
3      augment flow f along p
4  return f
```

<a id="b3"></a>

为了实现和分析 Ford-Fulkerson 方法，还需要引入几个概念。

<a id="b4"></a>

### 残量网络

<a id="b5"></a>

直观地说，给定流网络 <em>G</em> 和流 <em>f</em>，残量网络 <em>G</em><sub><em>f</em></sub> 由一些边构成，这些边的容量表示 <em>G</em> 中各条边上的流量可以怎样变化。流网络中的一条边还能容纳的额外流量等于该边的容量减去该边上已有的流量。如果这个值为正，就将这条边加入 <em>G</em><sub><em>f</em></sub>，其“剩余容量”为 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>)。<em>G</em> 中只有还能容纳更多流量的边才属于 <em>G</em><sub><em>f</em></sub>。对于流量已等于容量的边 (<em>u</em>, <em>v</em>)，有 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = 0，它们不属于 <em>G</em><sub><em>f</em></sub>。

<a id="b6"></a>

你也许会感到意外，残量网络 <em>G</em><sub><em>f</em></sub> 还可能包含 <em>G</em> 中不存在的边。算法在调整流以增加总流量时，可能需要减少某一条边上的流量，以便增加其他地方的流量。为了表示 <em>G</em> 中某条边上正流量 <em>f</em> (<em>u</em>, <em>v</em>) 可能的减少量，残量网络 <em>G</em><sub><em>f</em></sub> 包含一条剩余容量为 <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>) 的边 (<em>v</em>, <em>u</em>)，即一条可以容纳与 (<em>u</em>, <em>v</em>) 方向相反的流量的边，最多可抵消 (<em>u</em>, <em>v</em>) 上的全部流量。残量网络中的这些反向边允许算法将已经沿一条边送出的流量送回。沿一条边送回流量等价于减少该边上的流量，这是许多算法中必需的操作。

<a id="b7"></a>

更形式化地，对于源点为 <em>s</em>、汇点为 <em>t</em> 的流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 及其中的一个流 <em>f</em>，考虑一对顶点 <em>u</em>, <em>v</em> ∈ <em>V</em>。定义剩余容量 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) 如下

<a id="b8"></a>

$$
c_f(u,v)=\begin{cases}c(u,v)-f(u,v)&\text{若 }(u,v)\in E,\\f(v,u)&\text{若 }(v,u)\in E,\\0&\text{其他情况}.\end{cases}\tag{24.2}
$$

<a id="b9"></a>

在流网络中，(<em>u</em>, <em>v</em>) ∈ <em>E</em> 蕴含 (<em>v</em>, <em>u</em>) ∉ <em>E</em>，因此每个有序顶点对都恰好适用式 (24.2) 中的一种情形。

<a id="b10"></a>

以式 (24.2) 为例，如果 <em>c</em>(<em>u</em>, <em>v</em>) = 16 且 <em>f</em> (<em>u</em>, <em>v</em>) = 11，那么在不违反边 (<em>u</em>, <em>v</em>) 的容量约束的前提下，<em>f</em> (<em>u</em>, <em>v</em>) 最多可以增加 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = 5 个单位。反过来，最多可以有 11 个单位的流量从 <em>v</em> 返回 <em>u</em>，因此 <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = 11。

<a id="b11"></a>

给定流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 和流 <em>f</em>，<em>f</em> 在 <em>G</em> 中诱导出的残量网络为 <em>G</em><sub><em>f</em></sub> = (<em>V</em>, <em>E</em><sub><em>f</em></sub>)，其中

<a id="b12"></a>

E<sub>f</sub> = {(u, v) ∈ V × V : c<sub>f</sub>(u, v) &gt; 0}.  (24.3)

<a id="b13"></a>

![Figure 24.4 (a) The flow network G and flow f of Figure 24.1(b). (b) The residual netwo…](../../assets/clrs/i13474.jpg)

<a id="b14"></a>

[图 24.4](clrs-24-2.md#b13) (a) [图 24.1](clrs-24-1.md#b3)(b) 中的流网络 <em>G</em> 和流 <em>f</em>。(b) 残量网络 <em>G</em><sub><em>f</em></sub>，蓝色标出了增广路径 <em>p</em>，其剩余容量为 <em>c</em><sub><em>f</em></sub> (<em>p</em>) = <em>c</em><sub><em>f</em></sub> (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>) = 4。图中未画出剩余容量为 0 的边，如 (<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>)，本节余下部分也沿用这一约定。(c) 沿路径 <em>p</em> 按其剩余容量 4 进行增广后，在 <em>G</em> 中得到的流。对于不承载流量的边，如 (<em>v</em><sub>3</sub>, <em>v</em><sub>2</sub>)，只标出其容量，这也是我们始终遵循的约定。(d) 由 (c) 中的流诱导出的残量网络。

<a id="b15"></a>

也就是说，正如上面所说，残量网络中的每条边（称为残量边）都能容纳大于 0 的流量。[图 24.4](clrs-24-2.md#b13)(a) 再次给出了[图 24.1](clrs-24-1.md#b3)(b) 中的流网络 <em>G</em> 和流 <em>f</em>，[图 24.4](clrs-24-2.md#b13)(b) 给出了相应的残量网络 <em>G</em><sub><em>f</em></sub>。<em>E</em><sub><em>f</em></sub> 中的边要么是 <em>E</em> 中的边，要么是它们的反向边，因此

<a id="b16"></a>

|<em>E</em><sub><em>f</em></sub>| ≤ 2 |<em>E</em>|.

<a id="b17"></a>

注意，残量网络 <em>G</em><sub><em>f</em></sub> 与一个容量由 <em>c</em><sub><em>f</em></sub> 给出的流网络很相似。不过，它可能包含反向平行边，因此不满足流网络的定义。除此之外，残量网络具有与流网络相同的性质。定义残量网络中的流时，只需以残量网络 <em>G</em><sub><em>f</em></sub> 中的容量 <em>c</em><sub><em>f</em></sub> 为准，要求其满足流的定义即可。

<a id="b18"></a>

残量网络中的流指明了如何在原流网络中增加流量。若 <em>f</em> 是 <em>G</em> 中的一个流，<em>f</em>′ 是相应残量网络 <em>G</em><sub><em>f</em></sub> 中的一个流，则定义 <em>f</em> ↑ <em>f</em>′ 表示用 <em>f</em> ′ 对流 <em>f</em> 进行增广所得的结果。它是一个从 <em>V</em> × <em>V</em> 到 ℝ 的函数，定义为

<a id="b19"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)-f'(v,u)&\text{若 }(u,v)\in E,\\0&\text{其他情况}.\end{cases}\tag{24.4}
$$

<a id="b20"></a>

这个定义背后的直观思想源于残量网络的定义。边 (<em>u</em>, <em>v</em>) 上的流量增加了 <em>f</em> ′(<em>u</em>, <em>v</em>)，同时又减少了 <em>f</em> ′(<em>v</em>, <em>u</em>)，因为在残量网络中沿反向边推送流量意味着减少原网络中的流量。在残量网络中沿反向边推送流量也称为抵消。例如，假设从 <em>u</em> 向 <em>v</em> 运送 5 箱冰球，又从 <em>v</em> 向 <em>u</em> 运送 2 箱。从最终结果来看，这等价于从 <em>u</em> 向 <em>v</em> 运送 3 箱，而从 <em>v</em> 向 <em>u</em> 一箱也不运送。这种抵消对于任何最大流算法都至关重要。

<a id="b21"></a>

下面的引理表明，用 <em>G</em><sub><em>f</em></sub> 中的一个流对 <em>G</em> 中的一个流进行增广，可以在 <em>G</em> 中得到一个流值更大的新流。

<a id="b22"></a>

> 引理 24.1

<a id="b23"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个源点为 <em>s</em>、汇点为 <em>t</em> 的流网络，<em>f</em> 是 <em>G</em> 中的一个流。设 <em>G</em><sub><em>f</em></sub> 是 <em>f</em> 在 <em>G</em> 中诱导出的残量网络，<em>f</em> ′ 是 <em>G</em><sub><em>f</em></sub> 中的一个流。那么，式 (24.4) 定义的函数 <em>f</em> ↑ <em>f</em> ′ 是 <em>G</em> 中的一个流，其流值为 |<em>f</em> ↑ <em>f</em> ′| = |<em>f</em> | + |<em>f</em> ′|。

<a id="b24"></a>

证明　首先验证 <em>f</em> ↑ <em>f</em> ′ 在 <em>E</em> 中的每条边上都满足容量约束，并且在 <em>V</em> − {<em>s</em>, <em>t</em>} 中的每个顶点处都满足流量守恒。

<a id="b25"></a>

对于容量约束，首先注意到，如果 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，那么 <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>)。由于 <em>f</em> ′ 是 <em>G</em><sub><em>f</em></sub> 中的一个流，有 <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>)，从而得到 <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>f</em> (<em>u</em>, <em>v</em>)。因此，

<a id="b26"></a>

(<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> ′(<em>v</em>, <em>u</em>)（根据式 (24.4)）<br> ≥ <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>)（因为 <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>f</em> (<em>u</em>, <em>v</em>)）<br> = <em>f</em> ′(<em>u</em>, <em>v</em>) <br> ≥ 0。

<a id="b27"></a>

此外，

<a id="b28"></a>

(<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> ′(<em>v</em>, <em>u</em>)（根据式 (24.4)）≤ <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>)（因为流量非负）≤ <em>f</em> (<em>u</em>, <em>v</em>) + <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>)（容量约束）= <em>f</em> (<em>u</em>, <em>v</em>) + <em>c</em>(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>)（根据 <em>c</em><sub><em>f</em></sub> 的定义）= <em>c</em>(<em>u</em>, <em>v</em>)。

<a id="b29"></a>

为证明流量守恒且 |<em>f</em> ↑ <em>f</em> ′| = |<em>f</em> | + |<em>f</em> ′|，先证明如下断言，即对所有 <em>u</em> ∈ <em>V</em> 都有

<a id="b30"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(u,v)-\sum_{v\in V}(f\uparrow f')(v,u)\\&\qquad=\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)+\sum_{v\in V}f'(u,v)-\sum_{v\in V}f'(v,u).\end{aligned}\tag{24.5}
$$

<a id="b31"></a>

由于 <em>G</em> 中不允许有反向平行边（但 <em>G</em><sub><em>f</em></sub> 中允许），因此对于每个顶点 <em>u</em>，<em>G</em> 中可以有边 (<em>u</em>, <em>v</em>) 或 (<em>v</em>, <em>u</em>)，却不可能两者都有。对于固定顶点 <em>u</em>，定义 <em>V</em><sub><em>l</em></sub>(<em>u</em>) = {<em>v</em> : (<em>u</em>, <em>v</em>) ∈ <em>E</em>} 为 <em>G</em> 中从 <em>u</em> 出发的各条边的终点集合，定义 <em>V</em><sub><em>e</em></sub>(<em>u</em>) = {<em>v</em> : (<em>v</em>, <em>u</em>) ∈ <em>E</em>} 为 <em>G</em> 中进入 <em>u</em> 的各条边的起点集合。有 <em>V</em><sub><em>l</em></sub>(<em>u</em>) ∪ <em>V</em><sub><em>e</em></sub>(<em>u</em>) ⊆ <em>V</em>，并且由于 <em>G</em> 不含反向平行边，故 <em>V</em><sub><em>l</em></sub>(<em>u</em>) ∩ <em>V</em><sub><em>e</em></sub>(<em>u</em>) = ∅。根据式 (24.4) 中流增广的定义，只有当顶点 <em>v</em> 属于 <em>V</em><sub><em>l</em></sub>(<em>u</em>) 时，(<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) 才可能为正，只有当顶点 <em>v</em> 属于 <em>V</em><sub><em>e</em></sub>(<em>u</em>) 时，(<em>f</em> ↑ <em>f</em> ′)(<em>v</em>, <em>u</em>) 才可能为正。从式 (24.5) 左端出发，利用这一事实，再将各项重新排列和分组，得到

<a id="b32"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(u,v)-\sum_{v\in V}(f\uparrow f')(v,u)\\&\quad=\sum_{v\in V_l(u)}(f\uparrow f')(u,v)-\sum_{v\in V_e(u)}(f\uparrow f')(v,u)\\&\quad=\sum_{v\in V_l(u)}(f(u,v)+f'(u,v)-f'(v,u))-\sum_{v\in V_e(u)}(f(v,u)+f'(v,u)-f'(u,v))\\&\quad=\sum_{v\in V_l(u)}f(u,v)+\sum_{v\in V_l(u)}f'(u,v)-\sum_{v\in V_l(u)}f'(v,u)\\&\qquad\qquad-\sum_{v\in V_e(u)}f(v,u)-\sum_{v\in V_e(u)}f'(v,u)+\sum_{v\in V_e(u)}f'(u,v)\\&\quad=\sum_{v\in V_l(u)}f(u,v)-\sum_{v\in V_e(u)}f(v,u)\\&\qquad\qquad+\sum_{v\in V_l(u)}f'(u,v)+\sum_{v\in V_e(u)}f'(u,v)-\sum_{v\in V_l(u)}f'(v,u)-\sum_{v\in V_e(u)}f'(v,u)\\&\quad=\sum_{v\in V_l(u)}f(u,v)-\sum_{v\in V_e(u)}f(v,u)+\sum_{v\in V_l(u)\cup V_e(u)}f'(u,v)-\sum_{v\in V_l(u)\cup V_e(u)}f'(v,u).\end{aligned}\tag{24.6}
$$

<a id="b33"></a>

在式 (24.6) 中，四个求和式的求和范围都可以扩展到 <em>V</em>，因为每个新增项的值均为 0。（[练习 24.2-1](clrs-24-2.md#b136) 要求你形式化地证明这一点。）将四个求和式的求和范围从 <em>V</em> 的子集扩展到整个 <em>V</em>，就证明了式 (24.5) 中的断言。

<a id="b34"></a>

现在可以证明 <em>f</em> ↑ <em>f</em> ′ 满足流量守恒且 |<em>f</em> ↑ <em>f</em>′| = | <em>f</em> | + |<em>f</em> ′| 了。对于后一个性质，在式 (24.5) 中令 <em>u</em> = <em>s</em>，得到

<a id="b35"></a>

$$
\begin{aligned}|f\uparrow f'|&=\sum_{v\in V}(f\uparrow f')(s,v)-\sum_{v\in V}(f\uparrow f')(v,s)\\&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{v\in V}f'(s,v)-\sum_{v\in V}f'(v,s)\\&=|f|+|f'|.\end{aligned}
$$

<a id="b36"></a>

对于流量守恒，注意到对于任意一个既不是 <em>s</em> 也不是 <em>t</em> 的顶点 <em>u</em>，由于 <em>f</em> 和 <em>f</em> ′ 都满足流量守恒，式 (24.5) 的右端为 0，因此 Σ<sub><em>v</em>∈<em>V</em></sub> (<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = Σ<sub><em>v</em>∈<em>V</em></sub> (<em>f</em> ↑ <em>f</em>′)(<em>v</em>, <em>u</em>)。▪

<a id="b37"></a>

### 增广路径

<a id="b38"></a>

给定流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 和流 <em>f</em>，增广路径 <em>p</em> 是残量网络 <em>G</em><sub><em>f</em></sub> 中一条从 <em>s</em> 到 <em>t</em> 的简单路径。根据残量网络的定义，无论 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 中哪条边属于原流网络 <em>G</em>，增广路径的边 (<em>u</em>, <em>v</em>) 上的流量都可以增加至多 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>)，而不违反原网络中相应边的容量约束。

<a id="b39"></a>

[图 24.4](clrs-24-2.md#b13)(b) 中的蓝色路径就是一条增广路径。把图中的残量网络 <em>G</em><sub><em>f</em></sub> 看作流网络，由于这条路径上的最小剩余容量为 <em>c</em><sub><em>f</em></sub> (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>) = 4，因此沿该路径的每条边最多可以增加 4 个单位的流量，而不违反任何容量约束。我们将增广路径 <em>p</em> 上每条边的流量所能同时增加的最大值称为 <em>p</em> 的剩余容量，记为

<a id="b40"></a>

$c_f(p)=\min\{c_f(u,v):(u,v)\ \text{属于}\ p\}\,.$

<a id="b41"></a>

下面的引理使上述论证更精确，[练习 24.2-7](clrs-24-2.md#b142) 要求你证明它。

<a id="b42"></a>

> 引理 24.2

<a id="b43"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个流网络，<em>f</em> 是 <em>G</em> 中的一个流，<em>p</em> 是 <em>G</em><sub><em>f</em></sub> 中的一条增广路径。定义函数 <em>f</em><sub><em>p</em></sub> : <em>V</em> × <em>V</em> → ℝ 如下

<a id="b44"></a>

$$
f_p(u,v)=\begin{cases}c_f(p)&\text{若 }(u,v)\text{ 位于 }p\text{ 上},\\0&\text{其他情况}.\end{cases}\tag{24.7}
$$

<a id="b45"></a>

那么 <em>f</em><sub><em>p</em></sub> 是 <em>G</em><sub><em>f</em></sub> 中的一个流，其流值为 |<em>f</em><sub><em>p</em></sub>| = <em>c</em><sub><em>f</em></sub> (<em>p</em>) &gt; 0。▪

<a id="b46"></a>

下面的推论表明，用 <em>f</em><sub><em>p</em></sub> 对 <em>f</em> 进行增广，会在 <em>G</em> 中得到另一个流，其流值更接近最大值。[图 24.4](clrs-24-2.md#b13)(c) 展示了用[图 24.4](clrs-24-2.md#b13)(b) 中的流 <em>f</em><sub><em>p</em></sub> 对[图 24.4](clrs-24-2.md#b13)(a) 中的流 <em>f</em> 进行增广的结果，[图 24.4](clrs-24-2.md#b13)(d) 展示了相应的残量网络。

<a id="b47"></a>

> 推论 24.3

<a id="b48"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个流网络，<em>f</em> 是 <em>G</em> 中的一个流，<em>p</em> 是 <em>G</em><sub><em>f</em></sub> 中的一条增广路径。令 <em>f</em><sub><em>p</em></sub> 如式 (24.7) 所定义，并假设用 <em>f</em><sub><em>p</em></sub> 对 <em>f</em> 进行增广。那么，函数 <em>f</em> ↑ <em>f</em><sub><em>p</em></sub> 是 <em>G</em> 中的一个流，其流值为 |<em>f</em> ↑ <em>f</em><sub><em>p</em></sub>| = |<em>f</em>| + |<em>f</em><sub><em>p</em></sub>| &gt; |<em>f</em>|。

<a id="b49"></a>

证明　由[引理 24.1](clrs-24-2.md#b22) 和[引理 24.2](clrs-24-2.md#b42) 直接得证。▪

<a id="b50"></a>

### 流网络中的割

<a id="b51"></a>

Ford-Fulkerson 方法反复沿增广路径对流进行增广，直到找到最大流。怎么知道算法终止时确实找到了最大流呢？我们马上要证明的最大流最小割定理告诉我们，一个流是最大流，当且仅当它的残量网络中不含增广路径。不过，要证明这个定理，必须先探讨流网络中割的概念。

<a id="b52"></a>

流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个割 (<em>S</em>, <em>T</em>) 是将 <em>V</em> 划分为 <em>S</em> 和 <em>T</em> = <em>V</em> − <em>S</em>，使得 <em>s</em> ∈ <em>S</em> 且 <em>t</em> ∈ <em>T</em>。（这个定义与[第 21 章](clrs-21.md)讨论最小生成树时所用的“割”的定义相似，区别在于这里划分的是有向图而非无向图，并且要求 <em>s</em> ∈ <em>S</em> 且 <em>t</em> ∈ <em>T</em>。）如果 <em>f</em> 是一个流，那么穿过割 (<em>S</em>, <em>T</em>) 的净流量 <em>f</em>(<em>S</em>, <em>T</em>) 定义为

<a id="b53"></a>

<math displaystyle="true"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(24.8)

<a id="b54"></a>

割 (<em>S</em>, <em>T</em>) 的容量为

<a id="b55"></a>

<math displaystyle="true"><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(24.9)

<a id="b56"></a>

网络的最小割是该网络所有割中容量最小的割。

<a id="b57"></a>

你可能已经注意到，穿过割的流量与割的容量在定义上有所不同。计算流量时，两个方向上穿过割的边都要计入，而计算容量时，只计入从割的源点侧指向汇点侧的边。这种不对称是有意为之，而且非常重要。本节稍后将说明这样做的原因。

<a id="b58"></a>

[图 24.5](clrs-24-2.md#b61) 展示了[图 24.1](clrs-24-1.md#b3)(b) 的流网络中的割 ({<em>s</em>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>}, {<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>, <em>t</em>})。穿过这个割的净流量为

<a id="b59"></a>

<em>f</em> (<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>) + <em>f</em> (<em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>) − <em>f</em> (<em>v</em><sub>3</sub>, <em>v</em><sub>2</sub>) = 12 + 11 − 4<br>= 19,

<a id="b60"></a>

这个割的容量为

<a id="b61"></a>

![Figure 24.5 A cut (S, T) in the flow network of Figure 24.1(b), where S = {s, v1, v2} a…](../../assets/credC3/fig-126.svg)

<a id="b62"></a>

<strong>[图 24.5](clrs-24-2.md#b61)</strong> [图 24.1](clrs-24-1.md#b3)(b) 的流网络中的一个割 (<em>S</em>, <em>T</em>)，其中 <em>S</em> = {<em>s</em>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>}，<em>T</em> = {<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>, <em>t</em>}。<em>S</em> 中的顶点为橙色，<em>T</em> 中的顶点为浅棕色。穿过 (<em>S</em>, <em>T</em>) 的净流量为 <em>f</em> (<em>S</em>, <em>T</em>) = 19，割的容量为 <em>c</em>(<em>S</em>, <em>T</em>) = 26。

<a id="b63"></a>

<em>c</em>(<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>) + <em>c</em>(<em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>) = 12 + 14<br>= 26.

<a id="b64"></a>

下面的引理表明，对于给定的流 <em>f</em>，穿过任意一个割的净流量都相同，且等于流值 |<em>f</em>|。

<a id="b65"></a>

> 引理 24.4

<a id="b66"></a>

设 <em>f</em> 是源点为 <em>s</em>、汇点为 <em>t</em> 的流网络 <em>G</em> 中的一个流，(<em>S</em>, <em>T</em>) 是 <em>G</em> 的任意一个割。那么穿过 (<em>S</em>, <em>T</em>) 的净流量为 <em>f</em> (<em>S</em>, <em>T</em>) =| <em>f</em>|。

<a id="b67"></a>

证明　对于任意顶点 <em>u</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}，将流量守恒条件改写为

<a id="b68"></a>

<math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mn>0</mn><mo lspace="0" rspace="0">.</mo></math>(24.10)

<a id="b69"></a>

根据式 (24.1) 对 |<em>f</em>| 的定义，再加上式 (24.10) 左端（其值为 0）对 <em>S</em> − {<em>s</em>} 中所有顶点求和的结果，得到

<a id="b70"></a>

$$
|f|=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\left(\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)\right).
$$

<a id="b71"></a>

展开右端的求和式并将各项重新分组，得到

<a id="b72"></a>

$$
\begin{aligned}|f|&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\sum_{v\in V}f(u,v)-\sum_{u\in S-\{s\}}\sum_{v\in V}f(v,u)\\&=\sum_{v\in V}\left(f(s,v)+\sum_{u\in S-\{s\}}f(u,v)\right)-\sum_{v\in V}\left(f(v,s)+\sum_{u\in S-\{s\}}f(v,u)\right)\\&=\sum_{v\in V}\sum_{u\in S}f(u,v)-\sum_{v\in V}\sum_{u\in S}f(v,u).\end{aligned}
$$

<a id="b73"></a>

由于 <em>V</em> = <em>S</em> ∪ <em>T</em> 且 <em>S</em> ∩ <em>T</em> = ∅，将每个在 <em>V</em> 上的求和式拆分为分别在 <em>S</em> 和 <em>T</em> 上的求和式，得到

<a id="b74"></a>

$$
\begin{aligned}|f|&=\sum_{v\in S}\sum_{u\in S}f(u,v)+\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&\qquad+\left(\sum_{v\in S}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)\right).\end{aligned}
$$

<a id="b75"></a>

括号内的两个求和式实际上相同，因为对于所有顶点 <em>x</em>, <em>y</em> ∈ <em>S</em>，项 <em>f</em> (<em>x</em>, <em>y</em>) 都在这两个求和式中各出现一次。因此，这两个求和式相互抵消，得到

<a id="b76"></a>

$\begin{aligned}|f|&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\\&=f(S,T).\end{aligned}$ ▪

<a id="b77"></a>

[引理 24.4](clrs-24-2.md#b65) 的一个推论说明了割的容量如何给出流值的界。

<a id="b78"></a>

> 推论 24.5

<a id="b79"></a>

流网络 <em>G</em> 中任意流 <em>f</em> 的流值都以 <em>G</em> 中任意一个割的容量为上界。

<a id="b80"></a>

证明　设 (<em>S</em>, <em>T</em>) 是 <em>G</em> 的任意一个割，<em>f</em> 是任意一个流。根据[引理 24.4](clrs-24-2.md#b65) 和容量约束，有

<a id="b81"></a>

$\begin{aligned}|f|&=f(S,T)\\&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\\&\le\sum_{u\in S}\sum_{v\in T}f(u,v)\\&\le\sum_{u\in S}\sum_{v\in T}c(u,v)\\&=c(S,T).\end{aligned}$ ▪

<a id="b82"></a>

由[推论 24.5](clrs-24-2.md#b78) 可直接得出，网络中最大流的流值以该网络最小割的容量为上界。现在要陈述并证明的最大流最小割定理是一个重要定理，它指出，最大流的流值实际上就等于最小割的容量。

<a id="b83"></a>

> 定理 24.6（最大流最小割定理）

<a id="b84"></a>

如果 <em>f</em> 是源点为 <em>s</em>、汇点为 <em>t</em> 的流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个流，那么以下条件等价。

<a id="b85"></a>

1\. <em>f</em> 是 <em>G</em> 中的一个最大流。

<a id="b86"></a>

2\. 残量网络 <em>G</em><sub><em>f</em></sub> 中不含增广路径。

<a id="b87"></a>

3\. 对 <em>G</em> 的某个割 (<em>S</em>, <em>T</em>)，有 |<em>f</em>| = <em>c</em>(<em>S</em>, <em>T</em>)。

<a id="b88"></a>

证明　(1) ⇒ (2)。用反证法，假设 <em>f</em> 是 <em>G</em> 中的一个最大流，但 <em>G</em><sub><em>f</em></sub> 中存在一条增广路径 <em>p</em>。那么，根据[推论 24.3](clrs-24-2.md#b47)，用 <em>f</em><sub><em>p</em></sub> 对 <em>f</em> 进行增广所得的流是 <em>G</em> 中的一个流，其流值严格大于 |<em>f</em>|，其中 <em>f</em><sub><em>p</em></sub> 由式 (24.7) 给出。这与 <em>f</em> 是最大流的假设相矛盾。

<a id="b89"></a>

(2) ⇒ (3)：假设 <em>G</em><sub><em>f</em></sub> 中没有增广路径，即 <em>G</em><sub><em>f</em></sub> 中没有从 <em>s</em> 到 <em>t</em> 的路径。定义

<a id="b90"></a>

<em>S</em> = {<em>v</em> ∈ <em>V</em>：<em>G</em><sub><em>f</em></sub> 中存在从 <em>s</em> 到 <em>v</em> 的路径}

<a id="b91"></a>

并令 <em>T</em> = <em>V</em> − <em>S</em>。划分 (<em>S</em>, <em>T</em>) 是一个割，因为显然有 <em>s</em> ∈ <em>S</em>，且由于 <em>G</em><sub><em>f</em></sub> 中没有从 <em>s</em> 到 <em>t</em> 的路径，所以 <em>t</em> ∉ <em>S</em>。现在考虑一对顶点 <em>u</em> ∈ <em>S</em> 和 <em>v</em> ∈ <em>T</em>。若 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，则必有 <em>f</em> (<em>u</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>)，否则就有 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>，这将使 <em>v</em> 属于集合 <em>S</em>。若 (<em>v</em>, <em>u</em>) ∈ <em>E</em>，则必有 <em>f</em> (<em>v</em>, <em>u</em>) = 0，否则 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) 就会为正，因而有 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>，这同样会使 <em>v</em> 属于 <em>S</em>。当然，若 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 都不属于 <em>E</em>，则 <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) = 0。于是有

<a id="b92"></a>

$$
\begin{aligned}f(S,T)&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)-\sum_{v\in T}\sum_{u\in S}0\\&=c(S,T).\end{aligned}
$$

<a id="b93"></a>

因此，由[引理 24.4](clrs-24-2.md#b65)，|<em>f</em>| = <em>f</em> (<em>S</em>, <em>T</em>) = <em>c</em>(<em>S</em>, <em>T</em>)。

<a id="b94"></a>

(3) ⇒ (1)：由[推论 24.5](clrs-24-2.md#b78)，对所有割 (<em>S</em>, <em>T</em>) 都有 |<em>f</em>| ≤ <em>c</em>(<em>S</em>, <em>T</em>)。因此，条件 |<em>f</em>| = <em>c</em>(<em>S</em>, <em>T</em>) 意味着 <em>f</em> 是最大流。▪

<a id="b95"></a>

### 基本的 Ford–Fulkerson 算法

<a id="b96"></a>

Ford-Fulkerson 方法每次迭代都找出某条增广路径 <em>p</em>，并利用 <em>p</em> 修改流 <em>f</em>。正如[引理 24.2](clrs-24-2.md#b42) 和[推论 24.3](clrs-24-2.md#b47) 所表明的，用 <em>f</em> ↑ <em>f</em><sub><em>p</em></sub> 替换 <em>f</em> 就会得到一个新流，其值为 |<em>f</em>| + |<em>f</em><sub><em>p</em></sub>|。[FORD-FULKERSON](clrs-24-2.md#b97) 过程通过更新每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的流属性 (<em>u</em>, <em>v</em>).<em>f</em> 来实现这一方法。[<sup>1</sup>](clrs-24-notes.md#b7)它隐含地假设，若 (<em>u</em>, <em>v</em>) ∉ <em>E</em>，则 (<em>u</em>, <em>v</em>).<em>f</em> = 0。该过程还假设流网络给出了各条边的容量 <em>c</em>(<em>u</em>, <em>v</em>)，且若 (<em>u</em>, <em>v</em>) ∉ <em>E</em>，则 <em>c</em>(<em>u</em>, <em>v</em>) = 0。过程按公式 (24.2) 计算剩余容量 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>)。代码中的表达式 <em>c</em><sub><em>f</em></sub> (<em>p</em>) 只是一个临时变量，用来存放路径 <em>p</em> 的剩余容量。

<a id="b97"></a>

```
FORD-FULKERSON (G, s, t)
1  for each edge (u, v) ∈ G.E
2      (u, v).f = 0
3  while there exists a path p from s to t in the residual network G_{f}
4      c_{f} (p) = min {c_{f} (u, v) : (u, v) is in p}
5      for each edge (u, v) in p
6          if (u, v) ∈ G.E
7              (u, v).f = (u, v).f + c_{f} (p)
8          else (v, u).f = (v, u).f − c_{f} (p)
9  return f
```

<a id="b98"></a>

FORD-FULKERSON 过程只是将前面给出的 FORD-FULKERSON-METHOD 伪代码展开。[图 24.6](clrs-24-2.md#b101) 展示了一次示例运行中每次迭代的结果。第 1～2 行将流 <em>f</em> 初始化为 0。第 3～8 行的 <strong>while</strong> 循环反复在 <em>G</em><sub><em>f</em></sub> 中找出一条增广路径 <em>p</em>，并沿 <em>p</em> 将流 <em>f</em> 增广，增广量为剩余容量 <em>c</em><sub><em>f</em></sub> (<em>p</em>)。路径 <em>p</em> 中的每条残量边要么是原网络中的一条边，要么是原网络中某条边的反向边。第 6～8 行针对这两种情况分别更新流，若残量边为原来的边，就增加流量，否则就减去流量。不存在增广路径时，流 <em>f</em> 就是最大流。

<a id="b99"></a>

### Ford–Fulkerson 方法分析

<a id="b100"></a>

FORD-FULKERSON 的运行时间取决于第 3 行选取的增广路径 <em>p</em> 以及找到它的方式。如果边的容量为无理数，就有可能这样选择增广路径，使算法永不终止：随着一次次增广，流的值不断增加，却始终不收敛到最大流的值。好消息是，如果算法用广度优先搜索（见[第 20.2 节](clrs-20-2.md)）寻找增广路径，就能在多项式时间内完成。在证明这一结果之前，我们先对所有容量均为整数且算法任意寻找增广路径的情形给出一个简单的时间界。

<a id="b101"></a>

![Figure 24.6 The execution of the basic Ford-Fulkerson algorithm. (a)–(e) Successive ite…](../../assets/credB1/fig-24-6.svg)

<a id="b102"></a>

<strong>[图 24.6](clrs-24-2.md#b101)</strong> 基本 Ford-Fulkerson 算法的执行过程。（a）～（e）<strong>while</strong> 循环的连续几次迭代。每幅图的左侧是第 3 行中的残量网络 <em>G</em><sub><em>f</em></sub>，蓝色路径是增广路径 <em>p</em>。右侧是用 <em>f</em><sub><em>p</em></sub> 对 <em>f</em> 增广后得到的新流 <em>f</em>。(a) 中的残量网络就是输入流网络 <em>G</em>。（f）最后一次测试 <strong>while</strong> 循环条件时的残量网络。它不含增广路径，因此 (e) 中的流 <em>f</em> 是最大流。找到的最大流的值为 23。

<a id="b103"></a>

![Figure 24.7 (a) A flow network for which FORD-FULKERSON can take Θ(E  f*) time, where](../../assets/credC3/fig-128.svg)

<a id="b104"></a>

[图 24.7](clrs-24-2.md#b103)　（a）在这个流网络上，FORD-FULKERSON 可能需要 Θ(<em>E</em> | <em>f</em><sup>\*</sup>|) 时间，其中 <em>f</em><sup>\*</sup> 是最大流，本例中 |<em>f</em><sup>\*</sup>| = 2,000,000。蓝色路径是剩余容量为 1 的增广路径。（b）增广后得到的残量网络，其中又有一条剩余容量为 1 的增广路径。（c）再次增广后得到的残量网络。

<a id="b105"></a>

在实际应用中，最大流问题的容量往往是整数。若容量为有理数，通过适当的缩放变换就能将它们全部化为整数。若 <em>f</em><sup>\*</sup> 表示变换后网络的一个最大流，那么在 FORD-FULKERSON 的一种直接实现中，第 3～8 行的 <strong>while</strong> 循环至多执行 |<em>f</em><sup>\*</sup>| 次，因为每次迭代都使流的值至少增加 1 个单位。

<a id="b106"></a>

良好的实现应能高效完成 <strong>while</strong> 循环体内的工作。它应采用合适的数据结构表示流网络 <em>G</em> = (<em>V</em>, <em>E</em>)，并用线性时间算法找到一条增广路径。假设实现中维护了与有向图 <em>G</em>′ = (<em>V</em>, <em>E</em>′) 对应的数据结构，其中 <em>E</em>′ = {(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em> 或 (<em>v</em>, <em>u</em>) ∈ <em>E</em>}。网络 <em>G</em> 中的边也是 <em>G</em>′ 中的边，因此在这一数据结构中维护容量和流很直接。给定 <em>G</em> 上的一个流 <em>f</em>，残量网络 <em>G</em><sub><em>f</em></sub> 的边恰好是 <em>G</em>′ 中满足 <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) &gt; 0 的所有边 (<em>u</em>, <em>v</em>)，其中 <em>c</em><sub><em>f</em></sub> 按式 (24.2) 定义。因此，无论用深度优先搜索还是广度优先搜索，在残量网络中寻找一条路径的时间都是 <em>O</em>(<em>V</em> + <em>E</em>′) = <em>O</em>(<em>E</em>)。这样，<strong>while</strong> 循环的每次迭代耗时 <em>O</em>(<em>E</em>)，第 1～2 行的初始化也是如此，所以 FORD-FULKERSON 算法的总运行时间为 <em>O</em>(<em>E</em> |<em>f</em><sup>\*</sup>|)。

<a id="b107"></a>

当容量均为整数且最优流的值 |<em>f</em><sup>\*</sup>| 较小时，Ford-Fulkerson 算法的运行时间表现良好。[图 24.7](clrs-24-2.md#b103)(a) 举例说明，在一个 |<em>f</em><sup>\*</sup>| 很大的简单流网络中可能出现什么情况。该网络的最大流的值为 2,000,000，其中 1,000,000 个单位的流量经过路径 <em>s</em> → <em>u</em> → <em>t</em>，另有 1,000,000 个单位经过路径 <em>s</em> → <em>v</em> → <em>t</em>。若 FORD-FULKERSON 找到的第一条增广路径是[图 24.7](clrs-24-2.md#b103)(a) 中的 <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em>，则第一次迭代后流的值为 1。[图 24.7](clrs-24-2.md#b103)(b) 给出了所得的残量网络。若第二次迭代找到[图 24.7](clrs-24-2.md#b103)(b) 中的增广路径 <em>s</em> → <em>v</em> → <em>u</em> → <em>t</em>，则流的值变为 2。[图 24.7](clrs-24-2.md#b103)(c) 给出了所得的残量网络。若算法继续交替选择增广路径 <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em> 和 <em>s</em> → <em>v</em> → <em>u</em> → <em>t</em>，就要执行总共 2,000,000 次增广，每次都只将流的值增加 1 个单位。

<a id="b108"></a>

### Edmonds–Karp 算法

<a id="b109"></a>

在[图 24.7](clrs-24-2.md#b103) 的例子中，算法从未选取边数最少的增广路径，而它本该这样做。若用广度优先搜索在残量网络中寻找增广路径，算法就能在多项式时间内完成，与最大流的值无关。我们称这样实现的 Ford-Fulkerson 方法为 Edmonds-Karp 算法。

<a id="b110"></a>

现在证明 Edmonds-Karp 算法的运行时间为 <em>O</em>(<em>VE</em><sup>2</sup>)。分析要用到残量网络 <em>G</em><sub><em>f</em></sub> 中到各顶点的距离。记号 <em>δ</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) 表示 <em>G</em><sub><em>f</em></sub> 中从 <em>u</em> 到 <em>v</em> 的最短路径距离，其中每条边的距离为一个单位。

<a id="b111"></a>

> 引理 24.7

<a id="b112"></a>

若在源点为 <em>s</em>、汇点为 <em>t</em> 的流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 Edmonds-Karp 算法，则对所有顶点 <em>v</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}，残量网络 <em>G</em><sub><em>f</em></sub> 中的最短路径距离 <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) 都随流的一次次增广而单调递增。

<a id="b113"></a>

证明　我们假设某次流的增广使从 <em>s</em> 到某个顶点 <em>v</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>} 的最短路径距离减小，然后导出矛盾。设 <em>f</em> 是某次使最短路径距离减小的增广之前的流，<em>f</em>′ 是此次增广之后的流。在此次增广使其距离减小的所有顶点中，令 <em>v</em> 为 <em>δ</em><sub><em>f′</em></sub> (<em>s</em>, <em>v</em>) 最小的一个，因此 <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>)。设 <em>p</em> = <em>s</em> ⇝ <em>u</em> → <em>v</em> 为 <em>G</em><sub><em>f</em></sub>′ 中从 <em>s</em> 到 <em>v</em> 的一条最短路径，于是 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>′ 且

<a id="b114"></a>

δ<sub>f′</sub>(s, u) = δ<sub>f′</sub>(s, v) − 1.  (24.11)

<a id="b115"></a>

由选取 <em>v</em> 的方式可知，从源点 <em>s</em> 到顶点 <em>u</em> 的距离没有减小，即

<a id="b116"></a>

δ<sub>f′</sub>(s, u) ≥ δ<sub>f</sub>(s, u).  (24.12)

<a id="b117"></a>

我们断言 (<em>u</em>, <em>v</em>) ∉ <em>E</em><sub><em>f</em></sub>。为什么？若 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>，则还有

<a id="b118"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) ≤ <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 1（由[引理 22.10](clrs-22-5.md#b3)，即三角不等式）<br> ≤ <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>u</em>) + 1（由不等式 (24.12)）<br> = <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>v</em>)（由式 (24.11)），

<a id="b119"></a>

这与假设 <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) 矛盾。

<a id="b120"></a>

怎么会既有 (<em>u</em>, <em>v</em>) ∉ <em>E</em><sub><em>f</em></sub> 又有 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em>′</sub> 呢？这次增广一定增加了从 <em>v</em> 到 <em>u</em> 的流量，因此边 (<em>v</em>, <em>u</em>) 一定位于增广路径上。这条增广路径是 <em>G</em><sub><em>f</em></sub> 中从 <em>s</em> 到 <em>t</em> 的一条最短路径。由于最短路径的任意子路径本身也是最短路径，该增广路径就包含 <em>G</em><sub><em>f</em></sub> 中从 <em>s</em> 到 <em>u</em> 且以 (<em>v</em>, <em>u</em>) 为最后一条边的一条最短路径。因此，

<a id="b121"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) = <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) − 1 <br> ≤ <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) − 1（由不等式 (24.12)）<br> = <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) − 2（由式 (24.11)），

<a id="b122"></a>

由此可得 <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &gt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>)，与假设 <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) 矛盾。因此，存在这样的顶点 <em>v</em> 这一假设不成立。▪

<a id="b123"></a>

下一个定理给出 Edmonds-Karp 算法迭代次数的界。

<a id="b124"></a>

> 定理 24.8

<a id="b125"></a>

若在源点为 <em>s</em>、汇点为 <em>t</em> 的流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 Edmonds-Karp 算法，则该算法执行流增广的总次数为 <em>O</em>(<em>VE</em>)。

<a id="b126"></a>

证明　若增广路径 <em>p</em> 的剩余容量等于边 (<em>u</em>, <em>v</em>) 的剩余容量，即 <em>c</em><sub><em>f</em></sub> (<em>p</em>) = <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>)，则称残量网络 <em>G</em><sub><em>f</em></sub> 中的边 (<em>u</em>, <em>v</em>) 是增广路径 <em>p</em> 上的关键边。沿一条增广路径对流进行增广后，该路径上的所有关键边都会从残量网络中消失。此外，任意一条增广路径上都必定至少有一条关键边。我们将证明，|<em>E</em>| 条边中的每一条至多成为关键边 |<em>V</em>|/2 次。

<a id="b127"></a>

设 <em>u</em> 和 <em>v</em> 是 <em>V</em> 中由 <em>E</em> 中的一条边连接的两个顶点。由于增广路径都是最短路径，当 (<em>u</em>, <em>v</em>) 第一次成为关键边时，有

<a id="b128"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) = <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 1.

<a id="b129"></a>

流一经增广，边 (<em>u</em>, <em>v</em>) 就从残量网络中消失。只有在从 <em>u</em> 到 <em>v</em> 的流量减小之后，它才可能重新出现在另一条增广路径上，而流量减小又只有在 (<em>v</em>, <em>u</em>) 出现在一条增广路径上时才会发生。设此时 <em>G</em> 中的流为 <em>f</em> ′，则有

<a id="b130"></a>

<em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) = <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) + 1.

<a id="b131"></a>

由[引理 24.7](clrs-24-2.md#b111) 可知 <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) ≤ <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>)，因此有

<a id="b132"></a>

<em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) = <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) + 1<br>≥ <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) + 1<br>= <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 2.

<a id="b133"></a>

所以，从 (<em>u</em>, <em>v</em>) 成为关键边到它下一次成为关键边，从源点到 <em>u</em> 的距离至少增加了 2。起初，从源点到 <em>u</em> 的距离至少为 0。由于边 (<em>u</em>, <em>v</em>) 在一条增广路径上，而增广路径终止于 <em>t</em>，因此 <em>u</em> 不可能是 <em>t</em>。于是，在任何存在从 <em>s</em> 到 <em>u</em> 的路径的残量网络中，最短的这种路径至多含有 |<em>V</em>| − 2 条边。因此，在 (<em>u</em>, <em>v</em>) 第一次成为关键边之后，它至多还能成为关键边 (|<em>V</em>| − 2)/2 = |<em>V</em>|/2 − 1 次，合计至多 |<em>V</em>|/2 次。由于残量网络中可能有边连接的顶点对共有 <em>O</em>(<em>E</em>) 对，Edmonds-Karp 算法在整个执行过程中关键边出现的总次数为 <em>O</em>(<em>VE</em>)。每条增广路径至少有一条关键边，故定理得证。▪

<a id="b134"></a>

采用广度优先搜索寻找增广路径时，FORD-FULKERSON 的每次迭代需要 <em>O</em>(<em>E</em>) 时间，因此 Edmonds-Karp 算法的总运行时间为 <em>O</em>(<em>VE</em><sup>2</sup>)。

<a id="b135"></a>

### 练习

<a id="b136"></a>

<strong>24.2-1</strong> 证明式 (24.6) 中的求和式与式 (24.5) 右端的求和式相等。

[答案](clrs-sup-3-s-24-2-1.md#b0) · [手册](clrs-sup-2-s-24-2-1.md#b0)

<a id="b137"></a>

<strong>24.2-2</strong> 在[图 24.1](clrs-24-1.md#b3)(b) 中，穿过割 ({<em>s</em>, <em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>}, {<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>, <em>t</em>}) 的净流量是多少？该割的容量是多少？

[答案](clrs-sup-3-s-24-2-2.md#b0) · [手册](clrs-sup-2-s-24-2-2.md#b0)

<a id="b138"></a>

<strong>24.2-3</strong> 演示在[图 24.1](clrs-24-1.md#b3)(a) 的流网络上执行 Edmonds-Karp 算法的过程。

<a id="b139"></a>

<strong>24.2-4</strong> 在[图 24.6](clrs-24-2.md#b101) 的例子中，与所示最大流对应的最小割是什么？例子中的哪条增广路径抵消了原有的流量？

[答案](clrs-sup-3-s-24-2-4.md#b0) · [手册](clrs-sup-2-s-24-2-4.md#b0)

<a id="b140"></a>

<strong>24.2-5</strong> [第 24.1 节](clrs-24-1.md)中将多源多汇流网络转换成单源单汇网络的构造方法添加了容量为无穷大的边。证明，若原来的多源多汇网络中所有边的容量均有限，则所得网络中任意流的值都有限。

<a id="b141"></a>

<strong>24.2-6</strong> 假设在一个多源多汇流网络中，每个源点 <em>s</em><sub><em>i</em></sub> 恰好产生 <em>p</em><sub><em>i</em></sub> 单位的流量，即 Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em> (<em>s</em><sub><em>i</em></sub>, <em>v</em>) = <em>p</em><sub><em>i</em></sub>。还假设每个汇点 <em>t</em><sub><em>j</em></sub> 恰好消耗 <em>q</em><sub><em>j</em></sub> 单位的流量，即 Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em> (<em>v</em>, <em>t</em><sub><em>j</em></sub>) = <em>q</em><sub><em>j</em></sub>，其中 Σ<sub><em>i</em></sub> <em>p</em><sub><em>i</em></sub> = Σ<sub><em>j</em></sub> <em>q</em><sub><em>j</em></sub>。说明如何把求满足这些附加约束的流 <em>f</em> 的问题转化为求单源单汇流网络的最大流问题。

[答案](clrs-sup-3-s-24-2-6.md#b0) · [手册](clrs-sup-2-s-24-2-6.md#b0)

<a id="b142"></a>

<strong>24.2-7</strong> 证明[引理 24.2](clrs-24-2.md#b42)。

[答案](clrs-sup-3-s-24-2-7.md#b0) · [手册](clrs-sup-2-s-24-2-7.md#b0)

<a id="b143"></a>

<strong>24.2-8</strong> 假设重新定义残量网络，不允许存在进入 <em>s</em> 的边。说明过程 FORD-FULKERSON 仍能正确地算出最大流。

[答案](clrs-sup-3-s-24-2-8.md#b0) · [手册](clrs-sup-2-s-24-2-8.md#b0)

<a id="b144"></a>

<strong>24.2-9</strong> 假设 <em>f</em> 和 <em>f</em> ′ 都是同一个流网络中的流。增广后的流 <em>f</em> ↑ <em>f</em> ′ 是否满足流量守恒性质？是否满足容量约束？

[答案](clrs-sup-3-s-24-2-9.md#b0) · [手册](clrs-sup-2-s-24-2-9.md#b0)

<a id="b145"></a>

<strong>24.2-10</strong> 说明如何通过一个至多包含 |<em>E</em> | 条增广路径的序列，在流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 中求得一个最大流。（提示：先求出最大流，再确定这些路径。）

[答案](clrs-sup-3-s-24-2-10.md#b0) · [手册](clrs-sup-2-s-24-2-10.md#b0)

<a id="b146"></a>

<strong>24.2-11</strong> 无向图的边连通度是使图不连通所必须删除的最少边数 <em>k</em>。例如，树的边连通度为 1，顶点依次首尾相连构成的环的边连通度为 2。说明如何在至多 |<em>V</em> | 个流网络上运行最大流算法，确定无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的边连通度，其中每个流网络有 <em>O</em>(<em>V</em> + <em>E</em>) 个顶点和 <em>O</em>(<em>E</em>) 条边。

[答案](clrs-sup-3-s-24-2-11.md#b0) · [手册](clrs-sup-2-s-24-2-11.md#b0)

<a id="b147"></a>

<strong>24.2-12</strong> 给定一个流网络 <em>G</em>，<em>G</em> 中存在进入源点 <em>s</em> 的边。设 <em>f</em> 为 <em>G</em> 中满足 |<em>f</em>| ≥ 0 的一个流，且进入源点的某条边 (<em>v</em>, <em>s</em>) 满足 <em>f</em> (<em>v</em>, <em>s</em>) = 1。证明，必定存在另一个流 <em>f</em> ′，满足 <em>f</em> ′(<em>v</em>, <em>s</em>) = 0 且 |<em>f</em>| = |<em>f</em>′ |。假设所有边的容量均为整数，给出一个运行时间为 <em>O</em>(<em>E</em>) 的算法，在给定 <em>f</em> 时计算 <em>f</em>′。

[答案](clrs-sup-3-s-24-2-12.md#b0) · [手册](clrs-sup-2-s-24-2-12.md#b0)

<a id="b148"></a>

<strong>24.2-13</strong> 假设你想在容量为整数的流网络 <em>G</em> 的所有最小割中，找出一个包含边数最少的最小割。说明如何修改 <em>G</em> 中的容量，构造一个新的流网络 <em>G</em>′，使得 <em>G</em>′ 中的任一最小割都是 <em>G</em> 中包含边数最少的最小割。

[答案](clrs-sup-3-s-24-2-13.md#b0) · [手册](clrs-sup-2-s-24-2-13.md#b0)
