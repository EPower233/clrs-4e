# 练习 22.1-6 解答

原版第 561 页 · [English](../en/clrs-sup-2-s-22-1-6.md) · [目录](../目录.md)

[原题](clrs-22-1.md#b34)

<a id="b0"></a>

由于从每个顶点到它自身总存在一条权重为 0 的路径，对所有 v ∈ V 都有 δ<sup>∗</sup>(v) ≤ 0。严格来说，对 Bellman–Ford 算法只需做一处修改，即把 `INITIALIZE-SINGLE-SOURCE` 第 2 行的初值从 ∞ 改为 0。`BELLMAN-FORD` 执行完毕时，对所有 v ∈ V 都有 v.d = δ<sup>∗</sup>(v)。`BELLMAN-FORD` 第 2–4 行的 <strong>for</strong> 循环完成第 i 次迭代后，所有到达各顶点且至多含 i 条边的路径都已松弛过。由于所有简单路径都至多含 |V | − 1 条边，迭代 |V | − 1 次就足以松弛到达各顶点的每条路径上的所有边。本题无须构造最短路径树，所以 π 属性没有意义。
