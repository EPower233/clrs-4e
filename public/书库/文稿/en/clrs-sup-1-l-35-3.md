# Traveling-salesperson problem

Source pages 322–325 · [中文](../zh/clrs-sup-1-l-35-3.md) · [目录](../目录.md)

[Textbook](clrs-35-2.md#b0)

<a id="b0"></a>

Also known as TSP.

<a id="b1"></a>

<strong>Input:</strong> A complete undirected graph G = (V, E) with a nonnegative cost c(u, v) for each edge (u, v) ∈ E.

<a id="b2"></a>

<strong>Output:</strong> A <strong><em>tour</em></strong> (a hamiltonian cycle—a cycle that visits every vertex) with minimum total cost.

<a id="b3"></a>

Also the optimization version of an NP-complete problem.

<a id="b4"></a>

### With the triangle inequality

<a id="b5"></a>

Assume that the triangle inequality holds:

<a id="b6"></a>

$$
c(u,\allowbreak  w) \le  c(u,\allowbreak  v) + c(v,\allowbreak  w)
$$

<a id="b7"></a>

for all u, v, w ∈ V. The triangle inequality does not always hold, but it does when the vertices are points in the plane and the costs are euclidean distances between vertices. (Other cost functions can satisfy the triangle inequality.)

<a id="b8"></a>

TSP is NP-complete even when the triangle inequality holds. The book shows that if the triangle inequality does not hold, then there is no polynomial-time approximation algorithm with a constant approximation ratio unless P = NP. So we’ll concentrate on when the triangle inequality holds.

<a id="b9"></a>

<strong><em>Idea:</em></strong> Construct a minimum spanning tree, do a preorder walk of the tree, and construct the TSP tour in the order in which each vertex is first visited during the preorder walk.

<a id="b10"></a>

```
APPROX-TSP(G, c)
  select a vertex r ∈ G.V to be a root vertex
  call MST-PRIM(G, c, r) to construct a minimum spanning tree T
  perform a preorder walk of T, and make a list H of vertices,
    ordered according to when first visited
  return the list H as the tour
```

<a id="b11"></a>

<strong><em>Example:</em></strong> Using euclidean distance.

<a id="b12"></a>

![Diagram from Traveling-salesperson problem](../../assets/supfig/c136.svg)

<a id="b13"></a>

(a) A complete undirected graph.

<a id="b14"></a>

(b) A minimum spanning tree with root a.

<a id="b15"></a>

(c) A preorder walk of the spanning tree, with a dot next to each vertex the first time it’s visited.

<a id="b16"></a>

(d) The tour obtained by visiting the vertices in that order. Its total cost is approximately 19.074.

<a id="b17"></a>

(e) An optimal tour with cost approximately 14.715.

<a id="b18"></a>

<strong><em>Time:</em></strong> Easy to make Prim’s algorithm run in O(V<sup>2</sup>) time. The rest is Θ(V), so total running time is O(V<sup>2</sup>).

<a id="b19"></a>

#### Theorem

<a id="b20"></a>

`APPROX-TSP-TOUR` is a polynomial-time 2-approximation algorithm for the traveling-salesperson problem with the triangle inequality.

<a id="b21"></a>

<strong><em>Proof</em></strong> Already shown that it runs in polynomial time. It’s obvious that it produces a tour. Need to show that the cost of the tour is at most 2 times the cost of an optimal tour. For any subset A ⊆ E of edges, let $c(A)=\sum_{(u,v)\in A}c(u,v)$ be the total cost of the edges in A.

<a id="b22"></a>

Let H<sup>∗</sup> be an optimal tour. Delete any edge from H<sup>∗</sup>, and get a spanning tree T<sup>∗</sup> whose cost is no greater than the cost of H<sup>∗</sup>, since all edge weights are nonnegative. Since the minimum spanning tree T computed in `APPROX-TSP` has a cost at most that of T<sup>∗</sup>, have

<a id="b23"></a>

$$
c(T) \le  c(T^{∗}) \le  c(H^{∗}).
$$

<a id="b24"></a>

Instead of the preorder walk, think of the <strong><em>full walk</em></strong> of T, which lists each vertex whenever it’s visited, including when returning from a visit to a subtree. In the example above, a full walk of T visits vertices in the order

<a id="b25"></a>

$$
a,\allowbreak  b,\allowbreak  c,\allowbreak  b,\allowbreak  h,\allowbreak  b,\allowbreak  a,\allowbreak  d,\allowbreak  e,\allowbreak  f,\allowbreak  e,\allowbreak  g,\allowbreak  e,\allowbreak  d,\allowbreak  a.
$$

<a id="b26"></a>

The full walk, call it W, visits every edge exactly twice, so c(W) = 2c(T). \[We’re extending the cost notation to allow edges to appear mulitple times—twice in this case—in the summation.\] So now we have

<a id="b27"></a>

$$
c(W) = 2c(T) \le  2c(H^{∗}).
$$

<a id="b28"></a>

The full walk W is not a tour, since it visits some vertices more than once. Instead, remove vertices from W to make it a tour by leaving only the first instance of each vertex in W. By the triangle inequality, the total length cannot increase by removing a vertex: if the full walk contains vertices u, v, w in order, then by removing v, we have c(u, w) ≤ c(u, v) + c(v, w). What we get is the tour H, where c(H) ≤ c(W). And now

<a id="b29"></a>

$$
\begin{aligned}c(H)&\le c(W)\\&\le2c(H^\ast).\qquad\blacksquare\end{aligned}
$$

<a id="b30"></a>

> \[This algorithm is nowhere near the best approximation algorithm for the traveling-salesperson problem. Much better approximations are possible.\]

<a id="b31"></a>

### Without the triangle inequality

<a id="b32"></a>

> \[This material assumes that students understand that there is a polynomial-time algorithm for the hamiltonian-cycle problem if and only if P = NP. Otherwise, you need to present some background material on P = NP.\]

<a id="b33"></a>

If we cannot assume that the cost function satisfies the triangle inquality, then we cannot find good approximate tours in polynomial time unless P = NP.

<a id="b34"></a>

#### Theorem

<a id="b35"></a>

If P ≠ NP, then for any constant ρ ≥ 1, there is no polynomial-time ρ-approximation algorithm for the general traveling-salesperson problem.

<a id="b36"></a>

#### Proof

<a id="b37"></a>

<strong><em>Idea:</em></strong> Proof by contradiction. Assume that a polynomial-time ρ-approximation algorithm exists. Given an instance of the hamiltonian-cycle problem, create in polynomial time an instance of TSP that has a small optimal value if the original graph has a hamiltonian cycle, but a high optimal value if the original graph does not have a hamiltonian cycle. Then use the ρ-approximation algorithm to get an approximate bound on the cost of the TSP tour. This bound is low if and only if the original graph has a hamiltonian cycle. Then we have a way to solve the hamiltonian-cycle problem in polynomial time.

<a id="b38"></a>

Given an undirected graph G = (V, E) as an instance of the hamiltonian-cycle problem, suppose that there is a ρ-approximation algorithm for TSP. Create an instance G′ = (V, E′) of TSP. G′ is a complete graph:

<a id="b39"></a>

E′ = {(u, v): u, v ∈ V and u ≠ v}.

<a id="b40"></a>

Without loss of generality, assume that ρ is an integer, rounding up if necessary. Define integer edge costs in E′:

<a id="b41"></a>

$$
c(u,v)=\begin{cases}1&\text{if }(u,v)\in E,\\\rho\,|V|+1&\text{if }(u,v)\notin E.\end{cases}
$$

<a id="b42"></a>

Easy to create G′ and c in polynomial time.

<a id="b43"></a>

We will show that G has hamiltonian cycle if and only if G′ with cost c has a tour with cost |V |, which means that G has hamiltonian cycle if and only if the approximation algorithm A would find a tour with cost at most ρ |V |.

<a id="b44"></a>

If G has a hamiltonian cycle H, then the edges of H each have cost 1 in G′, and so G′ has a tour with cost |V |. The approximation algorithm would find a tour with cost at most ρ |V |.

<a id="b45"></a>

If G does not have a hamiltonian cycle, then any tour of G′ must use some edge not in E. This edge has cost ρ |V | + 1. The tour of G′ has at most |V | − 1 edges with cost 1, and so the cost of the tour is at least

<a id="b46"></a>

$$
(ρ |V | + 1) + (|V | - 1) = ρ |V | + |V |.
$$

<a id="b47"></a>

Therefore, the lowest tour cost that the approximation algorithm A could give is ρ |V | + |V |, which is greater than |V |.

<a id="b48"></a>

So if A gives a tour with cost at most ρ |V |, then G has a hamiltonian cycle, and if A gives a tour with cost at least ρ |V | + |V |, then G does not contain a hamiltonian cycle. Thus, there is no polynomial-time ρ-approximation algorithm for the general TSP unless P = NP. ∎
