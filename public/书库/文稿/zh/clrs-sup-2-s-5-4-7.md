# 练习 5.4-7 解答

原版第 121–122 页 · [English](../en/clrs-sup-2-s-5-4-7.md) · [目录](../目录.md)

[原题](clrs-5-4.md#b100)

<a id="b0"></a>

首先确定空箱子的期望个数。定义随机变量 X 为空箱子的个数，于是我们要求的是 E \[X\]。接下来，对于 i = 1, 2, …, n，定义指示器随机变量 Y<sub>i</sub> = I { 箱子 i 为空}。因此，

<a id="b1"></a>

$$
X=\sum^{n}_{i=1}Y_{i},
$$

<a id="b2"></a>

从而

<a id="b3"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^nY_i\right]\\&=\sum_{i=1}^n\mathrm E[Y_i]\qquad\text{（由期望的线性性）}\end{aligned}
$$

<a id="b4"></a>

$$
=\sum_{i=1}^n\Pr\{\text{箱子 }i\text{ 为空}\}
$$

（由[引理 5.1](clrs-5-2.md#b7)）。

<a id="b5"></a>

集中考察某个特定的箱子，例如箱子 i。若一次投球没有落入箱子 i，就视为成功，若落入箱子 i，就视为失败。共有 n 次独立伯努利试验，每次成功的概率为 1 − 1/n。要使箱子 i 为空，必须在 n 次试验中成功 n 次。因此，利用二项分布可得

<a id="b6"></a>

$$
\Pr\{\text{箱子 }i\text{ 为空}\}=\binom nn\left(1-\frac1n\right)^n\left(\frac1n\right)^0
$$

<a id="b7"></a>

$$
=\left(1-\frac1n\right)^n.
$$

<a id="b8"></a>

因此，

<a id="b9"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n}\left(1-\frac{1}{n}\right)^n\\&=n\left(1-\frac{1}{n}\right)^n.\end{aligned}
$$

<a id="b10"></a>

由式 (3.16)，当 n 趋于 ∞ 时，(1 − 1/n)<sup>n</sup> 趋于 1/e，因此 E \[X\] 趋近于 n/e。

<a id="b11"></a>

现在确定恰好有一个球的箱子的期望个数。重新定义 X 为恰好有一个球的箱子个数，并重新定义 Y<sub>i</sub> 为 I { 箱子 i 恰好接到一个球}。和前面一样，可得

<a id="b12"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^n\Pr\{\text{箱子 }i\text{ 中恰好有一个球}\}.
$$

<a id="b13"></a>

仍然考察箱子 i，这时需要在 n 次独立伯努利试验中恰好成功 n−1 次，因此

<a id="b14"></a>

$$
\begin{aligned}\Pr\{\text{箱子 }i\text{ 恰好接到一个球}\}&=\binom{n}{n-1}\left(1-\frac1n\right)^{n-1}\left(\frac1n\right)^1\end{aligned}
$$

<a id="b15"></a>

$$
\begin{aligned}&=n\cdot\left(1-\frac{1}{n}\right)^{n-1}\frac{1}{n}\\&=\left(1-\frac{1}{n}\right)^{n-1},\end{aligned}
$$

<a id="b16"></a>

从而

<a id="b17"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n}\left(1-\frac{1}{n}\right)^{n-1}\\&=n\left(1-\frac{1}{n}\right)^{n-1}.\end{aligned}
$$

<a id="b18"></a>

因为

<a id="b19"></a>

$$
n\left(1-\frac1n\right)^{n-1}=\frac{n\left(1-\frac1n\right)^n}{1-\frac1n},
$$

<a id="b20"></a>

当 n 趋于 ∞ 时，可知 E \[X\] 趋近于

<a id="b21"></a>

$$
\frac{\frac{n}{e}}{1-\frac{1}{n}}=\frac{n^2}{e(n-1)}.
$$
