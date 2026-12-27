# 22.5 Proofs of shortest-paths properties

原版第 820–829 页 · [中文](../zh/clrs-22-5.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.5 最短路径性质的证明](../../references/clrs.pdf#page=405)

<a id="b0"></a>

Throughout this chapter, our correctness arguments have relied on the triangle inequality, upper-bound property, no-path property, convergence property, path-relaxation property, and predecessor-subgraph property. We stated these properties without proof on page 611. In this section, we prove them.

<a id="b1"></a>

### The triangle inequality

<a id="b2"></a>

In studying breadth-first search ([Section 20.2](clrs-20-2.md)), we proved as [Lemma 20.1](clrs-20-2.md#b24) a simple property of shortest distances in unweighted graphs. The triangle inequality generalizes the property to weighted graphs.

<a id="b3"></a>

> <strong><em>Lemma 22.10 (Triangle inequality)</em></strong>

<a id="b4"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ and source vertex <em>s</em>. Then, for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>,

<a id="b5"></a>

δ(<em>s</em>, <em>v</em>) ≤ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>).

<a id="b6"></a>

<strong><em>Proof</em></strong> Suppose that <em>p</em> is a shortest path from source <em>s</em> to vertex <em>v</em>. Then <em>p</em> has no more weight than any other path from <em>s</em> to <em>v</em>. Specifically, path <em>p</em> has no more weight than the particular path that takes a shortest path from source <em>s</em> to vertex <em>u</em> and then takes edge (<em>u</em>, <em>v</em>).

<a id="b7"></a>

[Exercise 22.5-3](clrs-22-5.md#b66) asks you to handle the case in which there is no shortest path from <em>s</em> to <em>v</em>. ▪

<a id="b8"></a>

### Effects of relaxation on shortest-path estimates

<a id="b9"></a>

The next group of lemmas describes how shortest-path estimates are affected by executing a sequence of relaxation steps on the edges of a weighted, directed graph that has been initialized by INITIALIZE-SINGLE-SOURCE.

<a id="b10"></a>

> <strong><em>Lemma 22.11 (Upper-bound property)</em></strong>

<a id="b11"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ. Let <em>s</em> ∈ <em>V</em> be the source vertex, and let the graph be initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>). Then, <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>, and this invariant is maintained over any sequence of relaxation steps on the edges of <em>G</em>. Moreover, once <em>v</em><em>.</em><em>d</em> achieves its lower bound δ(<em>s</em>, <em>v</em>), it never changes.

<a id="b12"></a>

<strong><em>Proof</em></strong> We prove the invariant <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em> by induction over the number of relaxation steps.

<a id="b13"></a>

For the base case, <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) holds after initialization, since if <em>v</em><em>.</em><em>d</em> = ∞, then <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> − {<em>s</em>}, and since <em>s</em><em>.</em><em>d</em> = 0 ≥ δ(<em>s</em>, <em>s</em>). (Note that δ(<em>s</em>, <em>s</em>) = −∞ if <em>s</em> is on a negative-weight cycle and that δ(<em>s</em>, <em>s</em>) = 0 otherwise.)

<a id="b14"></a>

For the inductive step, consider the relaxation of an edge (<em>u</em>, <em>v</em>). By the inductive hypothesis, <em>x</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>x</em>) for all <em>x</em> ∈ <em>V</em> prior to the relaxation. The only <em>d</em> value that may change is <em>v</em><em>.</em><em>d</em>. If it changes, we have

<a id="b15"></a>

<em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)<br>≥ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>) (by the inductive hypothesis)<br>≥ δ(<em>s</em>, <em>v</em>) (by the triangle inequality),

<a id="b16"></a>

and so the invariant is maintained.

<a id="b17"></a>

The value of <em>v</em><em>.</em><em>d</em> never changes once <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) because, having achieved its lower bound, <em>v</em><em>.</em><em>d</em> cannot decrease since we have just shown that <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>), and it cannot increase because relaxation steps do not increase <em>d</em> values. ▪

