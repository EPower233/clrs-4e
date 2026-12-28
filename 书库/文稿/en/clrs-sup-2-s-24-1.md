# Solution to Problem 24-1

Source pages 622–624 · [中文](../zh/clrs-sup-2-s-24-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> \[This part of the problem is the same as [Exercise 24.1-7](clrs-24-1.md#b37). The solution to the exercise is repeated here with minor changes at the beginning.\]

<a id="b1"></a>

Let G be a flow network with vertex and edge capacities, and let l(v) denote the capacity of vertex v. We construct a flow network G′ with only edge capacities by splitting each vertex v of G into two vertices v<sub>1</sub>, v<sub>2</sub>, joined by an edge of capacity l(v). All incoming edges of v are now incoming edges to v<sub>1</sub>. All outgoing edges from v are now outgoing edges from v<sub>2</sub>.

<a id="b2"></a>

More formally, construct G′ = (V′, E′) with capacity function c′ as follows. For every v ∈ V, create two vertices v<sub>1</sub>, v<sub>2</sub> in V′. Add an edge (v<sub>1</sub>, v<sub>2</sub>) in E′ with c′(v<sub>1</sub>, v<sub>2</sub>) = l(v). For every edge (u, v) ∈ E, create an edge (u<sub>2</sub>, v<sub>1</sub>) in E′ with capacity c′(u<sub>2</sub>, v<sub>1</sub>) = c(u, v). Make s<sub>1</sub> and t<sub>2</sub> as the new source and target vertices in G′. Clearly, |V′| = 2 |V | and |E′| = |E| + |V |.

<a id="b3"></a>

Let f be a flow in G that respects vertex capacities. Create a flow function f′ in G′ as follows. For each edge (u, v) ∈ G, let f′(u<sub>2</sub>, v<sub>1</sub>) = f(u, v). For each vertex u ∈ V − {t}, let $f^{\prime}(u_{1},u_{2})=\sum_{v\in V}f(u,v)$. Let f′(t<sub>1</sub>, t<sub>2</sub>) =

<a id="b4"></a>

$$
\textstyle \sum_{v\in V}f(v,t).
$$

<a id="b5"></a>

We readily see that there is a one-to-one correspondence between flows that respect vertex capacities in G and flows in G′. For the capacity constraint, every edge in G′ of the form (u<sub>2</sub>, v<sub>1</sub>) has a corresponding edge in G with a corresponding capacity and flow and thus satisfies the capacity constraint. For edges in E′ of the form (u<sub>1</sub>, u<sub>2</sub>), the capacities reflect the vertex capacities in G. Therefore, for u ∈ V − {s, t}, we have <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><msub><mi>u</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo></math> c′(u<sub>1</sub>, u<sub>2</sub>). We also have <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>f</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msub><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></msub><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi>l</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msup><mi>c</mi><mo>′</mo></msup><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. Note that this constraint also enforces the vertex capacities in G.

<a id="b6"></a>

Now, we prove flow conservation. By construction, every vertex of the form u<sub>1</sub> in G′ has exactly one outgoing edge (u<sub>1</sub>, u<sub>2</sub>), and every incoming edge to u<sub>1</sub> corresponds to an incoming edge of u ∈ G. Thus, for all vertices u ∈ V − {s, t}, we have

<a id="b7"></a>

$$
\begin{aligned}\text{incoming flow to }u_1&=\sum_{v\in V'}f'(v,u_1)\\&=\sum_{v\in V}f(v,u)\end{aligned}
$$

<a id="b8"></a>

$\displaystyle =\sum_{v\in V}f(u,v)$ (because f obeys flow conservation)

<a id="b9"></a>

= f′(u<sub>1</sub>, u<sub>2</sub>)

<a id="b10"></a>

= outgoing flow from u<sub>1</sub>.

<a id="b11"></a>

For t<sub>1</sub>, we have

<a id="b12"></a>

$$
\begin{aligned}\text{incoming flow}&=\sum_{v\in V'}f'(v,t_1)\\&=\sum_{v\in V}f(v,t)\\&=f'(t_1,t_2)\end{aligned}
$$

<a id="b13"></a>

= outgoing flow .

<a id="b14"></a>

Vertices of the form u<sub>2</sub> have exactly one incoming edge (u<sub>1</sub>, u<sub>2</sub>), and every outgoing edge of u<sub>2</sub> corresponds to an outgoing edge of u ∈ G. Thus, for

<a id="b15"></a>

u<sub>2</sub> ≠ t<sub>2</sub>,

<a id="b16"></a>

incoming flow = f′(u<sub>1</sub>, u<sub>2</sub>)

<a id="b17"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(u,v)\\&=\sum_{v\in V'}f'(u_2,v)\end{aligned}
$$

<a id="b18"></a>

= outgoing flow .

<a id="b19"></a>

Finally, we prove that |f′| = |f |:

<a id="b20"></a>

$$
|f^{\prime}|=\sum_{v\in V^{\prime}}f^{\prime}(s_{1},v)
$$

<a id="b21"></a>

= f′(s<sub>1</sub>, s<sub>2</sub>) (because there are no other outgoing edges from s<sub>1</sub>)

<a id="b22"></a>

$$
\begin{aligned}&=\sum_{v\in V}f(s,v)\\&=|f|.\end{aligned}
$$

<a id="b23"></a>

<strong><em>b.</em></strong> To solve the escape problem, convert the grid to a multiple-source, multiple-sink maximum-flow problem as follows:

<a id="b24"></a>

- Number the rows and columns from 1 to n and denote the vertex in row i and column j by v<sub>ij</sub>. The undirected grid has vertical edges (v<sub>ij</sub>, v<sub>i +1, j</sub>) for i = 1, …, n − 1 and j = 1, …, n and horizontal edges (v<sub>ij</sub>, v<sub>i, j +1</sub>) for

<a id="b25"></a>

i = 1, …, n and j = 1, …, n − 1.

<a id="b26"></a>

- For each vertical edge (v<sub>ij</sub>, v<sub>i +1, j</sub>), create a new vertex v′<sub>ij</sub> and three directed edges (v<sub>ij</sub>, v<sub>i +1, j</sub>), (v<sub>i +1, j</sub>, v′<sub>ij</sub>) and (v′<sub>ij</sub>, v<sub>ij</sub>), each with capacity 1. The extra vertices and their incident edges are necessary to avoid antiparallel edges. For each horizontal edge (v<sub>ij</sub>, v<sub>i, j +1</sub>), create a new vertex v′′<sub>ij</sub> and three directed edges (v<sub>ij</sub>, v<sub>i, j +1</sub>), (v<sub>i, j +1</sub>, v′′<sub>ij</sub>) and (v′′<sub>ij</sub>, v<sub>ij</sub>), each also with capacity 1. The number of added vertices is 2n(n − 1) = 2n<sup>2</sup> − 2n, so that the total number of vertices is 3n<sup>2</sup> − 2n. To total up the edges, observe that for each added vertex, there are three edges, so that there are 6n<sup>2</sup> − 6n edges. Finally, set the capacities of all vertices to 1.

<a id="b27"></a>

- Designate each starting point in the escape problem as a source, and designate each of the 4n − 4 boundary points in the escape problem as a sink. Then convert this multiple-source, multiple-sink network to a single-source, single-sink network as shown in [Section 24.1](clrs-24-1.md). The resulting flow network comprises 3n<sup>2</sup> − 2n + 2 vertices (the 2 extra vertices are the supersource and supersink) and 6n<sup>2</sup> − 2n − 4 + m edges (1 edge from each of the 4n − 4 boundary vertices to the supersink and 1 edge from the supersource to each of the m starting points).

<a id="b28"></a>

- Run Ford-Fulkerson on the resulting network, which has Θ(n<sup>2</sup>) vertices and Θ(n<sup>2</sup>) edges (since m = O(n<sup>2</sup>)). Because the value of the maximum flow is at most m and all edge capacities are integers (1, in fact), the running time is O(n<sup>2</sup>m), which is O(n<sup>4</sup>). Since the input size is Θ(n<sup>2</sup>), the running time is at most quadratic in the input size. The value of the maximum flow found equals the number of vertex-disjoint paths from the starting points to the boundary. Thus, there are m vertex-disjoint such paths if and only if the value of the maximum flow is at least m.
