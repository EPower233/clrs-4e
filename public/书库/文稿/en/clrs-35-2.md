# 35.2 The traveling-salesperson problem

Source pages 1430–1437 · [中文](../zh/clrs-35-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-3.md#b0) · [Manual](clrs-sup-2-l-35-3.md#b0)

参校 · 中文第 3 版 · 35.2 旅行商问题 · 第 668 页

<a id="b0"></a>

The input to the traveling-salesperson problem, introduced in [Section 34.5.4](clrs-34-5.md#b78), is a complete undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) that has a nonnegative integer cost <em>c</em>(<em>u, v</em>) associated with each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. The goal is to find a hamiltonian cycle (a tour) of <em>G</em> with minimum cost. As an extension of our notation, let <em>c</em>(<em>A</em>) denote the total cost of the edges in the subset <em>A</em> ⊆ <em>E</em>:

<a id="b1"></a>

$$
c(A)=\sum_{(u,v)\in A}c(u,v).
$$

<a id="b2"></a>

In many practical situations, the least costly way to go from a place <em>u</em> to a place <em>w</em> is to go directly, with no intermediate steps. Put another way, cutting out an intermediate stop never increases the cost. Such a cost function <em>c</em> satisfies the <strong><em>triangle inequality</em></strong>: for all vertices <em>u, v, w</em> ∈ <em>V</em>,

<a id="b3"></a>

$$
c(u,\allowbreak  w) \le  c(u,\allowbreak  v) + c(v,\allowbreak  w).
$$

<a id="b4"></a>

The triangle inequality seems as though it should naturally hold, and it is automatically satisfied in several applications. For example, if the vertices of the graph are points in the plane and the cost of traveling between two vertices is the ordinary euclidean distance between them, then the triangle inequality is satisfied. Furthermore, many cost functions other than euclidean distance satisfy the triangle inequality.

<a id="b5"></a>

As [Exercise 35.2-2](clrs-35-2.md#b51) shows, the traveling-salesperson problem is NP-complete even if you require the cost function to satisfy the triangle inequality. Thus, you should not expect to find a polynomial-time algorithm for solving this problem exactly. Your time would be better spent looking for good approximation algorithms.

<a id="b6"></a>

In [Section 35.2.1](clrs-35-2.md#b7), we examine a 2-approximation algorithm for the traveling-salesperson problem with the triangle inequality. In [Section 35.2.2](clrs-35-2.md#b34), we show that without the triangle inequality, a polynomial-time approximation algorithm with a constant approximation ratio does not exist unless P = NP.

<a id="b7"></a>

### 35.2.1 The traveling-salesperson problem with the triangle inequality

<a id="b8"></a>

Applying the methodology of the previous section, start by computing a structure—a minimum spanning tree—whose weight gives a lower bound on the length of an optimal traveling-salesperson tour. Then use the minimum spanning tree to create a tour whose cost is no more than twice that of the minimum spanning tree’s weight, as long as the cost function satisfies the triangle inequality. The procedure [APPROX-TSP-TOUR](clrs-35-2.md#b14) implements this approach, calling the minimum-spanning-tree algorithm [MST-PRIM](clrs-21-2.md#b19) as a subroutine. The parameter <em>G</em> is a complete undirected graph, and the cost function <em>c</em> satisfies the triangle inequality.

<a id="b9"></a>

Recall from [Section 12.1](clrs-12-1.md) that a preorder tree walk recursively visits every vertex in the tree, listing a vertex when it is first encountered, before visiting any of its children.

<a id="b10"></a>

[Figure 35.2](clrs-35-2.md#b12) illustrates the operation of APPROX-TSP-TOUR. Part

<a id="b11"></a>

(a) of the figure shows a complete undirected graph, and part (b) shows the minimum spanning tree <em>T</em> grown from root vertex <em>a</em> by MST-PRIM. Part (c) shows how a preorder walk of <em>T</em> visits the vertices, and part (d) displays the corresponding tour, which is the tour returned by APPROX-TSP-TOUR. Part (e) displays an optimal tour, which is about 23% shorter.

<a id="b12"></a>

![Figure 35.2 The operation of APPROX-TSP-TOUR. (a) A complete undirected graph. Vertices](../../assets/credC4/fig-35-2.svg)

<a id="b13"></a>

<strong>[Figure 35.2](clrs-35-2.md#b12)</strong> The operation of APPROX-TSP-TOUR. <strong>(a)</strong> A complete undirected graph. Vertices lie on intersections of integer grid lines. For example, <em>f</em> is one unit to the right and two units up from <em>h</em>. The cost function between two points is the ordinary euclidean distance. <strong>(b)</strong> A minimum spanning tree <em>T</em> of the complete graph, as computed by MST-PRIM. Vertex <em>a</em> is the root vertex. Only edges in the minimum spanning tree are shown. The vertices happen to be labeled in such a way that they are added to the main tree by MST-PRIM in alphabetical order. <strong>(c)</strong> A walk of <em>T</em>, starting at <em>a</em>. A full walk of the tree visits the vertices in the order <em>a, b, c, b, h, b, a, d, e, f, e, g, e, d, a</em>. A preorder walk of <em>T</em> lists a vertex just when it is first encountered, as indicated by the dot next to each vertex, yielding the ordering <em>a, b, c, h, d, e, f, g</em>. <strong>(d)</strong> A tour obtained by visiting the vertices in the order given by the preorder walk, which is the tour <em>H</em> returned by APPROX-TSP-TOUR. Its total cost is approximately 19.074. <strong>(e)</strong> An optimal tour <em>H</em><sup>\*</sup> for the original complete graph. Its total cost is approximately 14.715.

<a id="b14"></a>

```
APPROX-TSP-TOUR (G, c)
1  select a vertex r ∈ G.V to be a “root” vertex
2  compute a minimum spanning tree T for G from root r using MST-PRIM (G, c, r)
3  let H be a list of vertices, ordered according to when they are first visited in a preorder tree walk of T
4  return the hamiltonian cycle H
```

<a id="b15"></a>

By [Exercise 21.2-2](clrs-21-2.md#b30), even with a simple implementation of MST-PRIM, the running time of APPROX-TSP-TOUR is Θ(<em>V</em> <sup>2</sup>). We now show that if the cost function for an instance of the traveling-salesperson problem satisfies the triangle inequality, then APPROX-TSP-TOUR returns a tour whose cost is at most twice the cost of an optimal tour.

<a id="b16"></a>

> <strong><em>Theorem 35.2</em></strong>

<a id="b17"></a>

When the triangle inequality holds, APPROX-TSP-TOUR is a polynomial-time 2-approximation algorithm for the traveling-salesperson problem.

<a id="b18"></a>

<strong><em>Proof</em></strong> We have already seen that APPROX-TSP-TOUR runs in polynomial time.

<a id="b19"></a>

Let <em>H</em><sup>\*</sup> denote an optimal tour for the given set of vertices. Deleting any edge from a tour yields a spanning tree, and each edge cost is nonnegative. Therefore, the weight of the minimum spanning tree <em>T</em> computed in line 2 of APPROX-TSP-TOUR provides a lower bound on the cost of an optimal tour:

<a id="b20"></a>

$$
c(T) \le  c(H^{*}).\tag{35.4}
$$

<a id="b21"></a>

A <strong><em>full walk</em></strong> of <em>T</em> lists the vertices when they are first visited and also whenever they are returned to after a visit to a subtree. Let’s call this full walk <em>W</em>. The full walk of our example gives the order

<a id="b22"></a>

<em>a, b, c, b, h, b, a, d, e, f, e, g, e, d, a</em><em>.</em>

<a id="b23"></a>

Since the full walk traverses every edge of <em>T</em> exactly twice, by extending the definition of the cost <em>c</em> in the natural manner to handle multisets of edges, we have

<a id="b24"></a>

$$
c(W) = 2c(T).\tag{35.5}
$$

<a id="b25"></a>

Inequality (35.4) and equation (35.5) imply that

<a id="b26"></a>

$$
c(W) \le  2c(H^{*}),\allowbreak \tag{35.6}
$$

<a id="b27"></a>

and so the cost of <em>W</em> is within a factor of 2 of the cost of an optimal tour.

<a id="b28"></a>

Of course, the full walk <em>W</em> is not a tour, since it visits some vertices more than once. By the triangle inequality, however, deleting a visit to any vertex from <em>W</em> does not increase the cost. (When a vertex <em>v</em> is deleted from <em>W</em> between visits to <em>u</em> and <em>w</em>, the resulting ordering specifies going directly from <em>u</em> to <em>w</em>.) Repeatedly apply this operation on each visit to a vertex after the first time it’s visited in <em>W</em>, so that <em>W</em> is left with only the first visit to each vertex. In our example, this process leaves the ordering

<a id="b29"></a>

<em>a, b, c, h, d, e, f, g</em><em>.</em>

<a id="b30"></a>

This ordering is the same as that obtained by a preorder walk of the tree <em>T</em>. Let <em>H</em> be the cycle corresponding to this preorder walk. It is a hamiltonian cycle, since every vertex is visited exactly once, and in fact it is the cycle computed by APPROX-TSP-TOUR. Since <em>H</em> is obtained by deleting vertices from the full walk <em>W</em>, we have

<a id="b31"></a>

$$
c(H) \le  c(W).\tag{35.7}
$$

<a id="b32"></a>

Combining inequalities (35.6) and (35.7) gives <em>c</em>(<em>H</em>) ≤ 2<em>c</em>(<em>H</em><sup>\*</sup>), which completes the proof. ▪

<a id="b33"></a>

Despite the small approximation ratio provided by [Theorem 35.2](clrs-35-2.md#b16), APPROX-TSP-TOUR is usually not the best practical choice for this problem. There are other approximation algorithms that typically perform much better in practice. (See the references at the end of this chapter.)

<a id="b34"></a>

### 35.2.2 The general traveling-salesperson problem

<a id="b35"></a>

When the cost function <em>c</em> does not satisfy the triangle inequality, there is no way to find good approximate tours in polynomial time unless P = NP.

<a id="b36"></a>

> <strong><em>Theorem 35.3</em></strong>

<a id="b37"></a>

If P ≠ NP, then for any constant <em>ρ</em> ≥ 1, there is no polynomial-time approximation algorithm with approximation ratio <em>ρ</em> for the general traveling-salesperson problem.

<a id="b38"></a>

<strong><em>Proof</em></strong> The proof is by contradiction. Suppose to the contrary that for some number <em>ρ</em> ≥ 1, there is a polynomial-time approximation algorithm <em>A</em> with approximation ratio <em>ρ</em>. Without loss of generality, assume that <em>ρ</em> is an integer, by rounding it up if necessary. We will show how to use <em>A</em> to solve instances of the hamiltonian-cycle problem (defined in [Section 34.2](clrs-34-2.md)) in polynomial time. Since [Theorem 34.13](clrs-34-5.md#b44) on page 1085 says that the hamiltonian-cycle problem is NP-complete, [Theorem 34.4](clrs-34-3.md#b26) on page 1063 implies that if it has a polynomial-time algorithm, then P = NP.

<a id="b39"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an instance of the hamiltonian-cycle problem. We will show how to determine efficiently whether <em>G</em> contains a hamiltonian cycle by making use of the hypothesized approximation algorithm <em>A</em>. Convert <em>G</em> into an instance of the traveling-salesperson problem as follows. Let <em>G</em>′ = (<em>V</em>, <em>E</em>′) be the complete graph on <em>V</em>, that is,

<a id="b40"></a>

$$
E'=\{(u,v):u,v\in V\ \text{and}\ u\ne v\}\,.
$$

<a id="b41"></a>

Assign an integer cost to each edge in <em>E</em>′ as follows:

<a id="b42"></a>

$$
c(u,v)=\begin{cases}1&\text{if }(u,v)\in E,\\\rho\,|V|+1&\text{otherwise}.\end{cases}
$$

<a id="b43"></a>

Given a representation of <em>G</em>, it takes time polynomial in |<em>V</em>| and |<em>E</em>| to create representations of <em>G</em>′ and <em>c</em>.

<a id="b44"></a>

Now consider the traveling-salesperson problem (<em>G</em>′, <em>c</em>). If the original graph <em>G</em> has a hamiltonian cycle <em>H</em>, then the cost function <em>c</em> assigns to each edge of <em>H</em> a cost of 1, and so (<em>G</em>′, <em>c</em>) contains a tour of cost |<em>V</em>|. On the other hand, if <em>G</em> does not contain a hamiltonian cycle, then any tour of <em>G</em>′ must use some edge not in <em>E</em>. But any tour that uses an edge not in <em>E</em> has a cost of at least

<a id="b45"></a>

$$
\begin{aligned}(ρ |V| + 1) + (|V| - 1) &= ρ |V| + |V|\\&> ρ |V|.\end{aligned}
$$

<a id="b46"></a>

Because edges not in <em>G</em> are so costly, there is a gap of at least <em>ρ</em>|<em>V</em>| between the cost of a tour that is a hamiltonian cycle in <em>G</em> (cost |<em>V</em>|) and the cost of any other tour (cost at least <em>ρ</em>|<em>V</em>| + |<em>V</em>|). Therefore, the cost of a tour that is not a hamiltonian cycle in <em>G</em> is at least a factor of <em>ρ</em> + 1 greater than the cost of a tour that is a hamiltonian cycle in <em>G</em>.

<a id="b47"></a>

What happens upon applying the approximation algorithm <em>A</em> to the traveling-salesperson problem (<em>G</em>′, <em>c</em>)? Because <em>A</em> is guaranteed to return a tour of cost no more than <em>ρ</em> times the cost of an optimal tour, if <em>G</em> contains a hamiltonian cycle, then <em>A</em> must return it. If <em>G</em> has no hamiltonian cycle, then <em>A</em> returns a tour of cost more than <em>ρ</em> |<em>V</em>|. Therefore, using <em>A</em> solves the hamiltonian-cycle problem in polynomial time. ▪

<a id="b48"></a>

The proof of [Theorem 35.3](clrs-35-2.md#b36) serves as an example of a general technique to prove that no good approximation algorithm exists for a particular problem. Given an NP-hard decision problem <em>X</em>, produce in polynomial time a minimization problem <em>Y</em> such that “yes” instances of <em>X</em> correspond to instances of <em>Y</em> with value at most <em>k</em> (for some <em>k</em>), but that “no” instances of <em>X</em> correspond to instances of <em>Y</em> with value greater than <em>ρk</em>. This technique shows that, unless P = NP, there is no polynomial-time <em>ρ</em>-approximation algorithm for problem <em>Y</em>.

<a id="b49"></a>

### Exercises

<a id="b50"></a>

<strong>35.2-1</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a complete undirected graph containing at least 3 vertices, and let <em>c</em> be a cost function that satisfies the triangle inequality. Prove that <em>c</em>(<em>u, v</em>) ≥ 0 for all <em>u, v</em> ∈ <em>V</em>.

[Solution](clrs-sup-3-s-35-2-1.md#b0) · [Manual](clrs-sup-2-s-35-2-1.md#b0)

<a id="b51"></a>

<strong>35.2-2</strong> Show how in polynomial time to transform one instance of the traveling-salesperson problem into another instance whose cost function satisfies the triangle inequality. The two instances must have the same set of optimal tours. Explain why such a polynomial-time transformation does not contradict [Theorem 35.3](clrs-35-2.md#b36), assuming that P ≠ NP.

<a id="b52"></a>

<strong>35.2-3</strong> Consider the following <strong><em>closest-point heuristic</em></strong> for building an approximate traveling-salesperson tour whose cost function satisfies the triangle inequality. Begin with a trivial cycle consisting of a single arbitrarily chosen vertex. At each step, identify the vertex <em>u</em> that is not on the cycle but whose distance to any vertex on the cycle is minimum. Suppose that the vertex on the cycle that is nearest <em>u</em> is vertex <em>v</em>. Extend the cycle to include <em>u</em> by inserting <em>u</em> just after <em>v</em>. Repeat until all vertices are on the cycle. Prove that this heuristic returns a tour whose total cost is not more than twice the cost of an optimal tour.

<a id="b53"></a>

<strong>35.2-4</strong> A solution to the <strong><em>bottleneck traveling-salesperson problem</em></strong> is the hamiltonian cycle that minimizes the cost of the most costly edge in the cycle. Assuming that the cost function satisfies the triangle inequality, show that there exists a polynomial-time approximation algorithm with approximation ratio 3 for this problem. (<em>Hint:</em> Show recursively how to visit all the nodes in a bottleneck spanning tree, as discussed in [Problem 21-4](clrs-21-problems.md#b19) on page 601, exactly once by taking a full walk of the tree and skipping nodes, but without skipping more than two consecutive intermediate nodes. Show that the costliest edge in a bottleneck spanning tree has a cost bounded from above by the cost of the costliest edge in a bottleneck hamiltonian cycle.)

<a id="b54"></a>

<strong>35.2-5</strong> Suppose that the vertices for an instance of the traveling-salesperson problem are points in the plane and that the cost <em>c</em>(<em>u, v</em>) is the euclidean distance between points <em>u</em> and <em>v</em>. Show that an optimal tour never crosses itself.

<a id="b55"></a>

<strong>35.2-6</strong> Adapt the proof of [Theorem 35.3](clrs-35-2.md#b36) to show that for any constant <em>c</em> ≥ 0, there is no polynomial-time approximation algorithm with approximation ratio |<em>V</em>|<sup><em>c</em></sup> for the general traveling-salesperson problem.