<a id="b18"></a>

> <strong><em>Corollary 22.12 (No-path property)</em></strong>

<a id="b19"></a>

Suppose that in a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ, no path connects a source vertex <em>s</em> ∈ <em>V</em> to a given vertex <em>v</em> ∈ <em>V</em>. Then, after the graph is initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>), we have <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) = ∞, and this equation is maintained as an invariant over any sequence of relaxation steps on the edges of <em>G</em>.

<a id="b20"></a>

<strong><em>Proof</em></strong> By the upper-bound property, we always have ∞ = δ(<em>s</em>, <em>v</em>) ≤ <em>v</em><em>.</em><em>d</em>, and thus <em>v</em><em>.</em><em>d</em> = ∞ = δ(<em>s</em>, <em>v</em>). ▪

<a id="b21"></a>

> <strong><em>Lemma 22.13</em></strong>

<a id="b22"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ, and let (<em>u</em>, <em>v</em>) ∈ <em>E</em>. Then, immediately after edge (<em>u</em>, <em>v</em>) is relaxed by a call of RELAX(<em>u</em>, <em>v</em>, <em>w</em>), we have <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>).

<a id="b23"></a>

<strong><em>Proof</em></strong> If, just prior to relaxing edge (<em>u</em>, <em>v</em>), we have <em>v</em><em>.</em><em>d</em> &gt; <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>), then <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) afterward. If, instead, <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) just before the relaxation, then neither <em>u</em><em>.</em><em>d</em> nor <em>v</em><em>.</em><em>d</em> changes, and so <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) afterward. ▪

<a id="b24"></a>

> <strong><em>Lemma 22.14 (Convergence property)</em></strong>

<a id="b25"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ, let <em>s</em> ∈ <em>V</em> be a source vertex, and let <em>s</em> ⇝ <em>u</em> → <em>v</em> be a shortest path in <em>G</em> for some vertices <em>u, v</em> ∈ <em>V</em>. Suppose that <em>G</em> is initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) and then a sequence of relaxation steps that includes the call RELAX(<em>u</em>, <em>v</em>, <em>w</em>) is executed on the edges of <em>G</em>. If <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) at any time prior to the call, then <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) at all times after the call.

<a id="b26"></a>

<strong><em>Proof</em></strong> By the upper-bound property, if <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) at some point prior to relaxing edge (<em>u</em>, <em>v</em>), then this equation holds thereafter. In particular, after edge (<em>u</em>, <em>v</em>) is relaxed, we have

<a id="b27"></a>

<em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) (by [Lemma 22.13](clrs-22-5.md#b21))<br>= δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>)<br>= δ(<em>s</em>, <em>u</em>) (by [Lemma 22.1](clrs-22.md#b16) on page 606).

> 校注　英文原式末行印成 δ(s, u)。这里 (u, v) 是从 s 到 v 的最短路径的末边，按引理 22.1，上一行 δ(s, u) + w(u, v) 应等于 δ(s, v)，这也与下一段的结论一致。

<a id="b28"></a>

The upper-bound property gives <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>), from which we conclude that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>), and this equation is maintained thereafter. ▪

<a id="b29"></a>

> <strong><em>Lemma 22.15 (Path-relaxation property)</em></strong>

<a id="b30"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ, and let <em>s</em> ∈ <em>V</em> be a source vertex. Consider any shortest path <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 from <em>s</em> = <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub>. If <em>G</em> is initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) and then a sequence of relaxation steps occurs that includes, in order, relaxing the edges (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>), then <em>v</em><sub><em>k</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>) after these relaxations and at all times afterward. This property holds no matter what other edge relaxations occur, including relaxations that are intermixed with relaxations of the edges of <em>p</em>.

<a id="b31"></a>

