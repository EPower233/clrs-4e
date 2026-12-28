# Maximum matching in bipartite graphs

Source pages 635–643 · [中文](../zh/clrs-sup-2-l-25-1.md) · [目录](../目录.md)

<a id="b0"></a>

[Section 24.3](clrs-24-3.md) uses maximum flow to find a maximum bipartite matching. Here, we see a more efficient method, the Hopcroft-Karp algorithm, which takes $O(\sqrt{V}E)$ time.

<a id="b1"></a>

#### Definitions

<a id="b2"></a>

Graph G = (V, E), matching M ⊆ E.

<a id="b3"></a>

- <strong><em>Matched vertex</em></strong>: has an incident edge in M. Otherwise, the vertex is <strong><em>un</em><em>matched</em></strong>.

<a id="b4"></a>

- <strong><em>Maximal matching</em></strong>: a matching that you cannot add any other edges to: if M is a matching, it is a maximal matching if for all e ∈ E − M, M ∪ {e} is not a matching. A maximum matching is always maximal, but a maximal matching is not always maximum.

<a id="b5"></a>

- M<strong><em>-alternating path</em></strong>: a simple path whose edges alternate between being in M and E − M.

<a id="b6"></a>

- M<strong><em>-augmenting path</em></strong>: an M alternating path whose first and last edges belong to E − M. (Also called an augmenting path with respect to M.) Contains 1 more edge in E − M than in M ⇒ has an odd number of edges.

<a id="b7"></a>

### M-augmenting paths

<a id="b8"></a>

The key to Hopcroft-Karp. If you have a matching M and an M -augmenting path P, then make a new matching with 1 more edge than M by

<a id="b9"></a>

- Removing from M the edges that are in P.

<a id="b10"></a>

- Adding to M the edges in P that are in E − M.

<a id="b11"></a>

Since P contains 1 more edge from E − M than from M, the new matching has 1 edge more than the old matching.

<a id="b12"></a>

<strong><em>Symmetric difference:</em></strong> For sets X, Y, X ⊕ Y = (X − Y) ∪(Y − X) = (X ∪ Y) − (X ∩ Y) = the elements in either X or Y, but not in both.

<a id="b13"></a>

⊕ is commutative and associative. Identity is the empty set.

<a id="b14"></a>

Formally, use symmetric difference to create a new matching from M and an M -augmenting path:

<a id="b15"></a>

#### Lemma

<a id="b16"></a>

Let M be a matching and P be an M -augmenting path. Then M′ = M ⊕ P is also a matching with |M′| = |M | + 1.

<a id="b17"></a>

> \[Proof omitted, but the figure below shows the idea. The left part shows a matching M consisting of 4 edges, drawn with heavy lines and matched vertices drawn with heavy outlines. The middle part shows an M -augmenting path P, drawn with dashed lines. The right part shows the matching M′ = M ⊕ P consisting of 5 edges. 2 edges leave the matching, and 3 edges enter, for a net gain of 1 edge.\]

<a id="b18"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c116.svg)

<a id="b19"></a>

#### Corollary

<a id="b20"></a>

Let M be a matching and P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub> be vertex-disjoint augmenting paths. Then M′ = M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>) is a matching with |M′| = |M | + k.

<a id="b21"></a>

<strong><em>Proof</em></strong> Induction on i using the lemma shows that M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>i −1</sub>) is a matching with |M | + i − 1 edges and P<sub>i</sub> is an augmenting path with respect to

<a id="b22"></a>

$$
M ⊕ (P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{i -1}) .  \blacksquare
$$

<a id="b23"></a>

Examine the symmetric difference between 2 matchings:

<a id="b24"></a>

#### Lemma

<a id="b25"></a>

Let M and M<sup>∗</sup> be matchings in G = (V, E). Consider G′ = (V, E′), where E′ = M ⊕ M<sup>∗</sup>. Then, G′ is a disjoint union of simple paths, simple cycles, and/or isolated vertices. Edges in each simple path or simple cycle alternate between M and M<sup>∗</sup>. If |M<sup>∗</sup>| &gt; |M |, then G′ contains ≥ |M<sup>∗</sup>| − |M | vertex-disjoint M -augmenting paths.

<a id="b26"></a>

