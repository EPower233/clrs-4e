# Solution to Exercise 24.3-3

Source page 362 · [中文](../zh/clrs-sup-3-s-24-3-3.md) · [目录](../目录.md)

[Question](clrs-24-3.md#b33)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

By definition, an augmenting path is a simple path s ⇝ t in the residual network G′<sub>f</sub>. Since G has no edges between vertices in L and no edges between vertices in R, neither does the flow network G′ and hence neither does G′<sub>f</sub>. Also, the only edges involving s or t connect s to L and R to t. Note that although edges in G′ can go only from L to R, edges in G′<sub>f</sub> can also go from R to L.

<a id="b2"></a>

Thus any augmenting path must go

<a id="b3"></a>

$$
s → L → R → \cdots  → L → R → t,\allowbreak
$$

<a id="b4"></a>

crossing back and forth between L and R at most as many times as it can do so without using a vertex twice. It contains s, t, and equal numbers of distinct vertices from L and R—at most 2 + 2 ⋅ min(|L|, |R|) vertices in all. The length of an augmenting path (i.e., its number of edges) is thus bounded above by

<a id="b5"></a>

$$
2 \cdot  \min (|L|,\allowbreak  |R|) + 1 .
$$
