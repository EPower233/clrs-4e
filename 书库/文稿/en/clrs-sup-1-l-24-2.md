# Flow networks

Source pages 258–262 · [中文](../zh/clrs-sup-1-l-24-2.md) · [目录](../目录.md)

<a id="b0"></a>

G = (V, E) directed.

<a id="b1"></a>

Each edge (u, v) has a <strong><em>capacity</em></strong> c(u, v) ≥ 0.

<a id="b2"></a>

If $(u,v)\notin E$, then c(u, v) = 0.

<a id="b3"></a>

If (u, v) ∈ E, then reverse edge (v, u) ∉ E. (Can work around this restriction.)

<a id="b4"></a>

<strong><em>Source</em></strong> vertex s, <strong><em>sink</em></strong> vertex t, assume s ⇝ v ⇝ t for all v ∈ V, so that each vertex lies on a path from source to sink.

<a id="b5"></a>

Example: \[Edges are labeled with capacities.\]

<a id="b6"></a>

![Diagram from Flow networks](../../assets/supfig/c110.svg)

<a id="b7"></a>

#### Flow

<a id="b8"></a>

A function f: V × V → ℝ satisfying

<a id="b9"></a>

- <strong><em>Capacity constraint:</em></strong> For all u, v ∈ V, 0 ≤ f(u, v) ≤ c(u, v),

<a id="b10"></a>

$$
\bullet\quad\textbf{\textit{Flow conservation: }}\text{For all }u\in V-\{s,t\},\;\underbrace{\sum_{v\in V}f(v,u)}_{\text{flow into }u}=\underbrace{\sum_{v\in V}f(u,v)}_{\text{flow out of }u}.
$$

<a id="b11"></a>

$$
\text{Equivalently, }\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)=0.
$$

<a id="b12"></a>

> \[Add flows to previous example. Edges here are labeled as flow/capacity. Leave on board.\]

<a id="b13"></a>

![Diagram from Flow networks](../../assets/supfig/c111.svg)

<a id="b14"></a>

- Note that all flows are ≤ capacities.

<a id="b15"></a>

- Verify flow conservation by adding up flows at a couple of vertices.

<a id="b16"></a>

- Note that all flows = 0 is legitimate.

<a id="b17"></a>

#### Value of flow f = |f |

<a id="b18"></a>

$$
=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)
$$

<a id="b19"></a>

= flow out of source − flow into source .

<a id="b20"></a>

In the example above, value of flow f = |f | = 3.

<a id="b21"></a>

#### Antiparallel edges

<a id="b22"></a>

Definition of flow network does not allow both (u, v) and (v, u) to be edges. These edges would be <strong><em>antiparallel</em></strong>.

<a id="b23"></a>

What if really need antiparallel edges?

<a id="b24"></a>

- Choose one of them, say (u, v).

<a id="b25"></a>

- Create a new vertex v′.

<a id="b26"></a>

- Replace (u, v) by two new edges (u, v′) and (v′, v), with c(u, v′) = c(v′, v) =

<a id="b27"></a>

$$
c(u,\allowbreak  v) .
$$

<a id="b28"></a>

- Get an equivalent flow network with no antiparallel edges.

<a id="b29"></a>

#### Multiple sources and sinks

<a id="b30"></a>

If you need multiple sources s<sub>1</sub>, …, s<sub>m</sub>, create a single <strong><em>supersource</em></strong> s with edges (s, s<sub>i</sub>) for i = 1, …, m and infinite capacity on each edge.

<a id="b31"></a>

Same idea for multiple sinks: create a single <strong><em>supersink</em></strong> with an infinite-capacity edge from each sink to the supersink.

<a id="b32"></a>

Now there are just one source and one sink.

<a id="b33"></a>

### Cuts

<a id="b34"></a>

A <strong><em>cut</em></strong> (S, T) of flow network G = (V, E) is a partition of V into S and T = V − S such that s ∈ S and t ∈ T.

<a id="b35"></a>

- Similar to cut used in minimum spanning trees, except that here the graph is directed, and require s ∈ S and t ∈ T.

<a id="b36"></a>

For flow f, the <strong><em>net flow</em></strong> across cut (S, T) is

<a id="b37"></a>

$$
f(S,T)=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u).
$$

<a id="b38"></a>

<strong><em>Capacity</em></strong> of cut (S, T) is

<a id="b39"></a>

$$
c(S,T)=\sum_{u\in S}\sum_{v\in T}c(u,v).
$$

<a id="b40"></a>

A <strong><em>minimum cut</em></strong> of G is a cut whose capacity is minimum over all cuts of G.

<a id="b41"></a>

<strong><em>Asymmetry between net flow across a cut and capacity of a cut:</em></strong> For capacity, count only capacities of edges going from S to T. Ignore edges going in the reverse direction. For net flow, count flow on all edges across the cut: flow on edges going from S to T minus flow on edges going from T to S.

