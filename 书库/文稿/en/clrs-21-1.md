# 21.1 Growing a minimum spanning tree

Source pages 764–769 · [中文](../zh/clrs-21-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-21-2.md#b0) · [Manual](clrs-sup-2-l-21-2.md#b0)

参校 · 中文第 3 版 · 23.1 最小生成树的形成 · 第 376 页

<a id="b0"></a>

The input to the minumum-spanning-tree problem is a connected, undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) with a weight function <em>w</em> : <em>E</em> → ℝ. The goal is to find a minimum spanning tree for <em>G</em>. The two algorithms considered in this chapter use a greedy approach to the problem, although they differ in how they apply this approach.

<a id="b1"></a>

This greedy strategy is captured by the procedure [GENERIC-MST](clrs-21-1.md#b3), which grows the minimum spanning tree one edge at a time. The generic method manages a set A of edges, maintaining the following loop invariant:

<a id="b2"></a>

> Prior to each iteration, <em>A</em> is a subset of some minimum spanning tree.

<a id="b3"></a>

```
GENERIC-MST(G, w)
1  A = Ø
2  while A does not form a spanning tree
3      find an edge (u, v) that is safe for A
4      A = A ∪ {(u, v)}
5  return A
```

<a id="b4"></a>

Each step determines an edge (<em>u</em>, <em>v</em>) that the procedure can add to <em>A</em> without violating this invariant, in the sense that <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} is also a subset of a minimum spanning tree. We call such an edge a <strong><em>safe edge</em></strong> for <em>A</em>, since it can be added safely to <em>A</em> while maintaining the invariant.

<a id="b5"></a>

This generic algorithm uses the loop invariant as follows:

<a id="b6"></a>

<strong>Initialization:</strong> After line 1, the set <em>A</em> trivially satisfies the loop invariant.

<a id="b7"></a>

<strong>Maintenance:</strong> The loop in lines 2–4 maintains the invariant by adding only safe edges.

<a id="b8"></a>

<strong>Termination:</strong> All edges added to <em>A</em> belong to a minimum spanning tree, and the loop must terminate by the time it has considered all edges. Therefore, the set <em>A</em> returned in line 5 must be a minimum spanning tree.

<a id="b9"></a>

The tricky part is, of course, finding a safe edge in line 3. One must exist, since when line 3 is executed, the invariant dictates that there is a spanning tree <em>T</em> such that <em>A</em> ⊆ <em>T</em>. Within the <strong>while</strong> loop body, <em>A</em> must be a proper subset of <em>T</em>, and therefore there must be an edge (<em>u</em>, <em>v</em>) ∈ <em>T</em> such that (<em>u</em>, <em>v</em>) ∉ <em>A</em> and (<em>u</em>, <em>v</em>) is safe for <em>A</em>.

<a id="b10"></a>

