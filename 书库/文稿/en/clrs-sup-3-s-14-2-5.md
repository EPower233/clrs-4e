# Solution to Exercise 14.2-5

Source pages 184–185 · [中文](../zh/clrs-sup-3-s-14-2-5.md) · [目录](../目录.md)

[Question](clrs-14-2.md#b55)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Each time the l-loop executes, the i-loop executes n − l + 1 times. Each time the i-loop executes, the k-loop executes j − i = l − 1 times, each time referencing m twice. Thus the total number of times that an entry of m is referenced while computing other entries is $\sum^{n}_{l=2}2(n-l+1)(l-1)$. Thus,

<a id="b2"></a>

$$
\begin{aligned}\sum_{i=1}^n\sum_{j=i}^n R(i,j)&=\sum_{l=2}^n2(n-l+1)(l-1)\\ &=2\sum_{l=1}^{n-1}(n-l)l\\ &=2\sum_{l=1}^{n-1}nl-2\sum_{l=1}^{n-1}l^2\\ &=2\frac{n(n-1)n}2-2\frac{(n-1)n(2n-1)}6\\ &=n^3-n^2-\frac{2n^3-3n^2+n}3\\ &=\frac{n^3-n}3.\end{aligned}
$$
