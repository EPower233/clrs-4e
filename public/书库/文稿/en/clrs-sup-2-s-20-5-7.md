# Solution to Exercise 20.5-7

Source pages 519–520 · [中文](../zh/clrs-sup-2-s-20-5-7.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b36)

<a id="b0"></a>

To determine whether G = (V, E) is semiconnected, do the following:

<a id="b1"></a>

1\. Call `STRONGLY-CONNECTED-COMPONENTS`.

<a id="b2"></a>

2\. Form the component graph. (By [Exercise 20.5-5](clrs-20-5.md#b34), this step takes O(V + E) time.)

<a id="b3"></a>

3\. Topologically sort the component graph. (Recall that it’s a dag.) Assuming that G contains k SCCs, the topological sort gives a linear ordering ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>k</sub>⟩ of the vertices.

<a id="b4"></a>

4\. Verify that the sequence of vertices ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>k</sub>⟩ given by topological sort forms a linear chain in the component graph. That is, verify that the edges (v<sub>1</sub>, v<sub>2</sub>), (v<sub>2</sub>, v<sub>3</sub>), …, (v<sub>k −1</sub>, v<sub>k</sub>) exist in the component graph. If the vertices form a linear chain, then the original graph G is semiconnected; otherwise it is not.

<a id="b5"></a>

Because all vertices in each SCC are mutually reachable from each other, the key idea is to show that the component graph is semiconnected if and only if it contains a linear chain. We must also show that if there’s a linear chain in the component graph, it’s the one returned by topological sort.

<a id="b6"></a>

We’ll first show that if there’s a linear chain in the component graph, then it’s the one returned by topological sort. A topological sort has to respect every edge in the graph. If there’s a linear chain, a topological sort <em>must</em> output the vertices in order.

<a id="b7"></a>

Now we’ll show that G is semiconnected if and only if its component graph contains a linear chain.

<a id="b8"></a>

First, suppose that the component graph contains a linear chain. Then for every pair of vertices u and v in the component graph, there is a path between them. If u precedes v in the linear chain, then there’s a path u ⇝ v, so that there is a path from every vertex in u’s component to every vertex in v’s component. Otherwise, v precedes u, so that there’s a path v ⇝ u and thus a path from every vertex in v’s component to every vertex in u’s component.

<a id="b9"></a>

Conversely, suppose that the component graph does not contain a linear chain. Then in the list returned by topological sort, there are two consecutive vertices v<sub>i</sub> and v<sub>i +1</sub>, but the edge (v<sub>i</sub>, v<sub>i +1</sub>) is not in the component graph. Any edges out of v<sub>i</sub> are to vertices v<sub>j</sub>, where j &gt; i + 1, and so there is no path from v<sub>i</sub> to v<sub>i +1</sub> in the component graph. And since v<sub>i +1</sub> follows v<sub>i</sub> in the topological sort, there cannot be any paths at all from v<sub>i +1</sub> to v<sub>i</sub>. Thus, there are no paths from vertices in v<sub>i</sub>’s component to vertices in v<sub>i +1</sub>’s component or from vertices in v<sub>i +1</sub>’s component to vertices in v<sub>i</sub>’s component, and the original graph G is not semiconnected.

<a id="b10"></a>

Running time of each step:

<a id="b11"></a>

1\. Θ(V + E).

<a id="b12"></a>

2\. O(V + E).

<a id="b13"></a>

3\. Since the component graph has at most |V | vertices and at most |E| edges,

<a id="b14"></a>

$$
O(V + E) .
$$

<a id="b15"></a>

4\. Also O(V +E). Just check the adjacency list of each vertex v<sub>i</sub> in the component graph to verify that there’s an edge (v<sub>i</sub>, v<sub>i +1</sub>) by going through each adjacency list once.

<a id="b16"></a>

Thus, the total running time is Θ(V + E).
