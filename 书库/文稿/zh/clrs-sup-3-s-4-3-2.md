# 练习 4.3-2 解答

原版第 39 页 · [English](../en/clrs-sup-3-s-4-3-2.md) · [目录](../目录.md)

[原题](clrs-4-3.md#b51)

<a id="b0"></a>

我们要求解递归式 T(n) = 4T(n/2) + n。若假设 T(n) ≤ cn<sup>2</sup>，则代入法证明会失败：

<a id="b1"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{2}\right)+n\\&\le 4c\left(\frac n2\right)^2+n\\&=cn^2+n,\end{aligned}
$$

<a id="b2"></a>

这个值大于 cn<sup>2</sup>。为使代入法证明可行，减去一个低阶项，假设 T(n) ≤ cn<sup>2</sup> − dn，其中 d 由我们选取。现在，

<a id="b3"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{2}\right)+n\\&\le 4\left(c\left(\frac n2\right)^2-\frac{dn}{2}\right)+n\\&=cn^2-2dn+n,\end{aligned}
$$

<a id="b4"></a>

若 d ≥ 1，则上式小于或等于 cn<sup>2</sup> − dn。
