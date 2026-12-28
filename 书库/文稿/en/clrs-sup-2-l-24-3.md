# The Ford-Fulkerson method

Source pages 603–608 · [中文](../zh/clrs-sup-2-l-24-3.md) · [目录](../目录.md)

<a id="b0"></a>

### Residual network

<a id="b1"></a>

Given a flow f in network G = (V, E).

<a id="b2"></a>

Consider a pair of vertices u, v ∈ V.

<a id="b3"></a>

How much additional flow can be pushed directly from u to v? That’s the <strong><em>residual capacity</em></strong>,

<a id="b4"></a>

$$
c_f(u,v)=\begin{cases}c(u,v)-f(u,v)&\text{if }(u,v)\in E,\\f(v,u)&\text{if }(v,u)\in E,\\0&\text{otherwise (i.e., }(u,v),(v,u)\notin E).\end{cases}
$$

<a id="b5"></a>

The <strong><em>residual network</em></strong> is G<sub>f</sub> = (V, E<sub>f</sub>), where

<a id="b6"></a>

$$
E_{f} = \{ (u,\allowbreak  v) \in  V \times  V: c_{f}(u,\allowbreak  v) > 0\} .
$$

<a id="b7"></a>

Each edge of the residual network can admit a positive flow.

<a id="b8"></a>

For our example:

<a id="b9"></a>

![Diagram from The Ford-Fulkerson method](../../assets/supfig/c112.svg)

<a id="b10"></a>

Every edge (u, v) ∈ E<sub>f</sub> corresponds to an edge (u, v) ∈ E or (v, u) ∈ E.

<a id="b11"></a>

Therefore, |E<sub>f</sub> | ≤ 2 |E|.

<a id="b12"></a>

Residual network is similar to a flow network, except that it may contain antiparallel edges ((u, v) and (v, u)). Can define a flow in a residual network that satisfies the definition of a flow, but with respect to capacities c<sub>f</sub> in G<sub>f</sub>.

<a id="b13"></a>

Given flows f in G and f′ in G<sub>f</sub>, define (f ↑ f′), the <strong><em>augmentation</em></strong> of f by f′, as a function V × V → ℝ:

<a id="b14"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)-f'(v,u)&\text{if }(u,v)\in E,\\0&\text{otherwise}\end{cases}
$$

<a id="b15"></a>

for all u, v ∈ V.

<a id="b16"></a>

<strong><em>Intuition:</em></strong> Increase the flow on (u, v) by f′(u, v) but decrease it by f′(v, u) because pushing flow on the reverse edge in the residual network decreases the flow in the original network. Also known as <strong><em>cancellation</em></strong>.

<a id="b17"></a>

#### Lemma

<a id="b18"></a>

Given a flow network G, a flow f in G, and the residual network G<sub>f</sub>, let f′ be a flow in G<sub>f</sub>. Then f ↑ f′ is a flow in G with value |f ↑ f′| = |f | + |f′|.

<a id="b19"></a>

> \[See textbook for proof. It has a lot of summations in it. Probably not worth writing on the board.\]

<a id="b20"></a>

### Augmenting path

<a id="b21"></a>

A simple path s ⇝ t in G<sub>f</sub>.

<a id="b22"></a>

- Admits more flow along each edge.

<a id="b23"></a>

- Like a sequence of pipes through which can squirt more flow from s to t.

<a id="b24"></a>

How much more flow can be pushed from s to t along augmenting path p? That is the <strong><em>residual capacity</em></strong> of p:

<a id="b25"></a>

c<sub>f</sub>(p) = min {c<sub>f</sub>(u, v): (u, v) is on p}.

<a id="b26"></a>

For our example, consider the augmenting path p = ⟨s, w, y, z, x, t⟩.

<a id="b27"></a>

Minimum residual capacity is 1.

<a id="b28"></a>

After pushing 1 additional unit along p: \[Continue from G left on board from before. Edge (y, w) has f(y, w) = 0, which we omit, showing only c(y, w) = 3.\]

