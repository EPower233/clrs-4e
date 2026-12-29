# 35.1 The vertex-cover problem

Source pages 1426–1430 · [中文](../zh/clrs-35-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-2.md#b0) · [Manual](clrs-sup-2-l-35-2.md#b0)

参校 · 中文第 3 版 · 35.1 顶点覆盖问题 · 第 666 页

<a id="b0"></a>

[Section 34.5.2](clrs-34-5.md#b29) defined the vertex-cover problem and proved it NP-complete. Recall that a <strong><em>vertex cover</em></strong> of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a subset <em>V</em>′ ⊆ <em>V</em> such that if (<em>u</em>, <em>v</em>) is an edge of <em>G</em>, then either <em>u</em> ∈ <em>V</em>′ or <em>v</em> ∈ <em>V</em>′ (or both). The size of a vertex cover is the number of vertices in it.

<a id="b1"></a>

The <strong><em>vertex-cover problem</em></strong> is to find a vertex cover of minimum size in a given undirected graph. We call such a vertex cover an <strong><em>optimal vertex cover</em></strong>. This problem is the optimization version of an NP-complete decision problem.

<a id="b2"></a>

Even though nobody knows how to find an optimal vertex cover in a graph <em>G</em> in polynomial time, there is an efficient algorithm to find a vertex cover that is near-optimal. The approximation algorithm [APPROX-VERTEX-COVER](clrs-35-1.md#b4) takes as input an undirected graph <em>G</em> and returns a vertex cover whose size is guaranteed to be no more than twice the size of an optimal vertex cover.

<a id="b3"></a>

[Figure 35.1](clrs-35-1.md#b16) illustrates how APPROX-VERTEX-COVER operates on an example graph. The variable <em>C</em> contains the vertex cover being constructed. Line 1 initializes <em>C</em> to the empty set. Line 2 sets <em>E</em>′ to be a copy of the edge set <em>G</em><em>.</em><em>E</em> of the graph. The <strong>while</strong> loop of lines 3–6 repeatedly picks an edge (<em>u</em>, <em>v</em>) from <em>E</em>′, adds its endpoints <em>u</em> and <em>v</em> into <em>C</em>, and deletes all edges in <em>E</em>′ that <em>u</em> or <em>v</em> covers. Finally, line 7 returns the vertex cover <em>C</em>. The running time of this algorithm is <em>O</em>(<em>V</em> + <em>E</em>), using adjacency lists to represent <em>E</em>′.

<a id="b4"></a>

```
APPROX-VERTEX-COVER (G)
1  C = Ø
2  E′ = G.E
3  while E′ ≠ Ø
4      let (u, v) be an arbitrary edge of E′
5      C = C ∪ {u, v}
6      remove from E′ edge (u, v) and every edge incident on either u or v
7  return C
```

<a id="b5"></a>

> <strong><em>Theorem 35.1</em></strong>

<a id="b6"></a>

APPROX-VERTEX-COVER is a polynomial-time 2-approximation algorithm.

<a id="b7"></a>

<strong><em>Proof</em></strong> We have already shown that APPROX-VERTEX-COVER runs in polynomial time.

<a id="b8"></a>

The set <em>C</em> of vertices that is returned by APPROX-VERTEX-COVER is a vertex cover, since the algorithm loops until every edge in <em>G</em><em>.</em><em>E</em> has been covered by some vertex in <em>C</em>.

<a id="b9"></a>

To see that APPROX-VERTEX-COVER returns a vertex cover that is at most twice the size of an optimal cover, let <em>A</em> denote the set of edges that line 4 of APPROX-VERTEX-COVER picked. In order to cover the edges in <em>A</em>, any vertex cover—in particular, an optimal cover <em>C</em><sup>\*</sup>—must include at least one endpoint of each edge in <em>A</em>. No two edges in <em>A</em> share an endpoint, since once an edge is picked in line 4, all other edges that are incident on its endpoints are deleted from <em>E</em>′ in line 6. Thus, no two edges in <em>A</em> are covered by the same vertex from <em>C</em><sup>\*</sup>, meaning that for every vertex in <em>C</em><sup>\*</sup>, there is at most one edge in <em>A</em>, giving the lower bound

<a id="b10"></a>

$$
|C^{*}| \ge  |A|\tag{35.2}
$$

<a id="b11"></a>

on the size of an optimal vertex cover. Each execution of line 4 picks an edge for which neither of its endpoints is already in <em>C</em>, yielding an upper bound (an exact upper bound, in fact) on the size of the vertex cover returned:

<a id="b12"></a>

$$
|C| = 2 |A|.\tag{35.3}
$$

<a id="b13"></a>

Combining equations (35.2) and (35.3) yields

<a id="b14"></a>

$$
\begin{aligned}|C|&=2|A|\\&\le 2|C^*|,\end{aligned}
$$

<a id="b15"></a>

thereby proving the theorem. ▪

<a id="b16"></a>

![Figure 35.1  Approximate vertex cover](../../assets/art4/i20317-en.svg)

<a id="b17"></a>

<strong>[Figure 35.1](clrs-35-1.md#b16)</strong> The operation of APPROX-VERTEX-COVER. <strong>(a)</strong> The input graph <em>G</em>, which has 7 vertices and 8 edges. <strong>(b)</strong> The highlighted edge (<em>b</em>, <em>c</em>) is the first edge chosen by APPROX-VERTEX-COVER. Vertices <em>b</em> and <em>c</em>, in blue, are added to the set <em>C</em> containing the vertex cover being created. Dashed edges (<em>a</em>, <em>b</em>), (<em>c</em>, <em>e</em>), and (<em>c</em>, <em>d</em>) are removed since they are now covered by some vertex in <em>C</em>. <strong>(c)</strong> Edge (<em>e</em>, <em>f</em>) is chosen, and vertices <em>e</em> and <em>f</em> are added to <em>C</em>. <strong>(d)</strong> Edge (<em>d</em>, <em>g</em>) is chosen, and vertices <em>d</em> and <em>g</em> are added to <em>C</em>. <strong>(e)</strong> The set <em>C</em>, which is the vertex cover produced by APPROX-VERTEX-COVER, contains the six vertices <em>b, c, d, e, f, g</em>. <strong>(f)</strong> The optimal vertex cover for this problem contains only three vertices: <em>b</em>, <em>d</em>, and <em>e</em>.

<a id="b18"></a>

Let us reflect on this proof. At first, you might wonder how you can possibly prove that the size of the vertex cover returned by APPROX-VERTEX-COVER is at most twice the size of an optimal vertex cover, when you don’t even know the size of an optimal vertex cover. Instead of requiring that you know the exact size of an optimal vertex cover, you find a lower bound on the size. As [Exercise 35.1-2](clrs-35-1.md#b21) asks you to show, the set <em>A</em> of edges that line 4 of APPROX-VERTEX-COVER selects is actually a maximal matching in the graph <em>G</em>. (A <strong><em>maximal matching</em></strong> is a matching to which no edges can be added and still have a matching.) The size of a maximal matching is, as we argued in the proof of [Theorem 35.1](clrs-35-1.md#b5), a lower bound on the size of an optimal vertex cover. The algorithm returns a vertex cover whose size is at most twice the size of the maximal matching <em>A</em>. The approximation ratio comes from relating the size of the solution returned to the lower bound. We will use this methodology in later sections as well.

<a id="b19"></a>

### Exercises

<a id="b20"></a>

<strong>35.1-1</strong> Give an example of a graph for which APPROX-VERTEX-COVER always yields a suboptimal solution.

[Solution](clrs-sup-3-s-35-1-1.md#b0) · [Manual](clrs-sup-2-s-35-1-1.md#b0)

<a id="b21"></a>

<strong>35.1-2</strong> Prove that the set of edges picked in line 4 of APPROX-VERTEX-COVER forms a maximal matching in the graph <em>G</em>.

[Solution](clrs-sup-3-s-35-1-2.md#b0) · [Manual](clrs-sup-2-s-35-1-2.md#b0)

<a id="b22"></a>

<strong>★ 35.1-3</strong> Consider the following heuristic to solve the vertex-cover problem. Repeatedly select a vertex of highest degree, and remove all of its incident edges. Give an example to show that this heuristic does not provide an approximation ratio of 2. (<em>Hint:</em> Try a bipartite graph with vertices of uniform degree on the left and vertices of varying degree on the right.)

<a id="b23"></a>

<strong>35.1-4</strong> Give an efficient greedy algorithm that finds an optimal vertex cover for a tree in linear time.

<a id="b24"></a>

<strong>35.1-5</strong> The proof of [Theorem 34.12](clrs-34-5.md#b33) on page 1084 illustrates that the vertex-cover problem and the NP-complete clique problem are complementary in the sense that an optimal vertex cover is the complement of a maximum-size clique in the complement graph. Does this relationship imply that there is a polynomial-time approximation algorithm with a constant approximation ratio for the clique problem? Justify your answer.