The remainder of this section provides a rule ([Theorem 21.1](clrs-21-1.md#b13)) for recognizing safe edges. The next section describes two algorithms that use this rule to find safe edges efficiently.

<a id="b11"></a>

We first need some definitions. A <strong><em>cut</em></strong> (S, <em>V</em> – S) of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a partition of <em>V</em>. [Figure 21.2](clrs-21-1.md#b15) illustrates this notion. We say that an edge (<em>u</em>, <em>v</em>) ∈ <em>E</em><strong><em>crosses</em></strong> the cut (<em>S</em>, <em>V</em> – <em>S</em>) if one of its endpoints belongs to <em>S</em> and the other belongs to <em>V</em> – <em>S</em>. A cut <strong><em>respects</em></strong> a set <em>A</em> of edges if no edge in <em>A</em> crosses the cut. An edge is a <strong><em>light edge</em></strong> crossing a cut if its weight is the minimum of any edge crossing the cut. There can be more than one light edge crossing a cut in the case of ties. More generally, we say that an edge is a <strong><em>light edge</em></strong> satisfying a given property if its weight is the minimum of any edge satisfying the property.

<a id="b12"></a>

The following theorem gives the rule for recognizing safe edges.

<a id="b13"></a>

> <strong><em>Theorem 21.1</em></strong>

<a id="b14"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a connected, undirected graph with a real-valued weight function <em>w</em> defined on <em>E</em>. Let <em>A</em> be a subset of <em>E</em> that is included in some minimum spanning tree for <em>G</em>, let (<em>S</em>, <em>V</em> – <em>S</em>) be any cut of <em>G</em> that respects <em>A</em>, and let (<em>u</em>, <em>v</em>) be a light edge crossing (<em>S</em>, <em>V</em> – <em>S</em>). Then, edge (<em>u</em>, <em>v</em>) is safe for <em>A</em>.

<a id="b15"></a>

![Figure 21.2 A cut (S, V – S) of the graph from Figure 21.1. Orange vertices belong to t…](../../assets/credC2/fig-21-2.svg)

<a id="b16"></a>

<strong>[Figure 21.2](clrs-21-1.md#b15)</strong> A cut (<em>S</em>, <em>V</em> – <em>S</em>) of the graph from [Figure 21.1](clrs-21.md#b5). Orange vertices belong to the set <em>S</em>, and tan vertices belong to <em>V</em> – <em>S</em>. The edges crossing the cut are those connecting tan vertices with orange vertices. The edge (<em>d</em>, <em>c</em>) is the unique light edge crossing the cut. Blue edges form a subset <em>A</em> of the edges. The cut (<em>S</em>, <em>V</em> – <em>S</em>) respects <em>A</em>, since no edge of <em>A</em> crosses the cut.

<a id="b17"></a>

<strong><em>Proof</em></strong> Let <em>T</em> be a minimum spanning tree that includes <em>A</em>, and assume that <em>T</em> does not contain the light edge (<em>u</em>, <em>v</em>), since if it does, we are done. We’ll construct another minimum spanning tree <em>T</em>′ that includes <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} by using a cut-and-paste technique, thereby showing that (<em>u</em>, <em>v</em>) is a safe edge for <em>A</em>.

<a id="b18"></a>

The edge (<em>u</em>, <em>v</em>) forms a cycle with the edges on the simple path p from <em>u</em> to <em>v</em> in <em>T</em>, as [Figure 21.3](clrs-21-1.md#b24) illustrates. Since <em>u</em> and <em>v</em> are on opposite sides of the cut (<em>S</em>, <em>V</em> – <em>S</em>), at least one edge in <em>T</em> lies on the simple path <em>p</em> and also crosses the cut. Let (<em>x</em>, <em>y</em>) be any such edge. The edge (<em>x</em>, <em>y</em>) is not in <em>A</em>, because the cut respects <em>A</em>. Since (<em>x</em>, <em>y</em>) is on the unique simple path from <em>u</em> to <em>v</em> in <em>T</em>, removing (<em>x</em>, <em>y</em>) breaks <em>T</em> into two components. Adding (<em>u</em>, <em>v</em>) reconnects them to form a new spanning tree <em>T</em>′ = (<em>T</em> – {(<em>x</em>, <em>y</em>)}) ∪ {(<em>u</em>, <em>v</em>)}.

<a id="b19"></a>

We next show that <em>T</em>′ is a minimum spanning tree. Since (<em>u</em>, <em>v</em>) is a light edge crossing (<em>S</em>, <em>V</em> – <em>S</em>) and (<em>x</em>, <em>y</em>) also crosses this cut, <em>w</em>(<em>u</em>, <em>v</em>) ≤ <em>w</em>(<em>x</em>, <em>y</em>). Therefore,

<a id="b20"></a>

$$
\begin{aligned}w(T') &= w(T) - w(x,\allowbreak  y) + w(u,\allowbreak  v)\\&\le  w(T).\end{aligned}
$$

<a id="b21"></a>

But <em>T</em> is a minimum spanning tree, so that <em>w</em>(<em>T</em>) ≤ <em>w</em>(<em>T</em>′), and thus, <em>T</em>′ must be a minimum spanning tree as well.

<a id="b22"></a>

It remains to show that (<em>u</em>, <em>v</em>) is actually a safe edge for <em>A</em>. We have <em>A</em> ⊆ <em>T</em>′, since <em>A</em> ⊆ <em>T</em> and (<em>x</em>, <em>y</em>) ∉ <em>A</em>, and thus, <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} ⊆ <em>T</em>′. Consequently, since <em>T</em>′ is a minimum spanning tree, (<em>u</em>, <em>v</em>) is safe for <em>A</em>. ▪

<a id="b23"></a>

[Theorem 21.1](clrs-21-1.md#b13) provides insight into how the GENERIC-MST method works on a connected graph <em>G</em> = (<em>V</em>, <em>E</em>). As the method proceeds, the set <em>A</em> is always acyclic, since it is a subset of a minimum spanning tree and a tree may not contain a cycle. At any point in the execution, the graph <em>G</em><sub><em>A</em></sub> = (<em>V</em>, <em>A</em>) is a forest, and each of the connected components of <em>G</em><sub><em>A</em></sub> is a tree. (Some of the trees may contain just one vertex, as is the case, for example, when the method begins: <em>A</em> is empty and the forest contains |<em>V</em>| trees, one for each vertex.) Moreover, any safe edge (<em>u</em>, <em>v</em>) for <em>A</em> connects distinct components of <em>G</em><sub><em>A</em></sub>, since <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} must be acyclic.

<a id="b24"></a>

![21.3 · Exchanging edges across a cut](../../assets/art4/i11878-en.svg)

<a id="b25"></a>

<strong>[Figure 21.3](clrs-21-1.md#b24)</strong> The proof of [Theorem 21.1](clrs-21-1.md#b13). Orange vertices belong to <em>S</em>, and tan vertices belong to <em>V</em> – <em>S</em>. Only edges in the minimum spanning tree <em>T</em> are shown, along with edge (<em>u</em>, <em>v</em>), which does not lie in <em>T</em>. The edges in <em>A</em> are blue, and (<em>u</em>, <em>v</em>) is a light edge crossing the cut (<em>S</em>, <em>V</em> – <em>S</em>). The edge (<em>x</em>, <em>y</em>) is an edge on the unique simple path <em>p</em> from <em>u</em> to <em>v</em> in <em>T</em>. To form a minimum spanning tree <em>T</em>′ that contains (<em>u</em>, <em>v</em>), remove the edge (<em>x</em>, <em>y</em>) from <em>T</em> and add the edge (<em>u</em>, <em>v</em>).

<a id="b26"></a>

The <strong>while</strong> loop in lines 2–4 of GENERIC-MST executes |<em>V</em>| – 1 times because it finds one of the |<em>V</em>| – 1 edges of a minimum spanning tree in each iteration. Initially, when <em>A</em> = Ø, there are |<em>V</em>| trees in <em>G</em><sub><em>A</em></sub>, and each iteration reduces that number by 1. When the forest contains only a single tree, the method terminates.

<a id="b27"></a>

The two algorithms in [Section 21.2](clrs-21-2.md) use the following corollary to [Theorem 21.1](clrs-21-1.md#b13).

<a id="b28"></a>

> <strong><em>Corollary 21.2</em></strong>

<a id="b29"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a connected, undirected graph with a real-valued weight function <em>w</em> defined on <em>E</em>. Let <em>A</em> be a subset of <em>E</em> that is included in some minimum spanning tree for <em>G</em>, and let <em>C</em> = (<em>V</em><sub><em>C</em></sub>, <em>E</em><sub><em>C</em></sub>) be a connected component (tree) in the forest <em>G</em><sub><em>A</em></sub> = (<em>V</em>, <em>A</em>). If (<em>u</em>, <em>v</em>) is a light edge connecting <em>C</em> to some other component in <em>G</em><sub><em>A</em></sub>, then (<em>u</em>, <em>v</em>) is safe for <em>A</em>.

<a id="b30"></a>

<strong><em>Proof</em></strong> The cut (<em>V</em><sub><em>C</em></sub>, <em>V</em> – <em>V</em><sub><em>C</em></sub>) respects <em>A</em>, and (<em>u</em>, <em>v</em>) is a light edge for this cut. Therefore, (<em>u</em>, <em>v</em>) is safe for <em>A</em>. ▪

<a id="b31"></a>

### Exercises

<a id="b32"></a>

<strong>21.1-1</strong> Let (<em>u</em>, <em>v</em>) be a minimum-weight edge in a connected graph <em>G</em>. Show that (<em>u</em>, <em>v</em>) belongs to some minimum spanning tree of <em>G</em>.

[Solution](clrs-sup-3-s-21-1-1.md#b0) · [Manual](clrs-sup-2-s-21-1-1.md#b0)

<a id="b33"></a>

<strong>21.1-2</strong> Professor Sabatier conjectures the following converse of [Theorem 21.1](clrs-21-1.md#b13). Let <em>G</em> = (<em>V</em>, <em>E</em>) be a connected, undirected graph with a real-valued weight function <em>w</em> defined on <em>E</em>. Let <em>A</em> be a subset of <em>E</em> that is included in some minimum spanning tree for <em>G</em>, let (<em>S</em>, <em>V</em> – <em>S</em>) be any cut of <em>G</em> that respects <em>A</em>, and let (<em>u</em>, <em>v</em>) be a safe edge for <em>A</em> crossing (<em>S</em>, <em>V</em> – <em>S</em>). Then, (<em>u</em>, <em>v</em>) is a light edge for the cut. Show that the professor’s conjecture is incorrect by giving a counterexample.

[Solution](clrs-sup-3-s-21-1-2.md#b0) · [Manual](clrs-sup-2-s-21-1-2.md#b0)

<a id="b34"></a>

<strong>21.1-3</strong> Show that if an edge (<em>u</em>, <em>v</em>) is contained in some minimum spanning tree, then it is a light edge crossing some cut of the graph.

[Solution](clrs-sup-3-s-21-1-3.md#b0) · [Manual](clrs-sup-2-s-21-1-3.md#b0)

<a id="b35"></a>

<strong>21.1-4</strong> Give a simple example of a connected graph such that the set of edges {(<em>u</em>, <em>v</em>) : there exists a cut (<em>S</em>, <em>V</em> – <em>S</em>) such that (<em>u</em>, <em>v</em>) is a light edge crossing (<em>S</em>, <em>V</em> – <em>S</em>)} does not form a minimum spanning tree.

[Solution](clrs-sup-3-s-21-1-4.md#b0) · [Manual](clrs-sup-2-s-21-1-4.md#b0)

<a id="b36"></a>

<strong>21.1-5</strong> Let <em>e</em> be a maximum-weight edge on some cycle of connected graph <em>G</em> = (<em>V</em>, <em>E</em>). Prove that there is a minimum spanning tree of <em>G</em>′ = (<em>V</em>, <em>E</em> – {<em>e</em>}) that is also a minimum spanning tree of <em>G</em>. That is, there is a minimum spanning tree of <em>G</em> that does not include <em>e</em>.

[Solution](clrs-sup-3-s-21-1-5.md#b0) · [Manual](clrs-sup-2-s-21-1-5.md#b0)

<a id="b37"></a>

<strong>21.1-6</strong> Show that a graph has a unique minimum spanning tree if, for every cut of the graph, there is a unique light edge crossing the cut. Show that the converse is not true by giving a counterexample.

[Solution](clrs-sup-3-s-21-1-6.md#b0) · [Manual](clrs-sup-2-s-21-1-6.md#b0)

<a id="b38"></a>

<strong>21.1-7</strong> Argue that if all edge weights of a graph are positive, then any subset of edges that connects all vertices and has minimum total weight must be a tree. Give an example to show that the same conclusion does not follow if we allow some weights to be nonpositive.

[Solution](clrs-sup-3-s-21-1-7.md#b0) · [Manual](clrs-sup-2-s-21-1-7.md#b0)

<a id="b39"></a>

<strong>21.1-8</strong> Let <em>T</em> be a minimum spanning tree of a graph <em>G</em>, and let <em>L</em> be the sorted list of the edge weights of <em>T</em>. Show that for any other minimum spanning tree <em>T</em>′ of <em>G</em>, the list <em>L</em> is also the sorted list of edge weights of <em>T</em>′.

<a id="b40"></a>

<strong>21.1-9</strong> Let <em>T</em> be a minimum spanning tree of a graph <em>G</em> = (<em>V</em>, <em>E</em>), and let <em>V</em>′ be a subset of <em>V</em>. Let <em>T</em>′ be the subgraph of <em>T</em> induced by <em>V</em>′, and let <em>G</em>′ be the subgraph of <em>G</em> induced by <em>V</em>′. Show that if <em>T</em>′ is connected, then <em>T</em>′ is a minimum spanning tree of G′.

[Solution](clrs-sup-3-s-21-1-9.md#b0) · [Manual](clrs-sup-2-s-21-1-9.md#b0)

<a id="b41"></a>

<strong>21.1-10</strong> Given a graph <em>G</em> and a minimum spanning tree <em>T</em>, suppose that the weight of one of the edges in <em>T</em> decreases. Show that <em>T</em> is still a minimum spanning tree for <em>G</em>. More formally, let <em>T</em> be a minimum spanning tree for <em>G</em> with edge weights given by weight function <em>w</em>. Choose one edge (<em>x</em>, <em>y</em>) ∈ <em>T</em> and a positive number <em>k</em>, and define the weight function <em>w</em>′ by

[Solution](clrs-sup-3-s-21-1-10.md#b0) · [Manual](clrs-sup-2-s-21-1-10.md#b0)

<a id="b42"></a>

$$
w'(u,v)=\begin{cases}w(u,v)&\text{if }(u,v)\ne(x,y)\,,\\w(x,y)-k&\text{if }(u,v)=(x,y)\,.\end{cases}
$$

<a id="b43"></a>

Show that <em>T</em> is a minimum spanning tree for <em>G</em> with edge weights given by <em>w</em>′.

<a id="b44"></a>

<strong>★ 21.1-11</strong> Given a graph <em>G</em> and a minimum spanning tree <em>T</em>, suppose that the weight of one of the edges <em>not</em> in <em>T</em> decreases. Give an algorithm for finding the minimum spanning tree in the modified graph.
