# 练习 24.1-7 解答

原版第 355–356 页 · [English](../en/clrs-sup-3-s-24-1-7.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b37)

<a id="b0"></a>

将 G 中的每个顶点 v 拆为两个顶点 v<sub>1</sub>, v<sub>2</sub>，并用一条容量为 l(v) 的边将它们连接起来，由此构造 G′。原来 v 的所有入边现在都成为 v<sub>1</sub> 的入边，原来 v 的所有出边现在都成为 v<sub>2</sub> 的出边。

<a id="b1"></a>

更形式化地说，按照下述方法构造容量函数为 c′ 的 G′ = (V′, E′)。对每个 v ∈ V，在 V′ 中创建两个顶点 v<sub>1</sub>, v<sub>2</sub>。在 E′ 中加入一条边 (v<sub>1</sub>, v<sub>2</sub>)，使 c′(v<sub>1</sub>, v<sub>2</sub>) = l(v)。对每条边 (u, v) ∈ E，在 E′ 中建立一条边 (u<sub>2</sub>, v<sub>1</sub>)，其容量为 c′(u<sub>2</sub>, v<sub>1</sub>) = c(u, v)。令 s<sub>1</sub> 和 t<sub>2</sub> 分别为 G′ 中新的源点和目标顶点。显然，|V′| = 2 |V | 且 |E′| = |E| + |V |。

<a id="b2"></a>

设 f 为 G 中满足顶点容量限制的一个流。按以下方式在 G′ 中构造流函数 f′。对每条边 (u, v) ∈ G，令 f′(u<sub>2</sub>, v<sub>1</sub>) = f(u, v)。对每个顶点 u ∈ V − {t}，令 $f^{\prime}(u_{1},u_{2})=\sum_{v\in V}f(u,v)$。再令 $f^{\prime}(t_{1},t_{2})=\sum_{v\in V}f(v,t)$。

<a id="b3"></a>

很容易看出，G 中满足顶点容量限制的流与 G′ 中的流一一对应。对于容量约束，G′ 中形如 (u<sub>2</sub>, v<sub>1</sub>) 的每条边在 G 中都有一条对应的边，容量和流量也相应相等，因而满足容量约束。对于 E′ 中形如 (u<sub>1</sub>, u<sub>2</sub>) 的边，其容量反映了 G 中的顶点容量。因此，对 u ∈ V − {s, t} 有 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。我们还有 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。注意，这一约束也保证了 G 中的顶点容量限制得到满足。

<a id="b4"></a>

现在证明流量守恒。由构造可知，G′ 中形如 u<sub>1</sub> 的每个顶点都恰有一条出边 (u<sub>1</sub>, u<sub>2</sub>)，且 u<sub>1</sub> 的每条入边都对应于 u ∈ G 的一条入边。因此，对所有顶点 u ∈ V − {s, t}，有

<a id="b5"></a>

$$
\begin{aligned}\text{流入 }u_1\text{ 的流量}&=\sum_{v\in V'}f'(v,u_1)\\&=\sum_{v\in V}f(v,u)\end{aligned}
$$

<a id="b6"></a>

$$
=\sum_{v\in V}f(u,v)
$$

（因为 f 满足流量守恒）

<a id="b7"></a>

$$
= f'(u_{1},\allowbreak  u_{2})
$$

<a id="b8"></a>

$$
=\text{流出顶点 }u_1\text{ 的流量。}
$$

<a id="b9"></a>

对于 t<sub>1</sub>，有

<a id="b10"></a>

$$
\begin{aligned}\text{流入量}&=\sum_{v\in V'}f'(v,t_1)\\&=\sum_{v\in V}f(v,t)\\&=f'(t_1,t_2)\end{aligned}
$$

<a id="b11"></a>

$$
=\text{流出量。}
$$

<a id="b12"></a>

形如 u<sub>2</sub> 的顶点恰有一条入边 (u<sub>1</sub>, u<sub>2</sub>)，且 u<sub>2</sub> 的每条出边都对应于 u ∈ G 的一条出边。因此，对于 u<sub>2</sub> ≠ t<sub>2</sub>，流入量 = f′(u<sub>1</sub>, u<sub>2</sub>)

<a id="b13"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(u,v)\\&=\sum_{v\in V'}f'(u_2,v)\end{aligned}
$$

<a id="b14"></a>

$$
=\text{流出量。}
$$

<a id="b15"></a>

最后证明 |f′| = |f |：

<a id="b16"></a>

$$
|f^{\prime}|=\sum_{v\in V^{\prime}}f^{\prime}(s_{1},v)
$$

<a id="b17"></a>

$$
=f^\prime(s_1,s_2)
$$

（因为 s<sub>1</sub> 没有其他出边）

<a id="b18"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(s,v)\\&=|f|.\end{aligned}
$$
