# 练习 4.3-3 解答

原版第 39–40 页 · [English](../en/clrs-sup-3-s-4-3-3.md) · [目录](../目录.md)

[原题](clrs-4-3.md#b52)

<a id="b0"></a>

对于递归式 T(n) = 2T(n − 1) + 1，若采用猜测 T(n) ≤ c2<sup>n</sup>，证明就会失败：

<a id="b1"></a>

$$
\begin{aligned}T(n)&=2T(n-1)+1\\&\le2(c2^{n-1})+1\\&=c2^{n}+1,\end{aligned}
$$

<a id="b2"></a>

这个值大于 c2<sup>n</sup>。改为减去一个可自行选取的常数 d，即假设 T(n) ≤ c2<sup>n</sup> − d。现在有

<a id="b3"></a>

$$
\begin{aligned}T(n)&=2T(n-1)+1\\&\le2(c2^{n-1}-d)+1\\&=c2^{n}-2d+1,\end{aligned}
$$

<a id="b4"></a>

若 d ≥ 1，则上式小于或等于 c2<sup>n</sup> − d。