<strong><em>Proof</em></strong> ≤ 1 edge from M and ≤ 1 edge from M<sup>∗</sup> can be incident on each vertex. ⇒ ≤ 2 edges from E′ are incident on each vertex. ⇒ Each connected component of G′ is either a singleton vertex, an even-length simple cycle with edges alternately in M and M<sup>∗</sup>, or a path with edges alternately in M and M<sup>∗</sup>.

<a id="b27"></a>

E′ = M ⊕ M<sup>∗</sup> = (M ∪ M<sup>∗</sup>) − (M ∩ M<sup>∗</sup>) and |M<sup>∗</sup>| &gt; |M |

<a id="b28"></a>

⇒ E′ contains |M<sup>∗</sup>| − |M | more edges from M<sup>∗</sup> than from M. Each cycle in G′ has even number of edges, and they alternate between M and M<sup>∗</sup>. ⇒ The paths in G′ account for the extra |M<sup>∗</sup>| − |M | edges from M<sup>∗</sup>. Each such path starts and ends with edges in M, with 1 more edge from M than M<sup>∗</sup>, or starts and ends with edges in M<sup>∗</sup>, with 1 more edge from M<sup>∗</sup> than M. E′ contains |M<sup>∗</sup>| − |M | more edges from M<sup>∗</sup> than from M ⇒ ≥ |M<sup>∗</sup>| − |M | paths with 1 more edge from M<sup>∗</sup> than M, and each is an M -augmenting path. ⇒ ≥ |M<sup>∗</sup>| − |M | M -augmenting paths. Each vertex has ≤ 2 incident edges from E′ ⇒ these paths are vertex-disjoint. ∎

<a id="b29"></a>

Can design an algorithm to find a maximum matching by repeatedly finding augmenting paths to increase the size of the matching. Stop when there are no more augmenting paths:

<a id="b30"></a>

#### Corollary

<a id="b31"></a>

M is a maximum matching if and only if there are no M -augmenting paths.

<a id="b32"></a>

<strong><em>Proof</em></strong> ⇐: If there is an M -augmenting path P, then M ⊕ P is a matching with 1 more edge than M ⇒ M is not a maximum matching.

<a id="b33"></a>

⇒: Let M<sup>∗</sup> be a maximum matching and M be a matching that is not maximum. By the lemma, there are at least |M<sup>∗</sup>| − |M | &gt; 0 vertex-disjoint M -augmenting paths. ∎

<a id="b34"></a>

Have enough for a maximum-matching algorithm already:

<a id="b35"></a>

- Start with matching M empty.

<a id="b36"></a>

- Repeatedly run either BFS or DFS from an unmatched vertex, taking alternating paths, until finding another unmatched vertex.

<a id="b37"></a>

- Use the M -augmenting path to increment the size of M.

<a id="b38"></a>

- Runs in O(VE) time.

<a id="b39"></a>

### Hopcroft-Karp algorithm

<a id="b40"></a>

Runs in $O(\sqrt{V}E)$ time.

<a id="b41"></a>

Starts with an empty matching M. Repeatedly finds a maximal set of vertex-disjoint M -augmenting paths and updates M according to the corollary of the first lemma above. Stops when there are no M -augmenting paths, so that the matching is maximum according to the corollary of the second lemma above.

<a id="b42"></a>

```
HOPCROFT-KARP(G)
  M = ∅
  repeat
    let 𝓟 = {P₁, P₂, …, P_{k}} be a maximal set of vertex-disjoint
      shortest M -augmenting paths
    M = M ⊕ (P₁ ∪ P₂ ∪ ⋯ ∪ P_{k})
  until 𝓟 == ∅
  return M
```

<a id="b43"></a>

Need to show:

<a id="b44"></a>

- How to find a maximal set of vertex-disjoint shortest M -augmenting paths in O(E) time.

<a id="b45"></a>

- That the <strong>repeat</strong> loop iterates $O(\sqrt{V})$ times.

<a id="b46"></a>

#### How to find a maximal set of M-augmenting shortest paths

<a id="b47"></a>

Three phases:

<a id="b48"></a>

1\. Using matching M, form a directed version G<sub>M</sub> of the undirected bipartite graph G.

<a id="b49"></a>

2\. Create a dag H from G<sub>M</sub> using a variant of BFS.

<a id="b50"></a>