<strong><em>Proof</em></strong> We show by induction that after the <em>i</em>th edge of path <em>p</em> is relaxed, we have <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>). For the base case, <em>i</em> = 0, and before any edges of <em>p</em> have been relaxed, we have from the initialization that <em>v</em><sub>0</sub>.<em>d</em> = <em>s</em><em>.</em><em>d</em> = 0 = δ(<em>s</em>, <em>s</em>). By the upper-bound property, the value of <em>s</em><em>.</em><em>d</em> never changes after initialization.

<a id="b32"></a>

For the inductive step, assume that <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em>−1</sub>). What happens when edge (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) is relaxed? By the convergence property, after this relaxation, we have <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>), and this equation is maintained at all times thereafter. ▪

<a id="b33"></a>

### Relaxation and shortest-paths trees

<a id="b34"></a>

We now show that once a sequence of relaxations has caused the shortest-path estimates to converge to shortest-path weights, the predecessor subgraph <em>G</em><sub>π</sub> induced by the resulting π values is a shortest-paths tree for <em>G</em>. We start with the following lemma, which shows that the predecessor subgraph always forms a rooted tree whose root is the source.

<a id="b35"></a>

> <strong><em>Lemma 22.16</em></strong>

<a id="b36"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ let <em>s</em> ∈ <em>V</em> be a source vertex, and assume that <em>G</em> contains no negative-weight cycles that are reachable from <em>s</em>. Then, after the graph is initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>), the predecessor subgraph <em>G</em><sub>π</sub> forms a rooted tree with root <em>s</em>, and any sequence of relaxation steps on edges of <em>G</em> maintains this property as an invariant.

<a id="b37"></a>

<strong><em>Proof</em></strong> Initially, the only vertex in <em>G</em><sub>π</sub> is the source vertex, and the lemma is trivially true. Consider a predecessor subgraph <em>G</em><sub>π</sub> that arises after a sequence of relaxation steps. We first prove that <em>G</em><sub>π</sub> is acyclic. Suppose for the sake of contradiction that some relaxation step creates a cycle in the graph <em>G</em><sub>π</sub>. Let the cycle be <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub><em>k</em></sub> = <em>v</em><sub>0</sub>. Then, <em>v</em><sub><em>i</em></sub>.π = <em>v</em><sub><em>i</em>−1</sub> for <em>i</em> = 1, 2, … , <em>k</em> and, without loss of generality, assume that relaxing edge (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>) created the cycle in <em>G</em><sub>π</sub>.

<a id="b38"></a>

We claim that all vertices on cycle <em>c</em> are reachable from the source vertex <em>s</em>. Why? Each vertex on <em>c</em> has a non-NIL predecessor, and so each vertex on <em>c</em> was assigned a finite shortest-path estimate when it was assigned its non-<em>NIL</em> π value. By the upper-bound property, each vertex on cycle <em>c</em> has a finite shortest-path weight, which means that it is reachable from <em>s</em>.

<a id="b39"></a>

We’ll examine the shortest-path estimates on cycle <em>c</em> immediately before the call RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>) and show that <em>c</em> is a negative-weight cycle, thereby contradicting the assumption that <em>G</em> contains no negative-weight cycles that are reachable from the source. Just before the call, we have <em>v</em><sub><em>i</em></sub>.π = <em>v</em><sub><em>i</em>−1</sub> for <em>i</em> = 1, 2, … , <em>k</em> − 1. Thus, for <em>i</em> = 1, 2, … , <em>k</em> − 1, the last update to <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> was by the assignment <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = <em>v</em><sub><em>i</em>−1</sub>.<em>d</em>+<em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>). If <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> changed since then, it decreased. Therefore, just before the call RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>), we have

<a id="b40"></a>

<math displaystyle="true"><msub><mi>v</mi><mi>i</mi></msub><mo lspace="0" rspace="0">.</mo><mi>d</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≥</mo><msub><mi>v</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo lspace="0" rspace="0">.</mo><mi>d</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>v</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>v</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math> for all <math displaystyle="true"><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo lspace="0" rspace="0">…</mo><mo>,</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo lspace="0" rspace="0">.</mo></math>(22.11)

<a id="b41"></a>

