# Problems

Source pages 1511–1513 · [中文](../zh/clrs-b-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>B-1 Graph coloring</em></strong>

<a id="b1"></a>

A <strong><em>k-coloring</em></strong> of undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a function <em>c</em> : <em>V</em> → {1, 2, … , <em>k</em>} such that <em>c</em>(<em>u</em>) ≠ <em>c</em>(<em>v</em>) for every edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. In other words, the numbers 1, 2, … , <em>k</em> represent the <em>k</em> colors, and adjacent vertices must have different colors.

<a id="b2"></a>

<strong><em>a.</em></strong> Show that any tree is 2-colorable.

<a id="b3"></a>

<strong><em>b.</em></strong> Show that the following are equivalent:

<a id="b4"></a>

1\. <em>G</em> is bipartite.

<a id="b5"></a>

2\. <em>G</em> is 2-colorable.

<a id="b6"></a>

3\. <em>G</em> has no cycles of odd length.

<a id="b7"></a>

<strong><em>c.</em></strong> Let <em>d</em> be the maximum degree of any vertex in a graph <em>G</em>. Prove that <em>G</em> can be colored with <em>d</em> + 1 colors.

<a id="b8"></a>

<strong><em>d.</em></strong> Show that if <em>G</em> has <em>O</em>(|<em>V</em>|) edges, then <em>G</em> can be colored with O(√|V|) colors.

<a id="b9"></a>

<strong><em>B-2 Friendly graphs</em></strong>

<a id="b10"></a>

Reword each of the following statements as a theorem about undirected graphs, and then prove it. Assume that friendship is symmetric but not reflexive.

<a id="b11"></a>

<strong><em>a.</em></strong> Any group of at least two people contains at least two people with the same number of friends in the group.

<a id="b12"></a>

<strong><em>b.</em></strong> Every group of six people contains either at least three mutual friends or at least three mutual strangers.

<a id="b13"></a>

<strong><em>c.</em></strong> Any group of people can be partitioned into two subgroups such that at least half the friends of each person belong to the subgroup of which that person is <em>not</em> a member.

<a id="b14"></a>

<strong><em>d.</em></strong> If everyone in a group is the friend of at least half the people in the group, then the group can be seated around a table in such a way that everyone is seated between two friends.

<a id="b15"></a>

<strong><em>B-3 Bisecting trees</em></strong>

<a id="b16"></a>

Many divide-and-conquer algorithms that operate on graphs require that the graph be bisected into two nearly equal-sized subgraphs, which are induced by a partition of the vertices. This problem investigates bisections of trees formed by removing a small number of edges. We require that whenever two vertices end up in the same subtree after removing edges, then they must belong to the same partition.

<a id="b17"></a>

<strong><em>a.</em></strong> Show that the vertices of any <em>n</em>-vertex binary tree can be partitioned into two sets <em>A</em> and <em>B</em>, such that |<em>A</em>| ≤ 3<em>n</em>/4 and |<em>B</em>| ≤ 3<em>n</em>/4, by removing a single edge.

<a id="b18"></a>

<strong><em>b.</em></strong> Show that the constant 3/4 in part (a) is optimal in the worst case by giving an example of a simple binary tree whose most evenly balanced partition upon removal of a single edge has |<em>A</em>| = 3<em>n</em>/4.

<a id="b19"></a>

<strong><em>c.</em></strong> Show that by removing at most <em>O</em>(lg <em>n</em>) edges, we can partition the vertices of any <em>n</em>-vertex binary tree into two sets <em>A</em> and <em>B</em> such that |<em>A</em>| = ⌊<em>n</em>/2⌋ and |<em>B</em>| = ⌈<em>n</em>/2⌉.
