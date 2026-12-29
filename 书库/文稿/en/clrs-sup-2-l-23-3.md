# Floyd-Warshall algorithm

Source pages 581–583 · [中文](../zh/clrs-sup-2-l-23-3.md) · [目录](../目录.md)

[Textbook](clrs-23-2.md#b0)

<a id="b0"></a>

A different dynamic-programming approach.

<a id="b1"></a><a id="b2"></a>

For path p = ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>l</sub>⟩, an <strong><em>intermediate vertex</em></strong> is any vertex of p other than v<sub>1</sub> or v<sub>l</sub>.

<a id="b3"></a>

Let d<sup>(k)</sup><sub>ij</sub> = shortest-path weight of any path i ⇝ j with all intermediate vertices in {1, 2, …, k}.

<a id="b4"></a>

Consider a shortest path i<sup>p</sup>⇝ j with all intermediate vertices in {1, 2, …, k}:

<a id="b5"></a>

- If k is not an intermediate vertex, then all intermediate vertices of p are in

<a id="b6"></a>

$$
\{ 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  k - 1\} .
$$

<a id="b7"></a>

- If k is an intermediate vertex:

<a id="b8"></a>

![Diagram from Floyd-Warshall algorithm](../../assets/supfig/c109.svg)

<a id="b9"></a>

### Recursive formulation

<a id="b10"></a>

$$
d_{ij}^{(k)}=\begin{cases}w_{ij}&\text{if }k=0,\\\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}&\text{if }k\ge1.\end{cases}
$$

<a id="b11"></a>

Have d<sup>(0)</sup><sub>ij</sub> = w<sub>ij</sub> because can’t have intermediate vertices ⇒ ≤ 1 edge.

<a id="b12"></a>

Want $D^{(n)}=\left(d_{ij}^{(n)}\right)$, since all vertices numbered ≤ n.

<a id="b13"></a>

### Compute bottom-up

<a id="b14"></a>

Compute in increasing order of k:

<a id="b15"></a>

```
FLOYD-WARSHALL(W, n)
  D^{(0)} = W
  for k = 1 to n
    let D^{(k)}=\left(d_{ij}^{(k)}\right) be a new n × n matrix
    for i = 1 to n
      for j = 1 to n
        d_{ij}^{(k)}=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}
  return D^{(n)}
```

<a id="b16"></a>

Can drop superscripts. (See [Exercise 23.2-4](clrs-23-2.md#b43) in text.)

<a id="b17"></a>

#### Time

<a id="b18"></a>

$$
\Theta (n^{3}) .
$$

<a id="b19"></a>

### Computing predecessors

<a id="b20"></a><a id="b21"></a>

Can compute predecessor matrix Π while computing the D matrices. Let $\Pi^{(k)}=(\pi_{ij}^{(k)})$ for $k=0,1,\ldots,n$.

<a id="b22"></a>

Define π<sup>(k)</sup><sub>ij</sub> recursively. For k = 0, a shortest path from i to j has no intermediate vertices:

<a id="b23"></a>

$$
\pi_{ij}^{(0)}=\begin{cases}\mathrm{NIL}&\text{if }i=j\text{ or }w_{ij}=\infty,\\i&\text{if }i\ne j\text{ and }w_{ij}<\infty.\end{cases}
$$

<a id="b24"></a>

For k ≥ 1:

<a id="b25"></a><a id="b26"></a>

- If shortest path from i to j has k as an intermediate vertex, then it’s i ⇝ k ⇝ j where k ≠ j. Choose j’s predecessor to be the predecessor of j on a shortest path from k to j with all intermediate vertices &lt; k: π<sup>(k)</sup><sub>ij</sub> = π<sup>(k −1)</sup><sub>kj</sub>.

<a id="b27"></a><a id="b28"></a>

- Otherwise, shortest path from i to j does not have k as an intermediate vertex. Keep the same predecessor as shortest path from i to j with all intermediate vertices &lt; k: π<sup>(k)</sup><sub>ij</sub> = π<sup>(k −1)</sup><sub>ij</sub>.

<a id="b29"></a>

### Transitive closure

<a id="b30"></a>

Given G = (V, E), directed.

<a id="b31"></a>

Compute G<sup>∗</sup> = (V, E<sup>∗</sup>).

<a id="b32"></a>

- E<sup>∗</sup> = {(i, j): there is a path i ⇝ j in G}.

<a id="b33"></a>

Could assign weight of 1 to each edge, then run `FLOYD-WARSHALL`.

<a id="b34"></a>

- If d<sub>ij</sub> &lt; n, then there is a path i ⇝ j.

<a id="b35"></a>

- Otherwise, d<sub>ij</sub> = ∞ and there is no path.

<a id="b36"></a>

#### Simpler way

<a id="b37"></a>

Substitute other values and operators in `FLOYD-WARSHALL`.

<a id="b38"></a>

- Use unweighted adjacency matrix

<a id="b39"></a>

- min → ∨ (OR)

<a id="b40"></a>

- + → ∧ (AND)

<a id="b41"></a>

$$
\begin{aligned}&\bullet\quad t_{ij}^{(k)}=\begin{cases}1&\text{if there is path }i\leadsto j\text{ with all intermediate vertices in }\{1,2,\ldots,k\},\\0&\text{otherwise}.\end{cases}\\&\bullet\quad t_{ij}^{(0)}=\begin{cases}0&\text{if }i\ne j\text{ and }(i,j)\notin E,\\1&\text{if }i=j\text{ or }(i,j)\in E.\end{cases}\end{aligned}
$$

<a id="b42"></a>

- $t_{ij}^{(k)}=t_{ij}^{(k-1)}\lor\left(t_{ik}^{(k-1)}\land t_{kj}^{(k-1)}\right)$.

<a id="b43"></a>

```
TRANSITIVE-CLOSURE(G, n)
  let T^{(0)}=\left(t_{ij}^{(0)}\right) be a new n × n matrix
  for i = 1 to n
    for j = 1 to n
      if i == j or (i, j) ∈ G.E
        t^{(0)}_{ij} = 1
      else t^{(0)}_{ij} = 0
  for k = 1 to n
    let T^{(k)}=\left(t_{ij}^{(k)}\right) be a new n × n matrix
    for i = 1 to n
      for j = 1 to n
        t_{ij}^{(k)}=t_{ij}^{(k-1)}\lor\left(t_{ik}^{(k-1)}\land t_{kj}^{(k-1)}\right)
  return T^{(n)}
```

<a id="b44"></a>

#### Time

<a id="b45"></a>

Θ(n<sup>3</sup>), but simpler operations than `FLOYD-WARSHALL`.
