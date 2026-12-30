# 23.2 The Floyd-Warshall algorithm

Source pages 849–858 · [中文](../zh/clrs-23-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-23-3.md#b0) · [Manual](clrs-sup-2-l-23-3.md#b0)

参校 · 中文第 3 版 · 25.2 Floyd-Warshall算法 · 第 418 页

<a id="b0"></a>

Having already seen one dynamic-programming solution to the all-pairs shortest-paths problem, in this section we’ll see another: the <strong><em>Floyd-Warshall algorithm</em></strong>, which runs in Θ(<em>V</em><sup>3</sup>) time. As before, negative-weight edges may be present, but not negative-weight cycles. As in [Section 23.1](clrs-23-1.md), we develop the algorithm by following the dynamic-programming process. After studying the resulting algorithm, we present a similar method for finding the transitive closure of a directed graph.

<a id="b1"></a>

### The structure of a shortest path

<a id="b2"></a>

In the Floyd-Warshall algorithm, we characterize the structure of a shortest path differently from how we characterized it in [Section 23.1](clrs-23-1.md). The Floyd-Warshall algorithm considers the intermediate vertices of a shortest path, where an <strong><em>intermediate</em></strong> vertex of a simple path <em>p</em> = 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>l</em></sub>〉 is any vertex of <em>p</em> other than <em>v</em><sub>1</sub> or <em>v</em><sub><em>l</em></sub>, that is, any vertex in the set {<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>, … , <em>v</em><sub><em>l</em>−1</sub>}.

<a id="b3"></a>

The Floyd-Warshall algorithm relies on the following observation. Numbering the vertices of <em>G</em> by <em>V</em> = {1, 2, … , <em>n</em>}, take a subset {1, 2, …, <em>k</em>} of vertices for some 1 ≤ <em>k</em> ≤ <em>n</em>. For any pair of vertices <em>i</em>, <em>j</em> ∈ <em>V</em>, consider all paths from <em>i</em> to <em>j</em> whose intermediate vertices are all drawn from {1, 2, … , <em>k</em>}, and let <em>p</em> be a minimum-weight path from among them. (Path <em>p</em> is simple.) The Floyd-Warshall algorithm exploits a relationship between path <em>p</em> and shortest paths from <em>i</em> to <em>j</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}. The details of the relationship depend on whether <em>k</em> is an intermediate vertex of path <em>p</em> or not.

<a id="b4"></a>

![23.3 · Decomposing a shortest path at k](../../assets/art4/i12942-en.svg)

<a id="b5"></a>

<strong>[Figure 23.3](clrs-23-2.md#b4)</strong> Optimal substructure used by the Floyd-Warshall algorithm. Path <em>p</em> is a shortest path from vertex <em>i</em> to vertex <em>j</em>, and <em>k</em> is the highest-numbered intermediate vertex of <em>p</em>. Path <em>p</em><sub>1</sub>, the portion of path <em>p</em> from vertex <em>i</em> to vertex <em>k</em>, has all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}. The same holds for path <em>p</em><sub>2</sub> from vertex <em>k</em> to vertex <em>j</em>.

<a id="b6"></a>

- If <em>k</em> is not an intermediate vertex of path <em>p</em>, then all intermediate vertices of path <em>p</em> belong to the set {1, 2, … , <em>k</em> − 1}. Thus a shortest path from vertex <em>i</em> to vertex <em>j</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1} is also a shortest path from <em>i</em> to <em>j</em> with all intermediate vertices in the set {1, 2, … , <em>k</em>}.

<a id="b7"></a>

