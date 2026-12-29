# Johnson’s algorithm

Source pages 255–257 · [中文](../zh/clrs-sup-1-l-23-4.md) · [目录](../目录.md)

[Textbook](clrs-23-3.md#b0)

<a id="b0"></a>

#### Idea

<a id="b1"></a>

If the graph is sparse, it pays to run Dijkstra’s algorithm once from each vertex.

<a id="b2"></a><a id="b3"></a>

If we use a Fibonacci heap for the priority queue, the running time is down to O(V<sup>2</sup> lg V + VE), which is better than `FLOYD-WARSHALL`’s Θ(V<sup>3</sup>) time if $E = o(V^{2})$.

<a id="b4"></a>

But Dijkstra’s algorithm requires that all edge weights be nonnegative.

<a id="b5"></a>

Donald Johnson figured out how to make an equivalent graph that <em>does</em> have all edge weights ≥ 0.

<a id="b6"></a>

### Reweighting

<a id="b7"></a>

Compute a new weight function ŵ such that

<a id="b8"></a>

1\. For all u, v ∈ V, p is a shortest path u ⇝ v using w if and only if p is a shortest path u ⇝ v using ŵ.

<a id="b9"></a>

2\. For all (u, v) ∈ E,ŵ(u, v) ≥ 0.

<a id="b10"></a>

Property (1) says that it suffices to find shortest paths with ŵ. Property (2) says we can do so by running Dijkstra’s algorithm from each vertex.

<a id="b11"></a>

How to come up with ŵ?

<a id="b12"></a>

Lemma shows it’s easy to get property (1):

<a id="b13"></a>

#### Lemma (Reweighting doesn’t change shortest paths)

<a id="b14"></a>

Given a directed, weighted graph G = (V, E), w: E → ℝ. Let h be any function such that h: V → ℝ. For all (u, v) ∈ E, define

<a id="b15"></a>

$$
\hat{w}(u,v)=w(u,v)+h(u)-h(v).
$$

<a id="b16"></a>

Let p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ be any path v<sub>0</sub> ⇝ v<sub>k</sub>.

<a id="b17"></a>

Then p is a shortest path v<sub>0</sub> ⇝ v<sub>k</sub> with w if and only if p is a shortest path v<sub>0</sub> ⇝ v<sub>k</sub> with ŵ. (Formally, w(p) = δ(v<sub>0</sub>, v<sub>k</sub>) if and only if ŵ =δ̂(v<sub>0</sub>, v<sub>k</sub>), where δ̂ is the shortest-path weight with ŵ.)

<a id="b18"></a>

Also, G has a negative-weight cycle with w if and only if G has a negative-weight cycle with ŵ.

<a id="b19"></a>

<strong><em>Proof</em></strong> First, show that ŵ(p) = w(p) + h(v<sub>0</sub>) − h(v<sub>k</sub>):

<a id="b20"></a>

$$
\begin{aligned}\hat w(p)&=\sum_{i=1}^k\hat w(v_{i-1},v_i)\\&=\sum_{i=1}^k(w(v_{i-1},v_i)+h(v_{i-1})-h(v_i))\end{aligned}
$$

<a id="b21"></a>

$$
=\sum^{k}_{i=1}w(v_{i-1},v_{i})+h(v_{0})-h(v_{k})
$$

(sum telescopes)

<a id="b22"></a>

$$
= w(p) + h(v_{0}) - h(v_{k}).
$$

<a id="b23"></a>

Therefore, any path v<sub>0</sub><sup>p</sup>⇝ v<sub>k</sub> has ŵ(p) = w(p) + h(v<sub>0</sub>) − h(v<sub>k</sub>). Since h(v<sub>0</sub>) and h(v<sub>k</sub>) don’t depend on the path from v<sub>0</sub> to v<sub>k</sub>, if one path v<sub>0</sub> ⇝ v<sub>k</sub> is shorter than another with w, it’s also shorter with ŵ.

<a id="b24"></a>

Now show there exists a negative-weight cycle with w if and only if there exists a negative-weight cycle with ŵ:

<a id="b25"></a>

- Let cycle c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩, where v<sub>0</sub> = v<sub>k</sub>.

<a id="b26"></a>

- Then

<a id="b27"></a>

$$
\hat{w}(c)=w(c)+h(v_{0})-h(v_{k})
$$

<a id="b28"></a>

$$
=w(c)
$$

(since v<sub>0</sub> = v<sub>k</sub>).

<a id="b29"></a>

Therefore, c has a negative-weight cycle with w if and only if it has a negative-weight cycle with ŵ. (lemma) ∎

<a id="b30"></a>

So, now to get property (2), we just need to come up with a function h: V → ℝ such that when we compute ŵ(u, v) = w(u, v) + h(u) − h(v), it’s ≥ 0.

<a id="b31"></a>

Do what we did for difference constraints:

<a id="b32"></a>

- G′ = (V′, E′)

<a id="b33"></a>

- V′ = V ∪ {s}, where s is a new vertex.

<a id="b34"></a>

- E′ = E ∪ {(s, v): v ∈ V}.

<a id="b35"></a>

- w(s, v) = 0 for all v ∈ V.

<a id="b36"></a>

- Since no edges enter s, G′ has the same set of cycles as G. In particular, G′ has a negative-weight cycle if and only if G does.

<a id="b37"></a>

Define h(v) = δ(s, v) for all v ∈ V.

<a id="b38"></a>

#### Claim

<a id="b39"></a>

$$
\hat{w}(u,v)=w(u,v)+h(u)-h(v)\ge0.
$$

<a id="b40"></a>

<strong><em>Proof of claim</em></strong> By the triangle inequality,

<a id="b41"></a>

$$
\begin{aligned}\delta(s,v)&\le\delta(s,u)+w(u,v)\\h(v)&\le h(u)+w(u,v).\end{aligned}
$$

<a id="b42"></a>

Therefore, w(u, v) + h(u) − h(v) ≥ 0. (claim) ∎

<a id="b43"></a>

### Johnson’s algorithm

<a id="b44"></a>

```
JOHNSON(G, w)
  compute G′, where G′.V = G.V ∪ {s},
    G′.E = G.E ∪ {(s, v) : v ∈ G.V}, and
    w(s, v) = 0 for all v ∈ G.V
  if BELLMAN-FORD(G′, w, s) == FALSE
    print “the input graph contains a negative-weight cycle”
  else for each vertex v ∈ G′.V
      set h(v) to the value of δ(s, v)
        computed by the Bellman-Ford algorithm
    for each edge (u, v) ∈ G′.E
      ŵ(u, v) = w(u, v) + h(u) − h(v)
    let D = (d_{uv}) be a new n × n matrix
    for each vertex u ∈ G.V
      run DIJKSTRA(G,ŵ, u) to compute δ̂(u, v) for all v ∈ G.V
      for each vertex v ∈ G.V
        d_{uv} =δ̂(u, v) + h(v) − h(u)
    return D
```

<a id="b45"></a>

#### Time

<a id="b46"></a>

- Θ(V + E) to compute G′.

<a id="b47"></a>

- O(VE) to run `BELLMAN-FORD`.

<a id="b48"></a>

- Θ(E) to compute ŵ.

<a id="b49"></a>

- O(V<sup>2</sup> lg V + VE) to run Dijkstra’s algorithm |V | times (using Fibonacci heap).

<a id="b50"></a>

- Θ(V<sup>2</sup>) to compute D matrix.

<a id="b51"></a>

<strong><em>Total:</em></strong> O(V<sup>2</sup> lg V + VE).
