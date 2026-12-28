# Problems

Source pages 958–961 · [中文](../zh/clrs-25-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>25-1 Perfect matchings in a regular bipartite graph</em></strong>

[答案](clrs-sup-3-s-25-1.md#b0) · [手册](clrs-sup-2-s-25-1.md#b0)

<a id="b1"></a>

<strong><em>a.</em></strong> [Problem 20-3](clrs-20-problems.md#b20) asked about Euler tours in directed graphs. Prove that a connected, <em>undirected</em> graph <em>G</em> = (<em>V</em>, <em>E</em>) has an Euler tour—a cycle traversing each edge exactly once, though it may visit a vertex multiple times—if and only if the degree of every vertex in <em>V</em> is even.

<a id="b2"></a>

<strong><em>b.</em></strong> Assuming that <em>G</em> is connected, undirected, and every vertex in <em>V</em> has even degree, give an <em>O</em>(<em>E</em>)-time algorithm to find an Euler tour of <em>G</em>, as in [Problem 20-3](clrs-20-problems.md#b20)(b).

<a id="b3"></a>

<strong><em>c.</em></strong> [Exercise 25.1-6](clrs-25-1.md#b82) states that if <em>G</em> = (<em>V</em>, <em>E</em>) is a <em>d</em>-regular bipartite graph, then it contains <em>d</em> disjoint perfect matchings. Suppose that <em>d</em> is an exact power of 2. Give an algorithm to find all <em>d</em> disjoint perfect matchings in a <em>d</em>-regular bipartite graph in Θ(<em>E</em> lg <em>d</em>) time.

<a id="b4"></a>

<strong><em>25-2 Reducing the running time of the Hungarian algorithm to O</em>(<em>n</em></strong><sup><strong>3</strong></sup><strong>)</strong>

[答案](clrs-sup-3-s-25-2.md#b0) · [手册](clrs-sup-2-s-25-2.md#b0)

<a id="b5"></a>

In this problem, you will show how to reduce the running time of the Hungarian algorithm from <em>O</em>(<em>n</em><sup>4</sup>) to <em>O</em>(<em>n</em><sup>3</sup>) by showing how to reduce the running time of the FIND-AUGMENTING-PATH procedure from <em>O</em>(<em>n</em><sup>3</sup>) to <em>O</em>(<em>n</em><sup>2</sup>). [Exercise 25.3-5](clrs-25-3.md#b99) demonstrates that line 6 of HUNGARIAN and line 15 of FIND-AUGMENTING-PATH are unnecessary. Now you will show how to reduce the running time of each execution of line 10 in FIND-AUGMENTING-PATH to <em>O</em>(<em>n</em>).

<a id="b6"></a>

For each vertex <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>, define a new attribute <em>r</em><em>.</em><em>σ</em> where

<a id="b7"></a>

<em>r.σ</em> = min {<em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> − <em>w</em>(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>}.

<a id="b8"></a>

That is, <em>r</em><em>.</em><em>σ</em> indicates how close <em>r</em> is to being adjacent to some vertex <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> in the directed equality subgraph <em>G</em><sub><em>m,h</em></sub>. Initially, before placing any vertices into <em>F</em><sub><em>L</em></sub>, set <em>r</em><em>.</em><em>σ</em> to ∞ for all <em>r</em> ∈ <em>R</em>.

<a id="b9"></a>

<strong><em>a.</em></strong> Show how to compute <em>δ</em> in line 10 in <em>O</em>(<em>n</em>) time, based on the <em>σ</em> attribute.

<a id="b10"></a>

<strong><em>b.</em></strong> Show how to update all the <em>σ</em> attributes in <em>O</em>(<em>n</em>) time after <em>δ</em> has been computed.

<a id="b11"></a>

<strong><em>c.</em></strong> Show that updating all the <em>σ</em> attributes when <em>F</em><sub><em>L</em></sub> changes takes <em>O</em>(<em>n</em><sup>2</sup>) time per call of FIND-AUGMENTING-PATH.

<a id="b12"></a>

<strong><em>d.</em></strong> Conclude that the HUNGARIAN procedure can be implemented to run in <em>O</em>(<em>n</em><sup>3</sup>) time.

<a id="b13"></a>

<strong><em>25-3 Other matching problems</em></strong>

[答案](clrs-sup-3-s-25-3.md#b0) · [手册](clrs-sup-2-s-25-3.md#b0)

<a id="b14"></a>

The Hungarian algorithm finds a maximum-weight perfect matching in a complete bipartite graph. It is possible to use the Hungarian algorithm to solve problems in other graphs by modifying the input graph, running the Hungarian algorithm, and then possibly modifying the output. Show how to solve the following matching problems in this manner.

<a id="b15"></a>

<strong><em>a.</em></strong> Give an algorithm to find a maximum-weight matching in a weighted bipartite graph that is not necessarily complete and with all edge weights positive.

<a id="b16"></a>

<strong><em>b.</em></strong> Redo part (a), but with edge weights allowed to also be 0 or negative.

<a id="b17"></a>

<strong><em>c.</em></strong> A <strong><em>cycle cover</em></strong> in a directed graph, not necessarily bipartite, is a set of edge-disjoint directed cycles such that each vertex lies on at most one cycle. Given nonnegative edge weights <em>w</em>(<em>u</em>, <em>v</em>), let <em>C</em> be the set of edges in a cycle cover, and define <em>w</em>(<em>C</em>) = ∑<sub>(<em>u,v</em>)∈<em>C</em></sub> <em>w</em>(<em>u, v</em>) to be the weight of the cycle cover. Give an algorithm to find a maximum-weight cycle cover.

<a id="b18"></a>

<strong><em>25-4 Fractional matchings</em></strong>

<a id="b19"></a>

It is possible to define a <strong><em>fractional matching</em></strong>. Given a graph <em>G</em> = (<em>V</em>, <em>E</em>), we define a fractional matching <em>x</em> as a function <em>x</em> : <em>E</em> → \[0, 1\] (real numbers between 0 and 1, inclusive) such that for every vertex <em>u</em> ∈ <em>V</em>, we have ∑<sub>(<em>u,v</em>)∈<em>E</em></sub> <em>x</em>(<em>u, v</em>) ≤ 1. The value of a fractional matching is ∑<sub>(<em>u, v</em>)∈<em>E</em></sub> <em>x</em>(<em>u, v</em>). The definition of a fractional matching is identical to that of a matching, except that a matching has the additional constraint that <em>x</em>(<em>u</em>, <em>v</em>) ∈ {0, 1} for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>. Given a graph, we let <em>M</em><sup>\*</sup> denote a maximum matching and <em>x</em><sup>\*</sup> denote a fractional matching with maximum value.

<a id="b20"></a>

<strong><em>a.</em></strong> Argue that, for any bipartite graph, we must have $\sum_{(u,v)\in E}x^*(u,v)\ge |M^*|$.

<a id="b21"></a>

<strong><em>b.</em></strong> Prove that, for any bipartite graph, we must have $\sum_{(u,v)\in E}x^*(e)\le |M^*|$. (<em>Hint:</em> Give an algorithm that converts a fractional matching with an integer value to a matching.) Conclude that the maximum value of a fractional matching in a bipartite graph is the same as the size of the maximum cardinality matching.

> 校注　原文第 b 问用 (u, v) 对边求和，被加项却写作 x\*(e)。按题目前文，e 就是求和中的边 (u, v)。

<a id="b22"></a>

<strong><em>c.</em></strong> We can define a fractional matching in a weighted graph in the same manner: the value of the matching is now ∑<sub>(<em>u, v</em>)∈<em>E</em></sub> <em>w</em>(<em>u, v</em>) <em>x</em>(<em>u, v</em>). Extend the results of the previous parts to show that in a weighted bipartite graph, the maximum value of a weighted fractional matching is equal to the value of a maximum weighted matching.

<a id="b23"></a>

<strong><em>d.</em></strong> In a general graph, the analogous results do not necessarily hold. Give an example of a small graph that is not bipartite for which the fractional matching with maximum value is not a maximum matching.

<a id="b24"></a>

<strong><em>25-5 Computing vertex labels</em></strong>

<a id="b25"></a>

You are given a complete bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>) with edge weights <em>w</em>(<em>l</em>, <em>r</em>) for all (<em>l</em>, <em>r</em>) ∈ <em>E</em>. You are also given a maximum-weight perfect matching <em>M</em><sup>\*</sup> for <em>G</em>. You wish to compute a feasible vertex labeling <em>h</em> such that <em>M</em><sup>\*</sup> is a perfect matching in the equality subgraph <em>G</em><sub><em>h</em></sub>. That is, you want to compute a labeling <em>h</em> of vertices such that

<a id="b26"></a>

$\begin{aligned}l.h+r.h&\ge w(l,r)&&\text{for all }l\in L\ \text{and}\ r\in R,\qquad&\text{(25.6)}\\l.h+r.h&=w(l,r)&&\text{for all }(l,r)\in M^*\,.\qquad&\text{(25.7)}\end{aligned}$

<a id="b27"></a>

(Requirement (25.6) holds for all edges, and the stronger requirement (25.7) holds for all edges in <em>M</em><sup>\*</sup>.) Give an algorithm to compute the feasible vertex labeling <em>h</em>, and prove that it is correct. (<em>Hint:</em> Use the similarity between conditions (25.6) and (25.7) and some of the properties of shortest paths proved in [Chapter 22](clrs-22.md), in particular the triangle inequality ([Lemma 22.10](clrs-22-5.md#b3)) and the convergence property ([Lemma 22.14](clrs-22-5.md#b24).))