<a id="b42"></a>

In previous example, consider the cut S = {s, w, y}, T = {x, z, t}.

<a id="b43"></a>

$$
f(S,T)=\underbrace{f(w,x)+f(y,z)}_{\text{from }S\text{ to }T}-\underbrace{f(x,y)}_{\text{from }T\text{ to }S}
$$

<a id="b44"></a>

$$
= 2 + 2 - 1
$$

<a id="b45"></a>

$$
= 3.
$$

<a id="b46"></a>

$$
c(S,T)=\underbrace{c(w,x)+c(y,z)}_{\text{from }S\text{ to }T}
$$

<a id="b47"></a>

$$
= 2 + 3
$$

<a id="b48"></a>

$$
= 5.
$$

<a id="b49"></a>

Now consider the cut S = {s, w, x, y}, T = {z, t}.

<a id="b50"></a>

$$
f(S,T)=\underbrace{f(x,t)+f(y,z)}_{\text{from }S\text{ to }T}-\underbrace{f(z,x)}_{\text{from }T\text{ to }S}
$$

<a id="b51"></a>

$$
= 2 + 2 - 1
$$

<a id="b52"></a>

$$
= 3.
$$

<a id="b53"></a>

$$
c(S,T)=\underbrace{c(x,t)+c(y,z)}_{\text{from }S\text{ to }T}
$$

<a id="b54"></a>

$$
= 3 + 3
$$

<a id="b55"></a>

$$
= 6.
$$

<a id="b56"></a>

Same flow as previous cut, higher capacity.

<a id="b57"></a>

#### Lemma

<a id="b58"></a>

For any cut (S, T), f(S, T) = |f |. (Net flow across the cut equals value of the flow.)

<a id="b59"></a>

> \[Leave on board.\]

<a id="b60"></a>

> \[This proof is much more involved than the proof in the first two editions. You might want to omit it, or just give the intuition that no matter where you cut the pipes in a network, you’ll see the same flow volume coming out of the openings.\]

<a id="b61"></a>

<strong><em>Proof</em></strong> Rewrite flow conservation: for any u ∈ V − {s, t},

<a id="b62"></a>

$$
\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)=0.
$$

<a id="b63"></a>

Take definition of |f | and add in left-hand side of above equation, summed over all vertices in S − {s}. Above equation applies to each vertex in S − {s} (since t ∉ S and obviously s ∉ S − {s}), so just adding in lots of 0s:

<a id="b64"></a>

$$
|f|=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\left(\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)\right).
$$

<a id="b65"></a>

Expand right-hand summation and regroup terms:

<a id="b66"></a>

$$
\begin{aligned}\lvert f\rvert&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\sum_{v\in V}f(u,v)-\sum_{u\in S-\{s\}}\sum_{v\in V}f(v,u)\\&=\sum_{v\in V}\left(f(s,v)+\sum_{u\in S-\{s\}}f(u,v)\right)-\sum_{v\in V}\left(f(v,s)+\sum_{u\in S-\{s\}}f(v,u)\right)\\&=\sum_{v\in V}\sum_{u\in S}f(u,v)-\sum_{v\in V}\sum_{u\in S}f(v,u).\end{aligned}
$$

<a id="b67"></a>

Partition V into S ∪ T and split each summation over V into summations over S and T:

<a id="b68"></a>

$$
\begin{aligned}\lvert f\rvert&=\sum_{v\in S}\sum_{u\in S}f(u,v)+\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&\qquad\quad{}+\left(\sum_{v\in S}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)\right).\end{aligned}
$$

<a id="b69"></a>

Summations within parentheses are the same, since f(x, y) appears once in each summation, for any x, y ∈ V. These summations cancel:

<a id="b70"></a>

$$
|f|=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)
$$

<a id="b71"></a>

= f(S, T). (lemma) ∎

<a id="b72"></a>

#### Corollary

<a id="b73"></a>

The value of any flow ≤ capacity of any cut.

<a id="b74"></a>

> \[Leave on board.\]

<a id="b75"></a>

<strong><em>Proof</em></strong> Let (S, T) be any cut, f be any flow.

<a id="b76"></a>

|f | = f(S, T) (lemma)

<a id="b77"></a>

$\displaystyle =\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)$ (definition of f(S, T))

<a id="b78"></a>

$$
\le\sum_{u\in S}\sum_{v\in T}f(u,v)\qquad(f(v,u)\ge0)
$$

<a id="b79"></a>

$\displaystyle \le\sum_{u\in S}\sum_{v\in T}c(u,v)$ (capacity constraint)

<a id="b80"></a>

= c(S, T). (definition of c(S, T)) (corollary) ∎

<a id="b81"></a>

Therefore, maximum flow ≤ capacity of minimum cut.

<a id="b82"></a>

Will see a little later that this is in fact an equality.
