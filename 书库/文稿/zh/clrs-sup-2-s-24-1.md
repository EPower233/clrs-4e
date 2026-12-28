# 思考题 24-1 解答

原版第 622–624 页 · [English](../en/clrs-sup-2-s-24-1.md) · [目录](../目录.md)

<a id="b0"></a>

a. ［本题的这一问与[练习 24.1-7](clrs-24-1.md#b37) 相同。这里重述该练习的解答，仅在开头略作改动。］

<a id="b1"></a>

设 G 是一个顶点和边都有容量的流网络，用 l(v) 表示顶点 v 的容量。我们将 G 中的每个顶点 v 拆成两个顶点 v<sub>1</sub>, v<sub>2</sub>，用一条容量为 l(v) 的边连接它们，从而构造一个只有边带容量的流网络 G′。原来 v 的所有入边现在都成为 v<sub>1</sub> 的入边，原来 v 的所有出边现在都成为 v<sub>2</sub> 的出边。

<a id="b2"></a>

更形式化地说，按照下述方法构造容量函数为 c′ 的 G′ = (V′, E′)。对每个 v ∈ V，在 V′ 中创建两个顶点 v<sub>1</sub>, v<sub>2</sub>。在 E′ 中加入一条边 (v<sub>1</sub>, v<sub>2</sub>)，使 c′(v<sub>1</sub>, v<sub>2</sub>) = l(v)。对每条边 (u, v) ∈ E，在 E′ 中建立一条边 (u<sub>2</sub>, v<sub>1</sub>)，其容量为 c′(u<sub>2</sub>, v<sub>1</sub>) = c(u, v)。令 s<sub>1</sub> 和 t<sub>2</sub> 分别为 G′ 中新的源点和目标顶点。显然，|V′| = 2 |V | 且 |E′| = |E| + |V |。

<a id="b3"></a>

设 f 是 G 中满足顶点容量限制的一个流。按以下方式在 G′ 中构造流函数 f′。对每条边 (u, v) ∈ G，令 f′(u<sub>2</sub>, v<sub>1</sub>) = f(u, v)。对每个顶点 u ∈ V − {t}，令 $f^{\prime}(u_{1},u_{2})=\sum_{v\in V}f(u,v)$。再令 f′(t<sub>1</sub>, t<sub>2</sub>) =

<a id="b4"></a>

$$
\textstyle \sum_{v\in V}f(v,t).
$$

<a id="b5"></a>

很容易看出，G 中满足顶点容量限制的流与 G′ 中的流一一对应。对于容量约束，G′ 中形如 (u<sub>2</sub>, v<sub>1</sub>) 的每条边在 G 中都有一条对应的边，容量和流量也相应相等，因而满足容量约束。对于 E′ 中形如 (u<sub>1</sub>, u<sub>2</sub>) 的边，其容量反映了 G 中的顶点容量。因此，对 u ∈ V − {s, t} 有 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo></math> c′(u<sub>1</sub>, u<sub>2</sub>)。我们还有 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。注意，这一约束也保证了 G 中的顶点容量限制得到满足。

<a id="b6"></a>

现在证明流量守恒。由构造可知，G′ 中形如 u<sub>1</sub> 的每个顶点都恰有一条出边 (u<sub>1</sub>, u<sub>2</sub>)，且 u<sub>1</sub> 的每条入边都对应于 u ∈ G 的一条入边。因此，对所有顶点 u ∈ V − {s, t}，有

<a id="b7"></a>

$$
\begin{aligned}\text{流入 }u_1\text{ 的流量}&=\sum_{v\in V'}f'(v,u_1)\\&=\sum_{v\in V}f(v,u)\end{aligned}
$$

<a id="b8"></a>

$$
=\sum_{v\in V}f(u,v)
$$

（因为 f 满足流量守恒）

<a id="b9"></a>

$$
= f'(u_{1},\allowbreak  u_{2})
$$

<a id="b10"></a>

$$
=\text{流出顶点 }u_1\text{ 的流量。}
$$

<a id="b11"></a>

对于 t<sub>1</sub>，有

<a id="b12"></a>

$$
\begin{aligned}\text{流入量}&=\sum_{v\in V'}f'(v,t_1)\\&=\sum_{v\in V}f(v,t)\\&=f'(t_1,t_2)\end{aligned}
$$

<a id="b13"></a>

$$
=\text{流出量。}
$$

<a id="b14"></a>

形如 u<sub>2</sub> 的顶点恰有一条入边 (u<sub>1</sub>, u<sub>2</sub>)，且 u<sub>2</sub> 的每条出边都对应于 u ∈ G 的一条出边。因此，对于

<a id="b15"></a>

$$
u_{2} \ne  t_{2} ,
$$

<a id="b16"></a>

$$
\text{流入量}=f'(u_1,u_2)
$$

<a id="b17"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(u,v)\\&=\sum_{v\in V'}f'(u_2,v)\end{aligned}
$$

<a id="b18"></a>

$$
=\text{流出量。}
$$

<a id="b19"></a>

最后证明 |f′| = |f |：

<a id="b20"></a>

$$
|f^{\prime}|=\sum_{v\in V^{\prime}}f^{\prime}(s_{1},v)
$$

<a id="b21"></a>

$$
=f^\prime(s_1,s_2)
$$

（因为 s<sub>1</sub> 没有其他出边）

<a id="b22"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(s,v)\\&=|f|.\end{aligned}
$$

<a id="b23"></a>

b. 要解决逃逸问题，按下述方法将网格转换为一个多源多汇最大流问题：

<a id="b24"></a>

- 将行和列均从 1 到 n 编号，用 v<sub>ij</sub> 表示第 i 行第 j 列的顶点。无向网格中的竖边为 (v<sub>ij</sub>, v<sub>i +1, j</sub>)，其中 i = 1, …, n − 1 且 j = 1, …, n，横边为 (v<sub>ij</sub>, v<sub>i, j +1</sub>)，其中

<a id="b25"></a>

i = 1, …, n 且 j = 1, …, n − 1。

<a id="b26"></a>

- 对每条竖边 (v<sub>ij</sub>, v<sub>i +1, j</sub>)，创建一个新顶点 v′<sub>ij</sub> 和三条有向边 (v<sub>ij</sub>, v<sub>i +1, j</sub>)、(v<sub>i +1, j</sub>, v′<sub>ij</sub>)、(v′<sub>ij</sub>, v<sub>ij</sub>)，每条边的容量均为 1。为避免反向平行边，必须增加这些顶点及其关联边。对每条横边 (v<sub>ij</sub>, v<sub>i, j +1</sub>)，创建一个新顶点 v′′<sub>ij</sub> 和三条有向边 (v<sub>ij</sub>, v<sub>i, j +1</sub>)、(v<sub>i, j +1</sub>, v′′<sub>ij</sub>)、(v′′<sub>ij</sub>, v<sub>ij</sub>)，每条边的容量也均为 1。新增顶点数为 2n(n − 1) = 2n<sup>2</sup> − 2n，因此顶点总数为 3n<sup>2</sup> − 2n。计算边的总数时，注意每增加一个顶点就有三条边，因此共有 6n<sup>2</sup> − 6n 条边。最后，将所有顶点的容量设为 1。

<a id="b27"></a>

- 将逃逸问题中的每个起点指定为源点，并将逃逸问题中的 4n − 4 个边界点各指定为一个汇点。然后，按[第 24.1 节](clrs-24-1.md)所示的方法将此多源多汇网络转换为单源单汇网络。所得流网络包含 3n<sup>2</sup> − 2n + 2 个顶点（额外的 2 个顶点是超级源点和超级汇点）和 6n<sup>2</sup> − 2n − 4 + m 条边（从 4n − 4 个边界顶点到超级汇点各有 1 条边，从超级源点到 m 个起点各有 1 条边）。

<a id="b28"></a>

- 对得到的网络运行 Ford–Fulkerson 算法。该网络有 Θ(n<sup>2</sup>) 个顶点和 Θ(n<sup>2</sup>) 条边（因为 m = O(n<sup>2</sup>)）。由于最大流的值至多为 m，且所有边的容量都是整数（实际上都是 1），运行时间为 O(n<sup>2</sup>m)，即 O(n<sup>4</sup>)。由于输入规模为 Θ(n<sup>2</sup>)，运行时间至多是输入规模的二次函数。求出的最大流的值等于从各起点到边界的顶点互不相交的路径数。因此，存在 m 条这样的顶点互不相交的路径，当且仅当最大流的值至少为 m。
