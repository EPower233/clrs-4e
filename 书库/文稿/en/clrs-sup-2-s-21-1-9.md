# Solution to Exercise 21.1-9

Source pages 536–537 · [中文](../zh/clrs-sup-2-s-21-1-9.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b40)

<a id="b0"></a>

Because T′ is a subgraph of T and T is a tree, T′ must be a forest. Moreover, because T′ is connected and is the subgraph induced by V′, it must be a spanning tree of G′.

<a id="b1"></a>

To see that T′ is minimum spanning tree of G′, suppose that G′ has a spanning tree S such that w(S) &lt; w(T′). Let T̂ = T − T′ be the edges in T that are not in T′, so that T =T̂ ∪ T′, and let T′′ =T̂ ∪ S. We claim that T′′ is a spanning tree of G with w(T′′) &lt; w(T), which contradicts the assumption that T is a minimum spanning tree of G.

<a id="b2"></a>

We first show that w(T′′) &lt; w(T). Just as the edges in T′ are disjoint from the edges in T̂, so are the edges in S (or any spanning tree of G′). Thus, we have

<a id="b3"></a>

$$
\begin{aligned}w(T'')&=w(\hat T\cup S)\\&=w(\hat T)+w(S)\\&<w(\hat T)+w(T')\\&=w(\hat T\cup T')\\&=w(T).\end{aligned}
$$

<a id="b4"></a>

To see that T′′ is a spanning tree of G, we show that T′′ is acyclic and that |T′′| = |T |. The latter property follows easily, since both T′ and S are spanning trees of G′, so that |T′| = |S|, and

<a id="b5"></a>

$$
\begin{aligned}|T''|&=\left|\hat T\cup S\right|\\&=\left|\hat T\right|+|S|\\&=\left|\hat T\right|+|T'|\\&=\left|\hat T\cup T'\right|\\&=|T|.\end{aligned}
$$

<a id="b6"></a>

To see that T′′ is acyclic, suppose that it has a cycle. That cycle must include edges from both T̂ and S, since each of these sets are, on their own, acyclic. Since the cycle includes at least one edge from S, it must include two vertices u, v ∈ V′. Because S is a tree connecting u and v, there is a unique simple path u ⇝ v in S. Similarly, there is a unique simple path u ⇝ v in T′. Adding the edges in T̂ to the edges in T′ creates a cycle in the resulting set T of edges, contradicting the assumption that T is a tree. Thus, T′′ is acyclic and thus a spanning tree of G with weight less than w(T), contradicting the assumption that T is a minimum spanning tree.