3\. Find a maximal set of vertex-disjoint shortest M -augmenting paths by running a variant of DFS on H<sup>T</sup>, the transpose of H. (H acyclic ⇒ H<sup>T</sup> acyclic.)

<a id="b51"></a>

#### Creating G<sub>M</sub>

<a id="b52"></a>

Think of an M -augmenting path P as starting at some unmatched vertex in L, traversing an odd number of edges, and ending at some unmatched vertex in R.

<a id="b53"></a>

- Edges in P going L → R belong to E − M.

<a id="b54"></a>

- Edges in P going R → L belong to M.

<a id="b55"></a>

Create G<sub>M</sub> by directing the edges as above: G<sub>M</sub> = (V, E<sub>M</sub>),

<a id="b56"></a>

$$
E_M=\{(l,r):{l\in L},{r\in R},\text{ and }(l,r)\in E-M\}
$$

(edges from L to R)

<a id="b57"></a>

$$
\cup\{(r,l):{r\in R},{l\in L},\text{ and }(l,r)\in M\}
$$

(edges from R to L).

<a id="b58"></a>

<strong><em>Example:</em></strong> The graph G and first matching M from the previous example on the left and G<sub>M</sub> on the right.

<a id="b59"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c117.svg)

<a id="b60"></a>

#### Creating H

<a id="b61"></a>

Dag H = (V<sub>H</sub>, E<sub>H</sub>) has layers of vertices, according to minimum BFS distance from any unmatched vertex in L.

<a id="b62"></a>

- Vertices in L are in even-numbered layers.

<a id="b63"></a>

- Vertices in R are in odd-numbered layers.

<a id="b64"></a>

- If q = smallest distance in G<sub>M</sub> from any unmatched vertex in L to an unmatched vertex in R, then the last layer is numbered q.

<a id="b65"></a>

- Vertices with distance &gt; q do not appear in H.

<a id="b66"></a>

E<sub>H</sub> = {(l, r) ∈ E<sub>M</sub>: r.d ≤ q and r.d = l.d + 1} ∪ {(r, l) ∈ E<sub>M</sub>: l.d ≤ q},

<a id="b67"></a>

where d means breadth-first distance in G<sub>M</sub> from any unmatched vertex in L.

<a id="b68"></a>

Omit edges that don’t go between consecutive layers or go beyond layer q.

<a id="b69"></a>

<strong><em>Example:</em></strong> G<sub>M</sub> on left, H on right, q = 3. Numbers next to vertices are breadth-first distances. Because l<sub>7</sub> and r<sub>8</sub> have distances &gt; 3, they are not in H. r<sub>5</sub> is in H, even though it is matched, because its distance is ≤ 3.

<a id="b70"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c118.svg)

<a id="b71"></a>

Run BFS on G<sub>M</sub> to determine vertex distances, but starting from all unmatched vertices in L. In BFS code, replace the root vertex (s) by the set of unmatched vertices in L.

<a id="b72"></a>

Every path in H from a vertex in layer 0 to an unmatched vertex in layer q corresponds to a shortest M -augmenting path in G. (Use the undirected versions of the directed edges in H.) Every shortest M -augmenting path in G is in H.

<a id="b73"></a>

#### Finding a maximal set of vertex-disjoint shortest M-augmenting paths

<a id="b74"></a>

- Create H<sup>T</sup>.

<a id="b75"></a>

- For each unmatched vertex r in layer q, perform depth-first search starting from r until either reaching a vertex in layer 0 or determining that no vertex in layer 0 is reachable. \[Paths found by DFS are indicated by dashed edges in the following figure.\]

<a id="b76"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c119.svg)

<a id="b77"></a>

- No need to keep discovery or finishing times. But need to keep track of which vertices have been discovered in any search because a vertex is searched from only when it is first discovered in any search.

<a id="b78"></a>

- Keep track of predecessors to trace paths from layer 0 back to layer q.

<a id="b79"></a>

- If a search from an unmatched vertex r in layer q does not reach a vertex in layer 0, then no M -augmenting path from r goes into the maximal set.

<a id="b80"></a>

- The maximal set of vertex-disjoint shortest M -augmenting paths found might not be maximum. Here is a maximum set in the above example:

<a id="b81"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c120.svg)

<a id="b82"></a>

The Hopcroft-Karp algorithm needs only a maximal set, not necessarily a maximum set.

<a id="b83"></a>

#### Analysis of the 3 phases

