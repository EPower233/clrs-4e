# Solution to Exercise 20.5-6

Source page 519 · [中文](../zh/clrs-sup-2-s-20-5-6.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b35)

<a id="b0"></a>

The idea is to replace the edges within each SCC by one simple, directed cycle and then remove redundant edges between SCCs. Since there must be at least k edges within an SCC that has k vertices, a single directed cycle of k edges gives the k-vertex SCC with the fewest possible edges.

<a id="b1"></a>

The algorithm works as follows:

<a id="b2"></a>

1\. Identify all SCCs of G. Time: Θ(V + E), using the SCC algorithm in [Section 20.5](clrs-20-5.md).

<a id="b3"></a>

2\. Form the component graph G<sup>SCC</sup>. Time: O(V + E), by [Exercise 20.5-5](clrs-20-5.md#b34).

<a id="b4"></a>

3\. Start with E′ = ∅. Time: O(1).

<a id="b5"></a><a id="b6"></a>

4\. For each SCC of G, let the vertices in the SCC be v<sub>1</sub>, v<sub>2</sub>, …, v<sub>k</sub>, and add to E′ the directed edges (v<sub>1</sub>, v<sub>2</sub>), (v<sub>2</sub>, v<sub>3</sub>), …, (v<sub>k −1</sub>, v<sub>k</sub>), (v<sub>k</sub>, v<sub>1</sub>). These edges form a simple, directed cycle that includes all vertices of the SCC. Time for all SCCs: $O(V)$.

<a id="b7"></a>

5\. For each edge (u, v) in the component graph G<sup>SCC</sup>, select any vertex x in u’s SCC and any vertex y in v’s SCC, and add the directed edge (x, y) to E′. Time: O(E).

<a id="b8"></a>

Thus, the total time is Θ(V + E).