- If <em>k</em> is an intermediate vertex of path <em>p</em>, then decompose <em>p</em> into $i\overset{p_1}{\leadsto}k\overset{p_2}{\leadsto}j$, as [Figure 23.3](clrs-23-2.md#b4) illustrates. By [Lemma 22.1](clrs-22.md#b16), <em>p</em><sub>1</sub> is a shortest path from <em>i</em> to <em>k</em> with all intermediate vertices in the set {1, 2, … , <em>k</em>}. In fact, we can make a slightly stronger statement. Because vertex <em>k</em> is not an <em>intermediate</em> vertex of path <em>p</em><sub>1</sub>, all intermediate vertices of <em>p</em><sub>1</sub> belong to the set {1, 2, … , <em>k</em> − 1}. Therefore <em>p</em><sub>1</sub> is a shortest path from <em>i</em> to <em>k</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}. Likewise, <em>p</em><sub>2</sub> is a shortest path from vertex <em>k</em> to vertex <em>j</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}.

<a id="b8"></a>

### A recursive solution to the all-pairs shortest-paths problem

<a id="b9"></a>

The above observations suggest a recursive formulation of shortest-path estimates that differs from the one in [Section 23.1](clrs-23-1.md). Let d<sub>ij</sub><sup>(k)</sup> be the weight of a shortest path from vertex <em>i</em> to vertex <em>j</em> for which all intermediate vertices belong to the set {1, 2, … , <em>k</em>}. When <em>k</em> = 0, a path from vertex <em>i</em> to vertex <em>j</em> with no intermediate vertex numbered higher than 0 has no intermediate vertices at all. Such a path has at most one edge, and hence d<sub>ij</sub><sup>(0)</sup> = w<sub>ij</sub>. Following the above discussion, define d<sub>ij</sub><sup>(k)</sup> recursively by

<a id="b10"></a>

$$
d_{ij}^{(k)}=\begin{cases}w_{ij}&\text{if }k=0,\\\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}&\text{if }k\ge1.\end{cases}\tag{23.6}
$$

<a id="b11"></a>

Because for any path, all intermediate vertices belong to the set {1, 2, …, <em>n</em>}, the matrix D<sup>(n)</sup> = (d<sub>ij</sub><sup>(n)</sup>) gives the final answer: d<sub>ij</sub><sup>(n)</sup> = δ(i, j) for all <em>i</em>, <em>j</em> ∈ <em>V</em>.

<a id="b12"></a>

### Computing the shortest-path weights bottom up

<a id="b13"></a>

