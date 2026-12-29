# 思考题 20-4 解答

原版第 525 页 · [English](../en/clrs-sup-2-s-20-4.md) · [目录](../目录.md)

[原题](clrs-20-problems.md#b24)

<a id="b0"></a>

按通常的方法计算 G<sup>T</sup>，即将 G 的所有边反向得到 G<sup>T</sup>。然后对 G<sup>T</sup> 做深度优先搜索，但在 DFS 的主循环中按 L(v) 的值递增的顺序考察各顶点。若顶点 u 位于以 v 为根的深度优先树中，则 min(u) = v。显然，该算法耗时 O(V + E)。

<a id="b1"></a>

为证明正确性，首先注意，若 u 在 G<sup>T</sup> 中以 v 为根的深度优先树中，则 G<sup>T</sup> 中有路径 v ⇝ u，因而 G 中有路径 u ⇝ v。因此，从 u 可达的所有顶点的标号的最小值至多为 L(v)，换言之，L(v) ≥ min {L(w): w ∈ R(u)}。

<a id="b2"></a>

现在假设 L(v) &gt; min {L(w): w ∈ R(u)}，则存在一个顶点 w ∈ R(u) 满足 L(w) &lt; L(v)。在时刻 v.d 从 v 开始深度优先搜索时，必已发现 w（因为 w 位于某棵以 r 为根且满足 L(r) ≤ L(w) &lt; L(v) 的深度优先树中），因此 w.d &lt; v.d。由括号定理，或者区间 \[v.d, v.f\] 和 \[w.d, w.f\] 不相交，v 和 w 互不为对方的后代，或者有 w.d &lt; v.d &lt; v.f &lt; w.f，且 v 是 w 的后代。后一种情况不可能发生，因为 v 是深度优先森林中的一个根（这意味着 v 不可能是其他任何顶点的后代）。在前一种情况下，由于 w.d &lt; v.d，必有 w.d &lt; w.f &lt; v.d &lt; v.f。此时，在 G<sup>T</sup> 中从 w 可达 u（因为 w ∈ R(u)），因此对 G<sup>T</sup> 的深度优先搜索在时刻 w.f 之前必已发现 u，故 u.d &lt; w.f。由于 u 是在从 v 开始的搜索中被发现的，有 v.d ≤ u.d。因此 v.d ≤ u.d &lt; w.f &lt; v.d，矛盾。由此可知，这样的顶点 w 不可能存在。