<a id="b84"></a>

Need to show that all 3 phases take O(E) time.

<a id="b85"></a>

Assume that in G, each vertex has ≥ 1 incident edge ⇒ |V | = O(E)

<a id="b86"></a>

$$
⇒ |V | + |E| = O(E) .
$$

<a id="b87"></a>

1\. Creating G<sub>M</sub>: Direct each edge of G. O(E). |V<sub>M</sub>| = |V |, |E<sub>M</sub>| = |E|.

<a id="b88"></a>

2\. Creating H: Perform BFS on G<sub>M</sub>. Can stop once the first distance in the BFS queue exceeds q. Dag H has |V<sub>H</sub>| ≤ |V<sub>M</sub>|, |E<sub>H</sub>| ≤ |E<sub>M</sub>|. O(V<sub>M</sub> + E<sub>M</sub>) =

<a id="b89"></a>

$$
O(E_{M}) = O(E) .
$$

<a id="b90"></a>

3\. Finding a maximal set of vertex-disjoint shortest M -augmenting paths: Third phase performs DFS from unmatched vertices in layer q. Vertex is not searched from after it is first discovered. O(V<sub>H</sub> + E<sub>H</sub>) = O(E).

<a id="b91"></a>

4\. Updating the matching from the M -augmenting paths takes O(E) time.

<a id="b92"></a>

Therefore, each iteration of the <strong>repeat</strong> loop takes O(E) time.

<a id="b93"></a>

#### Bounding the iterations of the repeat loop

<a id="b94"></a>

Start by showing that after each iteration of the <strong>repeat</strong> loop, the augmenting path length increases.

<a id="b95"></a>

#### Lemma

<a id="b96"></a>

Let

<a id="b97"></a>

- M be a matching,

<a id="b98"></a>

- q be the length of a shortest M -augmenting path,

<a id="b99"></a>

- 𝓟 = {P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub>} be a maximal set of vertex-disjoint shortest paths of length q,

<a id="b100"></a>

- M′ = M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>), and

<a id="b101"></a>

- P be a shortest M′-augmenting path.

<a id="b102"></a>

Then, P has more than q edges.

<a id="b103"></a>

<strong><em>Proof</em></strong> Consider separately cases where P is vertex-disjoint from the augmenting paths in 𝓟 and where it is not.

<a id="b104"></a>

Assume that P is vertex-disjoint from all augmenting paths in 𝓟. P contains edges in M but not in any of P<sub>1</sub>, …, P<sub>k</sub> ⇒ P is also an M -augmenting path. P disjoint from P<sub>1</sub>, …, P<sub>k</sub>, P is an M -augmenting path, 𝓟 is a maximal set of shortest M -augmenting paths ⇒ P is longer than any of the paths in 𝓟, which have q edges ⇒ P has more than q edges.

<a id="b105"></a>

Now assume that P visits at least 1 vertex from the M -augmenting paths in 𝓟. By corollary of first lemma, M′ is a matching with |M′| = |M | + k. By first lemma, M′ ⊕ P is a matching with |M′ ⊕ P | = |M′| + 1 = |M | + k + 1. Let A = M ⊕ M′ ⊕ P.

<a id="b106"></a>

#### Claim

<a id="b107"></a>

$$
A = (P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{k}) ⊕ P .
$$

<a id="b108"></a>

#### Proof of claim

<a id="b109"></a>

$$
\begin{aligned}A&=M\oplus M^{\prime}\oplus P\\&=M\oplus(M\oplus(P_{1}\cup P_{2}\cup\cdots\cup P_{k}))\oplus P\end{aligned}
$$

<a id="b110"></a>

