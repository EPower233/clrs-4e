# Solution to Problem 22-2

Source pages 573–574 · [中文](../zh/clrs-sup-2-s-22-2.md) · [目录](../目录.md)

[Question](clrs-22-problems.md#b6)

<a id="b0"></a>

<strong><em>a.</em></strong> Consider boxes with dimensions x = (x<sub>1</sub>, …, x<sub>d</sub>), y = (y<sub>1</sub>, …, y<sub>d</sub>), and z = (z<sub>1</sub>, …, z<sub>d</sub>). Suppose there exists a permutation π such that x<sub>π(i)</sub> &lt; y<sub>i</sub> for i = 1, …, d and there exists a permutation π′ such that y<sub>π</sub>′<sub>(i)</sub> &lt; z<sub>i</sub> for i = 1, …, d, so that x nests inside y and y nests inside z. Construct a permutation π′′, where π′′(i) = π(π′(i)). Then for i = 1, …, d, we have x<sub>π</sub>′′<sub>(i)</sub> = x<sub>π(π</sub>′<sub>(i))</sub> &lt; y<sub>π</sub>′<sub>(i)</sub> &lt; z<sub>i</sub>, and so x nests inside z.

<a id="b1"></a>

<strong><em>b.</em></strong> Sort the dimensions of each box from longest to shortest. A box X with sorted dimensions (x<sub>1</sub>, x<sub>2</sub>, …, x<sub>d</sub>) nests inside a box Y with sorted dimensions (y<sub>1</sub>, y<sub>2</sub>, …, y<sub>d</sub>) if and only if x<sub>i</sub> &lt; y<sub>i</sub> for i = 1, 2, …, d. The sorting can be done in O(d lg d) time, and the test for nesting can be done in O(d) time, so that the algorithm runs in O(d lg d) time. This algorithm works because a d-dimensional box can be oriented so that every permutation of its dimensions is possible. (Experiment with a 3-dimensional box if you are unsure of this).

<a id="b2"></a>

<strong><em>c.</em></strong> Construct a dag G = (V, E), where each vertex v<sub>i</sub> corresponds to box B<sub>i</sub>, and (v<sub>i</sub>, v<sub>j</sub>) ∈ E if and only if box B<sub>i</sub> nests inside box B<sub>j</sub>. Graph G is indeed a dag, because nesting is transitive and antireflexive (i.e., no box nests inside itself). The time to construct the dag is O(dn<sup>2</sup> + dn lg d), from comparing each of the $\binom{n}{2}$ pairs of boxes after sorting the dimensions of each.

<a id="b3"></a>

Add a supersource vertex s and a supersink vertex t to G, and add edges (s, v<sub>i</sub>) for all vertices v<sub>i</sub> with in-degree 0 and edges (v<sub>j</sub>, t) for all vertices v<sub>j</sub> with out-degree 0. Call the resulting dag G′. The time to do so is O(n).

<a id="b4"></a>

Find a longest path from s to t in G′. ([Section 22.2](clrs-22-2.md) discusses how to find a longest path in a dag.) This path corresponds to a longest sequence of nesting boxes. The time to find a longest path is O(n<sup>2</sup>), since G′ has n + 2 vertices and O(n<sup>2</sup>) edges.

<a id="b5"></a>

Overall, this algorithm runs in O(dn<sup>2</sup> + dn lg d) time.
