# Solution to Problem 20-4

Source page 525 · [中文](../zh/clrs-sup-2-s-20-4.md) · [目录](../目录.md)

[Question](clrs-20-problems.md#b24)

<a id="b0"></a>

Compute G<sup>T</sup> in the usual way, so that G<sup>T</sup> is G with its edges reversed. Then do a depth-first search on G<sup>T</sup>, but in the main loop of DFS, consider the vertices in order of increasing values of L(v). If vertex u is in the depth-first tree with root v, then min(u) = v. Clearly, this algorithm takes O(V + E) time.

<a id="b1"></a>

To show correctness, first note that if u is in the depth-first tree rooted at v in G<sup>T</sup>, then there is a path v ⇝ u in G<sup>T</sup>, and so there is a path u ⇝ v in G. Thus, the minimum vertex label of all vertices reachable from u is at most L(v), or in other words, L(v) ≥ min {L(w): w ∈ R(u)}.

<a id="b2"></a>

Now suppose that L(v) &gt; min {L(w): w ∈ R(u)}, so that there is a vertex w ∈ R(u) such that L(w) &lt; L(v). At the time v.d that the depth-first search started from v, it would have already discovered w (because w is somewhere in a depth-first tree with root r such that L(r) ≤ L(w) &lt; L(v)), so that w.d &lt; v.d. By the parenthesis theorem, either the intervals \[v.d, v.f\], and \[w.d, w.f\] are disjoint and neither v nor w is a descendant of the other, or we have the ordering w.d &lt; v.d &lt; v.f &lt; w.f and v is a descendant of w. The latter case cannot occur, since v is a root in the depth-first forest (which means that v cannot be a descendant of any other vertex). In the former case, since w.d &lt; v.d, we must have w.d &lt; w.f &lt; v.d &lt; v.f. In this case, since u is reachable from w in G<sup>T</sup> (because w ∈ R(u)), the depth-first search of G<sup>T</sup> would have discovered u by the time w.f, so that u.d &lt; w.f. Since u was discovered during a search that started at v, we have v.d ≤ u.d. Thus, v.d ≤ u.d &lt; w.f &lt; v.d, which is a contradiction. We conclude that no such vertex w can exist.
