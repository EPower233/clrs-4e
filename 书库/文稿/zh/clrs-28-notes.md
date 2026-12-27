# 本章注记

原版第 1096–1097 页 · [English](../en/clrs-28-notes.md) · [目录](../目录.md)

<a id="b0"></a>

许多优秀教材对数值计算和科学计算的论述都远比本书篇幅所允许的详尽。以下著作尤其易读：George 和 Liu [\[180\]](clrs-bibliography-151.md#b29)，Golub 和 Van Loan [\[192\]](clrs-bibliography-151.md#b41)，Press、Teukolsky、Vetterling 和 Flannery \[365, 366\]，以及 Strang \[422, 423\]。

<a id="b1"></a>

Golub 和 Van Loan [\[192\]](clrs-bibliography-151.md#b41) 讨论了数值稳定性。他们说明了为什么 det(<em>A</em>) 未必能很好地反映矩阵 <em>A</em> 的稳定性，并建议改用 ∥<em>A</em>∥<sub>∞</sub> ∥<em>A</em><sup>−1</sup>∥<sub>∞</sub>，其中 ‖A‖<sub>∞</sub> = max {∑<sub>j=1</sub><sup>n</sup> |a<sub>ij</sub>| : 1 ≤ i ≤ n}。他们还讨论了如何在不实际求出 <em>A</em><sup>−1</sup> 的情况下计算这个值。

<a id="b2"></a>

高斯消元法是 LU 分解和 LUP 分解的基础，也是求解线性方程组的第一种系统方法，并且是最早的数值算法之一。尽管更早以前人们就已知道这一方法，但通常仍把它的发现归功于 C. F. Gauss (1777–1855)。Strassen 在其著名论文 [\[424\]](clrs-bibliography-401.md#b23) 中说明了如何在 <em>O</em>(<em>n</em><sup>lg 7</sup>) 时间内对 <em>n</em>×<em>n</em> 矩阵求逆。Winograd [\[460\]](clrs-bibliography-451.md#b9) 最早证明了矩阵乘法不比矩阵求逆难，反向结论则由 Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 证明。

<a id="b3"></a>

另一种重要的矩阵分解是奇异值分解，简称 SVD。奇异值分解把一个 <em>m</em> × <em>n</em> 矩阵 <em>A</em> 分解成 A = Q<sub>1</sub>ΣQ<sub>2</sub><sup>T</sup>，其中 Σ 是一个只有对角线上才可能出现非零值的 <em>m</em>×<em>n</em> 矩阵，<em>Q</em><sub>1</sub> 是一个各列相互标准正交的 <em>m</em>×<em>m</em> 矩阵，<em>Q</em><sub>2</sub> 是一个 <em>n</em> × <em>n</em> 矩阵，其各列也相互标准正交。若两个向量的内积为 0 且各自的范数都为 1，就称这两个向量标准正交。Strang \[422, 423\] 以及 Golub 和 Van Loan [\[192\]](clrs-bibliography-151.md#b41) 的著作都对奇异值分解做了很好的介绍。

<a id="b4"></a>

Strang [\[423\]](clrs-bibliography-401.md#b22) 对对称正定矩阵乃至整个线性代数都有精彩的讲解。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1092) 《算法导论》首次出版的年份。
