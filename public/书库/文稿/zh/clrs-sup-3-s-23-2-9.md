# 练习 23.2-9 解答

原版第 346 页 · [English](../en/clrs-sup-3-s-23-2-9.md) · [目录](../目录.md)

[原题](clrs-23-2.md#b51)

<a id="b0"></a><a id="b1"></a>

首先计算分量图 G<sup>SCC</sup> = (V<sup>SCC</sup>, E<sup>SCC</sup>)，需要 Θ(V + E) 时间。计算分量图时，为每个强连通分量建立一个顶点链表，记录其中包含的各个顶点。由于 G<sup>SCC</sup> 是有向无环图，可以在 f(|V<sup>SCC</sup>|, |E<sup>SCC</sup>|) 时间内计算其传递闭包 G<sup>SCC∗</sup>。这个时间为 O(f(|V |, |E|))，因为 |V<sup>SCC</sup>| ≤ |V | 且 |E<sup>SCC</sup>| ≤ |E|。

<a id="b2"></a>

E<sup>∗</sup> 中的边为满足以下两个条件之一的顶点有序对 (u, v)。

<a id="b3"></a>

- u 和 v 位于同一个强连通分量中，或者

<a id="b4"></a>

- u 所在的强连通分量在 G<sup>SCC</sup> 中由 u′ 表示，v 所在的强连通分量在 G<sup>SCC</sup> 中由 v′ 表示，且边 (u′, v′) 在 G<sup>SCC∗</sup> 中。

<a id="b5"></a>

因此，要计算 E<sup>∗</sup> 中的边，先加入 G 的同一个强连通分量中的所有顶点对。然后，对 G<sup>SCC∗</sup> 中的每条边 (u′, v′)，找出所有第一个顶点位于 u′ 对应的强连通分量、第二个顶点位于 v′ 对应的强连通分量的顶点对，将每个顶点对加入 E<sup>∗</sup>。共有 |E<sup>∗</sup>| 条这样的边，因此这一步需要 Θ(E<sup>∗</sup>) 时间。

<a id="b6"></a>

所以，总时间为 O((V + E) + f(|V |, |E|) + E<sup>∗</sup>)。由于有向图的传递闭包的边数至少与原图一样多，有 |E<sup>∗</sup>| ≥ |E|，因此运行时间为 O(f(|V |, |E|) + V + E<sup>∗</sup>)。