<a id="b29"></a>

![Diagram from The Ford-Fulkerson method](../../assets/supfig/c113.svg)

<a id="b30"></a>

Observe that G<sub>f</sub> now has no augmenting path. Why? No edges cross the cut ({s, w}, {x, y, z, t}) in the forward direction in G<sub>f</sub>. So no path can get from s to t.

<a id="b31"></a>

Claim that the flow shown in G is a maximum flow.

<a id="b32"></a>

#### Lemma

<a id="b33"></a>

Given flow network G, flow f in G, residual network G<sub>f</sub>. Let p be an augmenting path in G<sub>f</sub>. Define f<sub>p</sub>: V × V → ℝ:

<a id="b34"></a>

$$
f_p(u,v)=\begin{cases}c_f(p)&\text{if }(u,v)\text{ is on }p,\\0&\text{otherwise}.\end{cases}
$$

<a id="b35"></a>

Then f<sub>p</sub> is a flow in G<sub>f</sub> with value |f<sub>p</sub>| = c<sub>f</sub>(p) &gt; 0.

<a id="b36"></a>

#### Corollary

<a id="b37"></a>

Given flow network G, flow f in G, and an augmenting path p in G<sub>f</sub>, define f<sub>p</sub> as in lemma. Then f ↑ f<sub>p</sub> is a flow in G with value |f ↑ f<sub>p</sub>| = |f | + |f<sub>p</sub>| &gt; |f |.

<a id="b38"></a>

#### Theorem (Max-flow min-cut theorem)

<a id="b39"></a>

The following are equivalent:

<a id="b40"></a>

1\. f is a maximum flow.

<a id="b41"></a>

2\. G<sub>f</sub> has no augmenting path.

<a id="b42"></a>

3\. |f | = c(S, T) for some cut (S, T).

<a id="b43"></a>

#### Proof

<a id="b44"></a>

(1) ⇒ (2): Show the contrapositive: if G<sub>f</sub> has an augmenting path, then f is not a maximum flow. If G<sub>f</sub> has augmenting path p, then by the above corollary, f ↑ f<sub>p</sub> is a flow in G with value |f | + |f<sub>p</sub>| &gt; |f |, so that f was not a maximum flow.

<a id="b45"></a>

(2) ⇒ (3): Suppose G<sub>f</sub> has no augmenting path. Define

<a id="b46"></a>

S = {v ∈ V: there exists a path s ⇝ v in G<sub>f</sub>},

<a id="b47"></a>

$$
T = V - S.
$$

<a id="b48"></a>

Must have t ∈ T; otherwise there is an augmenting path. Therefore, (S, T) is a cut. Consider u ∈ S and v ∈ T:

<a id="b49"></a>

- If (u, v) ∈ E, must have f(u, v) = c(u, v); otherwise, (u, v) ∈ E<sub>f</sub> ⇒ v ∈ S.

<a id="b50"></a>

- If (v, u) ∈ E, must have f(v, u) = 0; otherwise, c<sub>f</sub>(u, v) = f(v, u) &gt; 0 ⇒

<a id="b51"></a>

$$
(u,\allowbreak  v) \in  E_{f} ⇒ v \in  S .
$$

<a id="b52"></a>

- If (u, v), (v, u) ∉ E, must have f(u, v) = f(v, u) = 0.

<a id="b53"></a>

Then,

<a id="b54"></a>

$$
\begin{aligned}f(S,T)&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)-\sum_{v\in T}\sum_{u\in S}0\\&=c(S,T).\end{aligned}
$$

<a id="b55"></a>

By lemma, |f | = f(S, T) = c(S, T).

<a id="b56"></a>

(3) ⇒ (1): An earlier corollary says that the value of any flow is ≤ the capacity of any cut, so that |f | ≤ c(S, T). Therefore, |f | = c(S, T) ⇒ f is a max flow. (theorem) ∎

<a id="b57"></a>

### Ford-Fulkerson algorithm

