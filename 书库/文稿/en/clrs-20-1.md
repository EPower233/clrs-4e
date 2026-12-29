# 20.1 Representations of graphs

Source pages 718–724 · [中文](../zh/clrs-20-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-20-1.md#b0) · [Manual](clrs-sup-2-l-20-1.md#b0)

参校 · 中文第 3 版 · 22.1 图的表示 · 第 355 页

<a id="b0"></a>

You can choose between two standard ways to represent a graph <em>G</em> = (<em>V, E</em>): as a collection of adjacency lists or as an adjacency matrix. Either way applies to both directed and undirected graphs. Because the adjacency-list representation provides a compact way to represent <strong><em>sparse</em></strong> graphs—those for which |<em>E</em>| is much less than |<em>V</em>|<sup>2</sup>—it is usually the method of choice. Most of the graph algorithms presented in this book assume that an input graph is represented in adjacency-list form. You might prefer an adjacency-matrix representation, however, when the graph is <strong><em>dense</em></strong>—|<em>E</em>| is close to |<em>V</em>|<sup>2</sup>—or when you need to be able to tell quickly whether there is an edge connecting two given vertices. For example, two of the all-pairs shortest-paths algorithms presented in [Chapter 23](clrs-23.md) assume that their input graphs are represented by adjacency matrices.

<a id="b1"></a>

![20.1 (a) · An undirected graph](../../assets/art4/graph-91-en.svg)(a)

<table><tbody><tr><th scope="row">1</th><td>→</td><td>2</td><td>→</td><td>5</td><td>∕</td><td colspan="4"></td></tr><tr><th scope="row">2</th><td>→</td><td>1</td><td>→</td><td>5</td><td>→</td><td>3</td><td>→</td><td>4</td><td>∕</td></tr><tr><th scope="row">3</th><td>→</td><td>2</td><td>→</td><td>4</td><td>∕</td><td colspan="4"></td></tr><tr><th scope="row">4</th><td>→</td><td>2</td><td>→</td><td>5</td><td>→</td><td>3</td><td>∕</td><td colspan="2"></td></tr><tr><th scope="row">5</th><td>→</td><td>4</td><td>→</td><td>1</td><td>→</td><td>2</td><td>∕</td><td colspan="2"></td></tr></tbody></table>

(b)

|   | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 0 | 1 |
| 2 | 1 | 0 | 1 | 1 | 1 |
| 3 | 0 | 1 | 0 | 1 | 0 |
| 4 | 0 | 1 | 1 | 0 | 1 |
| 5 | 1 | 1 | 0 | 1 | 0 |

(c)

<a id="b2"></a>

<strong>[Figure 20.1](clrs-20-1.md#b1)</strong> Two representations of an undirected graph. <strong>(a)</strong> An undirected graph <em>G</em> with 5 vertices and 7 edges. <strong>(b)</strong> An adjacency-list representation of <em>G</em>. <strong>(c)</strong> The adjacency-matrix representation of <em>G</em>.

<a id="b3"></a>

![20.2 (a) · A directed graph](../../assets/art4/graph-92-en.svg)(a)

<table><tbody><tr><th scope="row">1</th><td>→</td><td>2</td><td>→</td><td>4</td><td>∕</td></tr><tr><th scope="row">2</th><td>→</td><td>5</td><td>∕</td><td colspan="2"></td></tr><tr><th scope="row">3</th><td>→</td><td>6</td><td>→</td><td>5</td><td>∕</td></tr><tr><th scope="row">4</th><td>→</td><td>2</td><td>∕</td><td colspan="2"></td></tr><tr><th scope="row">5</th><td>→</td><td>4</td><td>∕</td><td colspan="2"></td></tr><tr><th scope="row">6</th><td>→</td><td>6</td><td>∕</td><td colspan="2"></td></tr></tbody></table>

(b)

|   | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 2 | 0 | 0 | 0 | 0 | 1 | 0 |
| 3 | 0 | 0 | 0 | 0 | 1 | 1 |
| 4 | 0 | 1 | 0 | 0 | 0 | 0 |
| 5 | 0 | 0 | 0 | 1 | 0 | 0 |
| 6 | 0 | 0 | 0 | 0 | 0 | 1 |

(c)

<a id="b4"></a>

<strong>[Figure 20.2](clrs-20-1.md#b3)</strong> Two representations of a directed graph. <strong>(a)</strong> A directed graph <em>G</em> with 6 vertices and 8 edges. <strong>(b)</strong> An adjacency-list representation of <em>G</em>. <strong>(c)</strong> The adjacency-matrix representation of <em>G</em>.

<a id="b5"></a>

The <strong><em>adjacency-list representation</em></strong> of a graph <em>G</em> = (<em>V</em>, <em>E</em>) consists of an array <em>Adj</em> of |<em>V</em>| lists, one for each vertex in <em>V</em>. For each <em>u</em> ∈ <em>V</em>, the adjacency list <em>Adj</em>\[<em>u</em>\] contains all the vertices <em>v</em> such that there is an edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. That is, <em>Adj</em>\[<em>u</em>\] consists of all the vertices adjacent to <em>u</em> in <em>G</em>. (Alternatively, it can contain pointers to these vertices.) Since the adjacency lists represent the edges of a graph, our pseudocode treats the array <em>Adj</em> as an attribute of the graph, just like the edge set <em>E</em>. In pseudocode, therefore, you will see notation such as <em>G</em>.<em>Adj</em>\[<em>u</em>\]. [Figure 20.1](clrs-20-1.md#b1)(b) is an adjacency-list representation of the undirected graph in [Figure 20.1](clrs-20-1.md#b1)(a). Similarly, [Figure 20.2](clrs-20-1.md#b3)(b) is an adjacency-list representation of the directed graph in [Figure 20.2](clrs-20-1.md#b3)(a).

<a id="b6"></a>

If <em>G</em> is a directed graph, the sum of the lengths of all the adjacency lists is |<em>E</em>|, since an edge of the form (<em>u</em>, <em>v</em>) is represented by having <em>v</em> appear in <em>Adj</em>\[<em>u</em>\]. If <em>G</em> is an undirected graph, the sum of the lengths of all the adjacency lists is 2 |<em>E</em>|, since if (<em>u</em>, <em>v</em>) is an undirected edge, then <em>u</em> appears in <em>v</em>’s adjacency list and vice versa. For both directed and undirected graphs, the adjacency-list representation has the desirable property that the amount of memory it requires is Θ(<em>V</em> + <em>E</em>). Finding each edge in the graph also takes Θ(<em>V</em> + <em>E</em>) time, rather than just Θ(<em>E</em>), since each of the |<em>V</em>| adjacency lists must be examined. Of course, if |<em>E</em>| = Ω(<em>V</em>)—such as in a connected, undirected graph or a strongly connected, directed graph—we can say that finding each edge takes Θ(<em>E</em>) time.

<a id="b7"></a>

Adjacency lists can also represent <strong><em>weighted graphs</em></strong>, that is, graphs for which each edge has an associated <strong><em>weight</em></strong> given by a <strong><em>weight function</em></strong> <em>w</em> : <em>E</em> → ℝ. For example, let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted graph with weight function <em>w</em>. Then you can simply store the weight <em>w</em>(<em>u</em>, <em>v</em>) of the edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> with vertex <em>v</em> in <em>u</em>’s adjacency list. The adjacency-list representation is quite robust in that you can modify it to support many other graph variants.

<a id="b8"></a>

A potential disadvantage of the adjacency-list representation is that it provides no quicker way to determine whether a given edge (<em>u</em>, <em>v</em>) is present in the graph than to search for <em>v</em> in the adjacency list <em>Adj</em>\[<em>u</em>\]. An adjacency-matrix representation of the graph remedies this disadvantage, but at the cost of using asymptotically more memory. (See [Exercise 20.1-8](clrs-20-1.md#b28) for suggestions of variations on adjacency lists that permit faster edge lookup.)

<a id="b9"></a>

The <strong><em>adjacency-matrix representation</em></strong> of a graph <em>G</em> = (<em>V</em>, <em>E</em>) assumes that the vertices are numbered 1, 2, … , |<em>V</em>| in some arbitrary manner. Then the adjacency-matrix representation of a graph <em>G</em> consists of a |<em>V</em>| × |<em>V</em>| matrix <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) such that

<a id="b10"></a>

$$
a_{ij}=\begin{cases}1&\text{if }(i,j)\in E\,,\\0&\text{otherwise}\,.\end{cases}
$$

<a id="b11"></a>

[Figures 20.1(c)](clrs-20-1.md#b1) and [20.2(c)](clrs-20-1.md#b3) are the adjacency matrices of the undirected and directed graphs in [Figures 20.1(a)](clrs-20-1.md#b1) and [20.2(a)](clrs-20-1.md#b3), respectively. The adjacency matrix of a graph requires Θ(<em>V</em><sup>2</sup>) memory, independent of the number of edges in the graph. Because finding each edge in the graph requires examining the entire adjacency matrix, doing so takes Θ(<em>V</em><sup>2</sup>) time.

<a id="b12"></a>

Observe the symmetry along the main diagonal of the adjacency matrix in [Figure 20.1](clrs-20-1.md#b1)(c). Since in an undirected graph, (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>) represent the same edge, the adjacency matrix A of an undirected graph is its own transpose: <em>A</em> = <em>A</em><sup>T</sup>. In some applications, it pays to store only the entries on and above the diagonal of the adjacency matrix, thereby cutting the memory needed to store the graph almost in half.

<a id="b13"></a>

Like the adjacency-list representation of a graph, an adjacency matrix can represent a weighted graph. For example, if <em>G</em> = (<em>V</em>, <em>E</em>) is a weighted graph with edge-weight function <em>w</em>, you can store the weight <em>w</em>(<em>u</em>, <em>v</em>) of the edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> as the entry in row <em>u</em> and column <em>v</em> of the adjacency matrix. If an edge does not exist, you can store a NIL value as its corresponding matrix entry, though for many problems it is convenient to use a value such as 0 or ∞.

<a id="b14"></a>

Although the adjacency-list representation is asymptotically at least as space-efficient as the adjacency-matrix representation, adjacency matrices are simpler, and so you might prefer them when graphs are reasonably small. Moreover, adjacency matrices carry a further advantage for unweighted graphs: they require only one bit per entry.

<a id="b15"></a>

### Representing attributes

<a id="b16"></a>

Most algorithms that operate on graphs need to maintain attributes for vertices and/or edges. We indicate these attributes using our usual notation, such as <em>v</em><em>.</em><em>d</em> for an attribute <em>d</em> of a vertex <em>v</em>. When we indicate edges as pairs of vertices, we use the same style of notation. For example, if edges have an attribute <em>f</em>, then we denote this attribute for edge (<em>u</em>, <em>v</em>) by (<em>u</em>, <em>v</em>).<em>f</em>. For the purpose of presenting and understanding algorithms, our attribute notation suffices.

<a id="b17"></a>

Implementing vertex and edge attributes in real programs can be another story entirely. There is no one best way to store and access vertex and edge attributes. For a given situation, your decision will likely depend on the programming language you are using, the algorithm you are implementing, and how the rest of your program uses the graph. If you represent a graph using adjacency lists, one design choice is to represent vertex attributes in additional arrays, such as an array <em>d</em>\[1 : |<em>V</em>|\] that parallels the <em>Adj</em> array. If the vertices adjacent to <em>u</em> belong to <em>Adj</em>\[<em>u</em>\], then the attribute <em>u</em><em>.</em><em>d</em> can actually be stored in the array entry <em>d</em>\[<em>u</em>\]. Many other ways of implementing attributes are possible. For example, in an object-oriented programming language, vertex attributes might be represented as instance variables within a subclass of a Vertex class.

<a id="b18"></a>

### Exercises

<a id="b19"></a>

<strong>20.1-1</strong> Given an adjacency-list representation of a directed graph, how long does it take to compute the out-degree of every vertex? How long does it take to compute the in-degrees?

[Solution](clrs-sup-3-s-20-1-1.md#b0) · [Manual](clrs-sup-2-s-20-1-1.md#b0)

<a id="b20"></a>

<strong>20.1-2</strong> Give an adjacency-list representation for a complete binary tree on 7 vertices. Give an equivalent adjacency-matrix representation. Assume that the edges are undirected and that the vertices are numbered from 1 to 7 as in a binary heap.

[Solution](clrs-sup-3-s-20-1-2.md#b0) · [Manual](clrs-sup-2-s-20-1-2.md#b0)

<a id="b21"></a>

<strong>20.1-3</strong> The <strong><em>transpose</em></strong> of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is the graph G<sup>T</sup> = (<em>V</em>, <em>E</em><sup>T</sup>), where <em>E</em><sup>T</sup> = {(<em>v</em>, <em>u</em>) ∈ <em>V</em> × <em>V</em> : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}. That is, <em>G</em><sup>T</sup> is <em>G</em> with all its edges reversed. Describe efficient algorithms for computing <em>G</em><sup>T</sup> from <em>G</em>, for both the adjacency-list and adjacency-matrix representations of <em>G</em>. Analyze the running times of your algorithms.

[Solution](clrs-sup-3-s-20-1-3.md#b0) · [Manual](clrs-sup-2-s-20-1-3.md#b0)

<a id="b22"></a>

<strong>20.1-4</strong> Given an adjacency-list representation of a multigraph <em>G</em> = (<em>V</em>, <em>E</em>), describe an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to compute the adjacency-list representation of the “equivalent” undirected graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where <em>E</em>′ consists of the edges in <em>E</em> with all multiple edges between two vertices replaced by a single edge and with all self-loops removed.

[Solution](clrs-sup-3-s-20-1-4.md#b0) · [Manual](clrs-sup-2-s-20-1-4.md#b0)

<a id="b23"></a>

<strong>20.1-5</strong> The <strong><em>square</em></strong> of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is the graph <em>G</em><sup>2</sup> = (<em>V</em>, <em>E</em><sup>2</sup>) such that (<em>u</em>, <em>v</em>) ∈ <em>E</em><sup>2</sup> if and only if <em>G</em> contains a path with at most two edges between <em>u</em> and <em>v</em>. Describe efficient algorithms for computing <em>G</em><sup>2</sup> from <em>G</em> for both the adjacency-list and adjacency-matrix representations of <em>G</em>. Analyze the running times of your algorithms.

[Solution](clrs-sup-3-s-20-1-5.md#b0) · [Manual](clrs-sup-2-s-20-1-5.md#b0)

<a id="b24"></a>

<strong>20.1-6</strong> Most graph algorithms that take an adjacency-matrix representation as input require Ω(<em>V</em><sup>2</sup>) time, but there are some exceptions. Show how to determine whether a directed graph <em>G</em> contains a <strong><em>universal sink</em></strong>—a vertex with in-degree |<em>V</em>| – 1 and out-degree 0—in <em>O</em>(<em>V</em>) time, given an adjacency matrix for <em>G</em>.

[Solution](clrs-sup-3-s-20-1-6.md#b0) · [Manual](clrs-sup-2-s-20-1-6.md#b0)

<a id="b25"></a>

<strong>20.1-7</strong> The <strong><em>incidence matrix</em></strong> of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with no self-loops is a |<em>V</em>| × |<em>E</em>| matrix <em>B</em> = (<em>b</em><sub><em>ij</em></sub>) such that

[Solution](clrs-sup-3-s-20-1-7.md#b0) · [Manual](clrs-sup-2-s-20-1-7.md#b0)

<a id="b26"></a>

$$
b_{ij}=\begin{cases}-1&\text{if edge }j\text{ leaves vertex }i\,,\\1&\text{if edge }j\text{ enters vertex }i\,,\\0&\text{otherwise}\,.\end{cases}
$$

<a id="b27"></a>

Describe what the entries of the matrix product <em>BB</em><sup>T</sup> represent, where <em>B</em><sup>T</sup> is the transpose of <em>B</em>.

<a id="b28"></a>

<strong>20.1-8</strong> Suppose that instead of a linked list, each array entry <em>Adj</em>\[<em>u</em>\] is a hash table containing the vertices <em>v</em> for which (<em>u</em>, <em>v</em>) ∈ <em>E</em>, with collisions resolved by chaining. Under the assumption of uniform independent hashing, if all edge lookups are equally likely, what is the expected time to determine whether an edge is in the graph? What disadvantages does this scheme have? Suggest an alternate data structure for each edge list that solves these problems. Does your alternative have disadvantages compared with the hash table?

[Solution](clrs-sup-3-s-20-1-8.md#b0) · [Manual](clrs-sup-2-s-20-1-8.md#b0)
