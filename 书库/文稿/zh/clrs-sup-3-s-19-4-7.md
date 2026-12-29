# 练习 19.4-7 解答

原版第 272 页 · [English](../en/clrs-sup-3-s-19-4-7.md) · [目录](../目录.md)

[原题](clrs-19-4.md#b125)

<a id="b0"></a>

首先，α′(2<sup>2047</sup> − 1) = min {k: A<sub>k</sub>(1) ≥ 2047} = 3 且 2<sup>2047</sup> − 1 ≫ 10<sup>80</sup>。

<a id="b1"></a>

其次，需要对所有满足 x.rank ≥ 1 的非根结点 x 都有 0 ≤ level(x) ≤ α′(n)。根据 α′(n) 的这一定义，有 A<sub>α</sub>′<sub>(n)</sub>(x.rank) ≥ A<sub>α</sub>′<sub>(n)</sub>(1) ≥ lg(n + 1) &gt; lg n ≥ x.p.rank。在证明的其余部分用 α′(n) 代替 α(n) 即可。
