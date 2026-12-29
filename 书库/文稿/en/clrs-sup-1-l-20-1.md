# Graph representation

Source pages 217–219 · [中文](../zh/clrs-sup-1-l-20-1.md) · [目录](../目录.md)

[Textbook](clrs-20-1.md#b0)

<a id="b0"></a>

Given graph G = (V, E). In pseudocode, represent vertex set by G.V and edge set by G.E.

<a id="b1"></a>

- G may be either directed or undirected.

<a id="b2"></a>

- Two common ways to represent graphs for algorithms:

<a id="b3"></a>

1\. Adjacency lists.

<a id="b4"></a>

2\. Adjacency matrix.

<a id="b5"></a>

When expressing the running time of an algorithm, it’s often in terms of both |V | and |E|. In asymptotic notation—and <em>only</em> in asymptotic notation—we’ll drop the cardinality. Example: O(V + E) really means O(|V | + |E|).

<a id="b6"></a>

> \[The introduction to Part VI talks more about this.\]

<a id="b7"></a>

### Adjacency lists

<a id="b8"></a>

Array <em>Adj</em> of |V | lists, one per vertex.

<a id="b9"></a>

Vertex u’s list has all vertices v such that (u, v) ∈ E. (Works for both directed and undirected graphs.)

<a id="b10"></a>

In pseudocode, denote the array as attribute G.Adj, so will see notation such as G.Adj\[u\].

<a id="b11"></a>

#### Example

<a id="b12"></a>

For an undirected graph:

<a id="b13"></a>

![Diagram from Graph representation](../../assets/supfig/c087.svg)

<a id="b14"></a>

If edges have <em>weights</em>, can put the weights in the lists.

<a id="b15"></a>

Weight: w: E → ℝ

<a id="b16"></a>

We’ll use weights later on for spanning trees and shortest paths.

<a id="b17"></a>

<strong><em>Space:</em></strong> Θ(V + E).

<a id="b18"></a>

<strong><em>Time:</em></strong> to list all vertices adjacent to u: Θ(degree(u)).

<a id="b19"></a>

<strong><em>Time:</em></strong> to determine whether (u, v) ∈ E: O(degree(u)).

<a id="b20"></a>

#### Example

<a id="b21"></a>

For a directed graph:

<a id="b22"></a>

![Diagram from Graph representation](../../assets/supfig/c088.svg)

<a id="b23"></a>

Same asymptotic space and time.

<a id="b24"></a>

### Adjacency matrix

<a id="b25"></a>

|V | × |V | matrix A = (a<sub>ij</sub>)

<a id="b26"></a>

$$
a_{ij}=\begin{cases}1&\text{if }(i,j)\in E,\\0&\text{otherwise}.\end{cases}
$$

<a id="b27"></a>

|   | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 0 | 1 |
| 2 | 1 | 0 | 1 | 1 | 1 |
| 3 | 0 | 1 | 0 | 1 | 0 |
| 4 | 0 | 1 | 1 | 0 | 1 |
| 5 | 1 | 1 | 0 | 1 | 0 |

<a id="b28"></a>

|   | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 0 |
| 2 | 0 | 0 | 0 | 1 |
| 3 | 1 | 1 | 0 | 0 |
| 4 | 0 | 0 | 1 | 1 |

<a id="b29"></a>

<strong><em>Space:</em></strong> Θ(V<sup>2</sup>).

<a id="b30"></a>

<strong><em>Time:</em></strong> to list all vertices adjacent to u: Θ(V).

<a id="b31"></a>

<strong><em>Time:</em></strong> to determine whether (u, v) ∈ E: Θ(1).

<a id="b32"></a>

Can store weights instead of bits for weighted graph.

<a id="b33"></a>

We’ll use both representations in these lecture notes.

<a id="b34"></a>

### Representing graph attributes

<a id="b35"></a>

Graph algorithms usually need to maintain attributes for vertices and/or edges. Use the usual dot-notation: denote attribute d of vertex v by v.d.

<a id="b36"></a>

Use the dot-notation for edges, too: denote attribute f of edge (u, v) by (u, v).f.

<a id="b37"></a>

#### Implementing graph attributes

<a id="b38"></a>

No one best way to implement. Depends on the programming language, the algorithm, and how the rest of the program interacts with the graph.

<a id="b39"></a>

If representing the graph with adjacency lists, can represent vertex attributes in additional arrays that parallel the <em>Adj</em> array, e.g., d\[1: |V |\], so that if vertices adjacent to u are in <em>Adj</em>\[u\], store u.d in array entry d\[u\].

<a id="b40"></a>

But can represent attributes in other ways. Example: represent vertex attributes as instance variables within a subclass of a `Vertex` class.