<a id="b58"></a>

Keep augmenting flow along an augmenting path until there is no augmenting path.

<a id="b59"></a>

Represent the flow attribute using the usual dot-notation, but on an edge: (u, v).f.

<a id="b60"></a>

```
FORD-FULKERSON(G, s, t)
  for each edge (u, v) ∈ G.E
    (u, v).f = 0
  while there is an augmenting path p in G_{f}
    c_{f}(p) = min {c_{f}(u, v) : (u, v) is in p}
    for each edge (u, v) in p  // augment f by c_{f}(p)
      if (u, v) ∈ G.E
        (u, v).f = (u, v).f + c_{f}(p)
      else (v, u).f = (v, u).f − c_{f}(p)
  return f
```

<a id="b61"></a>

#### Analysis

<a id="b62"></a>

If capacities are all integer, then each augmenting path raises |f | by ≥ 1. If max flow is f<sup>∗</sup>, then need ≤ |f<sup>∗</sup>| iterations ⇒ time is O(E |f<sup>∗</sup>|).

<a id="b63"></a>

> \[Handwaving—see textbook for better explanation.\]

<a id="b64"></a>

Note that this running time is <em>not</em> polynomial in input size. It depends on |f<sup>∗</sup>|, which is not a function of |V | and |E|.

<a id="b65"></a>

If capacities are rational, can scale them to integers.

<a id="b66"></a>

If irrational, `FORD-FULKERSON` might never terminate!

<a id="b67"></a>

### Edmonds-Karp algorithm

<a id="b68"></a>

Do `FORD-FULKERSON`, but compute augmenting paths by BFS of G<sub>f</sub>. Augmenting paths are shortest paths s ⇝ t in G<sub>f</sub>, with all edge weights = 1.

<a id="b69"></a>

Edmonds-Karp runs in O(VE<sup>2</sup>) time.

<a id="b70"></a>

To prove, need to look at distances to vertices in G<sub>f</sub>.

<a id="b71"></a>

Let δ<sub>f</sub>(u, v) = shortest path distance u to v in G<sub>f</sub>, with unit edge weights.

<a id="b72"></a>

#### Lemma

<a id="b73"></a>

For all v ∈ V − {s, t}, δ<sub>f</sub>(s, v) increases monotonically with each flow augmentation.

<a id="b74"></a>

<strong><em>Proof</em></strong> Suppose there exists v ∈ V − {s, t} such that some flow augmentation causes δ<sub>f</sub>(s, v) to decrease. Will derive a contradiction.

<a id="b75"></a>

Let f be the flow before the first augmentation that causes a shortest-path distance to decrease, f′ be the flow afterward.

<a id="b76"></a>

Let v be a vertex with minimum δ<sub>f</sub>′(s, v) whose distance was decreased by the augmentation, so that δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v).

<a id="b77"></a>

Let a shortest path s to v in G<sub>f</sub>′ be s ⇝ u → v, so that (u, v) ∈ E<sub>f</sub>′ and δ<sub>f</sub>′(s, v) = δ<sub>f</sub>′(s, u) + 1. (Or δ<sub>f</sub>′(s, u) = δ<sub>f</sub>′(s, v) − 1.)

<a id="b78"></a>

Since δ<sub>f</sub>′(s, u) &lt; δ<sub>f</sub>′(s, v) and how we chose v, we have δ<sub>f</sub>′(s, u) ≥ δ<sub>f</sub>(s, u).

<a id="b79"></a>

#### Claim

<a id="b80"></a>

$$
(u,\allowbreak  v) \notin  E_{f} .
$$

<a id="b81"></a>

<strong><em>Proof of claim</em></strong> If (u, v) ∈ E<sub>f</sub>, then

<a id="b82"></a>

δ<sub>f</sub>(s, v) ≤ δ<sub>f</sub>(s, u) + 1 (triangle inequality)

<a id="b83"></a>

$$
\begin{aligned}&\le\delta_{f^{\prime}}(s,u)+1\\&=\delta_{f^{\prime}}(s,v),\end{aligned}
$$

