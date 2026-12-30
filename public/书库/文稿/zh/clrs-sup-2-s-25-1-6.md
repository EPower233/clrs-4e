# 练习 25.1-6 解答

原版第 658 页 · [English](../en/clrs-sup-2-s-25-1-6.md) · [目录](../目录.md)

[原题](clrs-25-1.md#b82)

<a id="b0"></a>

设 G 为一个 d 正则二分图，其中 V = L ∪ R。任取子集 A ⊆ L，记与 A 中顶点关联的边集为 E<sub>A</sub>，与 N(A) 中顶点关联的边集为 E<sub>N(A)</sub>。于是有 |E<sub>A</sub>| = d |A| 和 |E<sub>N(A)</sub>| = d |N(A)|。由于 E<sub>A</sub> 中的每条边都与 N(A) 中的一个顶点关联，有 E<sub>A</sub> ⊆ E<sub>N(A)</sub>，从而 |E<sub>A</sub>| ≤ |E<sub>N(A)</sub>|。因此，d |A| = |E<sub>A</sub>| ≤ |E<sub>N(A)</sub>| = d |N(A)|，故 |A| ≤ |N(A)|。由霍尔定理，G 包含完美匹配。

<a id="b1"></a>

为证明 G 包含 d 个互不相交的完美匹配，取一个完美匹配并将其删除。所得的图是一个 (d − 1) 正则二分图，也包含完美匹配。继续这一过程。总共可得到 d 个这样的完美匹配，且它们互不相交。
