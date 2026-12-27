# 24.1 流网络

原版第 870–876 页 · [English](../en/clrs-24-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 26.1 流网络](../../references/clrs.pdf#page=428)

<a id="b0"></a>

本节从图论的角度给出流网络的定义，讨论其性质，并精确定义最大流问题。此外还将引入一些有用的记号。

<a id="b1"></a>

### 流网络与流

<a id="b2"></a>

流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图，其中每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有非负容量 <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0。我们进一步要求，如果 <em>E</em> 中有一条边 (<em>u</em>, <em>v</em>)，就不能有反向的边 (<em>v</em>, <em>u</em>)。（稍后将看到如何绕过这一限制。）为方便起见，若 (<em>u</em>, <em>v</em>) ∉ <em>E</em>，就定义 <em>c</em>(<em>u</em>, <em>v</em>) = 0，并且不允许自环。每个流网络都有两个指定的顶点，即源点 <em>s</em> 和汇点 <em>t</em>。为了方便，我们假设每个顶点都位于从源点到汇点的某条路径上。也就是说，对于每个顶点 <em>v</em> ∈ <em>V</em>，流网络中都存在一条路径 <em>s</em> ⇝ <em>v</em> ⇝ <em>t</em>。由于除 <em>s</em> 外的每个顶点都至少有一条入边，故有 |<em>E</em>| ≥ |<em>V</em> | − 1。[图 24.1](clrs-24-1.md#b3) 给出了一个流网络的例子。

<a id="b3"></a>

![Figure 24.1 (a) A flow network G = (V, E) for the Lucky Puck Company’s trucking problem…](../../assets/clrs/i13441.jpg)

<a id="b4"></a>

[图 24.1](clrs-24-1.md#b3)　(a) 幸运冰球公司卡车运输问题的流网络 <em>G</em> = (<em>V</em>, <em>E</em>)。温哥华的工厂是源点 <em>s</em>，温尼伯的仓库是汇点 <em>t</em>。公司经由一些中转城市运送冰球，但每天从城市 <em>u</em> 到城市 <em>v</em> 最多只能运送 <em>c</em>(<em>u</em>, <em>v</em>) 箱。每条边上都标有其容量。(b) <em>G</em> 中的一个流 <em>f</em>，其值为 |<em>f</em> | = 19。每条边 (<em>u</em>, <em>v</em>) 上都标有 <em>f</em> (<em>u</em>, <em>v</em>)/<em>c</em>(<em>u</em>, <em>v</em>)。斜线仅用于分隔流量和容量，不表示除法。

<a id="b5"></a>

现在可以更形式化地定义流了。设 <em>G</em> = (<em>V</em>, <em>E</em>) 为容量函数是 <em>c</em> 的流网络，<em>s</em> 为网络的源点，<em>t</em> 为汇点。<em>G</em> 中的流是满足以下两条性质的实值函数 <em>f</em> : <em>V</em> × <em>V</em> → ℝ。

<a id="b6"></a>

容量约束　对所有 <em>u</em>, <em>v</em> ∈ <em>V</em>，要求

<a id="b7"></a>

0 ≤ <em>f</em>(<em>u</em>, <em>v</em>) ≤ <em>c</em>(<em>u</em>, <em>v</em>).

<a id="b8"></a>

从一个顶点到另一个顶点的流量必须非负，并且不得超过给定的容量。

<a id="b9"></a>

流量守恒　对所有 <em>u</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}，要求

<a id="b10"></a>

$$
\sum_{v\in V}f(v,u)=\sum_{v\in V}f(u,v).
$$

<a id="b11"></a>

对于源点和汇点以外的任一顶点，流入该顶点的总流量必须等于流出该顶点的总流量。通俗地说，就是“流入量等于流出量”。

<a id="b12"></a>

当 (<em>u</em>, <em>v</em>) ∉ <em>E</em> 时，不可能有从 <em>u</em> 到 <em>v</em> 的流量，因而 <em>f</em> (<em>u</em>, <em>v</em>) = 0。

<a id="b13"></a>

我们称非负量 <em>f</em> (<em>u</em>, <em>v</em>) 为从顶点 <em>u</em> 到顶点 <em>v</em> 的流量。流 <em>f</em> 的值 |<em>f</em>| 定义为

<a id="b14"></a>

<math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">|</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>s</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(24.1)

<a id="b15"></a>

即流出源点的总流量减去流入源点的流量。（这里，记号 |·| 表示流的值，而非绝对值或基数。）通常，流网络没有进入源点的边，因而由和式 Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em>(<em>v</em>, <em>s</em>) 给出的流入源点的流量为 0。不过，我们仍将它计入，因为本章稍后介绍残量网络时，流入源点的流量可能为正。在最大流问题中，输入是一个以 <em>s</em> 为源点、<em>t</em> 为汇点的流网络 <em>G</em>，目标是找出一个值最大的流。

<a id="b16"></a>

### 流的示例

<a id="b17"></a>

可以用流网络为[图 24.1](clrs-24-1.md#b3)(a) 所示的卡车运输问题建模。Lucky Puck 公司在温哥华有一家生产冰球的工厂（源点 <em>s</em>），在温尼伯有一座储存冰球的仓库（汇点 <em>t</em>）。Lucky Puck 向另一家公司租用卡车上的货位，将冰球从工厂运到仓库。由于卡车按指定的路线（边）往来于各城市（顶点）之间，且运力有限，因此在[图 24.1](clrs-24-1.md#b3)(a) 中的每对城市 <em>u</em> 和 <em>v</em> 之间，Lucky Puck 每天至多能运输 <em>c</em>(<em>u</em>, <em>v</em>) 箱冰球。Lucky Puck 无法控制这些路线和运力，因此不能改变[图 24.1](clrs-24-1.md#b3)(a) 所示的流网络。公司需要确定每天能运输的最大箱数 <em>p</em>，然后按此数量生产，因为生产超出仓库收货运输能力的冰球没有意义。Lucky Puck 并不关心某个冰球从工厂运到仓库需要多长时间，只关心每天有 <em>p</em> 箱冰球运出工厂，同时有 <em>p</em> 箱冰球运抵仓库。

<a id="b18"></a>

![Figure 24.2 Converting a network with antiparallel edges to an equivalent one with no](../../assets/clrs/i13452.jpg)

<a id="b19"></a>

<strong>[图 24.2](clrs-24-1.md#b18)</strong> 将含反向平行边的网络转换为不含反向平行边的等价网络。(a) 同时包含边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) 和 (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>) 的流网络。(b) 不含反向平行边的等价网络。添加了一个新顶点 <em>v</em>′，并将边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) 替换为两条边 (<em>v</em><sub>1</sub>, <em>v</em>′) 和 (<em>v</em>′, <em>v</em><sub>2</sub>)，它们的容量都与 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) 相同。

<a id="b20"></a>

这个网络中的流可以模拟货物运输中的“流动”，因为每天从一个城市运到另一个城市的货箱数受到容量约束。此外，模型必须满足流量守恒，因为在稳定状态下，冰球运进一个中转城市的速率必须等于运出的速率，否则货箱就会在中转城市积压。

<a id="b21"></a>

### 用反向平行边为问题建模

<a id="b22"></a>

假设运输公司愿意将从埃德蒙顿开往卡尔加里的卡车上可装 10 箱货物的货位租给 Lucky Puck。将这一选择加入例子中，构成[图 24.2](clrs-24-1.md#b18)(a) 所示的网络，似乎很自然。然而，这个网络有一个问题，它违反了原先的假设，即若边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) ∈ <em>E</em>，则 (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>) ∉ <em>E</em>。我们称两条边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) 和 (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>) 为反向平行边。因此，为了给有反向平行边的流问题建模，必须将网络转换为不含反向平行边的等价网络。[图 24.2](clrs-24-1.md#b18)(b) 展示了这个等价网络。转换网络时，选取两条反向平行边中的一条，在本例中是 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>)，然后将它拆开。具体做法是添加新顶点 <em>v</em>′，用两条边 (<em>v</em><sub>1</sub>, <em>v</em>′) 和 (<em>v</em>′, <em>v</em><sub>2</sub>) 替换边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>)，并将两条新边的容量都设为原边的容量。所得网络满足这样一条性质，若一条边属于网络，则其反向边不属于网络。正如[练习 24.1-1](clrs-24-1.md#b29) 要求你证明的那样，所得网络与原网络等价。

<a id="b23"></a>

![Figure 24.3 Converting a multiple-source, multiple-sink maximum-flow problem into a pro…](../../assets/credA/i13457.svg)

<a id="b24"></a>

<strong>[图 24.3](clrs-24-1.md#b23)</strong> 将多源点、多汇点最大流问题转换为单源点、单汇点问题。(a) 一个有三个源点 <em>S</em> = {<em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>, <em>s</em><sub>3</sub>} 和两个汇点 <em>T</em> = {<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>} 的流网络。(b) 一个等价的单源点、单汇点流网络。添加一个超级源点 <em>s</em>，并从 <em>s</em> 向原来的每个源点添加一条容量为无穷大的边。再添加一个超级汇点 <em>t</em>，并从原来的每个汇点向 <em>t</em> 添加一条容量为无穷大的边。

<a id="b25"></a>

### 多源点、多汇点网络

<a id="b26"></a>

最大流问题可能有多个源点和多个汇点，而不只是各有一个。例如，如[图 24.3](clrs-24-1.md#b23)(a) 所示，Lucky Puck 公司实际上可能有 <em>m</em> 家工厂 {<em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>, …, <em>s</em><sub><em>m</em></sub>} 和 <em>n</em> 座仓库 {<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>, …, <em>t</em><sub><em>n</em></sub>}。幸运的是，这个问题并不比普通最大流问题更难。

<a id="b27"></a>

在多源点、多汇点网络中确定最大流的问题可以归约为普通最大流问题。[图 24.3](clrs-24-1.md#b23)(b) 展示了如何将图 (a) 中的网络转换为只有一个源点和一个汇点的普通流网络。添加一个超级源点 <em>s</em>，并对每个 <em>i</em> = 1, 2，…，<em>m</em> 添加一条容量为 <em>c</em>(<em>s</em>, <em>s</em><sub><em>i</em></sub>) = ∞ 的有向边 (<em>s</em>, <em>s</em><sub><em>i</em></sub>)。类似地，创建一个新的超级汇点 <em>t</em>，并对每个 <em>i</em> = 1, 2，…，<em>n</em> 添加一条容量为 <em>c</em>(<em>t</em><sub><em>i</em></sub>, <em>t</em>) = ∞ 的有向边 (<em>t</em><sub><em>i</em></sub>, <em>t</em>)。直观地说，图 (a) 的网络中的任意流都对应于图 (b) 的网络中的一个流，反之亦然。一个超级源点 <em>s</em> 就能为多个源点 <em>s</em><sub><em>i</em></sub> 提供所需的全部流量，同样，一个超级汇点 <em>t</em> 就能接收多个汇点 <em>t</em><sub><em>i</em></sub> 所需排出的全部流量。[练习 24.1-2](clrs-24-1.md#b30) 要求你形式化地证明这两个问题等价。

<a id="b28"></a>

### 练习

<a id="b29"></a>

<strong>24.1-1</strong> 证明在流网络中拆分一条边得到的是等价网络。更形式化地说，假设流网络 <em>G</em> 包含边 (<em>u</em>, <em>v</em>)。创建一个新顶点 <em>x</em>，用满足 <em>c</em>(<em>u</em>, <em>x</em>) = <em>c</em>(<em>x</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>) 的两条新边 (<em>u</em>, <em>x</em>) 和 (<em>x</em>, <em>v</em>) 替换 (<em>u</em>, <em>v</em>)，由此定义一个新的流网络 <em>G</em>′。证明 <em>G</em>′ 中最大流的值与 <em>G</em> 中最大流的值相同。

[答案](clrs-sup-3-s-24-1-1.md#b0) · [手册](clrs-sup-2-s-24-1-1.md#b0)

<a id="b30"></a>

<strong>24.1-2</strong> 将流的性质和定义推广到多源点、多汇点问题。证明多源点、多汇点流网络中的任意流，在添加超级源点和超级汇点后得到的单源点、单汇点网络中都有一个值相同的流与之对应，反之亦然。

[答案](clrs-sup-3-s-24-1-2.md#b0) · [手册](clrs-sup-2-s-24-1-2.md#b0)

<a id="b31"></a>

<strong>24.1-3</strong> 假设流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 不满足以下假设，即对每个顶点 <em>v</em> ∈ <em>V</em>，网络中都存在路径 <em>s</em> ⇝ <em>v</em> ⇝ <em>t</em>。设 <em>u</em> 为一个不存在路径 <em>s</em> ⇝ <em>u</em> ⇝ <em>t</em> 的顶点。证明 <em>G</em> 中一定存在一个最大流 <em>f</em>，使得对所有顶点 <em>v</em> ∈ <em>V</em> 都有 <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) = 0。

[答案](clrs-sup-3-s-24-1-3.md#b0) · [手册](clrs-sup-2-s-24-1-3.md#b0)

<a id="b32"></a>

<strong>24.1-4</strong> 设 <em>f</em> 为网络中的一个流，<em>α</em> 为一个实数。流的标量乘积记为 <em>αf</em>，是一个从 <em>V</em> × <em>V</em> 到 ℝ 的函数，定义为

[答案](clrs-sup-3-s-24-1-4.md#b0) · [手册](clrs-sup-2-s-24-1-4.md#b0)

<a id="b33"></a>

(<em>αf</em>)(<em>u</em>, <em>v</em>) = <em>α</em> · <em>f</em> (<em>u</em>, <em>v</em>).

<a id="b34"></a>

证明网络中的所有流构成一个凸集。也就是说，证明若 <em>f</em><sub>1</sub> 和 <em>f</em><sub>2</sub> 都是流，则对于范围 0 ≤ <em>α</em> ≤ 1 内的任意 <em>α</em>，<em>αf</em><sub>1</sub> + (1 − <em>α</em>) <em>f</em><sub>2</sub> 也是流。

<a id="b35"></a>

<strong>24.1-5</strong> 将最大流问题表述为一个线性规划问题。

[答案](clrs-sup-3-s-24-1-5.md#b0) · [手册](clrs-sup-2-s-24-1-5.md#b0)

<a id="b36"></a>

<strong>24.1-6</strong> Adam 教授有两个孩子，不巧的是，他们互相看不顺眼。问题严重到什么地步呢？他们不仅拒绝一起走路上学，甚至连对方当天走过的任何一个街区的路段也不肯走。不过，两人在街角交叉而过倒没关系。所幸教授家和学校都位于街角，但除此之外，他并不确定能否把两个孩子送进同一所学校。教授有一张所在城镇的地图。说明如何将判断两个孩子能否去同一所学校的问题表述为一个最大流问题。

[答案](clrs-sup-3-s-24-1-6.md#b0) · [手册](clrs-sup-2-s-24-1-6.md#b0)

<a id="b37"></a>

<strong>24.1-7</strong> 假设一个流网络除了边容量外还有顶点容量，也就是说，每个顶点 <em>v</em> 都有一个上限 <em>l</em>(<em>v</em>)，限制能通过 <em>v</em> 的流量。说明如何将有顶点容量的流网络 <em>G</em> = (<em>V</em>, <em>E</em>) 转换为没有顶点容量的等价流网络 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，使 <em>G</em>′ 中最大流的值等于 <em>G</em> 中最大流的值。<em>G</em>′ 有多少个顶点和多少条边？

[答案](clrs-sup-3-s-24-1-7.md#b0) · [手册](clrs-sup-2-s-24-1-7.md#b0)