$$
=(M\oplus M)\oplus (P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

(associativity of ⊕)

<a id="b111"></a>

$$
=\varnothing\oplus (P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

(X ⊕ X = ∅ for all X)

<a id="b112"></a>

$$
=(P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

(∅ ⊕ X = X for all X).

<a id="b113"></a>

(claim) ∎

<a id="b114"></a>

By second lemma above (let M<sup>∗</sup> = M′ ⊕ P), A contains ≥ |M′ ⊕ P | − |M | = k + 1 vertex-disjoint M -augmenting paths. Length of each M -augmenting path in A is ≥ q ⇒ |A| ≥ (k + 1)q = kq + q.

<a id="b115"></a>

#### Claim

<a id="b116"></a>

P shares ≥ 1 edge with some M -augmenting path in 𝓟.

<a id="b117"></a>

#### Proof of claim

<a id="b118"></a>

<em>Subclaim:</em> Under M′, every vertex in each M -augmenting path in 𝓟 is matched. <em>Proof of subclaim:</em> Under M, only the first and last vertex in each path P<sub>i</sub> ∈ 𝓟 is unmatched, and they become matched under M ⊕ P<sub>i</sub>. Because the paths in 𝓟 are vertex-disjoint, no other path P<sub>j</sub> ≤ P<sub>i</sub> in 𝓟 changes the matched status of vertices in P<sub>i</sub>. (subclaim) ∎

<a id="b119"></a>

Suppose P shares a vertex v with some path P<sub>i</sub> ∈ 𝓟. Endpoints of P unmatched under M′ and all vertices of P<sub>i</sub> are matched under M′. ⇒ v is not an endpoint of P. ⇒ v has an incident edge in P that belongs to M′. Any vertex has ≤ 1 incident edge in a matching ⇒ this edge must also belong to P<sub>i</sub>. (claim) ∎

<a id="b120"></a>

A = (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>) ⊕ P and P shares ≥ 1 edge with some P<sub>i</sub> ∈ 𝓟

<a id="b121"></a>

$$
⇒ |A| < |P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{k}| + |P | .
$$

<a id="b122"></a>

Then,

<a id="b123"></a>

$$
\begin{aligned}kq+q&\le |A|\\&<|P_{1}\cup P_{2}\cup\cdots\cup P_{k}|+|P|\\&=kq+|P|,\end{aligned}
$$

<a id="b124"></a>

so that q &lt; |P |, meaning that P contains &gt; q edges. ∎

<a id="b125"></a>

Bound the size of a maximum matching based on the length of a shortest augmenting path.

<a id="b126"></a>

#### Lemma

<a id="b127"></a>

Let M be a matching, and let a shortest M -augmenting path contain q edges. Then the size of a maximum matching is ≤ |M | + |V | /(q + 1).

<a id="b128"></a>

<strong><em>Proof</em></strong> Let M<sup>∗</sup> be a maximum matching. By earlier lemma, there are ≥ |M<sup>∗</sup>| − |M | vertex-disjoint M -augmenting paths. Each contains ≥ q edges ⇒ each contains ≥ q + 1 vertices. Paths are vertex-disjoint

<a id="b129"></a>

$$
\begin{aligned}&\Rightarrow(|M^\ast |-|M|)(q+1)\le |V|\\&\Rightarrow |M^\ast |\le |M|+\frac{|V|}{(q+1)}.\qquad\blacksquare\end{aligned}
$$

<a id="b130"></a>

Final lemma bounds the number of iterations of the <strong>repeat</strong> loop.

<a id="b131"></a>

#### Lemma

<a id="b132"></a>

The <strong>repeat</strong> loop iterates $O(\sqrt{V})$ times.

<a id="b133"></a>

<strong><em>Proof</em></strong> By earlier lemma, the length q of the shortest M -augmenting paths found in each iteration increases from iteration to iteration. ⇒ After $\left\lceil\sqrt{|V|}\right\rceil$ iterations, must have $q\ge\left\lceil\sqrt{|V|}\right\rceil$. Consider the situation after the first time that the matching is updated with augmenting paths whose length is $\ge\left\lceil\sqrt{|V|}\right\rceil$. Size of a matching increases by ≥ 1 edge per iteration, previous lemma ⇒ number of additional iterations before reaching the maximum matching is at most

<a id="b134"></a>

$$
\begin{aligned}\frac{|V|}{\lceil\sqrt{|V|}\rceil+1}&<\frac{|V|}{\sqrt{|V|}}\\&=\sqrt{|V|}.\end{aligned}
$$

<a id="b135"></a>

So that the total number of iterations is $\le2\sqrt{|V|}$. ∎

<a id="b136"></a>

The final bound:

<a id="b137"></a>

#### Theorem

<a id="b138"></a>

`HOPCROFT-KARP` runs in $O(\sqrt{V}E)$ time.

<a id="b139"></a>

<strong><em>Proof</em></strong> The <strong>repeat</strong> loop makes $O(\sqrt{V})$ iterations, each taking O(E) time. ∎
