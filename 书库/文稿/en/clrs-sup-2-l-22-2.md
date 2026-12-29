# The Bellman-Ford algorithm

Source pages 551–553 · [中文](../zh/clrs-sup-2-l-22-2.md) · [目录](../目录.md)

[Textbook](clrs-22-1.md#b0)

<a id="b0"></a>

- Allows negative-weight edges.

<a id="b1"></a>

- Computes v.d and v.π for all v ∈ V.

<a id="b2"></a>

- Returns `TRUE` if no negative-weight cycles reachable from s, `FALSE` otherwise.

<a id="b3"></a>

```
BELLMAN-FORD(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  for i = 1 to |G.V| − 1
    for each edge (u, v) ∈ G.E
      RELAX(u, v, w)
  for each edge (u, v) ∈ G.E
    if v.d > u.d + w(u, v)
      return FALSE
  return TRUE
```

<a id="b4"></a>

<strong><em>Time:</em></strong> O(V<sup>2</sup> + VE). The first <strong>for</strong> loop makes |V | − 1 passes over the edges, and each pass takes Θ(V + E) time. We use O rather than Θ because sometimes &lt; |V | − 1 passes are enough ([Exercise 22.1-3](clrs-22-1.md#b31)).

<a id="b5"></a>

#### Example

<a id="b6"></a>

![Diagram from The Bellman-Ford algorithm](../../assets/supfig/c104.svg)

<a id="b7"></a>

Values you get on each pass and how quickly it converges depends on order of relaxation.

<a id="b8"></a>

But guaranteed to converge after |V | − 1 passes, assuming no negative-weight cycles.

<a id="b9"></a>

<strong><em>Proof</em></strong> Use path-relaxation property.

<a id="b10"></a><a id="b11"></a>

Let v be reachable from s, and let p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ be a shortest path from s to v, where v<sub>0</sub> = s and v<sub>k</sub> = v. Since p is acyclic, it has ≤ |V | − 1 edges, so that $k \le  |V | - 1$.

<a id="b12"></a>

Each iteration of the <strong>for</strong> loop relaxes all edges:

<a id="b13"></a>

- First iteration relaxes (v<sub>0</sub>, v<sub>1</sub>).

<a id="b14"></a>

- Second iteration relaxes (v<sub>1</sub>, v<sub>2</sub>).

<a id="b15"></a>

- kth iteration relaxes (v<sub>k −1</sub>, v<sub>k</sub>).

<a id="b16"></a>

By the path-relaxation property, v.d = v<sub>k</sub>.d = δ(s, v<sub>k</sub>) = δ(s, v). ∎

<a id="b17"></a>

How about the `TRUE/FALSE` return value?

<a id="b18"></a>

- Suppose there is no negative-weight cycle reachable from s.

<a id="b19"></a>

At termination, for all (u, v) ∈ E,

<a id="b20"></a>

$$
v.d = δ(s,\allowbreak  v)
$$

<a id="b21"></a>

$$
\le\delta(s,u)+w(u,v)
$$

(triangle inequality)

<a id="b22"></a>

$$
= u.d + w(u,\allowbreak  v).
$$

<a id="b23"></a>

So `BELLMAN-FORD` returns `TRUE`.

<a id="b24"></a>

- Now suppose there exists negative-weight cycle c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩, where v<sub>0</sub> = v<sub>k</sub>, reachable from s.

<a id="b25"></a>

$$
\text{Then }\sum_{i=1}^k w(v_{i-1},v_i)<0.
$$

<a id="b26"></a>

Suppose (for contradiction) that `BELLMAN-FORD` returns `TRUE`.

<a id="b27"></a>

Then v<sub>i</sub>.d ≤ v<sub>i −1</sub>.d + w(v<sub>i −1</sub>, v<sub>i</sub>) for i = 1, 2, …, k.

<a id="b28"></a>

Sum around c:

<a id="b29"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&\le\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i)\end{aligned}
$$

<a id="b30"></a>

Each vertex appears once in each summation $\sum^{k}_{i=1}v_{i}.\mathit{d}$ and $\sum^{k}_{i=1}v_{i-1}.\mathit{d}\Rightarrow$

<a id="b31"></a>

$$
0\le\sum^{k}_{i=1}w(v_{i-1},v_{i}).
$$

<a id="b32"></a>

Contradicts c being a negative-weight cycle. ∎
