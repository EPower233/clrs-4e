# 23.3 Johnson’s algorithm for sparse graphs

Source pages 858–864 · [中文](../zh/clrs-23-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-23-4.md#b0) · [Manual](clrs-sup-2-l-23-4.md#b0)

参校 · 中文第 3 版 · 25.3 用于稀疏图的Johnson算法 · 第 423 页

<a id="b0"></a>

Johnson’s algorithm finds shortest paths between all pairs in <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>) time. For sparse graphs, it is asymptotically faster than either repeated squaring of matrices or the Floyd-Warshall algorithm. The algorithm either returns a matrix of shortest-path weights for all pairs of vertices or reports that the input graph contains a negative-weight cycle. Johnson’s algorithm uses as subroutines both Dijkstra’s algorithm and the Bellman-Ford algorithm, which [Chapter 22](clrs-22.md) describes.

<a id="b1"></a>

Johnson’s algorithm uses the technique of <strong><em>reweighting</em></strong>, which works as follows. If all edge weights <em>w</em> in a graph <em>G</em> = (<em>V</em>, <em>E</em>) are nonnegative, Dijkstra’s algorithm can find shortest paths between all pairs of vertices by running it once from each vertex. With the Fibonacci-heap min-priority queue, the running time of this all-pairs algorithm is <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>). If <em>G</em> has negative-weight edges but no negative-weight cycles, first compute a new set of nonnegative edge weights so that Dijkstra’s algorithm applies. The new set of edge weights <em>ŵ</em> must satisfy two important properties:

<a id="b2"></a>

1\. For all pairs of vertices <em>u, v</em> ∈ <em>V</em>, a path <em>p</em> is a shortest path from <em>u</em> to <em>v</em> using weight function <em>w</em> if and only if <em>p</em> is also a shortest path from <em>u</em> to <em>v</em> using weight function <em>ŵ</em>.

<a id="b3"></a>

2\. For all edges (<em>u</em>, <em>v</em>), the new weight <em>ŵ</em>(<em>u</em>, <em>v</em>) is nonnegative.

<a id="b4"></a>

As we’ll see in a moment, preprocessing <em>G</em> to determine the new weight function <em>ŵ</em> takes <em>O</em>(<em>VE</em>) time.

<a id="b5"></a>

### Preserving shortest paths by reweighting

<a id="b6"></a>

The following lemma shows how to reweight the edges to satisfy the first property above. We use δ to denote shortest-path weights derived from weight function <em>w</em> and δ̂ to denote shortest-path weights derived from weight function <em>ŵ</em>.

<a id="b7"></a>

> <strong><em>Lemma 23.1 (Reweighting does not change shortest paths)</em></strong>

<a id="b8"></a>

Given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ, let <em>h</em> : <em>V</em> → ℝ be any function mapping vertices to real numbers. For each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, define

<a id="b9"></a>

$$
ŵ(u,\allowbreak  v) = w(u,\allowbreak  v) + h(u) - h(v).\tag{23.10}
$$

<a id="b10"></a>

Let <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 be any path from vertex <em>v</em><sub>0</sub> to vertex <em>v</em><sub><em>k</em></sub>. Then <em>p</em> is a shortest path from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub> with weight function <em>w</em> if and only if it is a shortest path with weight function <em>ŵ</em>. That is, <em>w</em>(<em>p</em>) = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>k</em></sub>) if and only if ŵ(p) = δ̂(v<sub>0</sub>, v<sub>k</sub>). Furthermore, <em>G</em> has a negative-weight cycle using weight function <em>w</em> if and only if <em>G</em> has a negative-weight cycle using weight function <em>ŵ</em>.

<a id="b11"></a>

<strong><em>Proof</em></strong> We start by showing that

<a id="b12"></a>

$$
ŵ(p) = w(p) + h(v_{0}) - h(v_{k}).\tag{23.11}
$$

<a id="b13"></a>

We have

<a id="b14"></a>

