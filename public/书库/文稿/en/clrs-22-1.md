# 22.1 The Bellman-Ford algorithm

Source pages 794–800 · [中文](../zh/clrs-22-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-22-2.md#b0) · [Manual](clrs-sup-2-l-22-2.md#b0)

参校 · 中文第 3 版 · 24.1 Bellman-Ford算法 · 第 393 页

<a id="b0"></a>

The <strong><em>Bellman-Ford algorithm</em></strong> solves the single-source shortest-paths problem in the general case in which edge weights may be negative. Given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with source vertex <em>s</em> and weight function <em>w</em> : <em>E</em> → ℝ, the Bellman-Ford algorithm returns a boolean value indicating whether there is a negative-weight cycle that is reachable from the source. If there is such a cycle, the algorithm indicates that no solution exists. If there is no such cycle, the algorithm produces the shortest paths and their weights.

<a id="b1"></a>

The procedure BELLMAN-FORD relaxes edges, progressively decreasing an estimate <em>v</em><em>.</em><em>d</em> on the weight of a shortest path from the source <em>s</em> to each vertex <em>v</em> ∈ <em>V</em> until it achieves the actual shortest-path weight δ(<em>s</em>, <em>v</em>). The algorithm returns TRUE if and only if the graph contains no negative-weight cycles that are reachable from the source.

<a id="b2"></a>

```
BELLMAN-FORD(G, w, s)
1  INITIALIZE-SINGLE-SOURCE(G, s)
2  for i = 1 to |G.V| − 1
3      for each edge (u, v) ∈ G.E
4          RELAX(u, v, w)
5  for each edge (u, v) = G.E
6      if v.d > u.d + w(u, v)
7          return FALSE
8  return TRUE
```

<a id="b3"></a>

[Figure 22.4](clrs-22-1.md#b4) shows the execution of the Bellman-Ford algorithm on a graph with 5 vertices. After initializing the <em>d</em> and π values of all vertices in line 1, the algorithm makes |<em>V</em>| − 1 passes over the edges of the graph. Each pass is one iteration of the <strong>for</strong> loop of lines 2–4 and consists of relaxing each edge of the graph once. [Figures 22.4(b)–(e)](clrs-22-1.md#b4) show the state of the algorithm after each of the four passes over the edges. After making |<em>V</em>| − 1 passes, lines 5–8 check for a negative-weight cycle and return the appropriate boolean value. (We’ll see a little later why this check works.)

<a id="b4"></a>

![Figure 22.4 The execution of the Bellman-Ford algorithm. The source is vertex s. The d …](../../assets/credA/i12311.svg)

<a id="b5"></a>

<strong>[Figure 22.4](clrs-22-1.md#b4)</strong> The execution of the Bellman-Ford algorithm. The source is vertex <em>s</em>. The <em>d</em> values appear within the vertices, and blue edges indicate predecessor values: if edge (<em>u</em>, <em>v</em>) is blue, then <em>v</em>.π = <em>u</em>. In this particular example, each pass relaxes the edges in the order (<em>t</em>, <em>x</em>), (<em>t</em>, <em>y</em>), (<em>t</em>, <em>z</em>), (<em>x</em>, <em>t</em>), (<em>y</em>, <em>x</em>), (<em>y</em>, <em>z</em>), (<em>z</em>, <em>x</em>), (<em>z</em>, <em>s</em>), (<em>s</em>, <em>t</em>), (<em>s</em>, <em>y</em>). <strong>(a)</strong> The situation just before the first pass over the edges. <strong>(b)–(e)</strong> The situation after each successive pass over the edges. Vertices whose shortest-path estimates and predecessors have changed due to a pass are highlighted in orange. The <em>d</em> and π values in part (e) are the final values. The Bellman-Ford algorithm returns TRUE in this example.

<a id="b6"></a>

The Bellman-Ford algorithm runs in <em>O</em>(<em>V</em><sup>2</sup> + <em>VE</em>) time when the graph is represented by adjacency lists, since the initialization in line 1 takes Θ(<em>V</em>) time, each of the |<em>V</em>| − 1 passes over the edges in lines 2–4 takes Θ(<em>V</em> + <em>E</em>) time (examining |<em>V</em>| adjacency lists to find the |<em>E</em>| edges), and the <strong>for</strong> loop of lines 5–7 takes <em>O</em>(<em>V</em> + <em>E</em>) time. Fewer than |<em>V</em>| − 1 passes over the edges sometimes suffice (see [Exercise 22.1-3](clrs-22-1.md#b31)), which is why we say <em>O</em>(<em>V</em><sup>2</sup>+<em>VE</em>) time, rather than Θ(<em>V</em><sup>2</sup>+<em>VE</em>) time. In the frequent case where |<em>E</em>| = Ω(<em>V</em>), we can express this running time as <em>O</em>(<em>VE</em>). [Exercise 22.1-5](clrs-22-1.md#b33) asks you to make the Bellman-Ford algorithm run in <em>O</em>(<em>VE</em>) time even when |<em>E</em>| = <em>o</em>(<em>V</em>).

<a id="b7"></a>

To prove the correctness of the Bellman-Ford algorithm, we start by showing that if there are no negative-weight cycles, the algorithm computes correct shortest-path weights for all vertices reachable from the source.

<a id="b8"></a>

> <strong><em>Lemma 22.2</em></strong>

<a id="b9"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with source vertex <em>s</em> and weight function <em>w</em> : <em>E</em> → ℝ, and assume that <em>G</em> contains no negative-weight cycles that are reachable from <em>s</em>. Then, after the |<em>V</em>| − 1 iterations of the <strong>for</strong> loop of lines 2–4 of BELLMAN-FORD, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> that are reachable from <em>s</em>.

<a id="b10"></a>

<strong><em>Proof</em></strong> We prove the lemma by appealing to the path-relaxation property. Consider any vertex <em>v</em> that is reachable from <em>s</em>, and let <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>0</sub> = <em>s</em> and <em>v</em><sub><em>k</em></sub> = <em>v</em>, be any shortest path from <em>s</em> to <em>v</em>. Because shortest paths are simple, <em>p</em> has at most |<em>V</em>| − 1 edges, and so <em>k</em> ≤ |<em>V</em>| − 1. Each of the |<em>V</em>| − 1 iterations of the <strong>for</strong> loop of lines 2–4 relaxes all |<em>E</em>| edges. Among the edges relaxed in the <em>i</em>th iteration, for <em>i</em> = 1, 2, … , <em>k</em>, is (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>). By the path-relaxation property, therefore, <em>v</em><em>.</em><em>d</em> = <em>v</em><sub><em>k</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>) = δ(<em>s</em>, <em>v</em>). ▪

<a id="b11"></a>

> <strong><em>Corollary 22.3</em></strong>

<a id="b12"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with source vertex <em>s</em> and weight function <em>w</em> : <em>E</em> → ℝ. Then, for each vertex <em>v</em> ∈ <em>V</em>, there is a path from <em>s</em> to <em>v</em> if and only if BELLMAN-FORD terminates with <em>v</em><em>.</em><em>d</em> &lt; ∞ when it is run on <em>G</em>.

<a id="b13"></a>

<strong><em>Proof</em></strong> The proof is left as [Exercise 22.1-2](clrs-22-1.md#b30). ▪

<a id="b14"></a>

> <strong><em>Theorem 22.4 (Correctness of the Bellman-Ford algorithm)</em></strong>

<a id="b15"></a>

Let BELLMAN-FORD be run on a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with source vertex <em>s</em> and weight function <em>w</em> : <em>E</em> → ℝ. If <em>G</em> contains no negative-weight cycles that are reachable from <em>s</em>, then the algorithm returns TRUE, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, v) for all vertices <em>v</em> ∈ <em>V</em>, and the predecessor subgraph <em>G</em><sub>π</sub> is a shortest-paths tree rooted at <em>s</em>. If <em>G</em> does contain a negative-weight cycle reachable from <em>s</em>, then the algorithm returns FALSE.

<a id="b16"></a>

<strong><em>Proof</em></strong> Suppose that graph <em>G</em> contains no negative-weight cycles that are reachable from the source s. We first prove the claim that at termination, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em>. If vertex <em>v</em> is reachable from <em>s</em>, then [Lemma 22.2](clrs-22-1.md#b8) proves this claim. If <em>v</em> is not reachable from <em>s</em>, then the claim follows from the no-path property. Thus, the claim is proven. The predecessor-subgraph property, along with the claim, implies that <em>G</em><sub>π</sub> is a shortest-paths tree. Now we use the claim to show that BELLMAN-FORD returns TRUE. At termination, for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em> we have

<a id="b17"></a>

$$
\begin{aligned}v.d&=\delta(s,v)\\&\le\delta(s,u)+w(u,v)&&\text{(by the triangle inequality)}\\&=u.d+w(u,v),\end{aligned}
$$

<a id="b18"></a>

and so none of the tests in line 6 causes BELLMAN-FORD to return FALSE. Therefore, it returns TRUE.

<a id="b19"></a>

Now, suppose that graph <em>G</em> contains a negative-weight cycle reachable from the source <em>s</em>. Let this cycle be <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>, in which case we have

<a id="b20"></a>

$$
\sum_{i=1}^kw(v_{i-1},v_i)<0\,.\tag{22.1}
$$

<a id="b21"></a>

Assume for the purpose of contradiction that the Bellman-Ford algorithm returns TRUE. Thus, <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> ≤ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) for <em>i</em> = 1, 2, … , <em>k</em>. Summing the inequalities around cycle <em>c</em> gives

<a id="b22"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&\le\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i).\end{aligned}
$$

<a id="b23"></a>

Since <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>, each vertex in <em>c</em> appears exactly once in each of the summations ∑<sub>i=1</sub><sup>k</sup> v<sub>i</sub>.d and ∑<sub>i=1</sub><sup>k</sup> v<sub>i−1</sub>.d, and so

<a id="b24"></a>

$$
\sum_{i=1}^k v_i.d=\sum_{i=1}^k v_{i-1}.d.
$$

<a id="b25"></a>

Moreover, by [Corollary 22.3](clrs-22-1.md#b11), <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> is finite for <em>i</em> = 1, 2, … , <em>k</em>. Thus,

<a id="b26"></a>

$$
0\le\sum_{i=1}^k w(v_{i-1},v_i),
$$

<a id="b27"></a>

which contradicts inequality (22.1). We conclude that the Bellman-Ford algorithm returns TRUE if graph <em>G</em> contains no negative-weight cycles reachable from the source, and FALSE otherwise. ▪

<a id="b28"></a>

### Exercises

<a id="b29"></a>

<strong>22.1-1</strong> Run the Bellman-Ford algorithm on the directed graph of [Figure 22.4](clrs-22-1.md#b4), using vertex <em>z</em> as the source. In each pass, relax edges in the same order as in the figure, and show the <em>d</em> and π values after each pass. Now, change the weight of edge (<em>z</em>, <em>x</em>) to 4 and run the algorithm again, using <em>s</em> as the source.

<a id="b30"></a>

<strong>22.1-2</strong> Prove [Corollary 22.3](clrs-22-1.md#b11).

[Solution](clrs-sup-3-s-22-1-2.md#b0) · [Manual](clrs-sup-2-s-22-1-2.md#b0)

<a id="b31"></a>

<strong>22.1-3</strong> Given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with no negative-weight cycles, let <em>m</em> be the maximum over all vertices <em>v</em> ∈ <em>V</em> of the minimum number of edges in a shortest path from the source <em>s</em> to <em>v</em>. (Here, the shortest path is by weight, not the number of edges.) Suggest a simple change to the Bellman-Ford algorithm that allows it to terminate in <em>m</em> + 1 passes, even if <em>m</em> is not known in advance.

[Solution](clrs-sup-3-s-22-1-3.md#b0) · [Manual](clrs-sup-2-s-22-1-3.md#b0)

<a id="b32"></a>

<strong>22.1-4</strong> Modify the Bellman-Ford algorithm so that it sets <em>v</em><em>.</em><em>d</em> to −∞ for all vertices <em>v</em> for which there is a negative-weight cycle on some path from the source to <em>v</em>.

[Solution](clrs-sup-3-s-22-1-4.md#b0) · [Manual](clrs-sup-2-s-22-1-4.md#b0)

<a id="b33"></a>

<strong>22.1-5</strong> Suppose that the graph given as input to the Bellman-Ford algorithm is represented with a list of |<em>E</em>| edges, where each edge indicates the vertices it leaves and enters, along with its weight. Argue that the Bellman-Ford algorithm runs in <em>O</em>(<em>VE</em>) time without the constraint that |<em>E</em>| = Ω(<em>V</em>). Modify the Bellman-Ford algorithm so that it runs in <em>O</em>(<em>VE</em>) time in all cases when the input graph is represented with adjacency lists.

[Solution](clrs-sup-3-s-22-1-5.md#b0) · [Manual](clrs-sup-2-s-22-1-5.md#b0)

<a id="b34"></a>

<strong>22.1-6</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ. Give an <em>O</em>(<em>VE</em>)-time algorithm to find, for all vertices <em>v</em> ∈ <em>V</em>, the value δ<sup>\*</sup>(<em>v</em>) = min {δ(<em>u</em>, <em>v</em>) : <em>u</em> ∈ <em>V</em>}.

[Solution](clrs-sup-3-s-22-1-6.md#b0) · [Manual](clrs-sup-2-s-22-1-6.md#b0)

<a id="b35"></a>

<strong>22.1-7</strong> Suppose that a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) contains a negative-weight cycle. Give an efficient algorithm to list the vertices of one such cycle. Prove that your algorithm is correct.

[Solution](clrs-sup-3-s-22-1-7.md#b0) · [Manual](clrs-sup-2-s-22-1-7.md#b0)
