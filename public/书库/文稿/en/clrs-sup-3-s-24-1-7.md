# Solution to Exercise 24.1-7

Source pages 355–356 · [中文](../zh/clrs-sup-3-s-24-1-7.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b37)

<a id="b0"></a>

We construct G′ by splitting each vertex v of G into two vertices v<sub>1</sub>, v<sub>2</sub>, joined by an edge of capacity l(v). All incoming edges of v are now incoming edges to v<sub>1</sub>. All outgoing edges from v are now outgoing edges from v<sub>2</sub>.

<a id="b1"></a>

More formally, construct G′ = (V′, E′) with capacity function c′ as follows. For every v ∈ V, create two vertices v<sub>1</sub>, v<sub>2</sub> in V′. Add an edge (v<sub>1</sub>, v<sub>2</sub>) in E′ with c′(v<sub>1</sub>, v<sub>2</sub>) = l(v). For every edge (u, v) ∈ E, create an edge (u<sub>2</sub>, v<sub>1</sub>) in E′ with capacity c′(u<sub>2</sub>, v<sub>1</sub>) = c(u, v). Make s<sub>1</sub> and t<sub>2</sub> as the new source and target vertices in G′. Clearly, |V′| = 2 |V | and |E′| = |E| + |V |.

<a id="b2"></a>

Let f be a flow in G that respects vertex capacities. Create a flow function f′ in G′ as follows. For each edge (u, v) ∈ G, let f′(u<sub>2</sub>, v<sub>1</sub>) = f(u, v). For each vertex u ∈ V − {t}, let $f^{\prime}(u_{1},u_{2})=\sum_{v\in V}f(u,v)$. Let $f^{\prime}(t_{1},t_{2})=\sum_{v\in V}f(v,t)$.

<a id="b3"></a>

We readily see that there is a one-to-one correspondence between flows that respect vertex capacities in G and flows in G′. For the capacity constraint, every edge in G′ of the form (u<sub>2</sub>, v<sub>1</sub>) has a corresponding edge in G with a corresponding capacity and flow and thus satisfies the capacity constraint. For edges in E′ of the form (u<sub>1</sub>, u<sub>2</sub>), the capacities reflect the vertex capacities in G. Therefore, for u ∈ V − {s, t}, we have <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. We also have <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. Note that this constraint also enforces the vertex capacities in G.

<a id="b4"></a>

Now, we prove flow conservation. By construction, every vertex of the form u<sub>1</sub> in G′ has exactly one outgoing edge (u<sub>1</sub>, u<sub>2</sub>), and every incoming edge to u<sub>1</sub> corresponds to an incoming edge of u ∈ G. Thus, for all vertices u ∈ V − {s, t}, we have

<a id="b5"></a>

$$
\begin{aligned}\text{incoming flow to }u_1&=\sum_{v\in V'}f'(v,u_1)\\&=\sum_{v\in V}f(v,u)\end{aligned}
$$

<a id="b6"></a>

$$
=\sum_{v\in V}f(u,v)
$$

(because f obeys flow conservation)

<a id="b7"></a>

$$
= f'(u_{1},\allowbreak  u_{2})
$$

<a id="b8"></a>

$$
=\text{outgoing flow from }u_1.
$$

<a id="b9"></a>

For t<sub>1</sub>, we have

<a id="b10"></a>

$$
\begin{aligned}\text{incoming flow}&=\sum_{v\in V'}f'(v,t_1)\\&=\sum_{v\in V}f(v,t)\\&=f'(t_1,t_2)\end{aligned}
$$

<a id="b11"></a>

$$
=\text{outgoing flow}.
$$

<a id="b12"></a>

Vertices of the form u<sub>2</sub> have exactly one incoming edge (u<sub>1</sub>, u<sub>2</sub>), and every outgoing edge of u<sub>2</sub> corresponds to an outgoing edge of u ∈ G. Thus, for u<sub>2</sub> ≠ t<sub>2</sub>, incoming flow = f′(u<sub>1</sub>, u<sub>2</sub>)

<a id="b13"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(u,v)\\&=\sum_{v\in V'}f'(u_2,v)\end{aligned}
$$

<a id="b14"></a>

$$
=\text{outgoing flow}.
$$

<a id="b15"></a>

Finally, we prove that |f′| = |f |:

<a id="b16"></a>

$$
|f^{\prime}|=\sum_{v\in V^{\prime}}f^{\prime}(s_{1},v)
$$

<a id="b17"></a>

$$
=f^\prime(s_1,s_2)
$$

(because there are no other outgoing edges from s<sub>1</sub>)

<a id="b18"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(s,v)\\&=|f|.\end{aligned}
$$