$$
\begin{aligned}\hat w(p)&=\sum_{i=1}^k\hat w(v_{i-1},v_i)\\&=\sum_{i=1}^k(w(v_{i-1},v_i)+h(v_{i-1})-h(v_i))\\&=\sum_{i=1}^k w(v_{i-1},v_i)+h(v_0)-h(v_k)\qquad\text{(because the sum telescopes)}\\&=w(p)+h(v_0)-h(v_k).\end{aligned}
$$

<a id="b15"></a>

Therefore, any path <em>p</em> from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub> has <em>ŵ</em>(<em>p</em>) = <em>w</em>(<em>p</em>) + <em>h</em>(<em>v</em><sub>0</sub>) − <em>h</em>(<em>v</em><sub><em>k</em></sub>). Because <em>h</em>(<em>v</em><sub>0</sub>) and <em>h</em>(<em>v</em><sub><em>k</em></sub>) do not depend on the path, if one path from <em>v</em><sub>0</sub> to <em>v</em><sub><em>k</em></sub> is shorter than another using weight function <em>w</em>, then it is also shorter using <em>ŵ</em>. Thus, <em>w</em>(<em>p</em>) = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>k</em></sub>) if and only if ŵ(p) = δ̂(v<sub>0</sub>, v<sub>k</sub>).

<a id="b16"></a>

Finally, we show that <em>G</em> has a negative-weight cycle using weight function <em>w</em> if and only if <em>G</em> has a negative-weight cycle using weight function <em>ŵ</em>. Consider any cycle <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>. By equation (23.11),

> 校注　英文原式右端最后一项印成了 +h(vₖ)。按式 (23.11) 及本页开头的路径权重公式，应为 −h(vₖ)，这样当 v₀ = vₖ 时两项才相消。本页已据此改排。

<a id="b17"></a>

$$
\begin{aligned}\widehat w(c)&=w(c)+h(v_0)-h(v_k)\\&=w(c),\end{aligned}
$$

<a id="b18"></a>

and thus <em>c</em> has negative weight using <em>w</em> if and only if it has negative weight using <em>ŵ</em>. ▪

<a id="b19"></a>

### Producing nonnegative weights by reweighting

<a id="b20"></a>