<a id="b84"></a>

contradicting δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v). (claim) ∎

<a id="b85"></a>

How can (u, v) ∉ E<sub>f</sub> and (u, v) ∈ E<sub>f</sub>′?

<a id="b86"></a>

The augmentation must increase flow v to u.

<a id="b87"></a>

Since Edmonds-Karp augments along shortest paths, the shortest path s to u in G<sub>f</sub> has (v, u) as its last edge.

<a id="b88"></a>

Therefore,

<a id="b89"></a>

$$
\begin{aligned}\delta_{f}(s,v)&=\delta_{f}(s,u)-1\\&\le\delta_{f^{\prime}}(s,u)-1\\&=\delta_{f^{\prime}}(s,v)-2,\end{aligned}
$$

<a id="b90"></a>

contradicting δ<sub>f</sub>′(s, v) &lt; δ<sub>f</sub>(s, v).

<a id="b91"></a>

Therefore, v cannot exist. (lemma) ∎

<a id="b92"></a>

#### Theorem

<a id="b93"></a>

Edmonds-Karp performs O(VE) augmentations.

<a id="b94"></a>

<strong><em>Proof</em></strong> Suppose p is an augmenting path and c<sub>f</sub>(u, v) = c<sub>f</sub>(p). Then call (u, v) a <strong><em>critical</em></strong> edge in G<sub>f</sub>, and it disappears from the residual network after augmenting along p.

<a id="b95"></a>

≥ 1 edge on any augmenting path is critical.

<a id="b96"></a>

Will show that each of the |E| edges can become critical ≤ |V | /2 times.

<a id="b97"></a>

Consider u, v ∈ V such that either (u, v) ∈ E or (v, u) ∈ E. Since augmenting paths are shortest paths, when (u, v) becomes critical the first time, δ<sub>f</sub>(s, v) =

<a id="b98"></a>

$$
δ_{f}(s,\allowbreak  u) + 1 .
$$

<a id="b99"></a>

Augment flow, so that (u, v) disppears from the residual network. This edge cannot reappear in the residual network until flow from u to v decreases, which happens only if (v, u) is on an augmenting path in G<sub>f</sub>′: δ<sub>f</sub>′(s, u) = δ<sub>f</sub>′(s, v) + 1. (f′ is flow when this occurs.)

<a id="b100"></a>

By lemma, δ<sub>f</sub>(s, v) ≤ δ<sub>f</sub>′(s, v) ⇒

<a id="b101"></a>

$$
\begin{aligned}\delta_{f^{\prime}}(s,u)&=\delta_{f^{\prime}}(s,v)+1\\&\ge\delta_{f}(s,v)+1\\&=\delta_{f}(s,u)+2.\end{aligned}
$$

<a id="b102"></a>

Therefore, from the time (u, v) becomes critical to the next time, distance of u from s increases by ≥ 2. Initially, distance to u is ≥ 0, and augmenting path can’t have s, u, and t as intermediate vertices.

<a id="b103"></a>

Therefore, until u becomes unreachable from source, its distance is ≤ |V | − 2 ⇒ after (u, v) becomes critical the first time, it can become critical ≤ (|V | − 2)/2 = |V | /2 − 1 times more ⇒ (u, v) can become critical ≤ |V | /2 times.

<a id="b104"></a>

Since O(E) pairs of vertices can have an edge between them in residual network, total # of critical edges during execution of Edmonds-Karp is O(VE). Since each augmenting path has ≥ 1 critical edge, have O(VE) augmentations. (theorem) ∎

<a id="b105"></a>

Use BFS to find each augmenting path in O(E) time ⇒ O(VE<sup>2</sup>) time.

<a id="b106"></a>

Can get better bounds. \[Push-relabel algorithms in the first three editions of the textbook give O(V<sup>3</sup>). The two sections on push-relabel algorithm were dropped from the fourth edition but are available from the MIT Press website for the book.\]
