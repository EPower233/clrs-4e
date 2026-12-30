# Solution to Exercise 22.3-3

Source page 563 · [中文](../zh/clrs-sup-2-s-22-3-3.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b32)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Yes, the algorithm still works. Let u be the leftover vertex that does not get extracted from the priority queue Q. If u is not reachable from s, then u.d = δ(s, u) = ∞. If u is reachable from s, then there is a shortest path p = s ⇝ x → u. When the vertex x was extracted, x.d = δ(s, x) and then the edge (x, u) was relaxed; thus, u.d = δ(s, u).
