# Shortest paths

Source pages 238–242 · [中文](../zh/clrs-sup-1-l-22-1.md) · [目录](../目录.md)

[Textbook](clrs-22.md#b0)

<a id="b0"></a>

How to find the shortest route between two points on a map.

<a id="b1"></a>

### Input:

<a id="b2"></a>

- Directed graph G = (V, E)

<a id="b3"></a>

- Weight function w: E → ℝ

<a id="b4"></a>

#### Weight of path p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩

<a id="b5"></a>

$$
=\sum^{k}_{i=1}w(v_{i-1},v_{i})
$$

<a id="b6"></a>

= sum of edge weights on path p.

<a id="b7"></a>

<strong><em>Shortest-path weight</em></strong> u to v:

<a id="b8"></a>

$$
\delta(u,v)=\begin{cases}\min\{w(p):u\overset{p}{\leadsto}v\}&\text{if there exists a path }u\leadsto v,\\\infty&\text{otherwise}.\end{cases}
$$

<a id="b9"></a>

Shortest path u to v is any path p such that w(p) = δ(u, v).

<a id="b10"></a>

#### Example

<a id="b11"></a>

shortest paths from s

<a id="b12"></a>

> \[δ values appear inside vertices. Heavy edges show shortest paths.\]

<a id="b13"></a>

![Diagram from Shortest paths](../../assets/supfig/c100.svg)

<a id="b14"></a>

This example shows that a shortest path might not be unique.

<a id="b15"></a>

It also shows that when we look at shortest paths from one vertex to all other vertices, the shortest paths are organized as a tree.

<a id="b16"></a>

Can think of weights as representing any measure that

<a id="b17"></a>

- accumulates linearly along a path, and

<a id="b18"></a>

- we want to minimize.

<a id="b19"></a>

Examples: time, cost, penalties, loss.

<a id="b20"></a>

Generalization of breadth-first search to weighted graphs.

<a id="b21"></a>

### Variants

<a id="b22"></a>

- <strong><em>Single-source:</em></strong> Find shortest paths from a given <strong><em>source</em></strong> vertex s ∈ V to every vertex v ∈ V.

<a id="b23"></a>

- <strong><em>Single-destination:</em></strong> Find shortest paths to a given destination vertex.

<a id="b24"></a>

- <strong><em>Single-pair:</em></strong> Find shortest path from u to v. No way known that’s better in worst case than solving single-source.

<a id="b25"></a>

- <strong><em>All-pairs:</em></strong> Find shortest path from u to v for all u, v ∈ V. We’ll see algorithms for all-pairs in the next chapter.

<a id="b26"></a>

### Negative-weight edges

<a id="b27"></a>

OK, as long as no negative-weight cycles are reachable from the source.

<a id="b28"></a>

- If we have a negative-weight cycle, we can just keep going around it, and get w(s, v) = −∞ for all v on the cycle.

<a id="b29"></a>

- But OK if the negative-weight cycle is not reachable from the source.

<a id="b30"></a>

- Some algorithms work only if there are no negative-weight edges in the graph. We’ll be clear when they’re allowed and not allowed.

<a id="b31"></a>

### Optimal substructure

<a id="b32"></a>

#### Lemma

<a id="b33"></a>

Any subpath of a shortest path is a shortest path.

<a id="b34"></a>

<strong><em>Proof</em></strong> Cut-and-paste.

<a id="b35"></a>

![Diagram from Shortest paths](../../assets/supfig/c101.svg)

<a id="b36"></a>

Suppose this path p is a shortest path from u to v.

<a id="b37"></a>

Then δ(u, v) = w(p) = w(p<sub>ux</sub>) + w(p<sub>xy</sub>) + w(p<sub>yv</sub>).

<a id="b38"></a>

Now suppose there exists a shorter path $x\overset{p'_{xy}}{\rightsquigarrow}y$.

<a id="b39"></a>

Then w(p′<sub>xy</sub>) &lt; w(p<sub>xy</sub>).

<a id="b40"></a>

Construct p′:

<a id="b41"></a>

![Diagram from Shortest paths](../../assets/supfig/c102.svg)

<a id="b42"></a>

Then

<a id="b43"></a>

$$
\begin{aligned}w(p^{\prime})&=w(p_{ux})+w(p^{\prime}_{xy})+w(p_{yv})\\&<w(p_{ux})+w(p_{xy})+w(p_{yv})\\&=w(p).\end{aligned}
$$

<a id="b44"></a>

Contradicts the assumption that p is a shortest path. (lemma) ∎

<a id="b45"></a>

### Cycles

<a id="b46"></a>

Shortest paths can’t contain cycles:

<a id="b47"></a>

- Already ruled out negative-weight cycles.

<a id="b48"></a>

- Positive-weight ⇒ we can get a shorter path by omitting the cycle.

<a id="b49"></a>

- 0-weight: no reason to use them ⇒ assume that our solutions won’t use them.

<a id="b50"></a>

### Output of single-source shortest-path algorithm

<a id="b51"></a>

For each vertex v ∈ V:

<a id="b52"></a>

- v.d = δ(s, v).

<a id="b53"></a>

- Initially, v.d = ∞.

<a id="b54"></a>

- Reduces as algorithms progress. But always maintain v.d ≥ δ(s, v).

<a id="b55"></a>

- Call v.d a <strong><em>shortest-path estimate</em></strong>.

<a id="b56"></a>

- v.π = predecessor of v on a shortest path from s.

<a id="b57"></a>

- If no predecessor, v.π = `NIL`.

<a id="b58"></a>

- π induces a tree—<strong><em>shortest-path tree</em></strong>.

<a id="b59"></a>

- We won’t prove properties of π in lecture—see text.

<a id="b60"></a>

### Initialization

<a id="b61"></a>

All the shortest-paths algorithms start with `INITIALIZE-SINGLE-SOURCE`.

<a id="b62"></a>

```
INITIALIZE-SINGLE-SOURCE(G, s)
  for each vertex v ∈ G.V
    v.d = ∞
    v.π = NIL
  s.d = 0
```

<a id="b63"></a>

### Relaxing an edge (u, v)

<a id="b64"></a><a id="b65"></a>

Can the shortest-path estimate for v be improved by going through u and taking (u, v)?

<a id="b66"></a>

```
RELAX(u, v, w)
  if v.d > u.d + w(u, v)
    v.d = u.d + w(u, v)
    v.π = u
```

<a id="b67"></a>

![Diagram from Shortest paths](../../assets/supfig/c103.svg)

<a id="b68"></a>

For all the single-source shortest-paths algorithms we’ll look at,

<a id="b69"></a>

- start by calling `INITIALIZE-SINGLE-SOURCE`,

<a id="b70"></a>

- then relax edges.

<a id="b71"></a>

The algorithms differ in the order and how many times they relax each edge.

<a id="b72"></a>

### Shortest-paths properties

[Textbook](clrs-22-5.md#b0)

<a id="b73"></a>

> \[The textbook states these properties in the chapter introduction and proves them in a later section. You might elect to just state these properties at first and prove them later.\]

<a id="b74"></a>

Based on calling `INITIALIZE-SINGLE-SOURCE` once and then calling `RELAX` zero or more times.

<a id="b75"></a>

<strong>Triangle inequality:</strong> For all (u, v) ∈ E, we have δ(s, v) ≤ δ(s, u) + w(u, v).

<a id="b76"></a>

<strong><em>Proof</em></strong> Weight of shortest path s ⇝ v is ≤ weight of any path s ⇝ v. Path s ⇝ u → v is a path s ⇝ v, and if we use a shortest path s ⇝ u, its weight is

<a id="b77"></a>

$$
δ(s,\allowbreak  u) + w(u,\allowbreak  v) .  \blacksquare
$$

<a id="b78"></a>

<strong>Upper-bound property:</strong> Always have v.d ≥ δ(s, v) for all v. Once v.d gets down to δ(s, v), it never changes.

<a id="b79"></a>

<strong><em>Proof</em></strong> Initially true.

<a id="b80"></a>

Suppose there exists a vertex such that v.d &lt; δ(s, v).

<a id="b81"></a>

Without loss of generality, v is first vertex for which this happens.

<a id="b82"></a>

Let u be the vertex that causes v.d to change.

<a id="b83"></a>

Then v.d = u.d + w(u, v).

<a id="b84"></a>

So,

<a id="b85"></a>

$$
v.d < δ(s,\allowbreak  v)
$$

<a id="b86"></a>

$$
\le\delta(s,u)+w(u,v)
$$

(triangle inequality)

<a id="b87"></a>

$$
\le u.d+w(u,v)
$$

(v is first violation)

<a id="b88"></a>

$$
⇒ v.d < u.d + w(u,\allowbreak  v).
$$

<a id="b89"></a>

Contradicts v.d = u.d + w(u, v).

<a id="b90"></a>

Once v.d reaches δ(s, v), it never goes lower. It never goes up, since relaxations only lower shortest-path estimates. ∎

<a id="b91"></a>

<strong>No-path property:</strong> If δ(s, v) = ∞, then v.d = ∞ always.

<a id="b92"></a>

<strong><em>Proof</em></strong> v.d ≥ δ(s, v) = ∞ ⇒ v.d = ∞. ∎

<a id="b93"></a>

<strong>Convergence property:</strong> If s ⇝ u → v is a shortest path, u.d = δ(s, u), and edge (u, v) is relaxed, then v.d = δ(s, v) afterward.

<a id="b94"></a>

<strong><em>Proof</em></strong> After relaxation:

<a id="b95"></a>

$$
v.d\le u.d+w(u,v)
$$

(`RELAX` code)

<a id="b96"></a>

$$
= δ(s,\allowbreak  u) + w(u,\allowbreak  v)
$$

<a id="b97"></a>

$$
=\delta(s,v)
$$

(lemma—optimal substructure)

<a id="b98"></a>

Since v.d ≥ δ(s, v), must have v.d = δ(s, v). ∎

<a id="b99"></a>

<strong>Path-relaxation property:</strong> Let p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ be a shortest path from s = v<sub>0</sub> to v<sub>k</sub>. If the edges of p are relaxed, <em>in the order</em>, (v<sub>0</sub>, v<sub>1</sub>), (v<sub>1</sub>, v<sub>2</sub>), …, (v<sub>k −1</sub>, v<sub>k</sub>), even intermixed with other relaxations, then v<sub>k</sub>.d = δ(s, v<sub>k</sub>).

<a id="b100"></a>

<strong><em>Proof</em></strong> Induction to show that v<sub>i</sub>.d = δ(s, v<sub>i</sub>) after (v<sub>i −1</sub>, v<sub>i</sub>) is relaxed.

<a id="b101"></a>

<strong>Basis:</strong> i = 0. Initially, v<sub>0</sub>.d = 0 = δ(s, v<sub>0</sub>) = δ(s, s).

<a id="b102"></a>

<strong>Inductive step:</strong> Assume v<sub>i −1</sub>.d = δ(s, v<sub>i −1</sub>). Relax (v<sub>i −1</sub>, v<sub>i</sub>). By convergence property, v<sub>i</sub>.d = δ(s, v<sub>i</sub>) afterward and v<sub>i</sub>.d never changes. ∎
