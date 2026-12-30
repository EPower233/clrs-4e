# Solution to Exercise 15.3-8

Source page 409 · [中文](../zh/clrs-sup-2-s-15-3-8.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b69)

<a id="b0"></a>

Suppose that the input file consists of n bits. There are 2<sup>n</sup> possible n-bit input files. The total number of bits in all possible n-bit input files is n2<sup>n</sup>, so that decompression must be able to recover n2<sup>n</sup> bits in all. Since the compression scheme is lossless, there must be at least 2<sup>n</sup> different output files.

<a id="b1"></a>

Suppose that all compressed files contain fewer than n bits. For k = 0, 1, …, n − 1, there are 2<sup>k</sup> different files with k bits, so that the total number of bits in all compressed files is

<a id="b2"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}k2^k&=n2^n-2^{n+1}+2\quad\text{(see below)}\\&<n2^n,\end{aligned}
$$

<a id="b3"></a>

so that there are not enough bits in the compressed files to recover all of the original input files.

<a id="b4"></a>

To see why $\sum^{n-1}_{k=0}k2^{k}=n2^{n}-2^{n+1}+2$, we start with equation (A.6): $\sum^{n}_{k=0}x^{k}=$ (x<sup>n+1</sup> − 1)/(x − 1). Substituting n − 1 for n gives $\sum^{n-1}_{k=0}x^{k}=(x^{n}-1)/(x-1)$. Taking derivatives of both sides with respect to x and multiplying both sides by x gives

<a id="b5"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}kx^k&=x\cdot\frac{(x-1)(nx^{n-1})-(x^n-1)(x-1)}{(x-1)^2}\\ &=x\cdot\frac{nx^n-nx^{n-1}-x^{n+1}+x^n+x-1}{(x-1)^2}\\ &=x\cdot\frac{n(x^n-x^{n-1})-(x-1)x^n+x+1}{(x-1)^2}\\ &=x\cdot\frac{nx^{n-1}-(x-1)x^n+x-1}{(x-1)^2}.\end{aligned}
$$

> 校注　用商法则时，分母 x − 1 的导数是 1。对 x ≠ 1，右端应为 x\[nx^(n−1)(x−1) − (x^n−1)\]/(x−1)²。代入 x = 2 后的结果仍然成立。

<a id="b6"></a>

Setting x = 2 gives

<a id="b7"></a>

$$
\begin{aligned}\sum_{k=0}^{n-1}k2^k&=2\cdot\frac{n2^{n-1}-(2-1)2^n+2-1}{(2-1)^2}\\&=2(n2^{n-1}-2^n+1)\\&=n2^n-2^{n+1}+2.\end{aligned}
$$
