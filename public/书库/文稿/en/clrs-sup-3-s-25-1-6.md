# Solution to Exercise 25.1-6

Source page 375 · [中文](../zh/clrs-sup-3-s-25-1-6.md) · [目录](../目录.md)

[Question](clrs-25-1.md#b82)

<a id="b0"></a>

Let G be a d-regular bipartite graph, where V = L ∪ R. Choose any subset A ⊆ L, let E<sub>A</sub> be the edges incident on vertices in A, and let E<sub>N(A)</sub> be the edges incident on vertices in N(A). We have |E<sub>A</sub>| = d |A| and |E<sub>N(A)</sub>| = d |N(A)|. Since every edge in E<sub>A</sub> is incident on a vertex in N(A), we have E<sub>A</sub> ⊆ E<sub>N(A)</sub>, so that |E<sub>A</sub>| ≤ |E<sub>N(A)</sub>|. Thus, we have d |A| = |E<sub>A</sub>| ≤ |E<sub>N(A)</sub>| = d |N(A)|, so that |A| ≤ |N(A)|. By Hall’s theorem, therefore, G contains a perfect matching.

<a id="b1"></a>

To show that G contains d disjoint perfect matchings, take one of the perfect matchings and remove it. The result is a (d − 1)-regular bipartite graph. It, too, contains a perfect matching. Keep going. There are d such perfect matchings altogether, and they are disjoint.
