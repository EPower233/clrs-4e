# 练习 25.1-5 解答

原版第 375 页 · [English](../en/clrs-sup-3-s-25-1-5.md) · [目录](../目录.md)

[原题](clrs-25-1.md#b80)

<a id="b0"></a>

⇒：设 G 含有完美匹配 M，A 是 L 的任意子集。由于 A 中的每个顶点都与 M 中的一条边关联，并且可能还与不在 M 中的其他边关联，故 |A| ≤ |N(A)|。

<a id="b1"></a><a id="b2"></a>

⇐：用反证法证明，若每个子集 A ⊆ L 都满足 |A| ≤ |N(A)|，则 G 包含完美匹配。假设每个子集 A ⊆ L 都满足 |A| ≤ |N(A)|，但 G 不包含完美匹配。设 M<sup>∗</sup> 是 G 中的一个最大匹配，则 |M<sup>∗</sup>| &lt; |L|。设 v ∈ L 在 M<sup>∗</sup> 下未匹配，令 S 为所有通过 M<sup>∗</sup> 交替路径与 v 相连的顶点组成的集合。由于 M<sup>∗</sup> 是最大匹配，由[推论 25.4](clrs-25-1.md#b23) 可知，G 不包含 M<sup>∗</sup> 增广路径，这意味着 v 是 S 中唯一在 M<sup>∗</sup> 下未匹配的顶点。令 S<sub>L</sub> = S ∩ L 和 S<sub>R</sub> = S ∩ R。

<a id="b3"></a>

由于 S 是用 M<sup>∗</sup> 交替路径定义的，S<sub>L</sub> − {v} 中的每个顶点在 M<sup>∗</sup> 中都与 S<sub>R</sub> 中的一个顶点匹配，因而 |S<sub>R</sub>| = |S<sub>L</sub>| − 1。由于 S<sub>L</sub> 中每个顶点都与 S<sub>R</sub> 中某个顶点相邻，故 S<sub>R</sub> ⊆ N(S<sub>L</sub>)。事实上有 S<sub>R</sub> = N(S<sub>L</sub>)，因为 N(S<sub>L</sub>) 中的每个顶点都通过一条 M<sup>∗</sup> 交替路径与 v 相连。但这样一来就有 |N(S<sub>L</sub>)| = |S<sub>R</sub>| = |S<sub>L</sub>| − 1 &lt; |S|，与每个子集 A ⊆ L 都满足 |A| ≤ |N(A)| 的假设矛盾。
