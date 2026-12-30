# 思考题 25-3 解答

原版第 662–663 页 · [English](../en/clrs-sup-2-s-25-3.md) · [目录](../目录.md)

[原题](clrs-25-problems.md#b13)

<a id="b0"></a>

a. 只需在没有边的地方添加权重为 0 的边。

<a id="b1"></a>

b. ［本解答与[练习 25.3-7](clrs-25-3.md#b101) 的解答有关。］

<a id="b2"></a>

设 W 为所有边的权重的最小值。若 (l, r) ∉ E，则添加权重为 W − 1 的边 (l, r)。

<a id="b3"></a>

c. 给定无向图 G = (V, E)。我们假设环覆盖中的一个环可以只由一个顶点组成，使得 G 中的环覆盖包括每个顶点。

<a id="b4"></a>

构造二分图 G′ = (V′, E′)，其中 V′ = L ∪ R、L = {u<sub>L</sub>: u ∈ V}、R = {u<sub>R</sub>: u ∈ V}，因此 |L| = |R| = |V |。令 G′ 为完全二分图，即 E′ = {(u<sub>L</sub>, v<sub>R</sub>): u<sub>L</sub> ∈ L 且 v<sub>R</sub> ∈ R}。将 E′ 中各边的权重定义为

<a id="b5"></a>

$$
w(u_L,v_R)=\begin{cases}w(u,v)&\text{若 }(u,v)\in E,\\0&\text{若 }(u,v)\notin E\text{ 且 }u=v,\\-\infty&\text{若 }(u,v)\notin E\text{ 且 }u\ne v.\end{cases}
$$

<a id="b6"></a>

我们断言，给定 G 中的一个环覆盖 C，可以在 G′ 中找出一个不包含任何权重为 −∞ 的边的完美匹配 M<sup>∗</sup>。为说明原因，考虑 C 中的每个环。它要么是单个顶点，要么包含多个顶点。若该环为单个顶点 (u, u)，则将边 (u<sub>L</sub>, u<sub>R</sub>) 加入 M<sup>∗</sup>。否则，沿环走一遍。对环上的每条边 (u, v)，将边 (u<sub>L</sub>, v<sub>R</sub>) 加入 M<sup>∗</sup>。由于 V 中每个顶点都在 C 的某个环上，环覆盖中每个顶点 u 都恰有一条入边和一条出边。这意味着 u<sub>R</sub> 因入边而得到匹配，u<sub>L</sub> 因出边而得到匹配。因此，M<sup>∗</sup> 是 G′ 中的一个完美匹配。它只对应于 G 中的边或单顶点环，因此 M<sup>∗</sup> 中没有权重为 −∞ 的边。

<a id="b7"></a>

现在我们断言，给定 G′ 中的一个最大权重完美匹配 M<sup>∗</sup>，可以在 G 中找出一个最大权重环覆盖 C。我们已经证明，由于 G 含有环覆盖，G′ 就有一个不包含任何权重为 −∞ 的边的完美匹配。因此，M<sup>∗</sup> 不含这样的边。

<a id="b8"></a>

考虑一个顶点 u ∈ V。它在 V′ 中对应两个顶点 u<sub>L</sub> 和 u<sub>R</sub>。由于匹配 M<sup>∗</sup> 是完美的，u<sub>L</sub> 和 u<sub>R</sub> 都有一条关联边。如果它们关联的是同一条边，即 (u<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>，那么包含 u 的单顶点环就在 C 中。否则，u<sub>L</sub> 与某个顶点 v<sub>R</sub> ≠ u<sub>R</sub> 匹配，u<sub>R</sub> 与某个顶点 v<sub>L</sub> ≠ u<sub>L</sub> 匹配。

<a id="b9"></a>

现在考虑 G 的子图 Ĝ = (V̂,Ê)，其中

<a id="b10"></a>

$$
\begin{aligned}\hat{V}&=\{u\in V:(u_L,u_R)\notin M^\ast\},\\\hat{E}&=\left\{(u,v):u,v\in\hat{V}\text{ 且 }(u_L,v_R)\in M^\ast\right\}.\end{aligned}
$$

<a id="b11"></a>

Ĝ 中每个顶点 u 都恰有一条入边（(v, u)，其中 (v<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>）和一条出边（(u, v)，其中 (u<sub>L</sub>, v<sub>R</sub>) ∈ M<sup>∗</sup>）。由于 Ĝ 中的每个顶点都恰有一条入边和一条出边，Ĝ 是若干互不相交的环的并。也就是说，Ĝ 加上单顶点环 {u: (u<sub>L</sub>, u<sub>R</sub>) ∈ M<sup>∗</sup>}，构成 G 的一个环覆盖。

<a id="b12"></a>

最后，我们断言，由 G′ 中的最大权重完美匹配 M<sup>∗</sup> 得到的环覆盖 C 是一个最大权重环覆盖。假设 G 中存在某个环覆盖 C′，满足 w(C′) &gt; w(C)。如前所述，我们可以由 C′ 在 G′ 中构造出完美匹配 M′<sup>∗</sup>。G 中环覆盖的权重正好等于 G′ 中对应完美匹配的边权之和。因此，若 w(C′) &gt; w(C)，则 M′<sup>∗</sup> 的权重将大于 M<sup>∗</sup> 的权重，这与 M<sup>∗</sup> 是最大权重完美匹配的假设矛盾。

<a id="b13"></a>

因此，在 G′ 上运行匈牙利算法，再将所得的最大权重匹配转换为 G 中的环，就能找到最大权重环覆盖。
