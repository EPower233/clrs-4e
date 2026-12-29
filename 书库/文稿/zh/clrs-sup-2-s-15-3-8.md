# 练习 15.3-8 解答

原版第 409 页 · [English](../en/clrs-sup-2-s-15-3-8.md) · [目录](../目录.md)

[原题](clrs-15-3.md#b69)

<a id="b0"></a>

假设输入文件由 n 位组成。可能的 n 位输入文件有 2<sup>n</sup> 个。所有可能的 n 位输入文件共有 n2<sup>n</sup> 位，因此解压缩时必须能恢复总共 n2<sup>n</sup> 位。由于压缩方案是无损的，必须至少有 2<sup>n</sup> 个不同的输出文件。

<a id="b1"></a>

假设所有压缩文件都少于 n 位。对于 k = 0, 1, …, n − 1，有 2<sup>k</sup> 个不同的 k 位文件，因此所有压缩文件的总位数为

<a id="b2"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}k2^k&=n2^n-2^{n+1}+2\quad\text{（见下文）}\\&<n2^n,\end{aligned}
$$

<a id="b3"></a>

所以压缩文件中的位数不足以恢复所有原始输入文件。

<a id="b4"></a>

为了说明为何 $\sum^{n-1}_{k=0}k2^{k}=n2^{n}-2^{n+1}+2$，从式（A.6）出发：$\sum^{n}_{k=0}x^{k}=$ (x<sup>n+1</sup> − 1)/(x − 1)。用 n − 1 替换 n，得到 $\sum^{n-1}_{k=0}x^{k}=(x^{n}-1)/(x-1)$。两边对 x 求导，再同乘 x，得到

<a id="b5"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}kx^k&=x\cdot\frac{(x-1)(nx^{n-1})-(x^n-1)(x-1)}{(x-1)^2}\\ &=x\cdot\frac{nx^n-nx^{n-1}-x^{n+1}+x^n+x-1}{(x-1)^2}\\ &=x\cdot\frac{n(x^n-x^{n-1})-(x-1)x^n+x+1}{(x-1)^2}\\ &=x\cdot\frac{nx^{n-1}-(x-1)x^n+x-1}{(x-1)^2}.\end{aligned}
$$

> 校注　用商法则时，分母 x − 1 的导数是 1。对 x ≠ 1，右端应为 x\[nx^(n−1)(x−1) − (x^n−1)\]/(x−1)²。代入 x = 2 后的结果仍然成立。

<a id="b6"></a>

令 x = 2，得到

<a id="b7"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}k2^k&=2\cdot\frac{n2^{n-1}-(2-1)2^n+2-1}{(2-1)^2}\\&=2(n2^{n-1}-2^n+1)\\&=n2^n-2^{n+1}+2.\end{aligned}
$$
