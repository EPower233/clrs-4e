# 思考题 25-2 解答

原版第 661 页 · [English](../en/clrs-sup-2-s-25-2.md) · [目录](../目录.md)

[原题](clrs-25-problems.md#b4)

<a id="b0"></a>

a. 计算 δ = min {r.σ: r ∈ R − F<sub>R</sub>}。

<a id="b1"></a>

b. 由于对所有 l ∈ F<sub>L</sub> 都要从 l.h 中减去 δ，而对所有 r ∈ R − F<sub>R</sub>，r.h 均保持不变，因此对所有 r ∈ R − F<sub>R</sub>，置 r.σ = r.σ − δ。

<a id="b2"></a>

c. 当顶点 l ∈ L 被发现并进入 F<sub>L</sub> 时，可能导致 r.σ 减小。对所有 r ∈ R − F<sub>R</sub> 置 r.σ = min {r.σ, l.h + r.h − w(l, r)}，这对 L 中的每个顶点需要 O(n) 时间。由于每次调用 `FIND-AUGMENTING-PATH` 时，L 中的每个顶点至多加入 F<sub>L</sub> 一次，因此每次调用中更新各 r.σ 值的总时间为 O(n<sup>2</sup>)。

<a id="b3"></a>

d. 由于无须显式计算 G<sub>M, h</sub>，现在每个扩展步骤只需 O(n) 时间，且每次调用中，随着各个顶点加入 L，更新各 r.σ 值共需 O(n<sup>2</sup>) 时间，因此每次调用 `FIND-AUGMENTING-PATH` 需要 O(n<sup>2</sup>) 时间。由于 `FIND-AUGMENTING-PATH` 至多调用 n 次，过程 `HUNGARIAN` 可以在 O(n<sup>3</sup>) 时间内实现。
