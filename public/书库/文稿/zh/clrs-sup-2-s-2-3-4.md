# 练习 2.3-4 解答

原版第 36 页 · [English](../en/clrs-sup-2-s-2-3-4.md) · [目录](../目录.md)

[原题](clrs-2-3.md#b56)

<a id="b0"></a>

基本情形为 n = 2，此时有 n lg n = 2 lg 2 = 2 ⋅ 1 = 2。

<a id="b1"></a>

在归纳步骤中，归纳假设为 T(n/2) = (n/2) lg(n/2)。于是

<a id="b2"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+n\\&=2\left(\frac{n}{2}\right)\lg\left(\frac{n}{2}\right)+n\\&=n(\lg n-1)+n\\&=n\lg n-n+n\\&=n\lg n,\end{aligned}
$$

<a id="b3"></a>

这就完成了对规模恰为 2 的幂的情形的归纳证明。
