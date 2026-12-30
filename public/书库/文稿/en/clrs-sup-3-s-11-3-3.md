# Solution to Exercise 11.3-3

Source pages 144–145 · [中文](../zh/clrs-sup-3-s-11-3-3.md) · [目录](../目录.md)

[Question](clrs-11-3.md#b106)

<a id="b0"></a>

First, we observe that we can generate any permutation by a sequence of interchanges of pairs of characters. It’s possible to prove this property formally, but informally, consider that both heapsort and quicksort work by interchanging pairs of elements and that they have to be able to produce any permutation of their input array. Thus, it suffices to show that if string x can be derived from string y by interchanging a single pair of characters, then x and y hash to the same value.

<a id="b1"></a>

Let us denote the ith character in x by x<sub>i</sub>, and similarly for y. The interpretation of x in radix 2<sup>p</sup> is $\sum^{n-1}_{i=0}x_{i}2^{ip}$, and so $h(x)=\left(\sum_{i=0}^{n-1}x_i2^{ip}\right)\bmod(2^p-1)$.

<a id="b2"></a>

Similarly, $h(y)=\left(\sum_{i=0}^{n-1}y_i2^{ip}\right)\bmod(2^p-1)$.

<a id="b3"></a>

Suppose that x and y are identical strings of n characters except that the characters in positions a and b are interchanged: x<sub>a</sub> = y<sub>b</sub> and y<sub>a</sub> = x<sub>b</sub>. Without loss of generality, let a &gt; b. We have

<a id="b4"></a>

$$
h(x)-h(y)=\left(\sum_{i=0}^{n-1}x_i2^{ip}\right)\bmod(2^p-1)-\left(\sum_{i=0}^{n-1}y_i2^{ip}\right)\bmod(2^p-1).
$$

<a id="b5"></a>

Since 0 ≤ h(x), h(y) &lt; 2<sup>p</sup> − 1, we have that −(2<sup>p</sup> − 1) &lt; h(x) − h(y) &lt; 2<sup>p</sup> − 1. If we show that (h(x) − h(y)) mod(2<sup>p</sup> − 1) = 0, then h(x) = h(y).

<a id="b6"></a>

Since the sums in the hash functions are the same except for indices a and b, we have

<a id="b7"></a>

$$
\begin{aligned}& (h(x)-h(y))\bmod(2^p-1)\\ &\qquad=((x_a2^{ap}+x_b2^{bp})-(y_a2^{ap}+y_b2^{bp}))\bmod(2^p-1)\\ &\qquad=((x_a2^{ap}+x_b2^{bp})-(x_b2^{ap}+x_a2^{bp}))\bmod(2^p-1)\\ &\qquad=((x_a-x_b)2^{ap}-(x_a-x_b)2^{bp})\bmod(2^p-1)\end{aligned}
$$

<a id="b8"></a>

$$
\begin{aligned}&=((x_{a}-x_{b})(2^{ap}-2^{bp}))\bmod(2^{p}-1)\\&=((x_{a}-x_{b})2^{bp}(2^{(a-b)p}-1))\bmod(2^{p}-1).\end{aligned}
$$

<a id="b9"></a>

By equation (A.6),

<a id="b10"></a>

$$
\sum_{i=0}^{a-b-1}2^{pi}=\frac{2^{(a-b)p}-1}{2^p-1},
$$

<a id="b11"></a>

and multiplying both sides by 2<sup>p</sup> − 1, we get $2^{(a-b)p}-1=\left(\sum_{i=0}^{a-b-1}2^{pi}\right)(2^p-1)$. Thus,

<a id="b12"></a><a id="b13"></a>

$$
\begin{aligned}&(h(x)-h(y))\bmod(2^p-1)\\&\;=\left((x_a-x_b)2^{bp}\left(\sum_{i=0}^{a-b-1}2^{pi}\right)(2^p-1)\right)\bmod(2^p-1)\\&= 0,\allowbreak\end{aligned}
$$

<a id="b14"></a>

since one of the factors is 2<sup>p</sup> − 1.

<a id="b15"></a>

We have shown that (h(x) − h(y)) mod(2<sup>p</sup> − 1) = 0, and so h(x) = h(y).
