# 练习 5.2-6 解答

原版第 117–118 页 · [English](../en/clrs-sup-2-s-5-2-6.md) · [目录](../目录.md)

[原题](clrs-5-2.md#b45)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

令 X<sub>ij</sub> 为下述事件的指示器随机变量：当 i &lt; j 时，元素对 A\[i\], A\[j\] 构成逆序，即 A\[i\] &gt; A\[j\]。更确切地说，对 1 ≤ i &lt; j ≤ n，定义 X<sub>ij</sub> = I {A\[i\] &gt; A\[j\]}。由于给定两个互异的随机数，第一个大于第二个的概率为 1/2，因此 Pr {X<sub>ij</sub> = 1} = 1/2。由[引理 5.1](clrs-5-2.md#b7)，E \[X<sub>ij</sub>\] = 1/2。

<a id="b2"></a>

令随机变量 X 表示数组中的逆序对总数，则

<a id="b3"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b4"></a>

要求逆序对个数的期望，对上式两边取期望，得到

<a id="b5"></a>

$$
\mathrm E[X]=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^nX_{ij}\right].
$$

<a id="b6"></a>

利用期望的线性性质，得到

<a id="b7"></a>

$$
\mathrm E[X]=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^nX_{ij}\right]
$$

<a id="b8"></a>

$$
\begin{aligned}&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm E[X_{ij}]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac{1}{2}\\&=\binom n2\frac12\\&=\frac{n(n-1)}2\cdot\frac12\\&=\frac{n(n-1)}4.\end{aligned}
$$

<a id="b9"></a>

因此，逆序对个数的期望为 n(n − 1)/4。
