# 34.5 NP-complete problems

Source pages 1391–1415 · [中文](../zh/clrs-34-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 34.5 NP完全问题 · 第 652 页

<a id="b0"></a>

NP-complete problems arise in diverse domains: boolean logic, graphs, arithmetic, network design, sets and partitions, storage and retrieval, sequencing and scheduling, mathematical programming, algebra and number theory, games and puzzles, automata and language theory, program optimization, biology, chemistry, physics, and more. This section uses the reduction methodology to provide NP-completeness proofs for a variety of problems drawn from graph theory and set partitioning.

<a id="b1"></a>

![Figure 34.13 The structure of NP-completeness proofs in Sections 34.4 and 34.5. All pro…](../../assets/clrs/i19631.jpg)

<a id="b2"></a>

<strong>[Figure 34.13](clrs-34-5.md#b1)</strong> The structure of NP-completeness proofs in [Sections 34.4](clrs-34-4.md) and 34.5. All proofs ultimately follow by reduction from the NP-completeness of CIRCUIT-SAT.

<a id="b3"></a>

[Figure 34.13](clrs-34-5.md#b1) outlines the structure of the NP-completeness proofs in this section and [Section 34.4](clrs-34-4.md). We prove each language in the figure to be NP-complete by reduction from the language that points to it. At the root is CIRCUIT-SAT, which we proved NP-complete in [Theorem 34.7](clrs-34-3.md#b77). This section concludes with a recap of reduction strategies.

<a id="b4"></a>

### 34.5.1 The clique problem

<a id="b5"></a>

A <strong><em>clique</em></strong> in an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a subset <em>V</em>′ ⊆ <em>V</em> of vertices, each pair of which is connected by an edge in <em>E</em>. In other words, a clique is a complete subgraph of <em>G</em>. The <strong><em>size</em></strong> of a clique is the number of vertices it contains. The <strong><em>clique problem</em></strong> is the optimization problem of finding a clique of maximum size in a graph. The corresponding decision problem asks simply whether a clique of a given size <em>k</em> exists in the graph. The formal definition is

<a id="b6"></a>

CLIQUE = {〈<em>G, k</em>〉 : <em>G</em> is a graph containing a clique of size <em>k</em>}.

<a id="b7"></a>

A naive algorithm for determining whether a graph <em>G</em> = (<em>V</em>, <em>E</em>) with |<em>V</em>| vertices contains a clique of size <em>k</em> lists all <em>k</em>-subsets of <em>V</em> and checks each one to see whether it forms a clique. The running time of this algorithm is $\Omega(k^2\tbinom{|V|}{k})$, which is polynomial if <em>k</em> is a constant. In general, however, <em>k</em> could be near |<em>V</em>|/2, in which case the algorithm runs in superpolynomial time. Indeed, an efficient algorithm for the clique problem is unlikely to exist.

<a id="b8"></a>

> <strong><em>Theorem 34.11</em></strong>

<a id="b9"></a>

The clique problem is NP-complete.

<a id="b10"></a>

<strong><em>Proof</em></strong> First, we show that CLIQUE ∈ NP. For a given graph <em>G</em> = (<em>V</em>, <em>E</em>), use the set <em>V</em>′ ⊆ <em>V</em> of vertices in the clique as a certificate for <em>G</em>. To check whether <em>V</em>′ is a clique in polynomial time, check whether, for each pair <em>u, v</em> ∈ <em>V</em>′, the edge (<em>u</em>, <em>v</em>) belongs to <em>E</em>.

<a id="b11"></a>

We next prove that 3-CNF-SAT ≤<sub>P</sub> CLIQUE, which shows that the clique problem is NP-hard. You might be surprised that the proof reduces an instance of 3-CNF-SAT to an instance of CLIQUE, since on the surface logical formulas seem to have little to do with graphs.

<a id="b12"></a>

The reduction algorithm begins with an instance of 3-CNF-SAT. Let <em>ϕ</em> = <em>C</em><sub>1</sub> ∧ <em>C</em><sub>2</sub> ∧ ⋯ ∧ <em>C</em><sub><em>k</em></sub> be a boolean formula in 3-CNF with <em>k</em> clauses. For <em>r</em> = 1, 2, … , <em>k</em>, each clause <em>C</em><sub><em>r</em></sub> contains exactly three distinct literals: l<sub>1</sub><sup>r</sup>, l<sub>2</sub><sup>r</sup>, and l<sub>3</sub><sup>r</sup>. We will construct a graph <em>G</em> such that <em>ϕ</em> is satisfiable if and only if <em>G</em> contains a clique of size <em>k</em>.

<a id="b13"></a>

We construct the undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) as follows. For each clause C<sub>r</sub> = (l<sub>1</sub><sup>r</sup> ∨ l<sub>2</sub><sup>r</sup> ∨ l<sub>3</sub><sup>r</sup>) in <em>ϕ</em>, place a triple of vertices v<sub>1</sub><sup>r</sup>, v<sub>2</sub><sup>r</sup>, and v<sub>3</sub><sup>r</sup> into <em>V</em>. Add edge (v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup>) into <em>E</em> if both of the following hold:

<a id="b14"></a>

- v<sub>i</sub><sup>r</sup> and v<sub>j</sub><sup>s</sup> are in different triples, that is, <em>r</em> ≠ <em>s</em>, and

<a id="b15"></a>

- their corresponding literals are <strong><em>consistent</em></strong>, that is, l<sub>i</sub><sup>r</sup> is not the negation of l<sub>j</sub><sup>s</sup>.

<a id="b16"></a>

We can build this graph from <em>ϕ</em> in polynomial time. As an example of this construction, if

<a id="b17"></a>

<em>ϕ</em> = (<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>) ∧ (¬<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>) ∧ (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>),

<a id="b18"></a>

then <em>G</em> is the graph shown in [Figure 34.14](clrs-34-5.md#b21).

<a id="b19"></a>

We must show that this transformation of <em>ϕ</em> into <em>G</em> is a reduction. First, suppose that <em>ϕ</em> has a satisfying assignment. Then each clause <em>C</em><sub><em>r</em></sub> contains at least one literal l<sub>i</sub><sup>r</sup> that is assigned 1, and each such literal corresponds to a vertex v<sub>i</sub><sup>r</sup>. Picking one such “true” literal from each clause yields a set <em>V</em>′ of <em>k</em> vertices. We claim that <em>V</em>′ is a clique. For any two vertices v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup> ∈ V′, where <em>r</em> ≠ <em>s</em>, both corresponding literals l<sub>i</sub><sup>r</sup> and l<sub>j</sub><sup>s</sup> map to 1 by the given satisfying assignment, and thus the literals cannot be complements. Thus, by the construction of <em>G</em>, the edge (v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup>) belongs to <em>E</em>.

<a id="b20"></a>

Conversely, suppose that <em>G</em> contains a clique <em>V</em>′ of size <em>k</em>. No edges in <em>G</em> connect vertices in the same triple, and so <em>V</em>′ contains exactly one vertex per triple. If v<sub>i</sub><sup>r</sup> ∈ V′, then assign 1 to the corresponding literal l<sub>i</sub><sup>r</sup>. Since <em>G</em> contains no edges between inconsistent literals, no literal and its complement are both assigned 1. Each clause is satisfied, and so <em>ϕ</em> is satisfied. (Any variables that do not correspond to a vertex in the clique may be set arbitrarily.) ▪

<a id="b21"></a>

![Figure 34.14 The graph G derived from the 3-CNF formula ϕ = C1 ∧ C2 ∧ C3, where C1 = (x…](../../assets/clrs/i19656.jpg)

<a id="b22"></a>

<strong>[Figure 34.14](clrs-34-5.md#b21)</strong> The graph <em>G</em> derived from the 3-CNF formula <em>ϕ</em> = <em>C</em><sub>1</sub> ∧ <em>C</em><sub>2</sub> ∧ <em>C</em><sub>3</sub>, where <em>C</em><sub>1</sub> = (<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>), <em>C</em><sub>2</sub> = (¬<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>), and <em>C</em><sub>3</sub> = (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>), in reducing 3-CNF-SAT to CLIQUE. A satisfying assignment of the formula has <em>x</em><sub>2</sub> = 0, <em>x</em><sub>3</sub> = 1, and <em>x</em><sub>1</sub> set to either 0 or 1. This assignment satisfies <em>C</em><sub>1</sub> with ¬<em>x</em><sub>2</sub>, and it satisfies <em>C</em><sub>2</sub> and <em>C</em><sub>3</sub> with <em>x</em><sub>3</sub>, corresponding to the clique with blue vertices.

<a id="b23"></a>

In the example of [Figure 34.14](clrs-34-5.md#b21), a satisfying assignment of <em>ϕ</em> has <em>x</em><sub>2</sub> = 0 and <em>x</em><sub>3</sub> = 1. A corresponding clique of size <em>k</em> = 3 consists of the vertices corresponding to ¬<em>x</em><sub>2</sub> from the first clause, <em>x</em><sub>3</sub> from the second clause, and <em>x</em><sub>3</sub> from the third clause. Because the clique contains no vertices corresponding to either <em>x</em><sub>1</sub> or ¬<em>x</em><sub>1</sub>, this satisfying assignment can set <em>x</em><sub>1</sub> to either 0 or 1.

<a id="b24"></a>

The proof of [Theorem 34.11](clrs-34-5.md#b8) reduced an arbitrary instance of 3-CNF-SAT to an instance of CLIQUE with a particular structure. You might think that we have shown only that CLIQUE is NP-hard in graphs in which the vertices are restricted to occur in triples and in which there are no edges between vertices in the same triple. Indeed, we have shown that CLIQUE is NP-hard only in this restricted case, but this proof suffices to show that CLIQUE is NP-hard in general graphs. Why? If there were a polynomial-time algorithm that solves CLIQUE on general graphs, it would also solve CLIQUE on restricted graphs.

<a id="b25"></a>

The opposite approach—reducing instances of 3-CNF-SAT with a special structure to general instances of CLIQUE—does not suffice, however. Why not? Perhaps the instances of 3-CNF-SAT that we choose to reduce from are “easy,” and so we would not have reduced an NP-hard problem to CLIQUE.

<a id="b26"></a>

Moreover, the reduction uses the instance of 3-CNF-SAT, but not the solution. We would have erred if the polynomial-time reduction had relied on knowing whether the formula <em>ϕ</em> is satisfiable, since we do not know how to decide whether <em>ϕ</em> is satisfiable in polynomial time.

<a id="b27"></a>

![Figure 34.15 Reducing CLIQUE to VERTEX-COVER. (a) An undirected graph G = (V, E)](../../assets/clrs/i19660.jpg)

<a id="b28"></a>

<strong>[Figure 34.15](clrs-34-5.md#b27)</strong> Reducing CLIQUE to VERTEX-COVER. <strong>(a)</strong> An undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) with clique <em>V</em>′ = {<em>u, v, x, y</em>}, shown in blue. <strong>(b)</strong> The graph <span style="text-decoration:overline"><em>G</em></span> produced by the reduction algorithm that has vertex cover <em>V</em> − <em>V′</em> = {<em>w, z</em>}, in blue.

<a id="b29"></a>

### 34.5.2 The vertex-cover problem

<a id="b30"></a>

A <strong><em>vertex cover</em></strong> of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a subset <em>V</em>′ ⊆ <em>V</em> such that if (<em>u</em>, <em>v</em>) ∈ <em>E</em>, then <em>u</em> ∈ <em>V</em>′ or <em>v</em> ∈ <em>V</em>′ (or both). That is, each vertex “covers” its incident edges, and a vertex cover for <em>G</em> is a set of vertices that covers all the edges in <em>E</em>. The <strong><em>size</em></strong> of a vertex cover is the number of vertices in it. For example, the graph in [Figure 34.15](clrs-34-5.md#b27)(b) has a vertex cover {<em>w, z</em>} of size 2.

<a id="b31"></a>

The <strong><em>vertex-cover problem</em></strong> is to find a vertex cover of minimum size in a given graph. For this optimization problem, the corresponding decision problem asks whether a graph has a vertex cover of a given size <em>k</em>. As a language, we define

<a id="b32"></a>

VERTEX-COVER = {〈<em>G, k</em>〉 : graph <em>G</em> has a vertex cover of size <em>k</em>}. The following theorem shows that this problem is NP-complete.

<a id="b33"></a>

> <strong><em>Theorem 34.12</em></strong>

<a id="b34"></a>

The vertex-cover problem is NP-complete.

<a id="b35"></a>

<strong><em>Proof</em></strong> We first show that VERTEX-COVER ∈ NP. Given a graph <em>G</em> = (<em>V</em>, <em>E</em>) and an integer <em>k</em>, the certificate is the vertex cover <em>V</em>′ ⊆ <em>V</em> itself. The verification algorithm affirms that |<em>V</em>′| = <em>k</em>, and then it checks, for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, that <em>u</em> ∈ <em>V</em>′ or <em>v</em> ∈ <em>V</em>′. It is easy to verify the certificate in polynomial time.

<a id="b36"></a>

To prove that the vertex-cover problem is NP-hard, we reduce from the clique problem, showing that CLIQUE ≤<sub>P</sub> VERTEX-COVER. This reduction relies on the notion of the complement of a graph. Given an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), we define the <strong><em>complement</em></strong> of <em>G</em> as a graph <span style="text-decoration:overline"><em>G</em></span> = (<em>V</em>, <span style="text-decoration:overline"><em>E</em></span>), where <span style="text-decoration:overline"><em>E</em></span> = {(<em>u</em>, <em>v</em>) : <em>u, v</em> ∈ <em>V, u</em> ≠ <em>v</em>, and (<em>u</em>, <em>v</em>) ∉ <em>E</em>}. In other words, <span style="text-decoration:overline"><em>G</em></span> is the graph containing exactly those edges that are not in <em>G</em>. [Figure 34.15](clrs-34-5.md#b27) shows a graph and its complement and illustrates the reduction from CLIQUE to VERTEX-COVER.

<a id="b37"></a>

The reduction algorithm takes as input an instance 〈<em>G, k</em>〉 of the clique problem and computes the complement <span style="text-decoration:overline"><em>G</em></span> in polynomial time. The output of the reduction algorithm is the instance 〈<span style="text-decoration:overline"><em>G</em></span>, |<em>V</em>| − <em>k</em>〉 of the vertex-cover problem. To complete the proof, we show that this transformation is indeed a reduction: the graph <em>G</em> contains a clique of size <em>k</em> if and only if the graph <span style="text-decoration:overline"><em>G</em></span> has a vertex cover of size |<em>V</em>| − <em>k</em>.

<a id="b38"></a>

Suppose that <em>G</em> contains a clique <em>V</em>′ ⊆ <em>V</em> with |<em>V</em>′| = <em>k</em>. We claim that <em>V</em> − <em>V</em>′ is a vertex cover in <span style="text-decoration:overline"><em>G</em></span>. Let (<em>u</em>, <em>v</em>) be any edge in <span style="text-decoration:overline"><em>E</em></span>. Then, (<em>u</em>, <em>v</em>) ∉ <em>E</em>, which implies that at least one of <em>u</em> or <em>v</em> does not belong to <em>V</em>′, since every pair of vertices in <em>V</em>′ is connected by an edge of <em>E</em>. Equivalently, at least one of <em>u</em> or <em>v</em> belongs to <em>V</em> − <em>V</em>′, which means that edge (<em>u</em>, <em>v</em>) is covered by <em>V</em> − <em>V</em>′. Since (<em>u</em>, <em>v</em>) was chosen arbitrarily from <span style="text-decoration:overline"><em>E</em></span>, every edge of <span style="text-decoration:overline"><em>E</em></span> is covered by a vertex in <em>V</em> −<em>V</em>′. Hence the set <em>V</em> − <em>V</em>′, which has size |<em>V</em>| − <em>k</em>, forms a vertex cover for <span style="text-decoration:overline"><em>G</em></span>.

<a id="b39"></a>

Conversely, suppose that <span style="text-decoration:overline"><em>G</em></span> has a vertex cover <em>V</em>′ ⊆ <em>V</em>, where |<em>V</em>′| = |<em>V</em>| − <em>k</em>. Then for all <em>u, v</em> ∈ <em>V</em>, if (<em>u</em>, <em>v</em>) ∈ <span style="text-decoration:overline"><em>E</em></span>, then <em>u</em> ∈ <em>V</em>′ or <em>v</em> ∈ <em>V</em>′ or both. The contrapositive of this implication is that for all <em>u, v</em> ∈ <em>V</em>, if <em>u</em> ∉ <em>V</em>′ and <em>v</em> ∉ <em>V</em>′, then (<em>u</em>, <em>v</em>) ∈ <em>E</em>. In other words, <em>V</em> − <em>V</em>′ is a clique, and it has size |<em>V</em>|−|<em>V</em>′| = <em>k</em>. ▪

<a id="b40"></a>

Since VERTEX-COVER is NP-complete, we don’t expect to find a polynomial-time algorithm for finding a minimum-size vertex cover. [Section 35.1](clrs-35-1.md) presents a polynomial-time “approximation algorithm,” however, which produces “approximate” solutions for the vertex-cover problem. The size of a vertex cover produced by the algorithm is at most twice the minimum size of a vertex cover.

<a id="b41"></a>

Thus, you shouldn’t give up hope just because a problem is NP-complete. You might be able to design a polynomial-time approximation algorithm that obtains near-optimal solutions, even though finding an optimal solution is NP-complete. [Chapter 35](clrs-35.md) gives several approximation algorithms for NP-complete problems.

<a id="b42"></a>

### 34.5.3 The hamiltonian-cycle problem

<a id="b43"></a>

We now return to the hamiltonian-cycle problem defined in [Section 34.2](clrs-34-2.md).

<a id="b44"></a>

> <strong><em>Theorem 34.13</em></strong>

<a id="b45"></a>

The hamiltonian cycle problem is NP-complete.

<a id="b46"></a>

![Figure 34.16 The gadget used in reducing the vertex-cover problem to the hamiltonian-cy…](../../assets/credB2/fig-34-16.svg)

<a id="b47"></a>

<strong>[Figure 34.16](clrs-34-5.md#b46)</strong> The gadget used in reducing the vertex-cover problem to the hamiltonian-cycle problem. An edge (<em>u</em>, <em>v</em>) of graph <em>G</em> corresponds to gadget Γ<sub><em>uv</em></sub> in the graph <em>G</em>′ created in the reduction. <strong>(a)</strong> The gadget, with individual vertices labeled. <strong>(b)–(d)</strong> The paths highlighted in blue are the only possible ones through the gadget that include all vertices, assuming that the only connections from the gadget to the remainder of <em>G</em>′ are through vertices \[<em>u, v</em>, 1\], \[<em>u, v</em>, 6\], \[<em>v, u</em>, 1\], and \[<em>v, u</em>, 6\].

<a id="b48"></a>

<strong><em>Proof</em></strong> We first show that HAM-CYCLE ∈ NP. Given an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), the certificate is the sequence of |<em>V</em>| vertices that makes up the hamiltonian cycle. The verification algorithm checks that this sequence contains each vertex in <em>V</em> exactly once and that with the first vertex repeated at the end, it forms a cycle in <em>G</em>. That is, it checks that there is an edge between each pair of consecutive vertices and between the first and last vertices. This certificate can be verified in polynomial time.

<a id="b49"></a>

We now prove that VERTEX-COVER ≤<sub>P</sub> HAM-CYCLE, which shows that HAM-CYCLE is NP-complete. Given an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) and an integer <em>k</em>, we construct an undirected graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′) that has a hamiltonian cycle if and only if <em>G</em> has a vertex cover of size <em>k</em>. We assume without loss of generality that <em>G</em> contains no isolated vertices (that is, every vertex in <em>V</em> has at least one incident edge) and that <em>k</em> ≤ |<em>V</em>|. (If an isolated vertex belongs to a vertex cover of size <em>k</em>, then there also exists a vertex cover of size <em>k</em> − 1, and for any graph, the entire set <em>V</em> is always a vertex cover.)

<a id="b50"></a>

Our construction uses a <strong><em>gadget</em></strong>, which is a piece of a graph that enforces certain properties. [Figure 34.16](clrs-34-5.md#b46)(a) shows the gadget we use. For each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, the constructed graph <em>G</em>′ contains one copy of this gadget, which we denote by Γ<sub><em>uv</em></sub>. We denote each vertex in Γ<sub><em>uv</em></sub> by \[<em>u, v, i</em>\] or \[<em>v, u, i</em>\], where 1 ≤ <em>i</em> ≤ 6, so that each gadget Γ<sub><em>uv</em></sub> contains 12 vertices. Gadget Γ<sub><em>uv</em></sub> also contains the 14 edges shown in [Figure 34.16](clrs-34-5.md#b46)(a).

<a id="b51"></a>

Along with the internal structure of the gadget, we enforce the properties we want by limiting the connections between the gadget and the remainder of the graph <em>G</em>′ that we construct. In particular, only vertices \[<em>u, v,</em> 1\], \[<em>u, v,</em> 6\], \[<em>v, u,</em> 1\], and \[<em>v, u,</em> 6\] will have edges incident from outside Γ<sub><em>uv</em></sub>. Any hamiltonian cycle of <em>G</em>′ must traverse the edges of Γ<sub><em>uv</em></sub> in one of the three ways shown in [Figures 34.16(b)–(d)](clrs-34-5.md#b46). If the cycle enters through vertex \[<em>u, v,</em> 1\], it must exit through vertex \[<em>u, v,</em> 6\], and it either visits all 12 of the gadget’s vertices ([Figure 34.16](clrs-34-5.md#b46)(b)) or the six vertices \[<em>u, v,</em> 1\] through \[<em>u, v,</em> 6\] ([Figure 34.16](clrs-34-5.md#b46)(c)). In the latter case, the cycle will have to reenter the gadget to visit vertices \[<em>v, u,</em> 1\] through \[<em>v, u,</em> 6\]. Similarly, if the cycle enters through vertex \[<em>v, u,</em> 1\], it must exit through vertex \[<em>v, u,</em> 6\], and either it visits all 12 of the gadget’s vertices ([Figure 34.16](clrs-34-5.md#b46)(d)) or it visits the six vertices \[<em>v, u,</em> 1\] through \[<em>v, u,</em> 6\] and reenters to visit \[<em>u, v,</em> 1\] through \[<em>u, v,</em> 6\] ([Figure 34.16](clrs-34-5.md#b46)(c)). No other paths through the gadget that visit all 12 vertices are possible. In particular, it is impossible to construct two vertex-disjoint paths, one of which connects \[<em>u, v,</em> 1\] to \[<em>v, u,</em> 6\] and the other of which connects \[<em>v, u,</em> 1\] to \[<em>u, v,</em> 6\], such that the union of the two paths contains all of the gadget’s vertices.

<a id="b52"></a>

The only other vertices in <em>V</em>′ other than those of gadgets are <strong><em>selector vertices</em></strong> <em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>, … , <em>s</em><sub><em>k</em></sub>. We’ll use edges incident on selector vertices in <em>G</em>′ to select the <em>k</em> vertices of the cover in <em>G</em>.

<a id="b53"></a>

In addition to the edges in gadgets, <em>E</em>′ contains two other types of edges, which [Figure 34.17](clrs-34-5.md#b59) shows. First, for each vertex <em>u</em> ∈ <em>V</em>, edges join pairs of gadgets in order to form a path containing all gadgets corresponding to edges incident on <em>u</em> in <em>G</em>. We arbitrarily order the vertices adjacent to each vertex <em>u</em> ∈ <em>V</em> as <em>u</em><sup>(1)</sup>, <em>u</em><sup>(2)</sup>, … , <em>u</em><sup>(degree(<em>u</em>))</sup>, where degree(<em>u</em>) is the number of vertices adjacent to <em>u</em>. To create a path in <em>G</em>′ through all the gadgets corresponding to edges incident on <em>u</em>, <em>E</em>′ contains the edges {(\[<em>u</em>, <em>u</em><sup>(<em>i</em>)</sup>, 6\], \[<em>u</em>, <em>u</em><sup>(<em>i</em>+1)</sup>, 1\]) : 1 ≤ <em>i</em> ≤ degree(<em>u</em>) − 1}. In [Figure 34.17](clrs-34-5.md#b59), for example, we order the vertices adjacent to <em>w</em> as 〈<em>x, y, z</em>〉, and so graph <em>G</em>′ in part (b) of the figure includes the edges (\[<em>w</em>, <em>x</em>, 6\], \[<em>w, y</em>, 1\]) and (\[<em>w</em>, <em>y</em>, 6\], \[<em>w</em>, <em>z</em>, 1\]). The vertices adjacent to <em>x</em> are ordered as 〈<em>w, y</em>〉, so that <em>G</em>′ includes the edge (\[<em>x</em>, <em>w</em>, 6\], \[<em>x</em>, <em>y</em>, 1\]). For each vertex <em>u</em> ∈ <em>V</em>, these edges in <em>G</em>′ fill in a path containing all gadgets corresponding to edges incident on <em>u</em> in <em>G</em>.

<a id="b54"></a>

The intuition behind these edges is that if vertex <em>u</em> ∈ <em>V</em> belongs to the vertex cover of <em>G</em>, then <em>G</em>′ contains a path from \[<em>u, u</em><sup>(1)</sup>, 1\] to \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\] that “covers” all gadgets corresponding to edges incident on <em>u</em>. That is, for each of these gadgets, say Γ<sub>u,u<sup>(i)</sup></sub>, the path either includes all 12 vertices (if <em>u</em> belongs to the vertex cover but <em>u</em><sup>(<em>i</em>)</sup> does not) or just the six vertices \[<em>u, u</em><sup>(<em>i</em>)</sup>, 1\] through \[<em>u, u</em><sup>(<em>i</em>)</sup>, 6\] (if both <em>u</em> and <em>u</em><sup>(<em>i</em>)</sup> belong to the vertex cover).

<a id="b55"></a>

The final type of edge in <em>E</em>′ joins the first vertex \[<em>u, u</em><sup>(1)</sup>, 1\] and the last vertex \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\] of each of these paths to each of the selector vertices. That is, <em>E</em>′ includes the edges

<a id="b56"></a>

$\{(s_j,[u,u^{(1)},1]):u\in V\ \text{and}\ 1\le j\le k\}$

<a id="b57"></a>

∪ {(<em>s</em><sub><em>j</em></sub>, \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\]) : <em>u</em> ∈ <em>V</em> and 1 ≤ <em>j</em> ≤

<a id="b58"></a>

<em>k</em>}.

<a id="b59"></a>

![Figure 34.17 Reducing an instance of the vertex-cover problem to an instance of the](../../assets/credB2/fig-34-17.svg)

<a id="b60"></a>

<strong>[Figure 34.17](clrs-34-5.md#b59)</strong> Reducing an instance of the vertex-cover problem to an instance of the hamiltonian-cycle problem. <strong>(a)</strong> An undirected graph <em>G</em> with a vertex cover of size 2, consisting of the blue vertices <em>w</em> and <em>y</em>. <strong>(b)</strong> The undirected graph <em>G</em>′ produced by the reduction, with the hamiltonian cycle corresponding to the vertex cover highlighted in blue. The vertex cover {<em>w, y</em>} corresponds to edges (<em>s</em><sub>1</sub>, \[<em>w, x</em>, 1\]) and (<em>s</em><sub>2</sub>, \[<em>y, x</em>, 1\]) appearing in the hamiltonian cycle.

<a id="b61"></a>

Next we show that the size of <em>G</em>′ is polynomial in the size of <em>G</em>, and hence it takes time polynomial in the size of <em>G</em> to construct <em>G</em>′. The vertices of <em>G</em>′ are those in the gadgets, plus the selector vertices. With 12 vertices per gadget, plus <em>k</em> ≤ |<em>V</em> | selector vertices, <em>G</em>′ contains a total of

<a id="b62"></a>

|<em>V′</em>| = 12 |<em>E</em>| + <em>k</em>

<a id="b63"></a>

> ≤ 12 |<em>E</em>| + |<em>V</em>|

<a id="b64"></a>

vertices. The edges of <em>G</em>′ are those in the gadgets, those that go between gadgets, and those connecting selector vertices to gadgets. Each gadget contains 14 edges, totaling 14 |<em>E</em>| in all gadgets. For each vertex <em>u</em> ∈ <em>V</em>, graph <em>G</em>′ has degree(<em>u</em>) − 1 edges going between gadgets, so that summed over all vertices in <em>V</em>,

<a id="b65"></a>

$$
\sum_{u\in V}(\operatorname{degree}(u)-1)=2\,|E|-|V|
$$

<a id="b66"></a>

edges go between gadgets. Finally, <em>G</em>′ has two edges for each pair consisting of a selector vertex and a vertex of <em>V</em>, totaling 2<em>k</em> |<em>V</em>| such edges. The total number of edges of <em>G</em>′ is therefore

<a id="b67"></a>

|<em>E′</em>| = (14 |<em>E</em>|) + (2 |<em>E</em>| − |<em>V</em>|) + (2<em>k</em> |<em>V</em>|)

<a id="b68"></a>

> = 16 |<em>E</em>| + (2<em>k</em> − 1) |<em>V</em>|<br>≤ 16 |<em>E</em>| + (2 |<em>V</em>| − 1) |<em>V</em>|.

<a id="b69"></a>

Now we show that the transformation from graph <em>G</em> to <em>G</em>′ is a reduction. That is, we must show that <em>G</em> has a vertex cover of size <em>k</em> if and only if <em>G</em>′ has a hamiltonian cycle.

<a id="b70"></a>

Suppose that <em>G</em> = (<em>V</em>, <em>E</em>) has a vertex cover <em>V</em><sup>\*</sup> ⊆ <em>V</em>, where |<em>V</em><sup>\*</sup>| = <em>k</em>. Let <em>V</em><sup>\*</sup> = {<em>u</em><sub>1</sub>, <em>u</em><sub>2</sub>, … , <em>u</em><sub><em>k</em></sub>}. As [Figure 34.17](clrs-34-5.md#b59) shows, we can construct a hamiltonian cycle in <em>G</em>′ by including the following edges[<sup>11</sup>](clrs-34-notes.md#b13) for each vertex <em>u</em><sub><em>j</em></sub> ∈ <em>V</em><sup>\*</sup>. Start by including edges {(\[u<sub>j</sub>, u<sub>j</sub><sup>(i)</sup>, 6\], \[u<sub>j</sub>, u<sub>j</sub><sup>(i+1)</sup>, 1\]) : 1 ≤ i ≤ degree(u<sub>j</sub>) − 1}, which connect all gadgets corresponding to edges incident on <em>u</em><sub><em>j</em></sub>. Also include the edges within these gadgets as [Figures 34.16(b)–(d)](clrs-34-5.md#b46) show, depending on whether the edge is covered by one or two vertices in <em>V</em><sup>\*</sup>. The hamiltonian cycle also includes the edges

<a id="b71"></a>

$$
\begin{aligned}&\{(s_j,[u_j,u_j^{(1)},1]):1\le j\le k\}\\&\qquad\cup\{(s_{j+1},[u_j,u_j^{(\operatorname{degree}(u_j))},6]):1\le j\le k-1\}\\&\qquad\cup\{(s_1,[u_k,u_k^{(\operatorname{degree}(u_k))},6])\}.\end{aligned}
$$

<a id="b72"></a>

By inspecting [Figure 34.17](clrs-34-5.md#b59), you can verify that these edges form a cycle, where <em>u</em><sub>1</sub> = <em>w</em> and <em>u</em><sub>2</sub> = <em>y</em>. The cycle starts at <em>s</em><sub>1</sub>, visits all gadgets corresponding to edges incident on <em>u</em><sub>1</sub>, then visits <em>s</em><sub>2</sub>, visits all gadgets corresponding to edges incident on <em>u</em><sub>2</sub>, and so on, until it returns to <em>s</em><sub>1</sub>. The cycle visits each gadget either once or twice, depending on whether one or two vertices of <em>V</em><sup>\*</sup> cover its corresponding edge. Because <em>V</em><sup>\*</sup> is a vertex cover for <em>G</em>, each edge in <em>E</em> is incident on some vertex in <em>V</em><sup>\*</sup>, and so the cycle visits each vertex in each gadget of <em>G</em>′. Because the cycle also visits every selector vertex, it is hamiltonian.

<a id="b73"></a>

Conversely, suppose that <em>G</em>′ = (<em>V</em>′, <em>E</em>′) contains a hamiltonian cycle <em>C</em> ⊆ <em>E</em>′. We claim that the set

<a id="b74"></a>

<math displaystyle="true"><msup><mi>V</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>=</mo><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>u</mi><mo>∈</mo><mi>V</mi><mo>:</mo></math> <math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>s</mi><mi>j</mi></msub><mo>,</mo><mo stretchy="false" lspace="0" rspace="0">[</mo><mi>u</mi><mo>,</mo><msup><mi>u</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo>,</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">]</mo><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>∈</mo><mi>C</mi></math> for some <math displaystyle="true"><mn>1</mn><mo>≤</mo><mi>j</mi><mo>≤</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">}</mo></math>(34.4)

<a id="b75"></a>

is a vertex cover for <em>G</em>.

<a id="b76"></a>

We first argue that the set <em>V</em><sup>\*</sup> is well defined, that is, for each selector vertex <em>s</em><sub><em>j</em></sub>, exactly one of the incident edges in the hamiltonian cycle <em>C</em> is of the form (<em>s</em><sub><em>j</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\]) for some vertex <em>u</em> ∈ <em>V</em>. To see why, partition the hamiltonian cycle <em>C</em> into maximal paths that start at some selector vertex <em>s</em><sub><em>i</em></sub>, visit one or more gadgets, and end at some selector vertex <em>s</em><sub><em>j</em></sub> without passing through any other selector vertex. Let’s call each of these maximal paths a “cover path.” Let <em>P</em> be one such cover path, and orient it going from <em>s</em><sub><em>i</em></sub> to <em>s</em><sub><em>j</em></sub>. If <em>P</em> contains the edge (<em>s</em><sub><em>i</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\]) for some vertex <em>u</em> ∈ <em>V</em>, then we have shown that one edge incident on <em>s</em><sub><em>i</em></sub> has the required form. Assume, then, that <em>P</em> contains the edge (<em>s</em><sub><em>i</em></sub>, \[<em>v, v</em><sup>(degree(<em>v</em>))</sup>, 6\]) for some vertex <em>v</em> ∈ <em>V</em>. This path enters a gadget from the bottom, as drawn in [Figures 34.16](clrs-34-5.md#b46) and [34.17](clrs-34-5.md#b59), and it leaves from the top. It might go through several gadgets, but it always enters from the bottom of a gadget and leaves from the top. The only edges incident on vertices at the top of a gadget either go to the bottoms of other gadgets or to selector vertices. Therefore, after the last gadget in the series of gadgets visited by <em>P</em>, the edge taken must go to a selector vertex <em>s</em><sub><em>j</em></sub>, so that <em>P</em> contains an edge of the form (<em>s</em><sub><em>j</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\]), where \[<em>u, u</em><sup>(1)</sup>, 1\] is a vertex at the top of some gadget. To see that not both edges incident on <em>s</em><sub><em>j</em></sub> have this form, simply reverse the direction of traversing <em>P</em> in the above argument.

<a id="b77"></a>

Having established that the set <em>V</em><sup>\*</sup> is well defined, let’s see why it is a vertex cover for <em>G</em>. We have already established that each cover path starts at some <em>s</em><sub><em>i</em></sub>, takes the edge (<em>s</em><sub><em>i</em></sub>, \[<em>u, u</em><sup>(1)</sup>, 1\]) for some vertex <em>u</em> ∈ <em>V</em>, passes through all the gadgets corresponding to edges in <em>E</em> incident on <em>u</em>, and then ends at some selector vertex <em>s</em><sub><em>j</em></sub>. (This orientation is the reverse of the orientation in the paragraph above.) Let’s call this cover path <em>P</em><sub><em>u</em></sub>, and by equation (34.4), the vertex cover <em>V</em><sup>\*</sup> includes <em>u</em>. Each gadget visited by <em>P</em><sub><em>u</em></sub> must be Γ<sub><em>uv</em></sub> or Γ<sub><em>vu</em></sub> for some <em>v</em> ∈ <em>V</em>. For each gadget visited by <em>P</em><sub><em>u</em></sub>, its vertices are visited by either one or two cover paths. If they are visited by one cover path, then edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> is covered in <em>G</em> by vertex <em>u</em>. If two cover paths visit the gadget, then the other cover path must be <em>P</em><sub><em>v</em></sub>, which implies that <em>v</em> ∈ <em>V</em><sup>\*</sup>, and edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> is covered by both <em>u</em> and <em>v</em>. Because each vertex in each gadget is visited by some cover path, we see that each edge in <em>E</em> is covered by some vertex in <em>V</em><sup>\*</sup>. ▪

<a id="b78"></a>

### 34.5.4 The traveling-salesperson problem

<a id="b79"></a>

In the <strong><em>traveling-salesperson problem</em></strong>, which is closely related to the hamiltonian-cycle problem, a salesperson must visit <em>n</em> cities. Let’s model the problem as a complete graph with <em>n</em> vertices, so that the salesperson wishes to make a <strong><em>tour</em></strong>, or hamiltonian cycle, visiting each city exactly once and finishing at the starting city. The salesperson incurs a nonnegative integer cost <em>c</em>(<em>i, j</em>) to travel from city <em>i</em> to city <em>j</em>. In the optimization version of the problem, the salesperson wishes to make the tour whose total cost is minimum, where the total cost is the sum of the individual costs along the edges of the tour. For example, in [Figure 34.18](clrs-34-5.md#b80), a minimum-cost tour is 〈<em>u, w, v, x, u</em>〉, with cost 7. The formal language for the corresponding decision problem is

<a id="b80"></a>

![Figure 34.18 An instance of the traveling-salesperson problem. Edges highlighted in blu…](../../assets/credC4/fig-34-18.svg)

<a id="b81"></a>

<strong>[Figure 34.18](clrs-34-5.md#b80)</strong> An instance of the traveling-salesperson problem. Edges highlighted in blue represent a minimum-cost tour, with cost 7.

<a id="b82"></a>

TSP = {〈<em>G, c, k</em>〉: <em>G</em> = (<em>V</em>, <em>E</em>) is a complete graph,

<a id="b83"></a>

<em>c</em> is a function from <em>V</em> × <em>V</em> → ℕ,

<a id="b84"></a>

<em>k</em> ∈ ℕ, and <em>G</em> has a traveling-salesperson tour with cost at most <em>k</em>}.

<a id="b85"></a>

The following theorem shows that a fast algorithm for the traveling-salesperson problem is unlikely to exist.

<a id="b86"></a>

> <strong><em>Theorem 34.14</em></strong>

<a id="b87"></a>

The traveling-salesperson problem is NP-complete.

<a id="b88"></a>

<strong><em>Proof</em></strong> We first show that TSP ∈ NP. Given an instance of the problem, the certificate is the sequence of <em>n</em> vertices in the tour. The verification algorithm checks that this sequence contains each vertex exactly once, sums up the edge costs, and checks that the sum is at most <em>k</em>. This process can certainly be done in polynomial time.

<a id="b89"></a>

To prove that TSP is NP-hard, we show that HAM-CYCLE ≤<sub>P</sub> TSP. Given an instance <em>G</em> = (<em>V</em>, <em>E</em>) of HAM-CYCLE, construct an instance of TSP by forming the complete graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where <em>E</em>′ = {(<em>i</em>, <em>j</em>) : <em>i, j</em> ∈ <em>V</em> and <em>i</em> ≠ <em>j</em> }, with the cost function <em>c</em> defined as

<a id="b90"></a>

$$
c(i,j)=\begin{cases}0&\text{if }(i,j)\in E,\\1&\text{if }(i,j)\notin E.\end{cases}
$$

<a id="b91"></a>

(Because <em>G</em> is undirected, it contains no self-loops, and so <em>c</em>(<em>v, v</em>) = 1 for all vertices <em>v</em> ∈ <em>V</em>.) The instance of TSP is then 〈<em>G</em>′, <em>c</em>, 0〉, which can be created in polynomial time.

<a id="b92"></a>

We now show that graph <em>G</em> has a hamiltonian cycle if and only if graph <em>G</em>′ has a tour of cost at most 0. Suppose that graph <em>G</em> has a hamiltonian cycle <em>H</em>. Each edge in <em>H</em> belongs to <em>E</em> and thus has cost 0 in <em>G</em>′. Thus, <em>H</em> is a tour in <em>G</em>′ with cost 0. Conversely, suppose that graph <em>G</em>′ has a tour <em>H</em>′ of cost at most 0. Since the costs of the edges in <em>E</em>′ are 0 and 1, the cost of tour <em>H</em>′ is exactly 0 and each edge on the tour must have cost 0. Therefore, <em>H</em>′ contains only edges in <em>E</em>. We conclude that <em>H</em>′ is a hamiltonian cycle in graph <em>G</em>. ▪

<a id="b93"></a>

### 34.5.5 The subset-sum problem

<a id="b94"></a>

We next consider an arithmetic NP-complete problem. The <strong><em>subset-sum problem</em></strong> takes as inputs a finite set <em>S</em> of positive integers and an integer <strong><em>target</em></strong> <em>t</em> &gt; 0. It asks whether there exists a subset <em>S</em>′ ⊆ <em>S</em> whose elements sum to exactly <em>t</em>. For example, if <em>S</em> = {1, 2, 7, 14, 49, 98, 343, 686, 2409, 2793, 16808, 17206, 117705, 117993} and <em>t</em> = 138457, then the subset <em>S</em>′ = {1, 2, 7, 98, 343, 686, 2409, 17206, 117705} is a solution.

<a id="b95"></a>

As usual, we express the problem as a language:

<a id="b96"></a>

SUBSET-SUM = {〈<em>S</em>, <em>t</em>〉 : there exists a subset <em>S</em>′ ⊆ <em>S</em> such that <em>t</em> = Σ<sub><em>s</em>∈<em>S</em>′</sub> <em>S</em>}.

<a id="b97"></a>

As with any arithmetic problem, it is important to recall that our standard encoding assumes that the input integers are coded in binary. With this assumption in mind, we can show that the subset-sum problem is unlikely to have a fast algorithm.

<a id="b98"></a>

> <strong><em>Theorem 34.15</em></strong>

<a id="b99"></a>

The subset-sum problem is NP-complete.

<a id="b100"></a>

<strong><em>Proof</em></strong> To show that SUBSET-SUM ∈ NP, for an instance 〈<em>S, t</em>〉 of the problem, let the subset <em>S</em>′ be the certificate. A verification algorithm can check whether <em>t</em> = Σ<sub><em>s</em>∈<em>S</em>′</sub> <em>S</em> in polynomial time.

<a id="b101"></a>

We now show that 3-CNF-SAT ≤<sub>P</sub> SUBSET-SUM. Given a 3-CNF formula <em>ϕ</em> over variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> with clauses <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, … , <em>C</em><sub><em>k</em></sub>, each containing exactly three distinct literals, the reduction algorithm constructs an instance 〈<em>S, t</em>〉 of the subset-sum problem such that <em>ϕ</em> is satisfiable if and only if there exists a subset of <em>S</em> whose sum is exactly <em>t</em>. Without loss of generality, we make two simplifying assumptions about the formula <em>ϕ</em>. First, no clause contains both a variable and its negation, for such a clause is automatically satisfied by any assignment of values to the variables. Second, each variable appears in at least one clause, because it does not matter what value is assigned to a variable that appears in no clauses.

<a id="b102"></a>

The reduction creates two numbers in set <em>S</em> for each variable <em>x</em><sub><em>i</em></sub> and two numbers in <em>S</em> for each clause <em>C</em><sub><em>j</em></sub>. The numbers will be represented in base 10, with each number containing <em>n</em> + <em>k</em> digits and each digit corresponding to either one variable or one clause. Base 10 (and other bases, as we shall see) has the property we need of preventing carries from lower digits to higher digits.

<a id="b103"></a>

<table><thead><tr><th></th><th><span>x<sub>1</sub></span></th><th><span>x<sub>2</sub></span></th><th><span>x<sub>3</sub></span></th><th><span>C<sub>1</sub></span></th><th><span>C<sub>2</sub></span></th><th><span>C<sub>3</sub></span></th><th><span>C<sub>4</sub></span></th></tr></thead><tbody><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v<sub>1</sub> =</span></td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v′<sub>1</sub> =</span></td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v<sub>2</sub> =</span></td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v′<sub>2</sub> =</span></td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v<sub>3</sub> =</span></td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v′<sub>3</sub> =</span></td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>1</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>1</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>s<sub>2</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>2</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>3</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>s′<sub>3</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>4</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>4</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td></tr><tr><td><span>t =</span></td><td>1</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>4</td></tr></tbody></table>

<a id="b104"></a>

<strong>[Figure 34.19](clrs-34-5.md#b103)</strong> The reduction of 3-CNF-SAT to SUBSET-SUM. The formula in 3-CNF is <em>ϕ</em> = <em>C</em><sub>1</sub>∧<em>C</em><sub>2</sub>∧<em>C</em><sub>3</sub>∧<em>C</em><sub>4</sub>, where <em>C</em><sub>1</sub> = (<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨¬<em>x</em><sub>3</sub>), <em>C</em><sub>2</sub> = (¬<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨¬<em>x</em><sub>3</sub>), <em>C</em><sub>3</sub> = (¬<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨<em>x</em><sub>3</sub>), and <em>C</em><sub>4</sub> = (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>). A satisfying assignment of <em>ϕ</em> is 〈<em>x</em><sub>1</sub> = 0, <em>x</em><sub>2</sub> = 0, <em>x</em><sub>3</sub> = 1〉. The set <em>S</em> produced by the reduction consists of the base-10 numbers shown: reading from top to bottom, <em>S</em> = {1001001, 1000110, 100001, 101110, 10011, 11100, 1000, 2000, 100, 200, 10, 20, 1, 2}. The target <em>t</em> is 1114444. The subset <em>S</em>′ ⊆ <em>S</em> is shaded blue, and it contains v′<sub>1</sub>, v′<sub>2</sub>, and <em>v</em><sub>3</sub>, corresponding to the satisfying assignment. Subset <em>S</em>′ also contains slack variables <em>s</em><sub>1</sub>, s′<sub>1</sub>, s′<sub>2</sub>, <em>s</em><sub>3</sub>, <em>s</em><sub>4</sub>, and s′<sub>4</sub> to achieve the target value of 4 in the digits labeled by <em>C</em><sub>1</sub> through <em>C</em><sub>4</sub>.

<a id="b105"></a>

As [Figure 34.19](clrs-34-5.md#b103) shows, we construct set <em>S</em> and target <em>t</em> as follows. Label each digit position by either a variable or a clause. The least significant <em>k</em> digits are labeled by the clauses, and the most significant <em>n</em> digits are labeled by variables.

<a id="b106"></a>

- The target <em>t</em> has a 1 in each digit labeled by a variable and a 4 in each digit labeled by a clause.

<a id="b107"></a>

- For each variable <em>x</em><sub><em>i</em></sub>, set <em>S</em> contains two integers <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub>. Each of <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> has a 1 in the digit labeled by <em>x</em><sub><em>i</em></sub> and 0s in the other variable digits. If literal <em>x</em><sub><em>i</em></sub> appears in clause <em>C</em><sub><em>j</em></sub>, then the digit labeled by <em>C</em><sub><em>j</em></sub> in <em>v</em><sub><em>i</em></sub> contains a 1. If literal ¬<em>x</em><sub><em>i</em></sub> appears in clause <em>C</em><sub><em>j</em></sub>, then the digit labeled by <em>C</em><sub><em>j</em></sub> in v′<sub>i</sub> contains a 1. All other digits labeled by clauses in <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> are 0.

<a id="b108"></a>

All <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> values in set <em>S</em> are unique. Why? For <em>ℓ</em> ≠ <em>i</em>, no <em>v</em><sub><em>ℓ</em></sub> or v′<sub>ℓ</sub> values can equal <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> in the most significant <em>n</em> digits. Furthermore, by our simplifying assumptions above, no <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> can be equal in all <em>k</em> least significant digits. If <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> were equal, then <em>x</em><sub><em>i</em></sub> and ¬<em>x</em><sub><em>i</em></sub> would have to appear in exactly the same set of clauses. But we assume that no clause contains both <em>x</em><sub><em>i</em></sub> and ¬<em>x</em><sub><em>i</em></sub> and that either <em>x</em><sub><em>i</em></sub> or ¬<em>x</em><sub><em>i</em></sub> appears in some clause, and so there must be some clause <em>C</em><sub><em>j</em></sub> for which <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> differ.

<a id="b109"></a>

- For each clause <em>C</em><sub><em>j</em></sub>, set <em>S</em> contains two integers <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub>. Each of <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub> has 0s in all digits other than the one labeled by <em>C</em><sub><em>j</em></sub>. For <em>s</em><sub><em>j</em></sub>, there is a 1 in the <em>C</em><sub><em>j</em></sub> digit, and s′<sub>j</sub> has a 2 in this digit. These integers are “slack variables,” which we use to get each clause-labeled digit position to add to the target value of 4.

<a id="b110"></a>

Simple inspection of [Figure 34.19](clrs-34-5.md#b103) demonstrates that all <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub> values in <em>S</em> are unique in set <em>S</em>.

<a id="b111"></a>

The greatest sum of digits in any one digit position is 6, which occurs in the digits labeled by clauses (three 1s from the <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> values, plus 1 and 2 from the <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub> values). Interpreting these numbers in base 10, therefore, no carries can occur from lower digits to higher digits.[<sup>12</sup>](clrs-34-notes.md#b14)

<a id="b112"></a>

The reduction can be performed in polynomial time. The set <em>S</em> consists of 2<em>n</em> + 2<em>k</em> values, each of which has <em>n</em> + <em>k</em> digits, and the time to produce each digit is polynomial in <em>n</em> + <em>k</em>. The target <em>t</em> has <em>n</em> + <em>k</em> digits, and the reduction produces each in constant time.

<a id="b113"></a>

Let’s now show that the 3-CNF formula <em>ϕ</em> is satisfiable if and only if there exists a subset <em>S</em>′ ⊆ <em>S</em> whose sum is <em>t</em>. First, suppose that <em>ϕ</em> has a satisfying assignment. For <em>i</em> = 1, 2, … , <em>n</em>, if <em>x</em><sub><em>i</em></sub> = 1 in this assignment, then include <em>v</em><sub><em>i</em></sub> in <em>S</em>′. Otherwise, include v′<sub>i</sub>. In other words, <em>S</em>′ includes exactly the <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> values that correspond to literals with the value 1 in the satisfying assignment. Having included either <em>v</em><sub><em>i</em></sub> or v′<sub>i</sub>, but not both, for all <em>i</em>, and having put 0 in the digits labeled by variables in all <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub>, we see that for each variable-labeled digit, the sum of the values of <em>S</em>′ must be 1, which matches those digits of the target <em>t</em>. Because each clause is satisfied, the clause contains some literal with the value 1. Therefore, each digit labeled by a clause has at least one 1 contributed to its sum by a <em>v</em><sub><em>i</em></sub> or v′<sub>i</sub> value in <em>S</em>′. In fact, one, two, or three literals may be 1 in each clause, and so each clause-labeled digit has a sum of 1, 2, or 3 from the <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> values in <em>S</em>′. In [Figure 34.19](clrs-34-5.md#b103) for example, literals ¬<em>x</em><sub>1</sub>, ¬<em>x</em><sub>2</sub>, and <em>x</em><sub>3</sub> have the value 1 in a satisfying assignment. Each of clauses <em>C</em><sub>1</sub> and <em>C</em><sub>4</sub> contains exactly one of these literals, and so together v′<sub>1</sub>, v′<sub>2</sub>, and <em>v</em><sub>3</sub> contribute 1 to the sum in the digits for <em>C</em><sub>1</sub> and <em>C</em><sub>4</sub>. Clause <em>C</em><sub>2</sub> contains two of these literals, and v′<sub>1</sub>, v′<sub>2</sub>, and <em>v</em><sub>3</sub> contribute 2 to the sum in the digit for <em>C</em><sub>2</sub>. Clause <em>C</em><sub>3</sub> contains all three of these literals, and v′<sub>1</sub>, v′<sub>2</sub>, and <em>v</em><sub>3</sub> contribute 3 to the sum in the digit for <em>C</em><sub>3</sub>. To achieve the target of 4 in each digit labeled by clause <em>C</em><sub><em>j</em></sub>, include in <em>S</em>′ the appropriate nonempty subset of slack variables {<em>s</em><sub><em>j</em></sub>, s′<sub>j</sub> }. In [Figure 34.19](clrs-34-5.md#b103), <em>S</em>′ includes <em>s</em><sub>1</sub>, s′<sub>1</sub>, s′<sub>2</sub>, <em>s</em><sub>3</sub>, <em>s</em><sub>4</sub>, and s′<sub>4</sub>. Since <em>S</em>′ matches the target in all digits of the sum, and no carries can occur, the values of <em>S</em>′ sum to <em>t</em>.

<a id="b114"></a>

Now suppose that some subset <em>S</em>′ ⊆ <em>S</em> sums to <em>t</em>. The subset <em>S</em>′ must include exactly one of <em>v</em><sub><em>i</em></sub> and v′<sub>i</sub> for each <em>i</em> = 1, 2, … , <em>n</em>, for otherwise the digits labeled by variables would not sum to 1. If <em>v</em><sub><em>i</em></sub> ∈ <em>S</em>′, then set <em>x</em><sub><em>i</em></sub> = 1. Otherwise, v′<sub>i</sub> ∈ S′, and set <em>x</em><sub><em>i</em></sub> = 0. We claim that every clause <em>C</em><sub><em>j</em></sub>, for <em>j</em> = 1, 2, … , <em>k</em>, is satisfied by this assignment. To prove this claim, note that to achieve a sum of 4 in the digit labeled by <em>C</em><sub><em>j</em></sub>, the subset <em>S</em>′ must include at least one <em>v</em><sub><em>i</em></sub> or v′<sub>i</sub> value that has a 1 in the digit labeled by <em>C</em><sub><em>j</em></sub>, since the contributions of the slack variables <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub> together sum to at most 3. If <em>S</em>′ includes a v′<sub>i</sub> that has a 1 in <em>C</em><sub><em>j</em></sub>’s position, then the literal <em>x</em><sub><em>i</em></sub> appears in clause <em>C</em><sub><em>j</em></sub>. Since <em>x</em><sub><em>i</em></sub> = 1 when <em>v</em><sub><em>i</em></sub> ∈ <em>S</em>′, clause <em>C</em><sub><em>j</em></sub> is satisfied. If <em>S</em>′ includes a v′<sub>i</sub> that has a 1 in that position, then the literal ¬<em>x</em><sub><em>i</em></sub> appears in <em>C</em><sub><em>j</em></sub>. Since <em>x</em><sub><em>i</em></sub> = 0 when v′<sub>i</sub> ∈ <em>S</em>′, clause <em>C</em><sub><em>j</em></sub> is again satisfied. Thus, all clauses of <em>ϕ</em> are satisfied, which completes the proof. ▪

> 校注　原页把两处“若 S′ 包含……”中的数都印成了 v′ᵢ。根据上文的赋值规则，讨论文字 xᵢ 时应读作 vᵢ，讨论文字 ¬xᵢ 时才是 v′ᵢ。

<a id="b115"></a>

### 34.5.6 Reduction strategies

<a id="b116"></a>

From the reductions in this section, you can see that no single strategy applies to all NP-complete problems. Some reductions are straightforward, such as reducing the hamiltonian-cycle problem to the traveling-salesperson problem. Others are considerably more complicated. Here are a few things to keep in mind and some strategies that you can often bring to bear.

<a id="b117"></a>

### Pitfalls

<a id="b118"></a>

Make sure that you don’t get the reduction backward. That is, in trying to show that problem <em>Y</em> is NP-complete, you might take a known NP-complete problem <em>X</em> and give a polynomial-time reduction from <em>Y</em> to <em>X</em>. That is the wrong direction. The reduction should be from <em>X</em> to <em>Y</em>, so that a solution to <em>Y</em> gives a solution to <em>X</em>.

<a id="b119"></a>

Remember also that reducing a known NP-complete problem <em>X</em> to a problem <em>Y</em> does not in itself prove that <em>Y</em> is NP-complete. It proves that <em>Y</em> is NP-hard. In order to show that <em>Y</em> is NP-complete, you additionally need to prove that it’s in NP by showing how to verify a certificate for <em>Y</em> in polynomial time.

<a id="b120"></a>

### Go from general to specific

<a id="b121"></a>

When reducing problem <em>X</em> to problem <em>Y</em>, you always have to start with an arbitrary input to problem <em>X</em>. But you are allowed to restrict the input to problem <em>Y</em> as much as you like. For example, when reducing 3-CNF satisfiability to the subset-sum problem, the reduction had to be able to handle <em>any</em> 3-CNF formula as its input, but the input to the subset-sum problem that it produced had a particular structure: 2<em>n</em> + 2<em>k</em> integers in the set, and each integer was formed in a particular way. The reduction did not need to produce <em>every</em> possible input to the subset-sum problem. The point is that one way to solve the 3-CNF satisfiability problem transforms the input into an input to the subset-sum problem and then uses the answer to the subset-sum problem as the answer to the 3-CNF satisfiability problem.

<a id="b122"></a>

### Take advantage of structure in the problem you are reducing from

<a id="b123"></a>

When you are choosing a problem to reduce from, you might consider two problems in the same domain, but one problem has more structure than the other. For example, it’s almost always much easier to reduce from 3-CNF satisfiability than to reduce from formula satisfiability. Boolean formulas can be arbitrarily complicated, but you can exploit the structure of 3-CNF formulas when reducing.

<a id="b124"></a>

Likewise, it is usually more straightforward to reduce from the hamiltonian-cycle problem than from the traveling-salesperson problem, even though they are so similar. That’s because you can view the hamiltonian-cycle problem as taking a complete graph but with edge weights of just 0 or 1, as they would appear in the adjacency matrix. In that sense, the hamiltonian-cycle problem has more structure than the traveling-salesperson problem, in which edge weights are unrestricted.

<a id="b125"></a>

### Look for special cases

<a id="b126"></a>

Several NP-complete problems are just special cases of other NP-complete problems. For example, consider the decision version of the 0-1 knapsack problem: given a set of <em>n</em> items, each with a weight and a value, does there exist a subset of items whose total weight is at most a given weight <em>W</em> and whose total value is at least a given value <em>V</em>? You can view the set-partition problem in [Exercise 34.5-5](clrs-34-5.md#b141) as a special case of the 0-1 knapsack problem: let the value of each item equal its weight, and set both <em>W</em> and <em>V</em> to half the total weight. If problem <em>X</em> is NP-hard and it is a special case of problem <em>Y</em>, then problem <em>Y</em> must be NP-hard as well. That is because a polynomial-time solution for problem <em>Y</em> automatically gives a polynomial-time solution for problem <em>X</em>. More intuitively, problem <em>Y</em>, being more general than problem <em>X</em>, is at least as hard.

<a id="b127"></a>

### Select an appropriate problem to reduce from

<a id="b128"></a>

It’s often a good strategy to reduce from a problem in a domain that is the same as, or at least related to, the domain of the problem that you’re trying to prove NP-complete. For example, we saw that the vertex-cover problem—a graph problem—was NP-hard by reducing from the clique problem—also a graph problem. From the vertex-cover problem, we reduced to the hamiltonian-cycle problem, and from the hamiltonian-cycle problem, we reduced to the traveling-salesperson problem. All of these problems take undirected graphs as inputs.

<a id="b129"></a>

Sometimes, however, you will find that is it better to cross over from one domain to another, such as when we reduced from 3-CNF satisfiability to the clique problem or to the subset-sum problem. 3-CNF satisfiability often turns out to be a good choice as a problem to reduce from when crossing domains.

<a id="b130"></a>

Within graph problems, if you need to select a portion of the graph, without regard to ordering, then the vertex-cover problem is often a good place to start. If ordering matters, then consider starting from the hamiltonian-cycle or hamiltonian-path problem (see [Exercise 34.5-6](clrs-34-5.md#b142)).

<a id="b131"></a>

### Make big rewards and big penalties

<a id="b132"></a>

The strategy for reducing the hamiltonian-cycle problem with a graph <em>G</em> to the traveling-salesperson problem encouraged using edges present in <em>G</em> when choosing edges for the traveling-salesperson tour. The reduction did so by giving these edges a low weight: 0. In other words, we gave a big reward for using these edges.

<a id="b133"></a>

Alternatively, the reduction could have given the edges in <em>G</em> a finite weight and given edges not in <em>G</em> infinite weight, thereby exacting a hefty penalty for using edges not in <em>G</em>. With this approach, if each edge in <em>G</em> has weight <em>W</em>, then the target weight of the traveling-salesperson tour becomes <em>W</em> · |<em>V</em>|. You can sometimes think of the penalties as a way to enforce requirements. For example, if the traveling-salesperson tour includes an edge with infinite weight, then it violates the requirement that the tour should include only edges belonging to <em>G</em>.

<a id="b134"></a>

### Design gadgets

<a id="b135"></a>

The reduction from the vertex-cover problem to the hamiltonian-cycle problem uses the gadget shown in [Figure 34.16](clrs-34-5.md#b46). This gadget is a subgraph that is connected to other parts of the constructed graph in order to restrict the ways that a cycle can visit each vertex in the gadget once. More generally, a gadget is a component that enforces certain properties. Gadgets can be complicated, as in the reduction to the hamiltonian-cycle problem. Or they can be simple: in the reduction of 3-CNF satisfiability to the subset-sum problem, you can view the slack variables <em>s</em><sub><em>j</em></sub> and s′<sub>j</sub> as gadgets enabling each clause-labeled digit position to achieve the target value of 4.

<a id="b136"></a>

### Exercises

<a id="b137"></a>

<strong>34.5-1</strong> The <strong><em>subgraph-isomorphism problem</em></strong> takes two undirected graphs <em>G</em><sub>1</sub> and <em>G</em><sub>2</sub>, and asks whether <em>G</em><sub>1</sub> is isomorphic to a subgraph of <em>G</em><sub>2</sub>. Show that the subgraph-isomorphism problem is NP-complete.

<a id="b138"></a>

<strong>34.5-2</strong> Given an integer <em>m</em> × <em>n</em> matrix <em>A</em> and an integer <em>m</em>-vector <em>b</em>, the <strong><em>0-1 integer-programming problem</em></strong> asks whether there exists an integer <em>n</em>-vector <em>x</em> with elements in the set {0, 1} such that <em>Ax</em> ≤ <em>b</em>. Prove that 0-1 integer programming is NP-complete. (<em>Hint:</em> Reduce from 3-CNF-SAT.)

<a id="b139"></a>

<strong>34.5-3</strong> The <strong><em>integer linear-programming problem</em></strong> is like the 0-1 integer-programming problem given in [Exercise 34.5-2](clrs-34-5.md#b138), except that the values of the vector <em>x</em> may be any integers rather than just 0 or 1. Assuming that the 0-1 integer-programming problem is NP-hard, show that the integer linear-programming problem is NP-complete.

<a id="b140"></a>

<strong>34.5-4</strong> Show how to solve the subset-sum problem in polynomial time if the target value <em>t</em> is expressed in unary.

<a id="b141"></a>

<strong>34.5-5</strong> The <strong><em>set-partition problem</em></strong> takes as input a set <em>S</em> of numbers. The question is whether the numbers can be partitioned into two sets <em>A</em> and <span style="text-decoration:overline"><em>A</em></span> = <em>S</em> − <em>A</em> such that Σ<sub><em>x</em>∈<em>A</em></sub> <em>x</em> = Σ<sub><em>x</em>∈</sub><span style="text-decoration:overline"><sub><em>A</em></sub></span> <em>x</em>. Show that the set-partition problem is NP-complete.

<a id="b142"></a>

<strong>34.5-6</strong> Show that the hamiltonian-path problem is NP-complete.

<a id="b143"></a>

<strong>34.5-7</strong> The <strong><em>longest-simple-cycle problem</em></strong> is the problem of determining a simple cycle (no repeated vertices) of maximum length in a graph. Formulate a related decision problem, and show that the decision problem is NP-complete.

<a id="b144"></a>

<strong>34.5-8</strong> In the <strong><em>half 3-CNF satisfiability</em></strong> problem, the input is a 3-CNF formula <em>ϕ</em> with <em>n</em> variables and <em>m</em> clauses, where <em>m</em> is even. The question is whether there exists a truth assignment to the variables of <em>ϕ</em> such that exactly half the clauses evaluate to 0 and exactly half the clauses evaluate to 1. Prove that the half 3-CNF satisfiability problem is NP-complete.

<a id="b145"></a>

<strong>34.5-9</strong> The proof that VERTEX-COVER ≤<sub>P</sub> HAM-CYCLE assumes that the graph <em>G</em> given as input to the vertex-cover problem has no isolated vertices. Show how the reduction in the proof can break down if <em>G</em> has an isolated vertex.
