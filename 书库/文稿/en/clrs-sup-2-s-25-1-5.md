# Solution to Exercise 25.1-5

Source page 658 · [中文](../zh/clrs-sup-2-s-25-1-5.md) · [目录](../目录.md)

[Question](clrs-25-1.md#b80)

<a id="b0"></a>

⇒: Let G contain a perfect matching M, and let A be any subset of L. Since each vertex in A has an edge in M incident on it, as well as possibly other incident edges not in M, we have |A| ≤ |N(A)|.

<a id="b1"></a><a id="b2"></a>

⇐: We show by contradiction that if |A| ≤ |N(A)| for every subset A ⊆ L, then G contains a perfect matching. Suppose that |A| ≤ |N(A)| for every subset A ⊆ L, but G contains no perfect matching. Let M<sup>∗</sup> be a maximum matching in G, so that |M<sup>∗</sup>| &lt; |L|. Let v ∈ L be unmatched under M<sup>∗</sup>, and let S be the set of all vertices connected to v by M<sup>∗</sup>-alternating paths. Since M<sup>∗</sup> is a maximum matching, [Corollary 25.4](clrs-25-1.md#b23) implies that G contains no M<sup>∗</sup>-augmenting path, which means that v is the only vertex in S that is unmatched under M<sup>∗</sup>. Let S<sub>L</sub> = S ∩ L and S<sub>R</sub> = S ∩ R.

<a id="b3"></a>

Since S is defined by M<sup>∗</sup>-alternating paths, each vertex in S<sub>L</sub> − {v} is matched in M<sup>∗</sup> with a vertex in S<sub>R</sub>, so that |S<sub>R</sub>| = |S<sub>L</sub>| − 1. Because every vertex in S<sub>L</sub> is adjacent to a vertex in S<sub>R</sub>, we have S<sub>R</sub> ⊆ N(S<sub>L</sub>). In fact, we have S<sub>R</sub> = N(S<sub>L</sub>), since every vertex in N(S<sub>L</sub>) is connected to v by an M<sup>∗</sup>-alternating path. But now we have |N(S<sub>L</sub>)| = |S<sub>R</sub>| = |S<sub>L</sub>| − 1 &lt; |S|, which contradicts the assumption that |A| ≤ |N(A)| for every subset A ⊆ L.
