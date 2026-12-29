# 练习 23.1-7 解答

原版第 588 页 · [English](../en/clrs-sup-2-s-23-1-7.md) · [目录](../目录.md)

[原题](clrs-23-1.md#b55)

<a id="b0"></a>

对于所有顶点对 i, j，通过找出满足 l<sub>ij</sub> = l<sub>ik</sub> + w(k, j) 的顶点 k，计算 π<sub>ij</sub>，即从 i 到 j 的最短路径上顶点 j 的前驱。对于每对顶点，都需要尝试顶点 k 的 n 个候选者，总耗时为 Θ(n<sup>3</sup>)。