Based on recurrence (23.6), the bottom-up procedure FLOYD-WARSHALL computes the values d<sub>ij</sub><sup>(k)</sup> in order of increasing values of <em>k</em>. Its input is an <em>n</em> × <em>n</em> matrix <em>W</em> defined as in equation (23.1). The procedure returns the matrix <em>D</em><sup>(<em>n</em>)</sup> of shortest-path weights. [Figure 23.4](clrs-23-2.md#b19) shows the matrices <em>D</em><sup>(<em>k</em>)</sup> computed by the Floyd-Warshall algorithm for the graph in [Figure 23.1](clrs-23-1.md#b34).

<a id="b14"></a>

```
FLOYD-WARSHALL(W, n)
1  D^{(0)} = W
2  for k = 1 to n
3      let D^{(k)} = (d_{ij}^{(k)}) be a new n × n matrix
4      for i = 1 to n
5          for j = 1 to n
6              d_{ij}^{(k)} = min {d_{ij}^{(k−1)}, d_{ik}^{(k−1)} + d_{kj}^{(k−1)}}
7  return D^{(n)}
```

<a id="b15"></a>

The running time of the Floyd-Warshall algorithm is determined by the triply nested <strong>for</strong> loops of lines 2–6. Because each execution of line 6 takes <em>O</em>(1) time, the algorithm runs in Θ(<em>n</em><sup>3</sup>) time. As in the final algorithm in [Section 23.1](clrs-23-1.md), the code is tight, with no elaborate data structures, and so the constant hidden in the Θ-notation is small. Thus, the Floyd-Warshall algorithm is quite practical for even moderate-sized input graphs.

<a id="b16"></a>

### Constructing a shortest path

<a id="b17"></a>

There are a variety of different methods for constructing shortest paths in the Floyd-Warshall algorithm. One way is to compute the matrix <em>D</em> of shortest-path weights and then construct the predecessor matrix Π from the <em>D</em> matrix. [Exercise 23.1-7](clrs-23-1.md#b55) asks you to implement this method so that it runs in <em>O</em>(<em>n</em><sup>3</sup>) time. Given the predecessor matrix Π, the PRINT-ALL-PAIRS-SHORTEST-PATH procedure prints the vertices on a given shortest path.

<a id="b18"></a>

Alternatively, the predecessor matrix … can be computed while the algorithm computes the matrices <em>D</em><sup>(0)</sup>, <em>D</em><sup>(1)</sup>, … , <em>D</em><sup>(<em>n</em>)</sup>. Specifically, compute a sequence of matrices Π<sup>(0)</sup>, Π<sup>(1)</sup>, … , Π<sup>(<em>n</em>)</sup>, where Π = Π<sup>(<em>n</em>)</sup> and π<sub>ij</sub><sup>(k)</sup> is the predecessor of vertex <em>j</em> on a shortest path from vertex <em>i</em> with all intermediate vertices in the set {1, 2, … , <em>k</em>}.

<a id="b19"></a>

$D^{(0)}=\begin{bmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{bmatrix}$$\Pi^{(0)}=\begin{bmatrix}\mathrm{NIL}&1&1&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\\4&\mathrm{NIL}&4&\mathrm{NIL}&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{bmatrix}$$D^{(1)}=\begin{bmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&5&-5&0&-2\\\infty&\infty&\infty&6&0\end{bmatrix}$$\Pi^{(1)}=\begin{bmatrix}\mathrm{NIL}&1&1&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\\4&1&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{bmatrix}$$D^{(2)}=\begin{bmatrix}0&3&8&4&-4\\\infty&0&\infty&1&7\\\infty&4&0&5&11\\2&5&-5&0&-2\\\infty&\infty&\infty&6&0\end{bmatrix}$$\Pi^{(2)}=\begin{bmatrix}\mathrm{NIL}&1&1&2&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&2&2\\4&1&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{bmatrix}$$D^{(3)}=\begin{bmatrix}0&3&8&4&-4\\\infty&0&\infty&1&7\\\infty&4&0&5&11\\2&-1&-5&0&-2\\\infty&\infty&\infty&6&0\end{bmatrix}$$\Pi^{(3)}=\begin{bmatrix}\mathrm{NIL}&1&1&2&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&2&2\\4&3&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{bmatrix}$$D^{(4)}=\begin{bmatrix}0&3&-1&4&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{bmatrix}$$\Pi^{(4)}=\begin{bmatrix}\mathrm{NIL}&1&4&2&1\\4&\mathrm{NIL}&4&2&1\\4&3&\mathrm{NIL}&2&1\\4&3&4&\mathrm{NIL}&1\\4&3&4&5&\mathrm{NIL}\end{bmatrix}$$D^{(5)}=\begin{bmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{bmatrix}$$\Pi^{(5)}=\begin{bmatrix}\mathrm{NIL}&3&4&5&1\\4&\mathrm{NIL}&4&2&1\\4&3&\mathrm{NIL}&2&1\\4&3&4&\mathrm{NIL}&1\\4&3&4&5&\mathrm{NIL}\end{bmatrix}$

<a id="b20"></a>

<strong>[Figure 23.4](clrs-23-2.md#b19)</strong> The sequence of matrices <em>D</em><sup>(<em>k</em>)</sup> and Π<sup>(<em>k</em>)</sup> computed by the Floyd-Warshall algorithm for the graph in [Figure 23.1](clrs-23-1.md#b34).

<a id="b21"></a>

Here’s a recursive formulation of π<sub>ij</sub><sup>(k)</sup>. When <em>k</em> = 0, a shortest path from <em>i</em> to <em>j</em> has no intermediate vertices at all, and so

<a id="b22"></a>

$$
\pi_{ij}^{(0)}=\begin{cases}\mathrm{NIL}&\text{if }i=j\text{ or }w_{ij}=\infty,\\i&\text{if }i\ne j\text{ and }w_{ij}<\infty.\end{cases}\tag{23.7}
$$

<a id="b23"></a>

For <em>k</em> ≥ 1, if the path has <em>k</em> as an intermediate vertex, so that it is <em>i</em> ⇝ <em>k</em> ⇝ <em>j</em> where <em>k</em> ≠ <em>j</em>, then choose as the predecessor of <em>j</em> on this path the same vertex as the predecessor of <em>j</em> chosen on a shortest path from <em>k</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}. Otherwise, when the path from <em>i</em> to <em>j</em> does not have <em>k</em> as an intermediate vertex, choose the same predecessor of <em>j</em> as on a shortest path from <em>i</em> with all intermediate vertices in the set {1, 2, … , <em>k</em> − 1}. Formally, for <em>k</em> ≥ 1,

<a id="b24"></a>

$$
\pi_{ij}^{(k)}=\begin{cases}\pi_{kj}^{(k-1)}&\text{if }d_{ij}^{(k-1)}>d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ is an intermediate vertex}),\\\pi_{ij}^{(k-1)}&\text{if }d_{ij}^{(k-1)}\le d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ is not an intermediate vertex}).\end{cases}\tag{23.8}
$$

<a id="b25"></a>

[Exercise 23.2-3](clrs-23-2.md#b42) asks you to show how to incorporate the Π<sup>(<em>k</em>)</sup> matrix computations into the FLOYD-WARSHALL procedure. [Figure 23.4](clrs-23-2.md#b19) shows the sequence of Π<sup>(<em>k</em>)</sup> matrices that the resulting algorithm computes for the graph of [Figure 23.1](clrs-23-1.md#b34). The exercise also asks for the more difficult task of proving that the predecessor subgraph <em>G</em><sub>π,<em>i</em></sub> is a shortest-paths tree with root <em>i</em>. [Exercise 23.2-7](clrs-23-2.md#b49) asks for yet another way to reconstruct shortest paths.

<a id="b26"></a>

### Transitive closure of a directed graph

<a id="b27"></a>

Given a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with vertex set <em>V</em> = {1, 2, … , <em>n</em>}, you might wish to determine simply whether <em>G</em> contains a path from <em>i</em> to <em>j</em> for all vertex pairs <em>i</em>, <em>j</em> ∈ <em>V</em>, without regard to edge weights. We define the <strong><em>transitive closure</em></strong> of <em>G</em> as the graph <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>), where

<a id="b28"></a>

<em>E</em><sup>\*</sup> = {(<em>i</em>, <em>j</em>) : there is a path from vertex <em>i</em> to vertex <em>j</em> in <em>G</em>}.

<a id="b29"></a>

One way to compute the transitive closure of a graph in Θ(<em>n</em><sup>3</sup>) time is to assign a weight of 1 to each edge of <em>E</em> and run the Floyd-Warshall algorithm. If there is a path from vertex <em>i</em> to vertex <em>j</em>, you get <em>d</em><sub><em>ij</em></sub> &lt; <em>n</em>. Otherwise, you get <em>d</em><sub><em>ij</em></sub> = ∞.

<a id="b30"></a>

There is another, similar way to compute the transitive closure of <em>G</em> in Θ(<em>n</em><sup>3</sup>) time, which can save time and space in practice. This method substitutes the logical operations ∨ (logical OR) and ∧ (logical AND) for the arithmetic operations min and + in the Floyd-Warshall algorithm. For <em>i</em>, <em>j</em>, <em>k</em> = 1, 2, … , <em>n</em>, define t<sub>ij</sub><sup>(k)</sup> to be 1 if there exists a path in graph <em>G</em> from vertex <em>i</em> to vertex <em>j</em> with all intermediate vertices in the set {1, 2, … , <em>k</em>}, and 0 otherwise. To construct the transitive closure <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>), put edge (<em>i</em>, <em>j</em>) into <em>E</em><sup>\*</sup> if and only if t<sub>ij</sub><sup>(n)</sup> = 1. A recursive definition of t<sub>ij</sub><sup>(k)</sup>, analogous to recurrence (23.6), is

