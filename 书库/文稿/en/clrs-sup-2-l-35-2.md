# Vertex cover

Source pages 719–720 · [中文](../zh/clrs-sup-2-l-35-2.md) · [目录](../目录.md)

[Textbook](clrs-35-1.md#b0)

<a id="b0"></a>

<strong>Input:</strong> Undirected graph G = (V, E).

<a id="b1"></a>

<strong>Output:</strong> A minimum-size subset V′ ⊆ V such that each edge in E is incident on at least one vertex in V′.

<a id="b2"></a>

It’s the optimization version of an NP-complete problem.

<a id="b3"></a>

```
APPROX-VERTEX-COVER(G)
  C = ∅
  E′ = G.E
  while E′ ≠ ∅
    let (u, v) be an arbitrary edge of E′
    C = C ∪ {u, v}
    remove from E′ edge (u, v) and every edge incident on either u or v
  return C
```

<a id="b4"></a>

<strong><em>Example:</em></strong> Edges considered are shaded. Vertices are circled as they are added to the vertex cover C. Edges are dashed as they are removed from E′.

<a id="b5"></a>

![Diagram from Vertex cover](../../assets/supfig/c134.svg)

<a id="b6"></a>

<strong><em>Running time:</em></strong> Using adjacency lists to represent E′, O(V + E).

<a id="b7"></a>

#### Theorem

<a id="b8"></a>

`APPROX-VERTEX-COVER` is a polynomial-time 2-approximation algorithm.

<a id="b9"></a>

<strong><em>Proof</em></strong> Already shown that it runs in polynomial time. Need to show that it produces a vertex cover, and that the size of the vertex cover it produces is within a factor of 2 of optimal.

<a id="b10"></a>

The procedure produces a vertex cover because it loops until every edge in E′ has been covered by some vertex in C.

<a id="b11"></a>

Now let C<sup>∗</sup> be an optimal vertex cover. Need to show that |C | ≤ 2 |C<sup>∗</sup>|. Let A be the set of edges chosen in the <strong>while</strong> loop. To cover the edges in A, any vertex cover—including C<sup>∗</sup>—must include at least one endpoint of each edge in A. No two edges in A share an endpoint (once we pick an edge, all other edges incident on its endpoints are removed from E′).

<a id="b12"></a>

![Diagram from Vertex cover](../../assets/supfig/c135.svg)

<a id="b13"></a>

For every vertex in C<sup>∗</sup>, there is at most one edge of A, so that |C<sup>∗</sup>| ≥ |A|.

<a id="b14"></a>

Each time `APPROX-VERTEX-COVER` chooses an edge, neither of the endpoints can be in C. That means each edge chosen puts two vertices into C, so that |C | = 2 |A|. Therefore,

<a id="b15"></a>

$$
\begin{aligned}|C|&=2|A|\\&\le2|C^\ast |.\qquad\blacksquare\end{aligned}
$$

<a id="b16"></a>

How did this proof work when we don’t even know the size of an optimal vertex cover? We got a lower bound on its size (|C<sup>∗</sup>| ≥ |A|) and then found an upper bound on the size of the approximate vertex cover that was within a factor of 2 of the lower bound.
