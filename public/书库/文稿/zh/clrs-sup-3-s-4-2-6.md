# 练习 4.2-6 解答

原版第 37 页 · [English](../en/clrs-sup-3-s-4-2-6.md) · [目录](../目录.md)

[原题](clrs-4-2.md#b44)

<a id="b0"></a>

构造 2n × 2n 矩阵 $M=\begin{bmatrix}0&A\\B&0\end{bmatrix}$，使得 $M^2=\begin{bmatrix}AB&0\\0&BA\end{bmatrix}$。构造 M 并从 M 中提取乘积 AB 需要 Θ(n<sup>2</sup>) 时间。求 M 的平方需要 Θ((2n)<sup>α</sup>) 时间，由于 2<sup>α</sup> 是常数，这个时间就是 Θ(n<sup>α</sup>)。