<a id="b31"></a>

![23.5 · Directed graph for transitive closure](../../assets/art4/graph-120-en.svg)$T^{(0)}=\begin{bmatrix}1&0&0&0\\0&1&1&1\\0&1&1&0\\1&0&1&1\end{bmatrix}$$T^{(1)}=\begin{bmatrix}1&0&0&0\\0&1&1&1\\0&1&1&0\\1&0&1&1\end{bmatrix}$$T^{(2)}=\begin{bmatrix}1&0&0&0\\0&1&1&1\\0&1&1&1\\1&0&1&1\end{bmatrix}$$T^{(3)}=\begin{bmatrix}1&0&0&0\\0&1&1&1\\0&1&1&1\\1&1&1&1\end{bmatrix}$$T^{(4)}=\begin{bmatrix}1&0&0&0\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{bmatrix}$

<a id="b32"></a>

<strong>[Figure 23.5](clrs-23-2.md#b31)</strong> A directed graph and the matrices <em>T</em><sup>(<em>k</em>)</sup> computed by the transitive-closure algorithm.

<a id="b33"></a>

$$
t_{ij}^{(0)}=\begin{cases}0&\text{if }i\ne j\text{ and }(i,j)\notin E,\\1&\text{if }i=j\text{ or }(i,j)\in E,\end{cases}
$$

<a id="b34"></a>

$$
\text{and for }k\ge 1,
$$

<a id="b35"></a>

<math displaystyle="true"><msubsup><mi>t</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>t</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">∨</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>t</mi><mrow><mi>i</mi><mi>k</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">∧</mo><msubsup><mi>t</mi><mrow><mi>k</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(23.9)

<a id="b36"></a>

As in the Floyd-Warshall algorithm, the TRANSITIVE-CLOSURE procedure computes the matrices T<sup>(k)</sup> = (t<sub>ij</sub><sup>(k)</sup>) in order of increasing <em>k</em>.

<a id="b37"></a>

```
TRANSITIVE-CLOSURE(G, n)
 1  let T^{(0)} = (t_{ij}^{(0)}) be a new n × n matrix
 2  for i = 1 to n
 3      for j = 1 to n
 4          if i == j or (i, j) ∈ G.E
 5              t_{ij}^{(0)} = 1
 6          else t_{ij}^{(0)} = 0
 7  for k = 1 to n
 8      let T^{(k)} = (t_{ij}^{(k)}) be a new n × n matrix
 9      for i = 1 to n
10          for j = 1 to n
11              t_{ij}^{(k)} = t_{ij}^{(k−1)} ∨ (t_{ik}^{(k−1)} ∧ t_{kj}^{(k−1)})
12  return T^{(n)}
```

<a id="b38"></a>

[Figure 23.5](clrs-23-2.md#b31) shows the matrices <em>T</em><sup>(<em>k</em>)</sup> computed by the TRANSITIVE-CLOSURE procedure on a sample graph. The TRANSITIVE-CLOSURE procedure, like the Floyd-Warshall algorithm, runs in Θ(<em>n</em><sup>3</sup>) time. On some computers, though, logical operations on single-bit values execute faster than arithmetic operations on integer words of data. Moreover, because the direct transitive-closure algorithm uses only boolean values rather than integer values, its space requirement is less than the Floyd-Warshall algorithm’s by a factor corresponding to the size of a word of computer storage.

<a id="b39"></a>

### Exercises

<a id="b40"></a>

<strong>23.2-1</strong> Run the Floyd-Warshall algorithm on the weighted, directed graph of [Figure 23.2](clrs-23-1.md#b46). Show the matrix <em>D</em><sup>(<em>k</em>)</sup> that results for each iteration of the outer loop.

<a id="b41"></a>

<strong>23.2-2</strong> Show how to compute the transitive closure using the technique of [Section 23.1](clrs-23-1.md).

[Solution](clrs-sup-3-s-23-2-2.md#b0) · [Manual](clrs-sup-2-s-23-2-2.md#b0)

<a id="b42"></a>

<strong>23.2-3</strong> Modify the FLOYD-WARSHALL procedure to compute the Π<sup>(<em>k</em>)</sup> matrices according to equations (23.7) and (23.8). Prove rigorously that for all <em>i</em> ∈ <em>V</em>, the predecessor subgraph <em>G</em><sub>π,<em>i</em></sub> is a shortest-paths tree with root <em>i</em>. (<em>Hint:</em> To show that <em>G</em><sub>π,<em>i</em></sub> is acyclic, first show that π<sub>ij</sub><sup>(k)</sup> = l implies d<sub>ij</sub><sup>(k)</sup> ≥ d<sub>il</sub><sup>(k)</sup> + w<sub>lj</sub>, according to the definition of π<sub>ij</sub><sup>(k)</sup>. Then adapt the proof of [Lemma 22.16](clrs-22-5.md#b35).)

<a id="b43"></a>

<strong>23.2-4</strong> As it appears on page 657, the Floyd-Warshall algorithm requires Θ(<em>n</em><sup>3</sup>) space, since it creates d<sub>ij</sub><sup>(k)</sup> for <em>i</em>, <em>j</em>, <em>k</em> = 1, 2, … , <em>n</em>. Show that the procedure FLOYD-WARSHALL′, which simply drops all the superscripts, is correct, and thus only Θ(<em>n</em><sup>2</sup>) space is required.

[Solution](clrs-sup-3-s-23-2-4.md#b0) · [Manual](clrs-sup-2-s-23-2-4.md#b0)

<a id="b44"></a>

```
FLOYD-WARSHALL′(W, n)
1  D = W
2  for k = 1 to n
3      for i = 1 to n
4          for j = 1 to n
5              d_{ij} = min {d_{ij}, d_{ik} + d_{kj}}
6  return D
```

<a id="b45"></a>

<strong>23.2-5</strong> Consider the following change to how equation (23.8) handles equality:

[Solution](clrs-sup-3-s-23-2-5.md#b0) · [Manual](clrs-sup-2-s-23-2-5.md#b0)

<a id="b46"></a>

$$
\pi_{ij}^{(k)}=\begin{cases}\pi_{kj}^{(k-1)}&\text{if }d_{ij}^{(k-1)}\ge d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ is an intermediate vertex}),\\\pi_{ij}^{(k-1)}&\text{if }d_{ij}^{(k-1)}<d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ is not an intermediate vertex}).\end{cases}
$$

<a id="b47"></a>

Is this alternative definition of the predecessor matrix Π correct?

<a id="b48"></a>

<strong>23.2-6</strong> Show how to use the output of the Floyd-Warshall algorithm to detect the presence of a negative-weight cycle.

[Solution](clrs-sup-3-s-23-2-6.md#b0) · [Manual](clrs-sup-2-s-23-2-6.md#b0)

<a id="b49"></a>

<strong>23.2-7</strong> Another way to reconstruct shortest paths in the Floyd-Warshall algorithm uses values ϕ<sub>ij</sub><sup>(k)</sup> for <em>i</em>,<em>j</em>,<em>k</em> = 1, 2, … , <em>n</em>, where ϕ<sub>ij</sub><sup>(k)</sup> is the highest-numbered intermediate vertex of a shortest path from <em>i</em> to <em>j</em> in which all intermediate vertices lie in the set {1, 2, … , <em>k</em>}. Give a recursive formulation for ϕ<sub>ij</sub><sup>(k)</sup>, modify the FLOYD-WARSHALL procedure to compute the ϕ<sub>ij</sub><sup>(k)</sup> values, and rewrite the PRINT-ALL-PAIRS-SHORTEST-PATH procedure to take the matrix Φ = (ϕ<sub>ij</sub><sup>(n)</sup>) as an input. How is the matrix Φ like the <em>s</em> table in the matrix-chain multiplication problem of [Section 14.2](clrs-14-2.md)?

<a id="b50"></a>

<strong>23.2-8</strong> Give an <em>O</em>(<em>VE</em>)-time algorithm for computing the transitive closure of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>). Assume that |<em>V</em>| = <em>O</em>(<em>E</em>) and that the graph is represented with adjacency lists.

[Solution](clrs-sup-3-s-23-2-8.md#b0) · [Manual](clrs-sup-2-s-23-2-8.md#b0)

<a id="b51"></a>

<strong>23.2-9</strong> Suppose that it takes <em>f</em>(|<em>V</em>|, |<em>E</em>|) time to compute the transitive closure of a directed acyclic graph, where <em>f</em> is a monotonically increasing function of both |<em>V</em>| and |<em>E</em>|. Show that the time to compute the transitive closure <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>) of a general directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is then <em>f</em>(|<em>V</em>|, |<em>E</em>|) + <em>O</em>(<em>V</em> + <em>E</em><sup>\*</sup>).

[Solution](clrs-sup-3-s-23-2-9.md#b0) · [Manual](clrs-sup-2-s-23-2-9.md#b0)
