# 练习 32.1-3 解答

原版第 397–398 页 · [English](../en/clrs-sup-3-s-32-1-3.md) · [目录](../目录.md)

[原题](clrs-32-1.md#b10)

<a id="b0"></a>

对于任意给定的偏移量，只有当前 i − 1 个字符与文本匹配时，才会比较模式的第 i 个字符，也就是说，才会比较至少 i 个字符。模式中的一个字符与文本中的一个字符匹配的概率是 1/d，所以前 i − 1 个字符都匹配的概率是 1/d<sup>i −1</sup>。

<a id="b1"></a>

对于给定的偏移量，设随机变量 X 表示模式中参与比较的字符数。我们有

<a id="b2"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^\infty\Pr\{X\ge i\}\quad\text{（由式 (C.28)）}
$$

<a id="b3"></a>

$$
=\sum^{m}_{i=1}\Pr\{X\ge i\}
$$

（因为当 i &gt; m 时，Pr {X = i} = 0）

<a id="b4"></a>

$$
\begin{aligned}&=\sum_{i=1}^{m}\frac{1}{d^{i-1}}\\&=\sum_{i=0}^{m-1}\left(\frac{1}{d}\right)^i\\&=\frac{\left(\frac{1}{d}\right)^m-1}{\left(\frac{1}{d}\right)-1}\quad\text{（由式 (A.6)）}\\&=\frac{1-d^{-m}}{1-d^{-1}}.\end{aligned}
$$

<a id="b5"></a>

由期望的线性性质，对所有 n − m + 1 个可能的偏移量求和，得到字符比较次数的期望为

<a id="b6"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}.
$$

<a id="b7"></a>

由于 d ≥ 2，我们有

<a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\frac{1-d^{-m}}{1-d^{-1}}&\le\frac{1-d^{-m}}{1-\frac{1}{2}}\\&=2(1-d^{-m})\\&< 2,\allowbreak\end{aligned}
$$

<a id="b10"></a>

从而

<a id="b11"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}<2(n-m+1).
$$
