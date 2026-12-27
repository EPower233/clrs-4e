# 25.1 Maximum bipartite matching (revisited)

原版第 913–927 页 · [中文](../zh/clrs-25-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 26.3 最大二分匹配](../../references/clrs.pdf#page=442)

<a id="b0"></a>

[Section 24.3](clrs-24-3.md) demonstrated one way to find a maximum matching in a bipartite graph, by finding a maximum flow. This section provides a more efficient method, the Hopcroft-Karp algorithm, which runs in O(√V E) time. [Figure 25.1](clrs-25-1.md#b2)(a) shows a matching in an undirected bipartite graph. A vertex that has an incident edge in matching <em>M</em> is <strong><em>matched</em></strong> under <em>M</em>, and otherwise, it is <strong><em>unmatched</em></strong>. A <strong><em>maximal matching</em></strong> is a matching <em>M</em> to which no other edges can be added, that is, for every edge <em>e</em> ∈ <em>E</em> − <em>M</em>, the edge set <em>M</em> ∪ {<em>e</em>} fails to be a matching. A maximum matching is always maximal, but the reverse does not always hold.

<a id="b1"></a>

Many algorithms to find maximum matchings, the Hopcroft-Karp algorithm included, work by incrementally increasing the size of a matching. Given a matching <em>M</em> in an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), an <strong><em>M-alternating path</em></strong> is a simple path whose edges alternate between being in <em>M</em> and being in <em>E</em> − <em>M</em>. [Figure 25.1](clrs-25-1.md#b2)(b) depicts an <strong><em>M-augmenting path</em></strong> (sometimes called an augmenting path with respect to <em>M</em>): an <em>M</em>-alternating path whose first and last edges belong to <em>E</em> − <em>M</em>. Since an <em>M</em>-augmenting path contains one more edge in <em>E</em> − <em>M</em> than in <em>M</em>, it must consist of an odd number of edges.

<a id="b2"></a>

![Figure 25.1 A bipartite graph, where V = L ∪ R, L = {l1, l2, … , l7}, and R = {r1, r2, …](../../assets/clrs/i13993.jpg)

<a id="b3"></a>

<strong>[Figure 25.1](clrs-25-1.md#b2)</strong> A bipartite graph, where <em>V</em> = <em>L</em> ∪ <em>R</em>, <em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>}, and <em>R</em> = {<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>, … , <em>r</em><sub>8</sub>}. <strong>(a)</strong> A matching <em>M</em> with cardinality 4, highlighted in blue. Matched vertices are blue, and unmatched vertices are tan. <strong>(b)</strong> The five edges highlighted in orange form an <em>M</em>-augmenting path <em>P</em> going between vertices <em>l</em><sub>6</sub> and <em>r</em><sub>8</sub>. <strong>(c)</strong> The set of edges <em>M</em>′ = <em>M</em> ⊕ <em>P</em> highlighted in blue is a matching containing one more edge than <em>M</em> and adding <em>l</em><sub>6</sub> and <em>r</em><sub>8</sub> to the matched vertices. This matching is not a maximum matching (see [Exercise 25.1-1](clrs-25-1.md#b76)).

<a id="b4"></a>

[Figure 25.1](clrs-25-1.md#b2)(c) demonstrates the following lemma, which shows that by removing from matching <em>M</em> the edges in an <em>M</em>-augmenting path that belong to <em>M</em> and adding to <em>M</em> the edges in the <em>M</em>-augmenting path that are not in <em>M</em>, the result is a new matching with one more edge than <em>M</em>. Since a matching is a set of edges, the lemma relies on the notion of the <strong><em>symmetric difference</em></strong> of two sets: <em>X</em> ⊕ <em>Y</em> = (<em>X</em> − <em>Y</em>) ∪ (<em>Y</em> − <em>X</em>), that is, the elements that belong to <em>X</em> or <em>Y</em>, but not both. Alternatively, you can think of <em>X</em> ⊕ <em>Y</em> as (<em>X</em> ∪ <em>Y</em>)−(<em>X</em> ∩ <em>Y</em>). The operator ⊕ is commutative and associative. Furthermore, <em>X</em> ⊕ <em>X</em> = Ø and <em>X</em> ⊕ Ø = Ø ⊕ <em>X</em> = <em>X</em> for any set <em>X</em>, so that the empty set is the identity for ⊕.

<a id="b5"></a>

> <strong><em>Lemma 25.1</em></strong>

<a id="b6"></a>

Let <em>M</em> be a matching in any undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), and let <em>P</em> be an <em>M</em>-augmenting path. Then the set of edges <em>M</em>′ = <em>M</em> ⊕ <em>P</em> is also a matching in <em>G</em> with |<em>M</em>′| = |<em>M</em>| + 1.

<a id="b7"></a>

<strong><em>Proof</em></strong> Let <em>P</em> contain <em>q</em> edges, so that ⌈q/2⌉ edges belong to <em>E</em> − <em>M</em> and ⌊q/2⌋ edges belong to <em>M</em>, and let these <em>q</em> edges be (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>), … , (<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>). Because <em>P</em> is an <em>M</em>-augmenting path, vertices <em>v</em><sub>1</sub> and <em>v</em><sub><em>q</em>+1</sub> are unmatched under <em>M</em> and all other vertices in <em>P</em> are matched. Edges (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>), … , (<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>) belong to <em>E</em> − <em>M</em>, and edges (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>), (<em>v</em><sub>4</sub>, <em>v</em><sub>5</sub>), … , (<em>v</em><sub><em>q</em>−1</sub>, <em>v</em><sub><em>q</em></sub>) belong to <em>M</em>. The symmetric difference <em>M</em>′ = <em>M</em> ⊕ <em>P</em> reverses these roles, so that edges (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>), … , (<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>) belong to <em>M</em>′ and (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>), (<em>v</em><sub>4</sub>, <em>v</em><sub>5</sub>), … , (<em>v</em><sub><em>q</em>−1</sub>, <em>v</em><sub><em>q</em></sub>) belong to <em>E</em> − <em>M</em>′. Each vertex <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub> is matched under <em>M</em>′, which gains one additional edge relative to <em>M</em>, and no other vertices or edges in <em>G</em> are affected by the change from <em>M</em> to <em>M</em>′. Hence, <em>M</em>′ is a matching in <em>G</em>, and |<em>M</em>′| = |<em>M</em>| + 1. ▪

<a id="b8"></a>

Since taking the symmetric difference of a matching <em>M</em> with an <em>M</em>-augmenting path increases the size of the matching by 1, the following corollary shows that taking the symmetric difference of <em>M</em> with <em>k</em> vertex-disjoint <em>M</em>-augmenting paths increases the size of the matching by <em>k</em>.

<a id="b9"></a>

> <strong><em>Corollary 25.2</em></strong>

<a id="b10"></a>

Let <em>M</em> be a matching in any undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) and <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, …, <em>P</em><sub><em>k</em></sub> be vertex-disjoint <em>M</em>-augmenting paths. Then the set of edges <em>M</em>′ = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ … ∪ <em>P</em><sub><em>k</em></sub>) is a matching in <em>G</em> with |<em>M</em>′| = |<em>M</em>| + <em>k</em>.

<a id="b11"></a>

<strong><em>Proof</em></strong> Since the <em>M</em>-augmenting paths <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>k</em></sub> are vertex-disjoint, we have that <em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪⋯∪ <em>P</em><sub><em>k</em></sub> = <em>P</em><sub>1</sub>⊕ <em>P</em><sub>2</sub> ⊕⋯⊕ <em>P</em><sub><em>k</em></sub>. Because the operator ⊕ is associative, we have

<a id="b12"></a>

<em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ⊕ <em>P</em><sub>2</sub> ⊕ ⋯ ⊕ <em>P</em><sub><em>k</em></sub>)

<a id="b13"></a>

= (⋯ ((<em>M</em> ⊕ <em>P</em><sub>1</sub>) ⊕ <em>P</em><sub>2</sub>) ⊕ ⋯ ⊕ <em>P</em><sub><em>k</em>−1</sub>) ⊕ <em>P</em><sub><em>k</em></sub>.

<a id="b14"></a>

A simple induction on <em>i</em> using [Lemma 25.1](clrs-25-1.md#b5) shows that <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>i</em>−1</sub>) is a matching in <em>G</em> containing |<em>M</em>| + <em>i</em> − 1 edges and that path <em>P</em><sub><em>i</em></sub> is an augmenting path with respect to <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>i</em>−1</sub>). Each of these augmenting paths increases the size of the matching by 1, and so |<em>M</em>′| = |<em>M</em>| + <em>k</em>. ▪

<a id="b15"></a>

As the Hopcroft-Karp algorithm goes from matching to matching, it will be useful to consider the symmetric difference between two matchings.

<a id="b16"></a>

> <strong><em>Lemma 25.3</em></strong>

<a id="b17"></a>

Let <em>M</em> and <em>M</em><sup>\*</sup> be matchings in graph <em>G</em> = (<em>V</em>, <em>E</em>), and consider the graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where <em>E</em>′ = <em>M</em> ⊕ <em>M</em><sup>\*</sup>. Then, <em>G</em>′ is a disjoint union of simple paths, simple cycles, and/or isolated vertices. The edges in each such simple path or simple cycle alternate between <em>M</em> and <em>M</em><sup>\*</sup>. If |<em>M</em><sup>\*</sup>| &gt; |<em>M</em>|, then <em>G</em>′ contains at least |<em>M</em><sup>\*</sup>|−|<em>M</em>| vertex-disjoint <em>M</em>-augmenting paths.

<a id="b18"></a>

<strong><em>Proof</em></strong> Each vertex in <em>G</em>′ has degree 0, 1, or 2, since at most two edges of <em>E</em>′ can be incident on a vertex: at most one edge from <em>M</em> and at most one edge from <em>M</em><sup>\*</sup>. Therefore, each connected component of <em>G</em>′ is either a singleton vertex, an even-length simple cycle with edges alternately in <em>M</em> and <em>M</em><sup>\*</sup>, or a simple path with edges alternately in <em>M</em> and <em>M</em><sup>\*</sup>. Since

<a id="b19"></a>

<em>E</em>′ = <em>M</em> ⊕ <em>M</em><sup>\*</sup>

<a id="b20"></a>

= (<em>M</em> ∪ <em>M</em><sup>\*</sup>) − (<em>M</em> ∩ <em>M</em><sup>\*</sup>)

<a id="b21"></a>

and |<em>M</em><sup>\*</sup>| &gt; |<em>M</em>|, the edge set <em>E</em>′ must contain |<em>M</em><sup>\*</sup>| − |<em>M</em>| more edges from <em>M</em><sup>\*</sup> than from <em>M</em>. Because each cycle in <em>G</em>′ has an even number of edges drawn alternately from <em>M</em> and <em>M</em><sup>\*</sup>, each cycle has an equal number of edges from <em>M</em> and <em>M</em><sup>\*</sup>. Therefore, the simple paths in <em>G</em>′ account for there being |<em>M</em><sup>\*</sup>| − |<em>M</em>| more edges from <em>M</em><sup>\*</sup> than <em>M</em>. Each path containing a different number of edges from <em>M</em> and <em>M</em><sup>\*</sup> either starts and ends with edges from <em>M</em>, containing one more edge from <em>M</em> than from <em>M</em><sup>\*</sup>, or starts and ends with edges from <em>M</em><sup>\*</sup>, containing one more edge from <em>M</em><sup>\*</sup> than from <em>M</em>. Because <em>E</em>′ contains |<em>M</em><sup>\*</sup>| − |<em>M</em>| more edges from <em>M</em><sup>\*</sup> than from <em>M</em>, there are at least |<em>M</em><sup>\*</sup>| − |<em>M</em>| paths of the latter type, and each one is an <em>M</em>-augmenting path. Because each vertex has at most two incident edges from <em>E</em>′, these paths must be vertex-disjoint. ▪

<a id="b22"></a>

If an algorithm finds a maximum matching by incrementally increasing the size of the matching, how does it determine when to stop? The following corollary gives the answer: when there are no augmenting paths.

<a id="b23"></a>

> <strong><em>Corollary 25.4</em></strong>

<a id="b24"></a>

Matching <em>M</em> in graph <em>G</em> = (<em>V</em>, <em>E</em>) is a maximum matching if and only if <em>G</em> contains no <em>M</em>-augmenting path.

<a id="b25"></a>

<strong><em>Proof</em></strong> We prove the contrapositive of both directions of the lemma statement. The contrapositive of the forward direction is straightforward. If there is an <em>M</em>-augmenting path <em>P</em> in <em>G</em>, then by [Lemma 25.1](clrs-25-1.md#b5), the matching <em>M</em> ⊕ <em>P</em> contains one more edge than <em>M</em>, meaning that <em>M</em> could not be a maximum matching.

<a id="b26"></a>

To show the contrapositive of the backward direction—if <em>M</em> is not a maximum matching, then <em>G</em> contains an <em>M</em>-augmenting path—let <em>M</em><sup>\*</sup> be a maximum matching in [Lemma 25.3](clrs-25-1.md#b16), so that |<em>M</em><sup>\*</sup>| &gt; |<em>M</em>|. Then <em>G</em> contains at least |<em>M</em><sup>\*</sup>| − |<em>M</em>| &gt; 0 vertex-disjoint <em>M</em>-augmenting paths. ▪

<a id="b27"></a>

We already have learned enough to create a maximum-matching algorithm that runs in <em>O</em>(<em>VE</em>) time. Start with the matching <em>M</em> empty. Then repeatedly run a variant of either breadth-first search or depth-first search from an unmatched vertex that takes alternating paths until you find another unmatched vertex. Use the resulting <em>M</em>-augmenting path to increase the size of <em>M</em> by 1.

<a id="b28"></a>

### The Hopcroft-Karp algorithm

<a id="b29"></a>

The Hopcroft-Karp algorithm improves the running time to O(√V E). The procedure HOPCROFT-KARP is given an undirected bipartite graph, and it uses [Corollary 25.2](clrs-25-1.md#b9) to repeatedly increase the size of the matching <em>M</em> it finds. [Corollary 25.4](clrs-25-1.md#b23) proves that the algorithm is correct, since it terminates once there are no <em>M</em>-augmenting paths. It remains to show that the algorithm does run in O(√V E) time. We’ll see that the <strong>repeat</strong> loop of lines 2–5 iterates O(√V) times and how to implement line 3 so that it runs in <em>O</em>(<em>E</em>) time in each iteration.

<a id="b30"></a>

```
HOPCROFT-KARP (G)
1  M = Ø
2  repeat
3      let 𝒫 = {P₁, P₂, … , P_{k}} be a maximal set of vertex-disjoint shortest M-augmenting paths
4      M = M ⊕ (P₁ ∪ P₂ ∪ ⋯ ∪ P_{k})
5  until 𝒫 == Ø
6  return M
```

<a id="b31"></a>

Let’s first see how to find a maximal set of vertex-disjoint shortest <em>M</em>-augmenting paths in <em>O</em>(<em>E</em>) time. There are three phases. The first phase forms a directed version <em>G</em><sub><em>M</em></sub> of the undirected bipartite graph <em>G</em>. The second phase creates a directed acyclic graph <em>H</em> from <em>G</em><sub><em>M</em></sub> via a variant of breadth-first search. The third phase finds a maximal set of vertex-disjoint shortest <em>M</em>-augmenting paths by running a variant of depth-first search on the transpose <em>H</em><sup>T</sup> of <em>H</em>. (Recall that the transpose of a directed graph reverses the direction of each edge. Since <em>H</em> is acyclic, so is <em>H</em><sup>T</sup>.)

<a id="b32"></a>

Given a matching <em>M</em>, you can think of an <em>M</em>-augmenting path <em>P</em> as starting at an unmatched vertex in <em>L</em>, traversing an odd number of edges, and ending at an unmatched vertex in <em>R</em>. The edges in <em>P</em> traversed from <em>L</em> to <em>R</em> must belong to <em>E</em> − <em>M</em>, and the edges in <em>P</em> traversed from <em>R</em> to <em>L</em> must belong to <em>M</em>. The first phase, therefore, creates the directed graph <em>G</em><sub><em>M</em></sub> by directing the edges accordingly: <em>G</em><sub><em>M</em></sub> = (<em>V</em>, <em>E</em><sub><em>M</em></sub>), where

<a id="b33"></a>

![Figure 25.2 (a) The directed graph GM created in the first phase for the undirected bip…](../../assets/credC3/fig-132-en.svg)

<a id="b34"></a>

<strong>[Figure 25.2](clrs-25-1.md#b33) (a)</strong> The directed graph <em>G</em><sub><em>M</em></sub> created in the first phase for the undirected bipartite graph <em>G</em> and matching <em>M</em> in [Figure 25.1](clrs-25-1.md#b2)(a). Breadth-first distances from any unmatched vertex in <em>L</em> appear next to each vertex. <strong>(b)</strong> The dag <em>H</em> created from <em>G</em><sub><em>M</em></sub> in the second phase. Because the smallest distance to an unmatched vertex in <em>R</em> is 3, vertices <em>l</em><sub>7</sub> and <em>r</em><sub>8</sub>, with distances greater than 3, are not in <em>H</em>.

<a id="b35"></a>

<em>E</em><sub><em>M</em></sub> = {(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>L</em>, <em>r</em> ∈ <em>R</em>, and (<em>l</em>, <em>r</em>) ∈ <em>E</em> − <em>M</em> }(edges from <em>L</em> to <em>R</em>) ∪ {(<em>r</em>, <em>l</em>) : <em>r</em> ∈ <em>R</em>, <em>l</em> ∈ <em>L</em>, and (<em>l</em>, <em>r</em>) ∈ <em>M</em> } (edges from <em>R</em> to <em>L</em>).

<a id="b36"></a>

[Figure 25.2](clrs-25-1.md#b33)(a) shows the graph <em>G</em><sub><em>M</em></sub> for the graph <em>G</em> and matching <em>M</em> in [Figure 25.1](clrs-25-1.md#b2)(a).

<a id="b37"></a>

The dag <em>H</em> = (<em>V</em><sub><em>H</em></sub>, <em>E</em><sub><em>H</em></sub>) created by the second phase has layers of vertices. [Figure 25.2](clrs-25-1.md#b33)(b) shows the dag <em>H</em> corresponding to the directed graph <em>G</em><sub><em>M</em></sub> in part (a) of the figure. Each layer contains only vertices from <em>L</em> or only vertices from <em>R</em>, alternating from layer to layer. The layer that a vertex resides in is given by that vertex’s minimum breadth-first distance in <em>G</em><sub><em>M</em></sub> from any unmatched vertex in <em>L</em>. Vertices in <em>L</em> appear in even-numbered layers, and vertices in <em>R</em> appear in odd-numbered layers. Let <em>q</em> denote the smallest distance in <em>G</em><sub><em>M</em></sub> of any unmatched vertex in <em>R</em>. Then, the last layer in <em>H</em> contains the vertices in <em>R</em> with distance <em>q</em>. Vertices whose distance exceeds <em>q</em> do not appear in <em>V</em><sub><em>H</em></sub>. (The graph <em>H</em> in [Figure 25.2](clrs-25-1.md#b33)(b) omits vertices <em>l</em><sub>7</sub> and <em>r</em><sub>8</sub> because their distances from any unmatched vertex in <em>L</em> exceed <em>q</em> = 3.) The edges in <em>E</em><sub><em>H</em></sub> form a subset of <em>E</em><sub><em>M</em></sub>:

<a id="b38"></a>

$\begin{aligned}E_H={}&\{(l,r)\in E_M:r.d\le q\ \text{and}\ r.d=l.d+1\}\\&{}\cup\{(r,l)\in E_M:l.d\le q\},\end{aligned}$

<a id="b39"></a>

where the attribute <em>d</em> of a vertex gives the vertex’s breadth-first distance in <em>G</em><sub><em>M</em></sub> from any unmatched vertex in <em>L</em>. Edges that do not go between two consecutive layers are omitted from <em>E</em><sub><em>H</em></sub>.

<a id="b40"></a>

To determine the breadth-first distances of vertices, run breadth-first search on the graph <em>G</em><sub><em>M</em></sub>, but starting from all the unmatched vertices in <em>L</em>. (In the BFS procedure on page 556, replace the root vertex <em>s</em> by the set of unmatched vertices in <em>L</em>.) The predecessor attributes <em>π</em> computed by the BFS procedure are not needed here, since <em>H</em> is a dag and not necessarily a tree.

<a id="b41"></a>

Every path in <em>H</em> from a vertex in layer 0 to an unmatched vertex in layer <em>q</em> corresponds to a shortest <em>M</em>-augmenting path in the original bipartite graph <em>G</em>. Just use the undirected versions of the directed edges in <em>H</em>. Moreover, every shortest <em>M</em>-augmenting path in <em>G</em> is present in <em>H</em>.

<a id="b42"></a>

The third phase identifies a maximal set of vertex-disjoint shortest <em>M</em>-augmenting paths. As [Figure 25.3](clrs-25-1.md#b45) shows, it starts by creating the transpose <em>H</em><sup>T</sup> of <em>H</em>. Then, for each unmatched vertex <em>r</em> in layer <em>q</em>, it performs a depth-first search starting from <em>r</em> until it either reaches a vertex in layer 0 or has exhausted all possible paths without reaching a vertex in layer 0. Instead of maintaining discovery and finish times, the depth-first search just needs to keep track of the predecessor attributes <em>π</em> in the depth-first tree of each search. Upon reaching a vertex in layer 0, tracing back along the predecessors identifies an <em>M</em>-augmenting path. Each vertex is searched from only when it is first discovered in any search. If the search from a vertex <em>r</em> in layer <em>q</em> cannot find a path of undiscovered vertices to an undiscovered vertex in layer 0, then no <em>M</em>-augmenting path including <em>r</em> goes into the maximal set.

<a id="b43"></a>

[Figure 25.3](clrs-25-1.md#b45) shows the result of the third phase. The first depth-first search starts from vertex <em>r</em><sub>1</sub>. It identifies the <em>M</em>-augmenting path 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉, which is highlighted in orange, and discovers vertices <em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>, and <em>l</em><sub>1</sub>. The next depth-first search starts from vertex <em>r</em><sub>4</sub>. This search first examines the edge (<em>r</em><sub>4</sub>, <em>l</em><sub>3</sub>), but because <em>l</em><sub>3</sub> was already discovered, it backtracks and examines edge (<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>). From there, it continues and identifies the <em>M</em>-augmenting path 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉, which is highlighted in yellow, and discovers vertices <em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>, and <em>l</em><sub>6</sub>. The depth-first search from vertex <em>r</em><sub>6</sub> gets stuck at vertices <em>l</em><sub>3</sub> and <em>l</em><sub>5</sub>, which have already been discovered, and so this search fails to find a path of undiscovered vertices to a vertex in layer 0. There is no depth-first search from vertex <em>r</em><sub>5</sub> because it is matched, and depth-first searches start from unmatched vertices. Therefore, the maximal set of vertex-disjoint shortest <em>M</em>-augmenting paths found contains just the two <em>M</em>-augmenting paths (〈<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉 and 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉.

<a id="b44"></a>

You might have noticed that in this example, this maximal set of two vertex-disjoint shortest <em>M</em>-augmenting paths is not a maximum set. The graph contains three vertex-disjoint shortest <em>M</em>-augmenting paths: 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>2</sub>), (<em>l</em><sub>2</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>)〉, 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>4</sub>)〉, and 〈(<em>r</em><sub>6</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉. No matter: the algorithm requires the set of vertex-disjoint shortest <em>M</em>-augmenting paths found in line 3 of HOPCROFT-KARP to be only maximal, not necessarily maximum.

<a id="b45"></a>

![Figure 25.3 The transpose HT of the dag H created in the third phase. The first depth-f…](../../assets/credC3/fig-133-en.svg)

<a id="b46"></a>

<strong>[Figure 25.3](clrs-25-1.md#b45)</strong> The transpose <em>H</em><sup>T</sup> of the dag <em>H</em> created in the third phase. The first depth-first search, starting from vertex <em>r</em><sub>1</sub>, identifies the <em>M</em>-augmenting path 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉 highlighted in orange, and it discovers vertices <em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>. The second depth-first search, starting from vertex <em>r</em><sub>4</sub>, identifies the <em>M</em>-augmenting path 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉 highlighted in yellow, discovering vertices <em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>.

<a id="b47"></a>

It remains to show that all three phases of line 3 take <em>O</em>(<em>E</em>) time. We assume that in the original bipartite graph <em>G</em>, each vertex has at least one incident edge so that |<em>V</em>| = <em>O</em>(<em>E</em>), which in turn implies that |<em>V</em>| + |<em>E</em>| = <em>O</em>(<em>E</em>). The first phase creates the directed graph <em>G</em><sub><em>M</em></sub> by simply directing each edge of <em>G</em>, so that |<em>V</em><sub><em>M</em></sub>| = |<em>V</em>| and |<em>E</em><sub><em>M</em></sub> = |<em>E</em>|. The second phase performs a breadth-first search on <em>G</em><sub><em>M</em></sub>, taking <em>O</em>(<em>V</em><sub><em>M</em></sub> + <em>E</em><sub><em>M</em></sub>) = <em>O</em>(<em>E</em><sub><em>M</em></sub>) = <em>O</em>(<em>E</em>) time. In fact, it can stop once the first distance in the queue within the breadth-first search exceeds the shortest distance <em>q</em> to an unmatched vertex in <em>R</em>. The dag <em>H</em> has |<em>V</em><sub><em>H</em></sub>| ≤ |<em>V</em><sub><em>M</em></sub>| and |<em>E</em><sub><em>H</em></sub>| ≤ |<em>E</em><sub><em>M</em></sub>|, so that it takes <em>O</em>(<em>V</em><sub><em>H</em></sub> + <em>E</em><sub><em>H</em></sub>) = <em>O</em>(<em>E</em>) time to construct. Finally, the third phase performs depth-first searches from the unmatched vertices in layer <em>q</em>. Once a vertex is discovered, it is not searched from again, and so the analysis of depth-first search from [Section 20.3](clrs-20-3.md) applies here: <em>O</em>(<em>V</em><sub><em>H</em></sub> + <em>E</em><sub><em>H</em></sub>) = <em>O</em>(<em>E</em>). Hence, all three phases take just <em>O</em>(<em>E</em>) time.

<a id="b48"></a>

Once the maximal set of vertex-disjoint shortest <em>M</em>-augmenting paths have been found in line 3, updating the matching in line 4 takes <em>O</em>(<em>E</em>) time, as it is just a matter of going through the edges of the <em>M</em>-augmenting paths and adding edges to and removing edges from the matching <em>M</em>. Thus, each iteration of the <strong>repeat</strong> loop of lines 2–5 can run in <em>O</em>(<em>E</em>) time.

<a id="b49"></a>

It remains to show that the <strong>repeat</strong> loop iterates O(√V) times. We start with the following lemma, which shows that after each iteration of the <strong>repeat</strong> loop, the length of an augmenting path increases.

<a id="b50"></a>

> <strong><em>Lemma 25.5</em></strong>

<a id="b51"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected bipartite graph with matching <em>M</em>, and let <em>q</em> be the length of a shortest <em>M</em>-augmenting path. Let 𝒫 = {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>k</em></sub>} be a maximal set of vertex-disjoint <em>M</em>-augmenting paths of length <em>q</em>. Let <em>M</em>′ = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>), and suppose that <em>P</em> is a shortest <em>M</em>′-augmenting path. Then <em>P</em> has more than <em>q</em> edges.

<a id="b52"></a>

<strong><em>Proof</em></strong> We consider separately the cases in which <em>P</em> is vertex-disjoint from the augmenting paths in 𝒫 and in which it is not vertex-disjoint.

<a id="b53"></a>

First, assume that <em>P</em> is vertex-disjoint from the augmenting paths in 𝒫. Then, <em>P</em> contains edges that are in <em>M</em> but are not in any of <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, …, <em>P</em><sub><em>k</em></sub>, so that <em>P</em> is also an <em>M</em>-augmenting path. Since <em>P</em> is disjoint from <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>k</em></sub> but is also an <em>M</em>-augmenting path, and since 𝒫 is a maximal set of shortest <em>M</em>-augmenting paths, <em>P</em> must be longer than any of the augmenting paths in 𝒫, each of which has length <em>q</em>. Therefore, <em>P</em> has more than <em>q</em> edges.

<a id="b54"></a>

Now, assume that <em>P</em> visits at least one vertex from the <em>M</em>-augmenting paths in 𝒫. By [Corollary 25.2](clrs-25-1.md#b9), <em>M</em> ′ is a matching in <em>G</em> with |<em>M</em>′| = |<em>M</em>| + <em>k</em>. Since <em>P</em> is an <em>M</em>′-augmenting path, by [Lemma 25.1](clrs-25-1.md#b5), <em>M</em>′ ⊕ <em>P</em> is a matching with |<em>M</em>′ ⊕ <em>P</em>| = |<em>M</em>′| + 1 = |<em>M</em>| + <em>k</em> + 1. Now let <em>A</em> = <em>M</em> ⊕ <em>M</em>′ ⊕ <em>P</em>. We claim that <em>A</em> = (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>:

<a id="b55"></a>

<em>A</em> = <em>M</em> ⊕ <em>M</em>′ ⊕ <em>P</em> = <em>M</em> ⊕ (M ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>)) ⊕ <em>P</em> = (<em>M</em> ⊕ <em>M</em>) ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>(associativity of ⊕) = Ø ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em> (<em>X</em> ⊕ <em>X</em> = Ø for all <em>X</em>) = (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em> (Ø ⊕ <em>X</em> = <em>X</em> for all <em>X</em>).

<a id="b56"></a>

[Lemma 25.3](clrs-25-1.md#b16) with <em>M</em><sup>\*</sup> = <em>M</em>′ ⊕ <em>P</em> gives that <em>A</em> contains at least |<em>M</em>′ ⊕ <em>P</em>| − |<em>M</em>| = <em>k</em> + 1 vertex-disjoint <em>M</em>-augmenting paths. Since each such <em>M</em>-augmenting path has at least <em>q</em> edges, we have |<em>A</em>| ≥ (<em>k</em> + 1)<em>q</em> = <em>kq</em> + <em>q</em>.

<a id="b57"></a>

Now we claim that <em>P</em> shares at least one edge with some <em>M</em>-augmenting path in 𝒫. Under the matching <em>M</em>′, every vertex in each <em>M</em>-augmenting path in 𝒫 is matched. (Only the first and last vertex in each <em>M</em>-augmenting path <em>P</em><sub><em>i</em></sub> is unmatched under <em>M</em>, and under <em>M</em> ⊕ <em>P</em><sub><em>i</em></sub>, all vertices in <em>P</em><sub><em>i</em></sub> are matched. Because the <em>M</em>-augmenting paths in 𝒫 are vertex-disjoint, no other path in 𝒫 can affect whether the vertices in <em>P</em><sub><em>i</em></sub> are matched. That is, the vertices in <em>P</em><sub><em>i</em></sub> are matched under (<em>M</em> ⊕ <em>P</em><sub><em>i</em></sub>) ⊕ <em>P</em><sub><em>j</em></sub> if and only if they are matched under <em>M</em> ⊕ <em>P</em><sub><em>i</em></sub>, for any other path <em>P</em><sub><em>j</em></sub> ∈ 𝒫.) Suppose that <em>P</em> shares a vertex <em>v</em> with some path <em>P</em><sub><em>i</em></sub> ∈ 𝒫. Vertex <em>v</em> cannot be an endpoint of <em>P</em>, because the endpoints of <em>P</em> are unmatched under <em>M</em>′. Therefore, <em>v</em> has an incident edge in <em>P</em> that belongs to <em>M</em>′. Since any vertex has at most one incident edge in a matching, this edge must also belong to <em>P</em><sub><em>i</em></sub>, thus proving the claim.

<a id="b58"></a>

Because <em>A</em> = (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em> and <em>P</em> shares at least one edge with some <em>P</em><sub><em>i</em></sub> ∈ 𝒫, we have that |<em>A</em>| &lt; |<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>| + |<em>P</em>|. Thus, we have

<a id="b59"></a>

<em>kq</em> + <em>q</em> ≤ |<em>A</em>|<br>&lt; |<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>| + |<em>P</em>|<br>= <em>kq</em> + |<em>P</em>|,

<a id="b60"></a>

so that <em>q</em> &lt; |<em>P</em>|. We conclude that <em>P</em> contains more than <em>q</em> edges. ▪

<a id="b61"></a>

The next lemma bounds the size of a maximum matching, based on the length of a shortest augmenting path.

<a id="b62"></a>

> <strong><em>Lemma 25.6</em></strong>

<a id="b63"></a>

Let <em>M</em> be a matching in graph <em>G</em> = (<em>V</em>, <em>E</em>), and let a shortest <em>M</em>-augmenting path in <em>G</em> contain <em>q</em> edges. Then the size of a maximum matching in <em>G</em> is at most |<em>M</em>| + |<em>V</em>| / (<em>q</em> + 1).

<a id="b64"></a>

<strong><em>Proof</em></strong> Let <em>M</em><sup>\*</sup> be a maximum matching in <em>G</em>. By [Lemma 25.3](clrs-25-1.md#b16), <em>G</em> contains at least |<em>M</em><sup>\*</sup>| − |<em>M</em>| vertex-disjoint <em>M</em>-augmenting paths. Each of these paths contains at least <em>q</em> edges, and hence at least <em>q</em> + 1 vertices. Because these paths are vertex-disjoint, we have (|<em>M</em><sup>\*</sup>|−|<em>M</em>|)(<em>q</em>+1) ≤ |<em>V</em>|, so that |<em>M</em><sup>\*</sup>| ≤ |<em>M</em>| + |<em>V</em>|/(<em>q</em>+1). ▪

<a id="b65"></a>

The final lemma bounds the number of iterations of the <strong>repeat</strong> loop of lines 2–5.

<a id="b66"></a>

> <strong><em>Lemma 25.7</em></strong>

<a id="b67"></a>

When the HOPCROFT-KARP procedure runs on an undirected bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>), the <strong>repeat</strong> loop of lines 2–5 iterates O(√V) times.

<a id="b68"></a>

<strong><em>Proof</em></strong> By [Lemma 25.5](clrs-25-1.md#b50), the length <em>q</em> of the shortest <em>M</em>-augmenting paths found in line 3 increases from iteration to iteration. After ⌈√|V|⌉ iterations, therefore, we must have q ≥ ⌈√|V|⌉. Consider the situation after the first time line 4 executes with <em>M</em>-augmenting paths whose length is at least ⌈√|V|⌉. Since the size of a matching increases by at least one edge per iteration, [Lemma 25.6](clrs-25-1.md#b62) implies that the number of additional iterations before achieving a maximum matching is at most

<a id="b69"></a>

$$
\frac{|V|}{\lceil\sqrt{|V|}\rceil+1}<\frac{|V|}{\sqrt{|V|}}=\sqrt{|V|}.
$$

<a id="b70"></a>

Hence, the total number of loop iterations is less than 2√|V|. ▪

<a id="b71"></a>

Thus, we have the following bound on the running time of the HOPCROFT-KARP procedure.

<a id="b72"></a>

> <strong><em>Theorem 25.8</em></strong>

<a id="b73"></a>

The procedure HOPCROFT-KARP runs in O(√V E) time on an undirected bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>).

<a id="b74"></a>

<strong><em>Proof</em></strong> By [Lemma 25.7](clrs-25-1.md#b66) the <strong>repeat</strong> loop iterates O(√V) times, and we have seen how to implement each iteration in <em>O</em>(<em>E</em>) time. ▪

<a id="b75"></a>

### Exercises

<a id="b76"></a>

<strong>25.1-1</strong> Use the Hopcroft-Karp algorithm to find a maximum matching for the graph in [Figure 25.1](clrs-25-1.md#b2).

<a id="b77"></a>

<strong>25.1-2</strong> How are <em>M</em>-augmenting paths and augmenting paths in flow networks similar? How do they differ?

[答案](clrs-sup-3-s-25-1-2.md#b0) · [手册](clrs-sup-2-s-25-1-2.md#b0)

<a id="b78"></a>

<strong>25.1-3</strong> What is the advantage of searching in the transpose <em>H</em><sup>T</sup> from unmatched vertices in layer <em>q</em> (the first layer that contains an unmatched vertex in <em>R</em>) to layer 0 versus searching in the dag <em>H</em> from layer 0 to layer <em>q</em>?

[答案](clrs-sup-3-s-25-1-3.md#b0) · [手册](clrs-sup-2-s-25-1-3.md#b0)

<a id="b79"></a>

<strong>25.1-4</strong> Show how to bound the number of iterations of the the <strong>repeat</strong> loop of lines 2–5 of HOPCROFT-KARP by ⌈3√|V|/2⌉.

[答案](clrs-sup-3-s-25-1-4.md#b0) · [手册](clrs-sup-2-s-25-1-4.md#b0)

<a id="b80"></a>

<strong>★ 25.1-5</strong> A <strong><em>perfect matching</em></strong> is a matching under which every vertex is matched. Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected bipartite graph with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em>, where |<em>L</em>| = |<em>R</em>|. For any <em>X</em> ⊆ <em>V</em>, define the <strong><em>neighborhood</em></strong> of <em>X</em> as <em>N</em>(<em>X</em>) = {<em>y</em> ∈ <em>V</em> : (<em>x</em>, <em>y</em>) ∈ <em>E</em> for some <em>x</em> ∈ <em>X</em>},

[答案](clrs-sup-3-s-25-1-5.md#b0) · [手册](clrs-sup-2-s-25-1-5.md#b0)

<a id="b81"></a>

that is, the set of vertices adjacent to some member of <em>X</em>. Prove <strong><em>Hall’s theorem</em></strong>: there exists a perfect matching in <em>G</em> if and only if |<em>A</em>| ≤ |<em>N</em>(<em>A</em>)| for every subset <em>A</em> ⊆ <em>L</em>.

<a id="b82"></a>

<strong>25.1-6</strong> In a <strong><em>d-regular</em></strong> graph, every vertex has degree <em>d</em>. If <em>G</em> = (<em>V</em>, <em>E</em>) is bipartite with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em> and also <em>d</em>-regular, then |<em>L</em>| = |<em>R</em>|. Use Hall’s theorem (see [Exercise 25.1-5](clrs-25-1.md#b80)) to prove that every <em>d</em>-regular bipartite graph contains a perfect matching. Then use that result to prove that every <em>d</em>-regular bipartite graph contains <em>d</em> disjoint perfect matchings.

[答案](clrs-sup-3-s-25-1-6.md#b0) · [手册](clrs-sup-2-s-25-1-6.md#b0)