Because <em>v</em><sub><em>k</em></sub>.π is changed by the call RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>), immediately beforehand we also have the strict inequality

<a id="b42"></a>

<em>v</em><sub><em>k</em></sub><em>.</em><em>d</em> &gt; <em>v</em><sub><em>k</em>−1</sub>.<em>d</em> + <em>wv</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>):

<a id="b43"></a>

Summing this strict inequality with the <em>k</em> − 1 inequalities (22.11), we obtain the sum of the shortest-path estimates around cycle <em>c</em>:

<a id="b44"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&>\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i).\end{aligned}
$$

<a id="b45"></a>

But

<a id="b46"></a>

$$
\sum_{i=1}^k v_i.d=\sum_{i=1}^k v_{i-1}.d,
$$

<a id="b47"></a>

![Figure 22.9 Showing that a simple path in Gπ from source vertex s to vertex v is unique…](../../assets/clrs/i12415.jpg)

<a id="b48"></a>

<strong>[Figure 22.9](clrs-22-5.md#b47)</strong> Showing that a simple path in <em>G</em><sub>π</sub> from source vertex <em>s</em> to vertex <em>v</em> is unique. If <em>G</em><sub>π</sub> contains two paths <em>p</em><sub>1</sub> (<em>s</em> ⇝ <em>u</em> ⇝ <em>x</em> → <em>z</em> ⇝ <em>v</em>) and <em>p</em><sub>2</sub> (<em>s</em> ⇝ <em>u</em> ⇝ <em>y</em> → <em>z</em> ⇝ <em>v</em>), where <em>x</em> ≠ <em>y</em>, then <em>z</em>.π = <em>x</em> and <em>z</em>.π = <em>y</em>, a contradiction.

<a id="b49"></a>

since each vertex in the cycle <em>c</em> appears exactly once in each summation. This equation implies

<a id="b50"></a>

$$
0>\sum_{i=1}^k w(v_{i-1},v_i).
$$

<a id="b51"></a>

Thus, the sum of weights around the cycle c is negative, which provides the desired contradiction.

<a id="b52"></a>

We have now proven that <em>G</em><sub>π</sub> is a directed, acyclic graph. To show that it forms a rooted tree with root <em>s</em>, it suffices (see [Exercise B.5-2](clrs-b-5.md#b47) on page 1175) to prove that for each vertex <em>v</em> ∈ <em>V</em><sub>π</sub>, there is a unique simple path from <em>s</em> to <em>v</em> in <em>G</em><sub>π</sub>.

<a id="b53"></a>

The vertices in <em>V</em><sub>π</sub> are those with non-NIL values, plus <em>s</em>. [Exercise 22.5-6](clrs-22-5.md#b69) asks you to prove that a path from <em>s</em> exists to each vertex in <em>V</em><sub>π</sub>.

<a id="b54"></a>

To complete the proof of the lemma, we now show that for any vertex <em>v</em> ∈ <em>V</em><sub>π</sub>, the graph <em>G</em><sub>π</sub> contains at most one simple path from <em>s</em> to <em>v</em>. Suppose otherwise. That is, suppose that, as [Figure 22.9](clrs-22-5.md#b47) illustrates, <em>G</em><sub>π</sub> contains two simple paths from <em>s</em> to some vertex <em>v</em>: <em>p</em><sub>1</sub>, which we decompose into <em>s</em> ⇝ <em>u</em> ⇝ <em>x</em> → <em>z</em> ⇝ <em>v</em>, and <em>p</em><sub>2</sub>, which we decompose into <em>s</em> ⇝ <em>u</em> ⇝ <em>y</em> → <em>z</em> ⇝ <em>v</em>, where <em>x</em> ≠ <em>y</em> (though <em>u</em> could be <em>s</em> and <em>z</em> could be <em>v</em>). But then, <em>z</em>.π = <em>x</em> and <em>z</em>.π = <em>y</em>, which implies the contradiction that <em>x</em> = <em>y</em>. We conclude that <em>G</em><sub>π</sub> contains a unique simple path from <em>s</em> to <em>v</em>, and thus <em>G</em><sub>π</sub> forms a rooted tree with root <em>s</em>. ▪

<a id="b55"></a>

We can now show that if all vertices have been assigned their true shortest-path weights after a sequence of relaxation steps, then the predecessor subgraph <em>G</em><sub>π</sub> is a shortest-paths tree.

<a id="b56"></a>

> <strong><em>Lemma 22.17 (Predecessor-subgraph property)</em></strong>

<a id="b57"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ, let <em>s</em> ∈ <em>V</em> be a source vertex, and assume that <em>G</em> contains no negative-weight cycles that are reachable from <em>s</em>. Then, after a call to INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) followed by any sequence of relaxation steps on edges of <em>G</em> that produces <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>, the predecessor subgraph <em>G</em><sub>π</sub> is a shortest-paths tree rooted at <em>s</em>.

<a id="b58"></a>

<strong><em>Proof</em></strong> We must prove that the three properties of shortest-paths trees given on page 608 hold for <em>G</em><sub>π</sub>. To show the first property, we must show that <em>V</em><sub>π</sub> is the set of vertices reachable from <em>s</em>. By definition, a shortest-path weight δ(<em>s</em>, <em>v</em>) is finite if and only if <em>v</em> is reachable from <em>s</em>, and thus the vertices that are reachable from <em>s</em> are exactly those with finite <em>d</em> values. But a vertex <em>v</em> ∈ <em>V</em> − {<em>s</em>} has been assigned a finite value for <em>v</em><em>.</em><em>d</em> if and only if <em>v</em>.π ≠ NIL, since both assignments occur in RELAX. Thus, the vertices in <em>V</em><sub>π</sub> are exactly those reachable from <em>s</em>.

<a id="b59"></a>

The second property, that <em>G</em><sub>π</sub> forms a rooted tree with root <em>s</em>, follows directly from [Lemma 22.16](clrs-22-5.md#b35).

<a id="b60"></a>

It remains, therefore, to prove the last property of shortest-paths trees: for each vertex <em>v</em> ∈ <em>V</em><sub>π</sub>, the unique simple path $s\overset{p}{\leadsto}v$ in <em>G</em><sub>π</sub> is a shortest path from <em>s</em> to <em>v</em> in <em>G</em>. Let <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>0</sub> = <em>s</em> and <em>v</em><sub><em>k</em></sub> = <em>v</em>. Consider an edge (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) in path <em>p</em>. Because this edge belongs to <em>G</em><sub>π</sub>, the last relaxation that changed <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> must have been of this edge. After that relaxation, we had <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>). Subsequently, an edge entering <em>v</em><sub><em>i</em>−1</sub> could have been relaxed, causing <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> to decrease further, but without changing <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em>. Therefore, we have <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> ≥ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>). Thus, for <em>i</em> = 1, 2, … , <em>k</em>, we have both <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>) and <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> ≥ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>), which together imply <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) ≤ δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>) − δ(<em>s</em>, <em>v</em><sub><em>i</em>−1</sub>). Summing the weights along path <em>p</em> yields

