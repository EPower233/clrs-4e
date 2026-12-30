# 练习 11.3-3 解答

原版第 144–145 页 · [English](../en/clrs-sup-3-s-11-3-3.md) · [目录](../目录.md)

[原题](clrs-11-3.md#b106)

<a id="b0"></a>

首先注意到，通过一系列两两交换字符的操作，可以生成任意排列。这一性质可以严格证明。直观地看，堆排序和快速排序都通过两两交换元素来工作，而且都必须能生成输入数组的任意排列。因此，只需证明，若字符串 x 可以由字符串 y 交换一对字符得到，则 x 和 y 散列到同一个值。

<a id="b1"></a>

用 x<sub>i</sub> 表示 x 的第 i 个字符，对 y 也采用类似记法。将 x 看成以 2<sup>p</sup> 为基数的数，其值为 $\sum^{n-1}_{i=0}x_{i}2^{ip}$，因此 $h(x)=\left(\sum_{i=0}^{n-1}x_i2^{ip}\right)\bmod(2^p-1)$。

<a id="b2"></a>

同理，$h(y)=\left(\sum_{i=0}^{n-1}y_i2^{ip}\right)\bmod(2^p-1)$。

<a id="b3"></a>

假设 x 和 y 都是含 n 个字符的字符串，除了位置 a 和 b 上的字符互换以外完全相同，即 x<sub>a</sub> = y<sub>b</sub> 且 y<sub>a</sub> = x<sub>b</sub>。不失一般性，令 a &gt; b。于是有

<a id="b4"></a>

$$
h(x)-h(y)=\left(\sum_{i=0}^{n-1}x_i2^{ip}\right)\bmod(2^p-1)-\left(\sum_{i=0}^{n-1}y_i2^{ip}\right)\bmod(2^p-1).
$$

<a id="b5"></a>

由于 0 ≤ h(x), h(y) &lt; 2<sup>p</sup> − 1，有 −(2<sup>p</sup> − 1) &lt; h(x) − h(y) &lt; 2<sup>p</sup> − 1。只要证明 (h(x) − h(y)) mod(2<sup>p</sup> − 1) = 0，就有 h(x) = h(y)。

<a id="b6"></a>

两个散列函数中的和式仅在下标 a 和 b 处不同，因此有

<a id="b7"></a>

$$
\begin{aligned}& (h(x)-h(y))\bmod(2^p-1)\\ &\qquad=((x_a2^{ap}+x_b2^{bp})-(y_a2^{ap}+y_b2^{bp}))\bmod(2^p-1)\\ &\qquad=((x_a2^{ap}+x_b2^{bp})-(x_b2^{ap}+x_a2^{bp}))\bmod(2^p-1)\\ &\qquad=((x_a-x_b)2^{ap}-(x_a-x_b)2^{bp})\bmod(2^p-1)\end{aligned}
$$

<a id="b8"></a>

$$
\begin{aligned}&=((x_{a}-x_{b})(2^{ap}-2^{bp}))\bmod(2^{p}-1)\\&=((x_{a}-x_{b})2^{bp}(2^{(a-b)p}-1))\bmod(2^{p}-1).\end{aligned}
$$

<a id="b9"></a>

根据式（A.6），

<a id="b10"></a>

$$
\sum_{i=0}^{a-b-1}2^{pi}=\frac{2^{(a-b)p}-1}{2^p-1},
$$

<a id="b11"></a>

两边同乘 2<sup>p</sup> − 1，得到 $2^{(a-b)p}-1=\left(\sum_{i=0}^{a-b-1}2^{pi}\right)(2^p-1)$。因此，

<a id="b12"></a><a id="b13"></a>

$$
\begin{aligned}&(h(x)-h(y))\bmod(2^p-1)\\&\;=\left((x_a-x_b)2^{bp}\left(\sum_{i=0}^{a-b-1}2^{pi}\right)(2^p-1)\right)\bmod(2^p-1)\\&= 0,\allowbreak\end{aligned}
$$

<a id="b14"></a>

因为其中一个因子为 2<sup>p</sup> − 1。

<a id="b15"></a>

我们已经证明 (h(x) − h(y)) mod(2<sup>p</sup> − 1) = 0，因此 h(x) = h(y)。
