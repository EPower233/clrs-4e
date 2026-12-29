# 24.3 Maximum bipartite matching

Source pages 897–902 · [中文](../zh/clrs-24-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-24-4.md#b0) · [Manual](clrs-sup-2-l-24-4.md#b0)

参校 · 中文第 3 版 · 26.3 最大二分匹配 · 第 442 页

<a id="b0"></a>

Some combinatorial problems can be cast as maximum-flow problems, such as the multiple-source, multiple-sink maximum-flow problem from [Section 24.1](clrs-24-1.md). Other combinatorial problems seem on the surface to have little to do with flow networks, but they can in fact be reduced to maximum-flow problems. This section presents one such problem: finding a maximum matching in a bipartite graph. In order to solve this problem, we’ll take advantage of an integrality property provided by the Ford-Fulkerson method. We’ll also see how to use the Ford-Fulkerson method to solve the maximum-bipartite-matching problem on a graph <em>G</em> = (<em>V</em>, <em>E</em>) in <em>O</em>(<em>VE</em>) time. [Section 25.1](clrs-25-1.md) will present an algorithm specifically designed to solve this problem.

<a id="b1"></a>

### The maximum-bipartite-matching problem

<a id="b2"></a>

Given an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), a <strong><em>matching</em></strong> is a subset of edges <em>M</em> ⊆ <em>E</em> such that for all vertices <em>v</em> ∈ <em>V</em>, at most one edge of <em>M</em> is incident on <em>v</em>. We say that a vertex <em>v</em> ∈ <em>V</em> is <strong><em>matched</em></strong> by the matching <em>M</em> if some edge in <em>M</em> is incident on <em>v</em>, and otherwise, <em>v</em> is <strong><em>unmatched</em></strong>. A <strong><em>maximum matching</em></strong> is a matching of maximum cardinality, that is, a matching <em>M</em> such that for any matching <em>M</em>′, we have |<em>M</em>| ≥ |<em>M</em>′|. In this section, we restrict our attention to finding maximum matchings in bipartite graphs: graphs in which the vertex set can be partitioned into <em>V</em> = <em>L</em> ∪ <em>R</em>, where <em>L</em> and <em>R</em> are disjoint and all edges in <em>E</em> go between <em>L</em> and <em>R</em>. We further assume that every vertex in <em>V</em> has at least one incident edge. [Figure 24.8](clrs-24-3.md#b4) illustrates the notion of a matching in a bipartite graph.

<a id="b3"></a>

The problem of finding a maximum matching in a bipartite graph has many practical applications. As an example, consider matching a set <em>L</em> of machines with a set <em>R</em> of tasks to be performed simultaneously. An edge (<em>u</em>, <em>v</em>) in <em>E</em> signifies that a particular machine <em>u</em> ∈ <em>L</em> is capable of performing a particular task <em>v</em> ∈ <em>R</em>. A maximum matching provides work for as many machines as possible.

<a id="b4"></a>

![Figure 24.8 · Bipartite matching and maximum flow](../../assets/art4/i13561-en.svg)

<a id="b5"></a>

<strong>[Figure 24.8](clrs-24-3.md#b4)</strong> A bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>) with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em>. <strong>(a)</strong> A matching with cardinality 2, indicated by blue edges. <strong>(b)</strong> A maximum matching with cardinality 3. <strong>(c)</strong> The corresponding flow network <em>G</em>′ with a maximum flow shown. Each edge has unit capacity. Blue edges have a flow of 1, and all other edges carry no flow. The blue edges from <em>L</em> to <em>R</em> correspond to those in the maximum matching from (b).

<a id="b6"></a>

### Finding a maximum bipartite matching

<a id="b7"></a>

The Ford-Fulkerson method provides a basis for finding a maximum matching in an undirected bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>) in time polynomial in |<em>V</em>| and |<em>E</em>|. The trick is to construct a flow network in which flows correspond to matchings, as shown in [Figure 24.8](clrs-24-3.md#b4)(c). We define the <strong><em>corresponding flow network</em></strong> <em>G</em>′ = (<em>V</em>′, <em>E</em>′) for the bipartite graph <em>G</em> as follows. Let the source <em>s</em> and sink <em>t</em> be new vertices not in <em>V</em>, and let <em>V</em>′ = <em>V</em> ∪ {<em>s</em>, <em>t</em>}. If the vertex partition of <em>G</em> is <em>V</em> = <em>L</em> ∪ <em>R</em>, the directed edges of <em>G</em>′ are the edges of <em>E</em>, directed from <em>L</em> to <em>R</em>, along with |<em>V</em> | new directed edges:

<a id="b8"></a>

$$
E'=\{(s,u):u\in L\}\cup\{(u,v):u\in L,\ v\in R,\ \text{and}\ (u,v)\in E\}\cup\{(v,t):v\in R\}\,.
$$

<a id="b9"></a>

To complete the construction, assign unit capacity to each edge in <em>E</em>′. Since each vertex in <em>V</em> has at least one incident edge, |<em>E</em>| ≥ |<em>V</em>|/2. Thus, |<em>E</em>| ≤ |<em>E</em>′| = |<em>E</em>| + |<em>V</em>| ≤ 3 |<em>E</em>|, and so |<em>E</em>′| = Θ(<em>E</em>).

<a id="b10"></a>

The following lemma shows that a matching in <em>G</em> corresponds directly to a flow in <em>G</em>’s corresponding flow network <em>G</em>′. We say that a flow <em>f</em> on a flow network <em>G</em> = (<em>V</em>, <em>E</em>) is <strong><em>integer-valued</em></strong> if <em>f</em> (<em>u</em>, <em>v</em>) is an integer for all (<em>u</em>, <em>v</em>) ∈ <em>V</em> × <em>V</em>.

<a id="b11"></a>

> <strong><em>Lemma 24.9</em></strong>

<a id="b12"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a bipartite graph with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em>, and let <em>G</em>′ = (<em>V</em>′, <em>E</em>′) be its corresponding flow network. If <em>M</em> is a matching in <em>G</em>, then there is an integer-valued flow <em>f</em> in <em>G</em>′ with value |<em>f</em>| = |<em>M</em>|. Conversely, if <em>f</em> is an integer-valued flow in <em>G</em>′, then there is a matching <em>M</em> in <em>G</em> with cardinality |<em>M</em>| = |<em>f</em>| consisting of edges (<em>u</em>, <em>v</em>) ∈ <em>E</em> such that <em>f</em> (<em>u</em>, <em>v</em>) &gt; 0.

<a id="b13"></a>

<strong><em>Proof</em></strong> We first show that a matching <em>M</em> in <em>G</em> corresponds to an integer-valued flow <em>f</em> in <em>G</em>′. Define <em>f</em> as follows. If (<em>u</em>, <em>v</em>) ∈ <em>M</em>, then <em>f</em> (<em>s</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>t</em>) = 1. For all other edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>′, define <em>f</em> (<em>u</em>, <em>v</em>) = 0. It is simple to verify that <em>f</em> satisfies the capacity constraint and flow conservation.

<a id="b14"></a>

Intuitively, each edge (<em>u</em>, <em>v</em>) ∈ <em>M</em> corresponds to 1 unit of flow in <em>G</em>′ that traverses the path <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em>. Moreover, the paths induced by edges in <em>M</em> are vertex-disjoint, except for <em>s</em> and <em>t</em>. The net flow across cut (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) is equal to |<em>M</em>|, and thus, by [Lemma 24.4](clrs-24-2.md#b65), the value of the flow is |<em>f</em>| = |<em>M</em>|.

<a id="b15"></a>

To prove the converse, let <em>f</em> be an integer-valued flow in <em>G</em>′ and, as in the statement of the lemma, let

<a id="b16"></a>

$$
M=\{(u,v):u\in L,\ v\in R,\ \text{and}\ f(u,v)>0\}\,.
$$

<a id="b17"></a>

Each vertex <em>u</em> ∈ <em>L</em> has only one entering edge, namely (<em>s</em>, <em>u</em>), and its capacity is 1. Thus, each <em>u</em> ∈ <em>L</em> has at most 1 unit of flow entering it, and if 1 unit of flow does enter, by flow conservation, 1 unit of flow must leave. Furthermore, since the flow <em>f</em> is integer-valued, for each <em>u</em> ∈ <em>L</em>, the 1 unit of flow can enter on at most one edge and can leave on at most one edge. Thus, 1 unit of flow enters <em>u</em> if and only if there is exactly one vertex <em>v</em> ∈ <em>R</em> such that <em>f</em> (<em>u</em>, <em>v</em>) = 1, and at most one edge leaving each <em>u</em> ∈ <em>L</em> carries positive flow. A symmetric argument applies to each <em>v</em> ∈ <em>R</em>. The set <em>M</em> is therefore a matching.

<a id="b18"></a>

To see that |<em>M</em>| = |<em>f</em>|, observe that of the edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ such that <em>u</em> ∈ <em>L</em> and <em>v</em> ∈ <em>R</em>,

<a id="b19"></a>

$$
f(u,v)=\begin{cases}1&\text{if }(u,v)\in M,\\0&\text{if }(u,v)\notin M.\end{cases}
$$

<a id="b20"></a>

Consequently, <em>f</em> (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}), the net flow across cut (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}), is equal to |<em>M</em>|. [Lemma 24.4](clrs-24-2.md#b65) gives that |<em>f</em>| = <em>f</em> (<em>L</em> ∪ {<em>s</em>}, <em>R</em> ∪ {<em>t</em>}) = |<em>M</em>|. ▪

<a id="b21"></a>

Based on [Lemma 24.9](clrs-24-3.md#b11), we would like to conclude that a maximum matching in a bipartite graph <em>G</em> corresponds to a maximum flow in its corresponding flow network <em>G</em>′, and therefore running a maximum-flow algorithm on <em>G</em>′ provides a maximum matching in <em>G</em>. The only hitch in this reasoning is that the maximum-flow algorithm might return a flow in <em>G</em>′ for which some <em>f</em> (<em>u</em>, <em>v</em>) is not an integer, even though the flow value |<em>f</em>| must be an integer. The following theorem shows that the Ford-Fulkerson method cannot produce a solution with this problem.

<a id="b22"></a>

> <strong><em>Theorem 24.10 (Integrality theorem)</em></strong>

<a id="b23"></a>

If the capacity function <em>c</em> takes on only integer values, then the maximum flow <em>f</em> produced by the Ford-Fulkerson method has the property that |<em>f</em>| is an integer. Moreover, for all vertices <em>u</em> and <em>v</em>, the value of <em>f</em> (<em>u</em>, <em>v</em>) is an integer.

<a id="b24"></a>

<strong><em>Proof</em></strong> [Exercise 24.3-2](clrs-24-3.md#b32) asks you to provide the proof by induction on the number of iterations. ▪

<a id="b25"></a>

We can now prove the following corollary to [Lemma 24.9](clrs-24-3.md#b11).

<a id="b26"></a>

> <strong><em>Corollary 24.11</em></strong>

<a id="b27"></a>

The cardinality of a maximum matching <em>M</em> in a bipartite graph <em>G</em> equals the value of a maximum flow <em>f</em> in its corresponding flow network <em>G</em>′.

<a id="b28"></a>

<strong><em>Proof</em></strong> We use the nomenclature from [Lemma 24.9](clrs-24-3.md#b11). Suppose that <em>M</em> is a maximum matching in <em>G</em> and that the corresponding flow <em>f</em> in <em>G</em>′ is not maximum. Then there is a maximum flow <em>f</em>′ in <em>G</em>′ such that |<em>f</em>′| &gt; |<em>f</em>|. Since the capacities in <em>G</em>′ are integer-valued, by [Theorem 24.10](clrs-24-3.md#b22), we can assume that <em>f</em>′ is integer-valued. Thus, <em>f</em>′ corresponds to a matching <em>M</em>′ in <em>G</em> with cardinality |<em>M</em>′| = |<em>f</em>′| &gt; |<em>f</em>| = |<em>M</em>|, contradicting our assumption that <em>M</em> is a maximum matching. In a similar manner, we can show that if <em>f</em> is a maximum flow in <em>G</em>′, its corresponding matching is a maximum matching on <em>G</em>. ▪

<a id="b29"></a>

Thus, to find a maximum matching in a bipartite undirected graph <em>G</em>, create the flow network <em>G</em>′, run the Ford-Fulkerson method on <em>G</em>′, and convert the integer-valued maximum flow found into a maximum matching for <em>G</em>. Since any matching in a bipartite graph has cardinality at most min {|<em>L</em>|, |<em>R</em>|} = <em>O</em>(<em>V</em>), the value of the maximum flow in <em>G</em>′ is <em>O</em>(<em>V</em>). Therefore, finding a maximum matching in a bipartite graph takes <em>O</em>(<em>VE</em>′) = <em>O</em>(<em>VE</em>) time, since |<em>E</em>′| = Θ(<em>E</em>).

<a id="b30"></a>

### Exercises

<a id="b31"></a>

<strong>24.3-1</strong> Run the Ford-Fulkerson algorithm on the flow network in [Figure 24.8](clrs-24-3.md#b4)(c) and show the residual network after each flow augmentation. Number the vertices in <em>L</em> top to bottom from 1 to 5 and in <em>R</em> top to bottom from 6 to 9. For each iteration, pick the augmenting path that is lexicographically smallest.

<a id="b32"></a>

<strong>24.3-2</strong> Prove [Theorem 24.10](clrs-24-3.md#b22). Use induction on the number of iterations of the Ford-Fulkerson method.

[Solution](clrs-sup-3-s-24-3-2.md#b0) · [Manual](clrs-sup-2-s-24-3-2.md#b0)

<a id="b33"></a>

<strong>24.3-3</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a bipartite graph with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em>, and let <em>G</em>′ be its corresponding flow network. Give a good upper bound on the length of any augmenting path found in <em>G</em>′ during the execution of FORD-FULKERSON.

[Solution](clrs-sup-3-s-24-3-3.md#b0) · [Manual](clrs-sup-2-s-24-3-3.md#b0)
