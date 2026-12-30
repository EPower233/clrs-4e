# 练习 14.2-5 解答

原版第 350–351 页 · [English](../en/clrs-sup-2-s-14-2-5.md) · [目录](../目录.md)

[原题](clrs-14-2.md#b55)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

l 循环每执行一次，i 循环就执行 n − l + 1 次。i 循环每执行一次，k 循环就执行 j − i = l − 1 次，每次引用 m 两次。因此，在计算其他表项时，m 中各表项被引用的总次数为 $\sum^{n}_{l=2}2(n-l+1)(l-1)$。于是，

<a id="b2"></a>

$$
\begin{aligned}\sum_{i=1}^n\sum_{j=i}^n R(i,j)&=\sum_{l=2}^n2(n-l+1)(l-1)\\ &=2\sum_{l=1}^{n-1}(n-l)l\\ &=2\sum_{l=1}^{n-1}nl-2\sum_{l=1}^{n-1}l^2\\ &=2\frac{n(n-1)n}2-2\frac{(n-1)n(2n-1)}6\\ &=n^3-n^2-\frac{2n^3-3n^2+n}3\\ &=\frac{n^3-n}3.\end{aligned}
$$
