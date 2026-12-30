# Solution to Problem 22-1

Source pages 572–573 · [中文](../zh/clrs-sup-2-s-22-1.md) · [目录](../目录.md)

[Question](clrs-22-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> Assume for the purpose contradiction that G<sub>f</sub> is not acyclic; thus G<sub>f</sub> has a cycle. A cycle must have at least one edge (u, v) in which u has higher index than v. This edge is not in E<sub>f</sub> (by the definition of E<sub>f</sub>), in contradition to the assumption that G<sub>f</sub> has a cycle. Thus G<sub>f</sub> is acyclic.

<a id="b1"></a>

The sequence ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>|V|</sub>⟩ is a topological sort for G<sub>f</sub>, because from the definition of E<sub>f</sub> we know that all edges are directed from smaller indices to larger indices.

<a id="b2"></a>

The proof for E<sub>b</sub> is similar.

<a id="b3"></a>

<strong><em>b.</em></strong> For all vertices v ∈ V, we know that either δ(s, v) = ∞ or δ(s, v) is finite. If δ(s, v) = ∞, then v.d will be ∞. Thus, we need to consider only the case where v.d is finite. There must be some shortest path from s to v. Let p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k −1</sub>, v<sub>k</sub>⟩ be that path, where v<sub>0</sub> = s and v<sub>k</sub> = v. Let us now consider how many times there is a change in direction in p, that is, a situation in which (v<sub>i −1</sub>, v<sub>i</sub>) ∈ E<sub>f</sub> and (v<sub>i</sub>, v<sub>i +1</sub>) ∈ E<sub>b</sub> or vice versa. There can be at most |V | − 1 edges in p, so tjat there can be at most |V | − 2 changes in direction. Any portion of the path where there is no change in direction is computed with the correct d values in the first or second half of a single pass once the vertex that begins the no-change-in-direction sequence has the correct d value, because the edges are relaxed in the order of the direction of the sequence. Each change in direction requires a half pass in the new direction of the path. The following table shows the maximum number of passes needed depending on the parity of |V | − 1 and the direction of the first edge:

<a id="b4"></a>

| \|V \| − 1 | first edge direction | passes |
| --- | --- | --- |
| even | forward | (\|V \| − 1)/2 |
| even | backward | (\|V \| − 1)/2 + 1 |
| odd | forward | \|V \| /2 |
| odd | backward | \|V \| /2 |

<a id="b5"></a>

In any case, the maximum number of passes that we will need is ⌈|V | /2⌉.

<a id="b6"></a>

<strong><em>c.</em></strong> This scheme does not affect the asymptotic running time of the algorithm because even though it performs only ⌈|V | /2⌉ passes instead of |V | − 1 passes, there are still O(V) passes. Each pass still takes Θ(E) time, so that the running time remains O(VE).
