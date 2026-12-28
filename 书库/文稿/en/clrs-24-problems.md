# Problems

Source pages 902–908 · [中文](../zh/clrs-24-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>24-1 Escape problem</em></strong>

[答案](clrs-sup-3-s-24-1.md#b0) · [手册](clrs-sup-2-s-24-1.md#b0)

<a id="b1"></a>

An <em>n</em>×<em>n</em> <strong><em>grid</em></strong> is an undirected graph consisting of <em>n</em> rows and <em>n</em> columns of vertices, as shown in [Figure 24.9](clrs-24-problems.md#b3). We denote the vertex in the <em>i</em>th row and the <em>j</em> th column by (<em>i</em>, <em>j</em>). All vertices in a grid have exactly four neighbors, except for the boundary vertices, which are the points (<em>i</em>, <em>j</em>) for which <em>i</em> = 1, <em>i</em> = <em>n</em>, <em>j</em> = 1, or <em>j</em> = <em>n</em>.

<a id="b2"></a>

Given <em>m</em> ≤ <em>n</em><sup>2</sup> starting points (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>), …, (<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>) in the grid, the <strong><em>escape problem</em></strong> is to determine whether there are <em>m</em> vertex-disjoint paths from the starting points to any <em>m</em> different points on the boundary. For example, the grid in [Figure 24.9](clrs-24-problems.md#b3)(a) has an escape, but the grid in [Figure 24.9](clrs-24-problems.md#b3)(b) does not.

<a id="b3"></a>

![Figure 24.9 Grids for the escape problem. Starting points are blue, and other grid vert…](../../assets/clrs/i13580.jpg)

<a id="b4"></a>

<strong>[Figure 24.9](clrs-24-problems.md#b3)</strong> Grids for the escape problem. Starting points are blue, and other grid vertices are tan. <strong>(a)</strong> A grid with an escape, shown by blue paths. <strong>(b)</strong> A grid with no escape.

<a id="b5"></a>

<strong><em>a.</em></strong> Consider a flow network in which vertices, as well as edges, have capacities. That is, the total positive flow entering any given vertex is subject to a capacity constraint. Show how to reduce the problem of determining the maximum flow in a network with edge and vertex capacities to an ordinary maximum-flow problem on a flow network of comparable size.

<a id="b6"></a>

<strong><em>b.</em></strong> Describe an efficient algorithm to solve the escape problem, and analyze its running time.

<a id="b7"></a>

<strong><em>24-2 Minimum path cover</em></strong>

[答案](clrs-sup-3-s-24-2.md#b0) · [手册](clrs-sup-2-s-24-2.md#b0)

<a id="b8"></a>

A <strong><em>path cover</em></strong> of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is a set <em>P</em> of vertex-disjoint paths such that every vertex in <em>V</em> is included in exactly one path in <em>P</em>. Paths may start and end anywhere, and they may be of any length, including 0. A <strong><em>minimum path cover</em></strong> of <em>G</em> is a path cover containing the fewest possible paths.

<a id="b9"></a>

<strong><em>a.</em></strong> Give an efficient algorithm to find a minimum path cover of a directed acyclic graph <em>G</em> = (<em>V</em>, <em>E</em>). (<em>Hint:</em> Assuming that <em>V</em> = {1, 2, …, <em>n</em>}, construct a flow network based on the graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where

<a id="b10"></a>

<em>V</em>′ = {<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>n</em></sub>} ∪ {<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, …, <em>y</em><sub><em>n</em></sub>},<br><em>E</em>′ = {(<em>x</em><sub>0</sub>, <em>x</em><sub><em>i</em></sub>) : <em>i</em> ∈ <em>V</em> } ∪ {(<em>y</em><sub><em>i</em></sub>, <em>y</em><sub>0</sub>) : <em>i</em> ∈ <em>V</em> } ∪ {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>j</em></sub>) : (<em>i</em>, <em>j</em>) ∈ <em>E</em>},

<a id="b11"></a>

and run a maximum-flow algorithm.)

<a id="b12"></a>

<strong><em>b.</em></strong> Does your algorithm work for directed graphs that contain cycles? Explain.

<a id="b13"></a>

<strong><em>24-3 Hiring consulting experts</em></strong>

[答案](clrs-sup-3-s-24-3.md#b0) · [手册](clrs-sup-2-s-24-3.md#b0)

<a id="b14"></a>

Professor Fieri wants to open a consulting company for the food industry. He has identified <em>n</em> important food categories, which he represents by the set <em>C</em> = {<em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, …, <em>C</em><sub><em>n</em></sub>}. In each category <em>C</em><sub><em>k</em></sub>, he can hire an expert in that category for <em>e</em><sub><em>k</em></sub> &gt; 0 dollars. The consulting company has lined up a set <em>J</em> = {<em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, …, <em>J</em><sub><em>m</em></sub>} of potential jobs. In order to perform job <em>J</em><sub><em>i</em></sub>, the company needs to have hired experts in a subset <em>R</em><sub><em>i</em></sub> ⊆ <em>C</em> of categories. Each expert can work on multiple jobs simultaneously. If the company chooses to accept job <em>J</em><sub><em>i</em></sub>, it must have hired experts in all categories in <em>R</em><sub><em>i</em></sub>, and it takes in revenue of <em>p</em><sub><em>i</em></sub> &gt; 0 dollars.

<a id="b15"></a>

Professor Fieri’s job is to determine which categories to hire experts in and which jobs to accept in order to maximize the net revenue, which is the total income from jobs accepted minus the total cost of employing the experts.

<a id="b16"></a>

Consider the following flow network <em>G</em>. It contains a source vertex <em>s</em>, vertices <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, …, <em>C</em><sub><em>n</em></sub>, vertices <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, …, <em>J</em><sub><em>m</em></sub>, and a sink vertex <em>t</em>. For <em>k</em> = 1, 2 …, <em>n</em>, the flow network contains an edge (<em>s</em>, <em>C</em><sub><em>k</em></sub>) with capacity <em>c</em>(<em>s</em>, <em>C</em><sub><em>k</em></sub>) = <em>e</em><sub><em>k</em></sub>, and for <em>i</em> = 1, 2, …, <em>m</em>, the flow network contains an edge (<em>J</em><sub><em>i</em></sub>, <em>t</em>) with capacity <em>c</em>(<em>J</em><sub><em>i</em></sub>, <em>t</em>) = <em>p</em><sub><em>i</em></sub>. For <em>k</em> = 1, 2, …, <em>n</em> and <em>i</em> = 1, 2, …, <em>m</em>, if <em>C</em><sub><em>k</em></sub> ∈ <em>R</em><sub><em>i</em></sub>, then <em>G</em> contains an edge (<em>C</em><sub><em>k</em></sub>, <em>J</em><sub><em>i</em></sub>) with capacity <em>c</em>(<em>C</em><sub><em>k</em></sub>, <em>J</em><sub><em>i</em></sub>) = ∞.

<a id="b17"></a>

<strong><em>a.</em></strong> Show that if <em>J</em><sub><em>i</em></sub> ∈ <em>T</em> for a finite-capacity cut (<em>S</em>, <em>T</em>) of <em>G</em>, then <em>C</em><sub><em>k</em></sub> ∈ <em>T</em> for each <em>C</em><sub><em>k</em></sub> ∈ <em>R</em><sub><em>i</em></sub>.

<a id="b18"></a>

<strong><em>b.</em></strong> Show how to determine the maximum net revenue from the capacity of a minimum cut of <em>G</em> and the given <em>p</em><sub><em>i</em></sub> values.

<a id="b19"></a>

<strong><em>c.</em></strong> Give an efficient algorithm to determine which jobs to accept and which experts to hire. Analyze the running time of your algorithm in terms of <em>m</em>, <em>n</em>, and r = ∑<sub>i=1</sub><sup>m</sup> |R<sub>i</sub>|.

<a id="b20"></a>

<strong><em>24-4 Updating maximum flow</em></strong>

[答案](clrs-sup-3-s-24-4.md#b0) · [手册](clrs-sup-2-s-24-4.md#b0)

<a id="b21"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network with source <em>s</em>, sink <em>t</em>, and integer capacities. Suppose that you are given a maximum flow in <em>G</em>.

<a id="b22"></a>

<strong><em>a.</em></strong> Suppose that the capacity of a single edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> increases by 1. Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to update the maximum flow.

<a id="b23"></a>

<strong><em>b.</em></strong> Suppose that the capacity of a single edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> decreases by 1. Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to update the maximum flow.

<a id="b24"></a>

<strong><em>24-5 Maximum flow by scaling</em></strong>

[答案](clrs-sup-3-s-24-5.md#b0) · [手册](clrs-sup-2-s-24-5.md#b0)

<a id="b25"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network with source <em>s</em>, sink <em>t</em>, and an integer capacity <em>c</em>(<em>u</em>, <em>v</em>) on each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. Let <em>C</em> = max {<em>c</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}.

<a id="b26"></a>

<strong><em>a.</em></strong> Argue that a minimum cut of <em>G</em> has capacity at most <em>C</em> |<em>E</em>|.

<a id="b27"></a>

<strong><em>b.</em></strong> For a given number <em>K</em>, show how to find an augmenting path of capacity at least <em>K</em> in <em>O</em>(<em>E</em>) time, if such a path exists.

<a id="b28"></a>

The procedure [MAX-FLOW-BY-SCALING](clrs-24-problems.md#b32) modifies the basic FORD-FULKERSON-METHOD procedure to compute a maximum flow in <em>G</em>.

<a id="b29"></a>

<strong><em>c.</em></strong> Argue that MAX-FLOW-BY-SCALING returns a maximum flow.

<a id="b30"></a>

<strong><em>d.</em></strong> Show that the capacity of a minimum cut of the residual network <em>G</em><sub><em>f</em></sub> is less than 2<em>K</em> |<em>E</em>| each time line 4 executes.

<a id="b31"></a>

<strong><em>e.</em></strong> Argue that the inner <strong>while</strong> loop of lines 5–6 executes <em>O</em>(<em>E</em>) times for each value of <em>K</em>.

<a id="b32"></a>

```
MAX-FLOW-BY-SCALING (G, s, t)
1  C = max {c(u, v) : (u, v) ∈ E}
2  initialize flow f to 0
3  K = 2^{⌊lg C⌋}
4  while K ≥ 1
5      while there exists an augmenting path p of capacity at least K
6          augment flow f along p
7      K = K/2
8  return f
```

<a id="b33"></a>

<strong><em>f.</em></strong> Conclude that MAX-FLOW-BY-SCALING can be implemented so that it runs in <em>O</em>(<em>E</em><sup>2</sup> lg <em>C</em>) time.

<a id="b34"></a>

<strong><em>24-6 Widest augmenting path</em></strong>

[答案](clrs-sup-3-s-24-6.md#b0) · [手册](clrs-sup-2-s-24-6.md#b0)

<a id="b35"></a>

The Edmonds-Karp algorithm implements the Ford-Fulkerson algorithm by always choosing a shortest augmenting path in the residual network. Suppose instead that the Ford-Fulkerson algorithm chooses a <strong><em>widest augmenting path</em></strong>: an augmenting path with the greatest residual capacity. Assume that <em>G</em> = (<em>V</em>, <em>E</em>) is a flow network with source <em>s</em> and sink <em>t</em>, that all capacities are integer, and that the largest capacity is <em>C</em>. In this problem, you will show that choosing a widest augmenting path results in at most |<em>E</em>| ln |<em>f</em><sup>\*</sup>| augmentations to find a maximum flow <em>f</em><sup>\*</sup>.

<a id="b36"></a>

<strong><em>a.</em></strong> Show how to adjust Dijkstra’s algorithm to find the widest augmenting path in the residual network.

<a id="b37"></a>

<strong><em>b.</em></strong> Show that a maximum flow in <em>G</em> can be formed by successive flow augmentations along at most |<em>E</em>| paths from <em>s</em> to <em>t</em>.

<a id="b38"></a>

<strong><em>c.</em></strong> Given a flow <em>f</em>, argue that the residual network <em>G</em><sub><em>f</em></sub> has an augmenting path <em>p</em> with residual capacity <em>c</em><sub><em>f</em></sub> (<em>p</em>) ≥ (|<em>f</em><sup>\*</sup>| − |<em>f</em>|)/|<em>E</em>|.

<a id="b39"></a>

<strong><em>d.</em></strong> Assuming that each augmenting path is a widest augmenting path, let <em>f</em><sub><em>i</em></sub> be the flow after augmenting the flow by the <em>i</em>th augmenting path, where <em>f</em><sub>0</sub> has <em>f</em> (<em>u</em>, <em>v</em>) = 0 for all edges (<em>u</em>, <em>v</em>). Show that |<em>f</em><sup>\*</sup>| − |<em>f</em><sub><em>i</em></sub>| ≤ |<em>f</em><sup>\*</sup>| (1 − 1/|<em>E</em>|)<sup><em>i</em></sup>.

<a id="b40"></a>

<strong><em>e.</em></strong> Show that |<em>f</em><sup>\*</sup> | − |<em>f</em><sub><em>i</em></sub>| &lt; |<em>f</em><sup>\*</sup>| <em>e</em><sup>−<em>i</em>/|<em>E</em>|</sup>.

<a id="b41"></a>

<strong><em>f.</em></strong> Conclude that after the flow is augmented at most |<em>E</em>| ln |<em>f</em><sup>\*</sup>| times, the flow is a maximum flow.

<a id="b42"></a>

<strong><em>24-7 Global minimum cut</em></strong>

<a id="b43"></a>

A <strong><em>global cut</em></strong> in an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a partition (see page 1156) of <em>V</em> into two nonempty sets <em>V</em><sub>1</sub> and <em>V</em><sub>2</sub>. This definition is like the definition of cut that we have used in this chapter, except that we no longer have distinguished vertices <em>s</em> and <em>t</em>. Any edge (<em>u</em>, <em>v</em>) with <em>u</em> ∈ <em>V</em><sub>1</sub> and <em>v</em> ∈ <em>V</em><sub>2</sub> is said to <strong><em>cross</em></strong> the cut.

<a id="b44"></a>

We can extend this definition of a cut to a multigraph <em>G</em> = (<em>V</em>, <em>E</em>) (see page 1167), and we denote by <em>c</em>(<em>u</em>, <em>v</em>) the number of edges in the multigraph with endpoints <em>u</em> and <em>v</em>. A global cut in a multigraph is still a partition of the vertices, and the value of a global cut (<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) is c(V<sub>1</sub>, V<sub>2</sub>) = ∑<sub>u∈V<sub>1</sub>,v∈V<sub>2</sub></sub> c(u, v). A solution to the <strong><em>global-minimum-cut problem</em></strong> is a cut (<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) such that <em>c</em>(<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) is minimum. Let <em>μ</em>(<em>G</em>) denote the value of a global minimum cut in a graph or multigraph <em>G</em>.

<a id="b45"></a>

<strong><em>a.</em></strong> Show how to find a global minimum cut of a graph <em>G</em> = (<em>V</em>, <em>E</em>) by solving $\binom{|V|}{2}$ maximum-flow problems, each with a different pair of vertices as the source and sink, and taking the mininum value of the cuts found.

<a id="b46"></a>

<strong><em>b.</em></strong> Give an algorithm to find a global minimum cut by solving only Θ(<em>V</em>) maximum-flow problems. What is the running time of your algorithm?

<a id="b47"></a>

The remainder of this problem develops an algorithm for the global-minimum-cut problem that does not use any maximum-flow computations. It uses the notion of an edge contraction, defined on page 1168, with one crucial difference. The algorithm maintains a multigraph, so that upon contracting an edge (<em>u</em>, <em>v</em>), it creates a new vertex <em>x</em>, and for any other vertex <em>y</em> ∈ <em>V</em>, the number of edges between <em>x</em> and <em>y</em> is <em>c</em>(<em>u</em>, <em>y</em>) + <em>c</em>(<em>v</em>, <em>y</em>). The algorithm does not maintain self-loops, and so it sets <em>c</em>(<em>x</em>, <em>x</em>) to 0. Denote by <em>G</em>/(<em>u</em>, <em>v</em>) the multigraph that results from contracting edge (<em>u</em>, <em>v</em>) in multigraph <em>G</em>.

<a id="b48"></a>

Consider what can happen to the minimum cut when an edge is contracted. Assume that, at all points, the minimum cut in a multigraph <em>G</em> is unique. We’ll remove this assumption later.

<a id="b49"></a>

<strong><em>c.</em></strong> Show that for any edge (<em>u</em>, <em>v</em>), we have <em>μ</em>(<em>G</em>/(<em>u</em>, <em>v</em>)) ≤ <em>μ</em>(<em>G</em>). Under what conditions is <em>μ</em>(<em>G</em>/(<em>u</em>, <em>v</em>)) &lt; <em>μ</em>(<em>G</em>)?

<a id="b50"></a>

Next, you will show that if you pick an edge uniformly at random, the probability that it belongs to the minimum cut is small.

<a id="b51"></a>

<strong><em>d.</em></strong> Show that for any multigraph <em>G</em> = (<em>V</em>, <em>E</em>), the value of the global minimum cut is at most the average degree of a vertex: that <em>μ</em>(<em>G</em>) ≤ 2 |<em>E</em>|/|<em>V</em>|, where |<em>E</em>| denotes the total number of edges in the multigraph.

<a id="b52"></a>

<strong><em>e.</em></strong> Using the results from parts (c) and (d), show that, if we pick an edge (<em>u</em>, <em>v</em>) uniformly at random, then the probability that (<em>u</em>, <em>v</em>) belongs to the minimum cut is at most 2/<em>V</em>.

<a id="b53"></a>

Consider the algorithm that repeatedly chooses an edge at random and contracts it until the multigraph has exactly two vertices, say <em>u</em> and <em>v</em>. At that point, the multigraph corresponds to a cut in the original graph, with vertex <em>u</em> representing all the nodes in one side of the original graph, and <em>v</em> representing all the vertices on the other side. The number of edges given by <em>c</em>(<em>u</em>, <em>v</em>) corresponds exactly to the number of edges crossing the corresponding cut in the original graph. We call this algorithm the <strong><em>contraction algorithm</em></strong>.

<a id="b54"></a>

<strong><em>f.</em></strong> Suppose that the contraction algorithm terminates with a multigraph whose only vertices are <em>u</em> and <em>v</em>. Show that $\Pr\{c(u,v)=\mu(G)\}=\Omega\left(1/\binom{|V|}{2}\right)$.

<a id="b55"></a>

<strong><em>g.</em></strong> Prove that if the contraction algorithm repeats $\binom{|V|}{2}\ln|V|$ times, then the probability that at least one of the runs returns the minimum cut is at least 1 − 1/|<em>V</em>|.

<a id="b56"></a>

<strong><em>h.</em></strong> Give a detailed implementation of the contraction algorithm that runs in <em>O</em>(<em>V</em><sup>2</sup>) time.

<a id="b57"></a>

<strong><em>i.</em></strong> Combine the previous parts and remove the assumption that the minimum cut must be unique, to conclude that running the contraction algorithm $\binom{|V|}{2}\ln|V|$ times yields an algorithm that runs in <em>O</em>(<em>V</em><sup>4</sup> lg <em>V</em>) time and returns a minimum cut with probability at least 1 − 1/<em>V</em>.
