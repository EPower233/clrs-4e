# Problems

Source pages 778–783 · [中文](../zh/clrs-21-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>21-1 Second-best minimum spanning tree</em></strong>

[Solution](clrs-sup-3-s-21-1.md#b0) · [Manual](clrs-sup-2-s-21-1.md#b0)

<a id="b1"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected, connected graph whose weight function is <em>w</em> : <em>E</em> → ℝ, and suppose that |<em>E</em>| ≥ |<em>V</em>| and all edge weights are distinct.

<a id="b2"></a>

We define a second-best minimum spanning tree as follows. Let 𝒯 be the set of all spanning trees of <em>G</em>, and let <em>T</em> be a minimum spanning tree of <em>G</em>. Then a <strong><em>second-best minimum spanning tree</em></strong> is a spanning tree <em>T</em>′ such that <em>w</em>(<em>T</em>′) = min {<em>w</em>(<em>T</em>″) : <em>T</em>″ ∈ 𝒯 − {<em>T</em>}}.

<a id="b3"></a>

<strong><em>a.</em></strong> Show that the minimum spanning tree is unique, but that the second-best minimum spanning tree need not be unique.

<a id="b4"></a>

<strong><em>b.</em></strong> Let <em>T</em> be the minimum spanning tree of <em>G</em>. Prove that <em>G</em> contains some edge (<em>u</em>, <em>v</em>) ∈ <em>T</em> and some edge (<em>x</em>, <em>y</em>) ∉ <em>T</em> such that (<em>T</em> – {(<em>u</em>, <em>v</em>)}) ∪ {(<em>x</em>, <em>y</em>)} is a second-best minimum spanning tree of <em>G</em>.

<a id="b5"></a>

<strong><em>c.</em></strong> Now let <em>T</em> be any spanning tree of <em>G</em> and, for any two vertices <em>u</em>, <em>v</em> ∈ <em>V</em>, let <em>max</em>\[<em>u</em>, <em>v</em>\] denote an edge of maximum weight on the unique simple path between <em>u</em> and <em>v</em> in <em>T</em>. Describe an <em>O</em>(<em>V</em><sup>2</sup>)-time algorithm that, given <em>T</em>, computes <em>max</em>\[<em>u</em>, <em>v</em>\] for all <em>u, v</em> ∈ <em>V</em>.

<a id="b6"></a>

<strong><em>d.</em></strong> Give an efficient algorithm to compute the second-best minimum spanning tree of <em>G</em>.

<a id="b7"></a>

<strong><em>21-2 Minimum spanning tree in sparse graphs</em></strong>

<a id="b8"></a>

For a very sparse connected graph <em>G</em> = (<em>V</em>, <em>E</em>), it is possible to further improve upon the <em>O</em>(<em>E</em> + <em>V</em> lg <em>V</em>) running time of Prim’s algorithm with a Fibonacci heap by preprocessing <em>G</em> to decrease the number of vertices before running Prim’s algorithm. In particular, for each vertex <em>u</em>, choose the minimum-weight edge (<em>u</em>, <em>v</em>) incident on <em>u</em>, and put (<em>u</em>, <em>v</em>) into the minimum spanning tree under construction. Then, contract all chosen edges (see [Section B.4](clrs-b-4.md)). Rather than contracting these edges one at a time, first identify sets of vertices that are united into the same new vertex. Then create the graph that would have resulted from contracting these edges one at a time, but do so by “renaming” edges according to the sets into which their endpoints were placed. Several edges from the original graph might be renamed the same as each other. In such a case, only one edge results, and its weight is the minimum of the weights of the corresponding original edges.

<a id="b9"></a>

Initially, set the minimum spanning tree <em>T</em> being constructed to be empty, and for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, initialize the two attributes (<em>u</em>, <em>v</em>).<em>orig</em> = (<em>u</em>, <em>v</em>) and (<em>u</em>, <em>v</em>).<em>c</em> = <em>w</em>(<em>u</em>, <em>v</em>). Use the <em>orig</em> attribute to reference the edge from the initial graph that is associated with an edge in the contracted graph. The <em>c</em> attribute holds the weight of an edge, and as edges are contracted, it is updated according to the above scheme for choosing edge weights. The procedure [MST-REDUCE](clrs-21-problems.md#b16) takes inputs <em>G</em> and <em>T</em>, and it returns a contracted graph <em>G</em>′ with updated attributes <em>orig</em>′ and <em>c</em>′. The procedure also accumulates edges of <em>G</em> into the minimum spanning tree <em>T</em>.

<a id="b10"></a>

<strong><em>a.</em></strong> Let <em>T</em> be the set of edges returned by MST-REDUCE, and let <em>A</em> be the minimum spanning tree of the graph <em>G</em>′ formed by the call MST-PRIM(<em>G</em>′, <em>c</em>′, <em>r</em>), where <em>c</em>′ is the weight attribute on the edges of <em>G</em>′.<em>E</em> and <em>r</em> is any vertex in <em>G</em>′:<em>V</em>. Prove that <em>T</em> ∪ {(<em>x</em>, <em>y</em>).<em>orig</em>′ : (<em>x</em>, <em>y</em>) ∈ <em>A</em>} is a minimum spanning tree of <em>G</em>.

<a id="b11"></a>

<strong><em>b.</em></strong> Argue that |<em>G</em>′.<em>V</em>| ≤ |<em>V</em>| /2.

<a id="b12"></a>

<strong><em>c.</em></strong> Show how to implement MST-REDUCE so that it runs in <em>O</em>(<em>E</em>) time. (<em>Hint:</em> Use simple data structures.)

<a id="b13"></a>

<strong><em>d.</em></strong> Suppose that you run <em>k</em> phases of MST-REDUCE, using the output <em>G</em>′ produced by one phase as the input <em>G</em> to the next phase and accumulating edges in <em>T</em>. Argue that the overall running time of the <em>k</em> phases is <em>O</em>(<em>kE</em>).

<a id="b14"></a>

<strong><em>e.</em></strong> Suppose that after running <em>k</em> phases of MST-REDUCE, as in part (<em>d</em>), you run Prim’s algorithm by calling MST-PRIM(<em>G</em>′, <em>c</em>′, <em>r</em>), where <em>G</em>′, with weight attribute <em>c</em>′, is returned by the last phase and <em>r</em> is any vertex in <em>G</em>′.<em>V</em>. Show how to pick <em>k</em> so that the overall running time is <em>O</em>(<em>E</em> lg lg <em>V</em>). Argue that your choice of <em>k</em> minimizes the overall asymptotic running time.

<a id="b15"></a>

<strong><em>f.</em></strong> For what values of |<em>E</em>| (in terms of |<em>V</em>|) does Prim’s algorithm with preprocessing asymptotically beat Prim’s algorithm without preprocessing?

<a id="b16"></a>

```
MST-REDUCE(G, T)
 1  for each vertex v ∈ G.V
 2      v.mark = FALSE
 3      MAKE-SET(v)
 4  for each vertex u ∈ G.V
 5      if u.mark == FALSE
 6          choose v ∈ G.Adj[u] such that (u, v).c is minimized
 7          UNION(u, v)
 8          T = T ∪ {(u, v).orig}
 9          u.mark = TRUE
10          v.mark = TRUE
11  G′.V = {FIND-SET(v) : v ∈ G.V}
12  G′.E = Ø
13  for each edge (x, y) ∈ G.E
14      u = FIND-SET(x)
15      v = FIND-SET(y)
16      if u ≠ v
17          if (u, v) ∉ G′.E
18              G′.E = G′.E ∪ {(u, v)}
19              (u, v).orig′ = (x, y).orig
20              (u, v).c′ = (x, y).c
21          elseif (x, y).c < (u, v).c′
22              (u, v).orig′ = (x, y).orig
23              (u, v).c′ = (x, y).c
24  construct adjacency lists G′.Adj for G′
25  return G′ and T
```

<a id="b17"></a>

<strong><em>21-3 Alternative minimum-spanning-tree algorithms</em></strong>

[Solution](clrs-sup-3-s-21-3.md#b0) · [Manual](clrs-sup-2-s-21-3.md#b0)

<a id="b18"></a>

Consider the three algorithms [MAYBE-MST-A](clrs-21-problems.md#b21), [MAYBE-MST-B](clrs-21-problems.md#b22), and [MAYBE-MST-C](clrs-21-problems.md#b23). Each one takes a connected graph and a weight function as input and returns a set of edges <em>T</em>. For each algorithm, either prove that <em>T</em> is a minimum spanning tree or prove that <em>T</em> is not necessarily a minimum spanning tree. Also describe the most efficient implementation of each algorithm, regardless of whether it computes a minimum spanning tree.

<a id="b19"></a>

<strong><em>21-4 Bottleneck spanning tree</em></strong>

<a id="b20"></a>

A <strong><em>bottleneck spanning tree</em></strong> <em>T</em> of an undirected graph <em>G</em> is a spanning tree of <em>G</em> whose largest edge weight is minimum over all spanning trees of <em>G</em>. The value of the bottleneck spanning tree is the weight of the maximum-weight edge in <em>T</em>.

<a id="b21"></a>

```
MAYBE-MST-A(G, w)
1  sort the edges into monotonically decreasing order of edge weights w
2  T = E
3  for each edge e, taken in monotonically decreasing order by weight
4      if T – {e} is a connected graph
5          T = T – {e}
6  return T
```

<a id="b22"></a>

```
MAYBE-MST-B(G, w)
1  T = Ø
2  for each edge e, taken in arbitrary order
3      if T ∪ {e} has no cycles
4          T = T ∪ {e}
5  return T
```

<a id="b23"></a>

```
MAYBE-MST-C(G, w)
1  T = Ø
2  for each edge e, taken in arbitrary order
3      T = T ∪ {e}
4      if T has a cycle c
5          let e′ be a maximum-weight edge on c
6          T = T – {e′}
7  return T
```

<a id="b24"></a>

<strong><em>a.</em></strong> Argue that a minimum spanning tree is a bottleneck spanning tree.

<a id="b25"></a>

Part (a) shows that finding a bottleneck spanning tree is no harder than finding a minimum spanning tree. In the remaining parts, you will show how to find a bottleneck spanning tree in linear time.

<a id="b26"></a>

<strong><em>b.</em></strong> Give a linear-time algorithm that, given a graph <em>G</em> and an integer <em>b</em>, determines whether the value of the bottleneck spanning tree is at most <em>b</em>.

<a id="b27"></a>

<strong><em>c.</em></strong> Use your algorithm for part (b) as a subroutine in a linear-time algorithm for the bottleneck-spanning-tree problem. (<em>Hint:</em> You might want to use a subroutine that contracts sets of edges, as in the MST-REDUCE procedure described in [Problem 21-2](clrs-21-problems.md#b7).)