<a id="b61"></a>

$$
\begin{aligned}w(p)&=\sum_{i=1}^k w(v_{i-1},v_i)\\&\le\sum_{i=1}^k(\delta(s,v_i)-\delta(s,v_{i-1}))\\&=\delta(s,v_k)-\delta(s,v_0)&&\text{(because the sum telescopes)}\\&=\delta(s,v_k)&&\text{(because }\delta(s,v_0)=\delta(s,s)=0).\end{aligned}
$$

<a id="b62"></a>

Thus, we have <em>w</em>(<em>p</em>) ≤ δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>). Since δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>) is a lower bound on the weight of any path from <em>s</em> to <em>v</em><sub><em>k</em></sub>, we conclude that <em>w</em>(<em>p</em>) = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>), and <em>p</em> is a shortest path from <em>s</em> to <em>v</em> = <em>v</em><sub><em>k</em></sub>. ▪

<a id="b63"></a>

### Exercises

<a id="b64"></a>

<strong>22.5-1</strong> Give two shortest-paths trees for the directed graph of [Figure 22.2](clrs-22.md#b37) on page 609 other than the two shown.

<a id="b65"></a>

<strong>22.5-2</strong> Give an example of a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ and source vertex <em>s</em> such that <em>G</em> satisfies the following property: For every edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, there is a shortest-paths tree rooted at <em>s</em> that contains (<em>u</em>, <em>v</em>) and another shortest-paths tree rooted at <em>s</em> that does not contain (<em>u</em>, <em>v</em>).

[答案](clrs-sup-3-s-22-5-2.md#b0) · [手册](clrs-sup-2-s-22-5-2.md#b0)

<a id="b66"></a>

<strong>22.5-3</strong> Modify the proof of [Lemma 22.10](clrs-22-5.md#b3) to handle cases in which shortest-path weights are ∞ or −∞.

[答案](clrs-sup-3-s-22-5-3.md#b0) · [手册](clrs-sup-2-s-22-5-3.md#b0)

<a id="b67"></a>

<strong>22.5-4</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with source vertex <em>s</em>, and let <em>G</em> be initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>). Prove that if a sequence of relaxation steps sets <em>s</em>.π to a non-NIL value, then <em>G</em> contains a negative-weight cycle.

[答案](clrs-sup-3-s-22-5-4.md#b0) · [手册](clrs-sup-2-s-22-5-4.md#b0)

<a id="b68"></a>

<strong>22.5-5</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with no negative-weight edges. Let <em>s</em> ∈ <em>V</em> be the source vertex, and suppose that <em>v</em>.π is allowed to be the predecessor of <em>v</em> on <em>any</em> shortest path to <em>v</em> from source <em>s</em> if <em>v</em> ∈ <em>V</em> − {<em>s</em>} is reachable from <em>s</em>, and NIL otherwise. Give an example of such a graph <em>G</em> and an assignment of π values that produces a cycle in <em>G</em><sub>π</sub>. (By [Lemma 22.16](clrs-22-5.md#b35), such an assignment cannot be produced by a sequence of relaxation steps.)

[答案](clrs-sup-3-s-22-5-5.md#b0) · [手册](clrs-sup-2-s-22-5-5.md#b0)

<a id="b69"></a>

<strong>22.5-6</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with weight function <em>w</em> : <em>E</em> → ℝ and no negative-weight cycles. Let <em>s</em> ∈ <em>V</em> be the source vertex, and let <em>G</em> be initialized by INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>). Use induction to prove that for every vertex <em>v</em> ∈ <em>V</em><sub>π</sub>, there exists a path from <em>s</em> to <em>v</em> in <em>G</em><sub>π</sub> and that this property is maintained as an invariant over any sequence of relaxations.

[答案](clrs-sup-3-s-22-5-6.md#b0) · [手册](clrs-sup-2-s-22-5-6.md#b0)

<a id="b70"></a>

<strong>22.5-7</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph that contains no negative-weight cycles. Let <em>s</em> ∈ <em>V</em> be the source vertex, and let <em>G</em> be initialized by INITIALIZESINGLE-SOURCE(<em>G</em>, <em>s</em>). Prove that there exists a sequence of |<em>V</em>| − 1 relaxation steps that produces <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>.

[答案](clrs-sup-3-s-22-5-7.md#b0) · [手册](clrs-sup-2-s-22-5-7.md#b0)

<a id="b71"></a>

<strong>22.5-8</strong> Let <em>G</em> be an arbitrary weighted, directed graph with a negative-weight cycle reachable from the source vertex s. Show how to construct an infinite sequence of relaxations of the edges of <em>G</em> such that every relaxation causes a shortest-path estimate to change.

[答案](clrs-sup-3-s-22-5-8.md#b0) · [手册](clrs-sup-2-s-22-5-8.md#b0)
