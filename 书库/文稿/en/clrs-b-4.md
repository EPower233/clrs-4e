# B.4 Graphs

Source pages 1497–1503 · [中文](../zh/clrs-b-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.4 图 · 第 699 页

<a id="b0"></a>

This section presents two kinds of graphs: directed and undirected. Certain definitions in the literature differ from those given here, but for the most part, the differences are slight. [Section 20.1](clrs-20-1.md) shows how to represent graphs in computer memory.

<a id="b1"></a>

A <strong><em>directed graph</em></strong> (or <strong><em>digraph</em></strong>) <em>G</em> is a pair (<em>V</em>, <em>E</em>), where <em>V</em> is a finite set and <em>E</em> is a binary relation on <em>V</em>. The set <em>V</em> is called the <strong><em>vertex set</em></strong> of <em>G</em>, and its elements are called <strong><em>vertices</em></strong> (singular: <strong><em>vertex</em></strong>). The set <em>E</em> is called the <strong><em>edge set</em></strong> of <em>G</em>, and its elements are called <strong><em>edges</em></strong>. [Figure B.2](clrs-b-4.md#b3)(a) is a pictorial representation of a directed graph on the vertex set {1, 2, 3, 4, 5, 6}. Vertices are represented by circles in the figure, and edges are represented by arrows. <strong><em>Self-loops</em></strong>—edges from a vertex to itself—are possible.

<a id="b2"></a>

In an <strong><em>undirected graph</em></strong> <em>G</em> = (<em>V</em>, <em>E</em>), the edge set <em>E</em> consists of <em>unordered</em> pairs of vertices, rather than ordered pairs. That is, an edge is a set {<em>u, v</em>}, where <em>u, v</em> ∈ <em>V</em> and <em>u</em> ≠ <em>v</em>. By convention, we use the notation (<em>u</em>, <em>v</em>) for an edge, rather than the set notation {<em>u, v</em>}, and we consider (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>) to be the same edge. In an undirected graph, self-loops are forbidden, so that every edge consists of two distinct vertices. [Figure B.2](clrs-b-4.md#b3)(b) shows an undirected graph on the vertex set {1, 2, 3, 4, 5, 6}.

<a id="b3"></a>

![Figure B.2 Directed and undirected graphs. (a) A directed graph G = (V, E), where V = {…](../../assets/clrs/i21406.jpg)

<a id="b4"></a>

<strong>[Figure B.2](clrs-b-4.md#b3)</strong> Directed and undirected graphs. <strong>(a)</strong> A directed graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = {1, 2, 3, 4, 5, 6} and <em>E</em> = {(1, 2), (2, 2), (2, 4), (2, 5), (4, 1), (4, 5), (5, 4), (6, 3)}. The edge (2, 2) is a self-loop. <strong>(b)</strong> An undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = {1, 2, 3, 4, 5, 6} and <em>E</em> = {(1, 2), (1, 5), (2, 5), (3, 6)}. The vertex 4 is isolated. <strong>(c)</strong> The subgraph of the graph in part (a) induced by the vertex set {1, 2, 3, 6}.

<a id="b5"></a>

Many definitions for directed and undirected graphs are the same, although certain terms have slightly different meanings in the two contexts. If (<em>u</em>, <em>v</em>) is an edge in a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), we say that (<em>u</em>, <em>v</em>) is <strong><em>incident from</em></strong> or <strong><em>leaves</em></strong> vertex <em>u</em> and is <strong><em>incident to</em></strong> or <strong><em>enters</em></strong> vertex <em>v</em>. For example, the edges leaving vertex 2 in [Figure B.2](clrs-b-4.md#b3)(a) are (2, 2), (2, 4), and (2, 5). The edges entering vertex 2 are (1, 2) and (2, 2). If (<em>u</em>, <em>v</em>) is an edge in an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), we say that (<em>u</em>, <em>v</em>) is <strong><em>incident on</em></strong> vertices <em>u</em> and <em>v</em>. In [Figure B.2](clrs-b-4.md#b3)(b), the edges incident on vertex 2 are (1, 2) and (2, 5).

<a id="b6"></a>

If (<em>u</em>, <em>v</em>) is an edge in a graph <em>G</em> = (<em>V</em>, <em>E</em>), we say that vertex <em>v</em> is <strong><em>adjacent</em></strong> to vertex <em>u</em>. When the graph is undirected, the adjacency relation is symmetric. When the graph is directed, the adjacency relation is not necessarily symmetric. If <em>v</em> is adjacent to <em>u</em> in a directed graph, we can write <em>u</em> → <em>v</em>. In parts (a) and (b) of [Figure B.2](clrs-b-4.md#b3), vertex 2 is adjacent to vertex 1, since the edge (1, 2) belongs to both graphs. Vertex 1 is <em>not</em> adjacent to vertex 2 in [Figure B.2](clrs-b-4.md#b3)(a), since the edge (2, 1) is absent.

<a id="b7"></a>

The <strong><em>degree</em></strong> of a vertex in an undirected graph is the number of edges incident on it. For example, vertex 2 in [Figure B.2](clrs-b-4.md#b3)(b) has degree 2. A vertex whose degree is 0, such as vertex 4 in [Figure B.2](clrs-b-4.md#b3)(b), is <strong><em>isolated</em></strong>. In a directed graph, the <strong><em>out-degree</em></strong> of a vertex is the number of edges leaving it, and the <strong><em>in-degree</em></strong> of a vertex is the number of edges entering it. The <strong><em>degree</em></strong> of a vertex in a directed graph is its in-degree plus its out-degree. Vertex 2 in [Figure B.2](clrs-b-4.md#b3)(a) has in-degree 2, out-degree 3, and degree 5.

<a id="b8"></a>

A <strong><em>path</em></strong> of <strong><em>length</em></strong> <em>k</em> from a vertex <em>u</em> to a vertex <em>u</em>′ in a graph <em>G</em> = (<em>V</em>, <em>E</em>) is a sequence 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>〉 of vertices such that <em>u</em> = <em>v</em><sub>0</sub>, <em>u</em>′ = <em>v</em><sub><em>k</em></sub>, and (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) ∈ <em>E</em> for <em>i</em> = 1, 2, … , <em>k</em>. The length of the path is the number of edges in the path, which is 1 less than the number of vertices in the path. The path <strong><em>contains</em></strong> the vertices <em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub> and the edges (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>). (There is always a 0-length path from <em>u</em> to <em>u</em>.) If there is a path <em>p</em> from <em>u</em> to <em>u</em>′, we say that <em>u</em>′ is <strong><em>reachable</em></strong> from <em>u</em> via <em>p</em>, which we can write as $u\overset{p}{\rightsquigarrow}u'$. A path is <strong><em>simple</em></strong>[<sup>4</sup>](clrs-b-notes.md#b5) if all vertices in the path are distinct. In [Figure B.2](clrs-b-4.md#b3)(a), the path 〈1, 2, 5, 4〉 is a simple path of length 3. The path 〈2, 5, 4, 5〉 is not simple. A <strong><em>subpath</em></strong> of path <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 is a contiguous subsequence of its vertices. That is, for any 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>k</em>, the subsequence of vertices 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 is a subpath of <em>p</em>.

<a id="b9"></a>

In a directed graph, a path 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 forms a <strong><em>cycle</em></strong> if <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub> and the path contains at least one edge. The cycle is <strong><em>simple</em></strong> if, in addition, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub> are distinct. A cycle consisting of <em>k</em> vertices has <strong><em>length</em></strong> <em>k</em>. A self-loop is a cycle of length 1. Two paths 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub>0</sub>〉 and 〈v′<sub>0</sub>, v′<sub>1</sub>, v′<sub>2</sub>, …, v′<sub>k−1</sub>, v′<sub>0</sub>〉 form the same cycle if there exists an integer <em>j</em> such that v′<sub>i</sub> = v<sub>(i+j) mod k</sub> for <em>i</em> = 0, 1, … , <em>k</em>−1. In [Figure B.2](clrs-b-4.md#b3)(a), the path 〈1,2,4,1〉 forms the same cycle as the paths 〈2, 4, 1, 2〉 and 〈4, 1, 2, 4〉. This cycle is simple, but the cycle 〈1, 2, 4, 5, 4, 1〉 is not. The cycle 〈2, 2〉 formed by the edge (2, 2) is a self-loop. A directed graph with no self-loops is <strong><em>simple</em></strong>. In an undirected graph, a path 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, …, <em>v</em><sub><em>k</em></sub>〉 forms a <strong><em>cycle</em></strong> if <em>k</em> &gt; 0, <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>, and all edges on the path are distinct. The cycle is <strong><em>simple</em></strong> if <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub> are distinct. For example, in [Figure B.2](clrs-b-4.md#b3)(b), the path 〈1, 2, 5, 1〉 is a simple cycle. A graph with no simple cycles is <strong><em>acyclic</em></strong>.

<a id="b10"></a>

An undirected graph is <strong><em>connected</em></strong> if every vertex is reachable from all other vertices. The <strong><em>connected components</em></strong> of an undirected graph are the equivalence classes of vertices under the “is reachable from” relation. The graph shown in [Figure B.2](clrs-b-4.md#b3)(b) has three connected components: {1, 2, 5}, {3, 6}, and {4}. Every vertex in the connected component {1, 2, 5} is reachable from every other vertex in {1, 2, 5}. An undirected graph is connected if it has exactly one connected component. The edges of a connected component are those that are incident on only the vertices of the component. In other words, edge (<em>u</em>, <em>v</em>) is an edge of a connected component only if both <em>u</em> and <em>v</em> are vertices of the component.

<a id="b11"></a>

A directed graph is <strong><em>strongly connected</em></strong> if every two vertices are reachable from each other. The <strong><em>strongly connected components</em></strong> of a directed graph are the equivalence classes of vertices under the “are mutually reachable” relation. A directed graph is strongly connected if it has only one strongly connected component. The graph in [Figure B.2](clrs-b-4.md#b3)(a) has three strongly connected components: {1, 2, 4, 5}, {3}, and {6}. All pairs of vertices in {1, 2, 4, 5} are mutually reachable. The vertices {3, 6} do not form a strongly connected component, since vertex 6 cannot be reached from vertex 3.

<a id="b12"></a>

Two graphs <em>G</em> = (<em>V</em>, <em>E</em>) and <em>G</em>′ = (<em>V</em>′, <em>E</em>′) are <strong><em>isomorphic</em></strong> if there exists a bijection <em>f</em> : <em>V</em> → <em>V</em>′ such that (<em>u</em>, <em>v</em>) ∈ <em>E</em> if and only if (<em>f</em> (<em>u</em>), <em>f</em> (<em>v</em>)) ∈ <em>E</em>′. In other words, <em>G</em> and <em>G</em>′ are isomorphic if the vertices of <em>G</em> can be relabeled to be vertices of <em>G</em>′, maintaining the corresponding edges in <em>G</em> and <em>G</em>′. [Figure B.3](clrs-b-4.md#b17)(a) shows a pair of isomorphic graphs <em>G</em> and <em>G</em>′ with respective vertex sets <em>V</em> = {1, 2, 3, 4, 5, 6} and <em>V</em>′ = {<em>u, v, w, x, y, z</em>}. The mapping from <em>V</em> to <em>V</em>′ given by <em>f</em> (1) = <em>u, f</em> (2) = <em>v, f</em> (3) = <em>w, f</em> (4) = <em>x, f</em> (5) = <em>y, f</em> (6) = <em>z</em> provides the required bijective function. The graphs in [Figure B.3](clrs-b-4.md#b17)(b) are not isomorphic. Although both graphs have 5 vertices and 7 edges, the top graph has a vertex of degree 4 and the bottom graph does not.

<a id="b13"></a>

We say that a graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′) is a <strong><em>subgraph</em></strong> of <em>G</em> = (<em>V</em>, <em>E</em>) if <em>V</em>′ ⊆ <em>V</em> and <em>E</em>′ ⊆ <em>E</em>. Given a set <em>V</em>′ ⊆ <em>V</em>, the subgraph of <em>G</em> <strong><em>induced</em></strong> by <em>V</em>′ is the graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where

<a id="b14"></a>

<em>E</em>′ = {(<em>u</em>, <em>v</em>) ∈ <em>E</em> : <em>u, v</em> ∈ <em>V</em>′}.

<a id="b15"></a>

The subgraph induced by the vertex set {1, 2, 3, 6} in [Figure B.2](clrs-b-4.md#b3)(a) appears in [Figure B.2](clrs-b-4.md#b3)(c) and has the edge set {(1, 2), (2, 2), (6, 3)}.

<a id="b16"></a>

Given an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), the <strong><em>directed version</em></strong> of <em>G</em> is the directed graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ if and only if (<em>u</em>, <em>v</em>) ∈ <em>E</em>. That is, each undirected edge (<em>u</em>, <em>v</em>) in <em>G</em> turns into two directed edges, (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>), in the directed version. Given a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), the <strong><em>undirected version</em></strong> of <em>G</em> is the undirected graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ if and only if <em>u</em> ≠ <em>v</em> and <em>E</em> contains at least one of the edges (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>). That is, the undirected version contains the edges of <em>G</em> “with their directions removed” and with self-loops eliminated. (Since (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>) are the same edge in an undirected graph, the undirected version of a directed graph contains it only once, even if the directed graph contains both edges (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>).) In a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), a <strong><em>neighbor</em></strong> of a vertex <em>u</em> is any vertex that is adjacent to <em>u</em> in the undirected version of <em>G</em>. That is, <em>v</em> is a neighbor of <em>u</em> if <em>u</em> ≠ <em>v</em> and either (<em>u</em>, <em>v</em>) ∈ <em>E</em> or (<em>v</em>, <em>u</em>) ∈ <em>E</em>. In an undirected graph, <em>u</em> and <em>v</em> are neighbors if they are adjacent.

<a id="b17"></a>

![Figure B.3 (a) A pair of isomorphic graphs. The vertices of the top graph are mapped to…](../../assets/clrs/i21433.jpg)

<a id="b18"></a>

<strong>[Figure B.3](clrs-b-4.md#b17) (a)</strong> A pair of isomorphic graphs. The vertices of the top graph are mapped to the vertices of the bottom graph by <em>f</em> (1) = <em>u, f</em> (2) = <em>v, f</em> (3) = <em>w, f</em> (4) = <em>x, f</em> (5) = <em>y, f</em> (6) = <em>z</em>. <strong>(b)</strong> Two graphs that are not isomorphic. The top graph has a vertex of degree 4, and the bottom graph does not.

<a id="b19"></a>

Several kinds of graphs have special names. A <strong><em>complete graph</em></strong> is an undirected graph in which every pair of vertices is adjacent. An undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is <strong><em>bipartite</em></strong> if <em>V</em> can be partitioned into two sets <em>V</em><sub>1</sub> and <em>V</em><sub>2</sub> such that (<em>u</em>, <em>v</em>) ∈ <em>E</em> implies either <em>u</em> ∈ <em>V</em><sub>1</sub> and <em>v</em> ∈ <em>V</em><sub>2</sub> or <em>u</em> ∈ <em>V</em><sub>2</sub> and <em>v</em> ∈ <em>V</em><sub>1</sub>. That is, all edges go between the two sets <em>V</em><sub>1</sub> and <em>V</em><sub>2</sub>. An acyclic, undirected graph is a <strong><em>forest</em></strong>, and a connected, acyclic, undirected graph is a <strong><em>(free) tree</em></strong> (see [Section B.5](clrs-b-5.md)). We often take the first letters of “directed acyclic graph” and call such a graph a <strong><em>dag</em></strong>.

<a id="b20"></a>

There are two variants of graphs that you may occasionally encounter. A <strong><em>multigraph</em></strong> is like an undirected graph, but it can have both multiple edges between vertices (such as two distinct edges (<em>u</em>, <em>v</em>) and (<em>u</em>, <em>v</em>)) and self-loops. A <strong><em>hypergraph</em></strong> is like an undirected graph, but each <strong><em>hyperedge</em></strong>, rather than connecting two vertices, connects an arbitrary subset of vertices. Many algorithms written for ordinary directed and undirected graphs can be adapted to run on these graphlike structures.

<a id="b21"></a>

The <strong><em>contraction</em></strong> of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) by an edge <em>e</em> = (<em>u</em>, <em>v</em>) is a graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where <em>V</em>′ = <em>V</em> − {<em>u, v</em>} ∪ {<em>x</em>} and <em>x</em> is a new vertex. The set of edges <em>E</em>′ is formed from <em>E</em> by deleting the edge (<em>u</em>, <em>v</em>) and, for each vertex <em>w</em> adjacent to <em>u</em> or <em>v</em>, deleting whichever of (<em>u</em>, <em>w</em>) and (<em>v</em>, <em>w</em>) belongs to <em>E</em> and adding the new edge (<em>x</em>, <em>w</em>). In effect, <em>u</em> and <em>v</em> are “contracted” into a single vertex.

<a id="b22"></a>

### Exercises

<a id="b23"></a>

<strong>B.4-1</strong> Attendees of a faculty party shake hands to greet each other, with every pair of professors shaking hands one time. Each professor remembers the number of times he or she shook hands. At the end of the party, the department head asks the professors for their totals and adds them all up. Show that the result is even by proving the <strong><em>handshaking lemma</em></strong>: if <em>G</em> = (<em>V</em>, <em>E</em>) is an undirected graph, then

<a id="b24"></a>

$$
\sum_{v\in V}\operatorname{degree}(v)=2\,|E|.
$$

<a id="b25"></a>

<strong>B.4-2</strong> Show that if a directed or undirected graph contains a path between two vertices <em>u</em> and <em>v</em>, then it contains a simple path between <em>u</em> and <em>v</em>. Show that if a directed graph contains a cycle, then it contains a simple cycle.

<a id="b26"></a>

<strong>B.4-3</strong> Show that any connected, undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) satisfies |<em>E</em>| ≥ |<em>V</em> | − 1.

<a id="b27"></a>

<strong>B.4-4</strong> Verify that in an undirected graph, the “is reachable from” relation is an equivalence relation on the vertices of the graph. Which of the three properties of an equivalence relation hold in general for the “is reachable from” relation on the vertices of a directed graph?

<a id="b28"></a>

<strong>B.4-5</strong> What is the undirected version of the directed graph in [Figure B.2](clrs-b-4.md#b3)(a)? What is the directed version of the undirected graph in [Figure B.2](clrs-b-4.md#b3)(b)?

<a id="b29"></a>

<strong>B.4-6</strong> Show how a bipartite graph can represent a hypergraph by letting incidence in the hypergraph correspond to adjacency in the bipartite graph. (<em>Hint:</em> Let one set of vertices in the bipartite graph correspond to vertices of the hypergraph, and let the other set of vertices of the bipartite graph correspond to hyperedges.)