Our next goal is to ensure that the second property holds: <em>ŵ</em>(<em>u</em>, <em>v</em>) must be nonnegative for all edges (<em>u</em>, <em>v</em>) = <em>E</em>. Given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ, we’ll see how to make a new graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where <em>V</em>′ = <em>V</em> ∪ {<em>s</em>} for some new vertex <em>s</em> ∉ <em>V</em> and <em>E</em>′ = <em>E</em> ∪ {(<em>s</em>, <em>v</em>) : <em>v</em> = <em>V</em> }. To incorporate the new vertex <em>s</em>, extend the weight function <em>w</em> so that <em>w</em>(<em>s</em>, <em>v</em>) = 0 for all <em>v</em> ∈ <em>V</em>. Since no edges enter <em>s</em>, no shortest paths in <em>G</em>′, other than those with source <em>s</em>, contain <em>s</em>. Moreover, <em>G</em>′ has no negative-weight cycles if and only if <em>G</em> has no negative-weight cycles. [Figure 23.6](clrs-23-3.md#b24)(a) shows the graph <em>G</em>′ corresponding to the graph <em>G</em> of [Figure 23.1](clrs-23-1.md#b34).

<a id="b21"></a>

Now suppose that <em>G</em> and <em>G</em>′ have no negative-weight cycles. Define the function <em>h</em>(<em>v</em>) = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>′. By the triangle inequality ([Lemma 22.10](clrs-22-5.md#b3) on page 633), we have <em>h</em>(<em>v</em>) ≤ <em>h</em>(<em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>) for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>′. Thus, by defining reweighted edge weights <em>ŵ</em> according to equation (23.10), we have <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) + <em>h</em>(<em>u</em>) − <em>h</em>(<em>v</em>) ≥ 0, thereby satisfying the second property. [Figure 23.6](clrs-23-3.md#b24)(b) shows the graph <em>G</em>′ from [Figure 23.6](clrs-23-3.md#b24)(a) with reweighted edges.

<a id="b22"></a>

### Computing all-pairs shortest paths

<a id="b23"></a>

Johnson’s algorithm to compute all-pairs shortest paths uses the Bellman-Ford algorithm ([Section 22.1](clrs-22-1.md)) and Dijkstra’s algorithm ([Section 22.3](clrs-22-3.md)) as subroutines. The pseudocode appears in the procedure [JOHNSON](clrs-23-3.md#b26). It assumes implicitly that the edges are stored in adjacency lists. The algorithm returns the usual |<em>V</em>| × |<em>V</em>| matrix <em>D</em> = (<em>d</em><sub><em>ij</em></sub>), where <em>d</em><sub><em>ij</em></sub> = δ(<em>i</em>, <em>j</em>), or it reports that the input graph contains a negative-weight cycle. As is typical for an all-pairs shortest-paths algorithm, it assumes that the vertices are numbered from 1 to |<em>V</em>|.

<a id="b24"></a>

![Figure 23.6 Johnson’s all-pairs shortest-paths algorithm run on the graph of Figure 23.…](../../assets/credB1/fig-23-6.svg)

<a id="b25"></a>

<strong>[Figure 23.6](clrs-23-3.md#b24)</strong> Johnson’s all-pairs shortest-paths algorithm run on the graph of [Figure 23.1](clrs-23-1.md#b34). Vertex numbers appear outside the vertices. <strong>(a)</strong> The graph <em>G</em>′ with the original weight function <em>w</em>. The new vertex <em>s</em> is blue. Within each vertex <em>v</em> is <em>h</em>(<em>v</em>) = δ(<em>s</em>, <em>v</em>). <strong>(b)</strong> After reweighting each edge (<em>u</em>, <em>v</em>) with weight function <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) + <em>h</em>(<em>u</em>) − <em>h</em>(<em>v</em>). <strong>(c)–(g)</strong> The result of running Dijkstra’s algorithm on each vertex of <em>G</em> using weight function <em>ŵ</em>. In each part, the source vertex <em>u</em> is blue, and blue edges belong to the shortest-paths tree computed by the algorithm. Within each vertex <em>v</em> are the values δ̂(u, v) and δ(<em>u</em>, <em>v</em>), separated by a slash. The value <em>d</em><sub><em>uv</em></sub> = δ(<em>u</em>, <em>v</em>) is equal to δ̂(u, v) + h(v) − h(u).

<a id="b26"></a>

```
JOHNSON(G, w)
 1  compute G′, where G′.V = G.V ∪ {s}, G′.E = G.E ∪ {(s, v) : v ∈ G.V}, and w(s, v) = 0 for all v ∈ G.V
 2  if BELLMAN-FORD(G′, w, s) == FALSE
 3      print “the input graph contains a negative-weight cycle”
 4  else for each vertex v ∈ G′.V
 5          set h(v) to the value of δ(s, v) computed by the Bellman-Ford algorithm
 6      for each edge (u, v) ∈ G′.E
 7          ŵ(u, v) = w(u, v) + h(u) − h(v)
 8      let D = (d_{uv}) be a new n × n matrix
 9      for each vertex u ∈ G.V
10          run DIJKSTRA(G, ŵ, u) to compute δ̂(u, v) for all v ∈ G.V
11          for each vertex v ∈ G.V
12              d_{uv} = δ̂(u, v) + h(v) − h(u)
13  return D
```

<a id="b27"></a>

The JOHNSON procedure simply performs the actions specified earlier. Line 1 produces <em>G</em>′. Line 2 runs the Bellman-Ford algorithm on <em>G</em>′ with weight function <em>w</em> and source vertex <em>s</em>. If <em>G</em>′, and hence <em>G</em>, contains a negative-weight cycle, line 3 reports the problem. Lines 4–12 assume that <em>G</em>′ contains no negative-weight cycles. Lines 4–5 set <em>h</em>(<em>v</em>) to the shortest-path weight δ(<em>s</em>, <em>v</em>) computed by the Bellman-Ford algorithm for all <em>v</em> ∈ <em>V</em>′. Lines 6–7 compute the new weights <em>ŵ</em>. For each pair of vertices <em>u</em>, <em>v</em> ∈ <em>V</em>, the <strong>for</strong> loop of lines 9–12 computes the shortest-path weight δ̂(u, v) by calling Dijkstra’s algorithm once from each vertex in <em>V</em>. Line 12 stores in matrix entry <em>d</em><sub><em>uv</em></sub> the correct shortest-path weight δ(<em>u</em>, <em>v</em>), calculated using equation (23.11). Finally, line 13 returns the completed <em>D</em> matrix. [Figure 23.6](clrs-23-3.md#b24) depicts the execution of Johnson’s algorithm.

<a id="b28"></a>

If the min-priority queue in Dijkstra’s algorithm is implemented by a Fibonacci heap, Johnson’s algorithm runs in <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>) time. The simpler binary min-heap implementation yields a running time of <em>O</em>(<em>VE</em> lg <em>V</em>), which is still asymptotically faster than the Floyd-Warshall algorithm if the graph is sparse.

<a id="b29"></a>

### Exercises

<a id="b30"></a>

<strong>23.3-1</strong> Use Johnson’s algorithm to find the shortest paths between all pairs of vertices in the graph of [Figure 23.2](clrs-23-1.md#b46). Show the values of <em>h</em> and <em>ŵ</em> computed by the algorithm.

<a id="b31"></a>

<strong>23.3-2</strong> What is the purpose of adding the new vertex <em>s</em> to <em>V</em>, yielding <em>V</em>′?

[Solution](clrs-sup-3-s-23-3-2.md#b0) · [Manual](clrs-sup-2-s-23-3-2.md#b0)

<a id="b32"></a>

<strong>23.3-3</strong> Suppose that <em>w</em>(<em>u</em>, <em>v</em>) ≥ 0 for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>. What is the relationship between the weight functions <em>w</em> and <em>ŵ</em>?

[Solution](clrs-sup-3-s-23-3-3.md#b0) · [Manual](clrs-sup-2-s-23-3-3.md#b0)

<a id="b33"></a>

<strong>23.3-4</strong> Professor Greenstreet claims that there is a simpler way to reweight edges than the method used in Johnson’s algorithm. Letting <em>w</em><sup>\*</sup> = min {<em>w</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}, just define <em>ŵ</em>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) − <em>w</em><sup>\*</sup> for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>. What is wrong with the professor’s method of reweighting?

[Solution](clrs-sup-3-s-23-3-4.md#b0) · [Manual](clrs-sup-2-s-23-3-4.md#b0)

<a id="b34"></a>

<strong>23.3-5</strong> Show that if <em>G</em> contains a 0-weight cycle <em>c</em>, then <em>ŵ</em>(<em>u</em>, <em>v</em>) = 0 for every edge (<em>u</em>, <em>v</em>) in <em>c</em>.

[Solution](clrs-sup-3-s-23-3-5.md#b0) · [Manual](clrs-sup-2-s-23-3-5.md#b0)

<a id="b35"></a>

<strong>23.3-6</strong> Professor Michener claims that there is no need to create a new source vertex in line 1 of JOHNSON. He suggests using <em>G</em>′ = <em>G</em> instead and letting <em>s</em> be any vertex. Give an example of a weighted, directed graph <em>G</em> for which incorporating the professor’s idea into JOHNSON causes incorrect answers. Assume that ∞ − ∞ is undefined, and in particular, it is not 0. Then show that if <em>G</em> is strongly connected (every vertex is reachable from every other vertex), the results returned by JOHNSON with the professor’s modification are correct.

[Solution](clrs-sup-3-s-23-3-6.md#b0) · [Manual](clrs-sup-2-s-23-3-6.md#b0)
