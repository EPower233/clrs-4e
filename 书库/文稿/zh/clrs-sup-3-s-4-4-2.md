# 练习 4.4-2 解答

原版第 43 页 · [English](../en/clrs-sup-3-s-4-4-2.md) · [目录](../目录.md)

[原题](clrs-4-4.md#b46)

<a id="b0"></a>

我们猜测 L(n) ≥ dn，其中 d &gt; 0 是待选取的常数。有

<a id="b1"></a>

$$
\begin{aligned}L(n)&=L\left(\frac{n}{3}\right)+L\left(\frac{2n}{3}\right)\\&\ge \frac{dn}{3}+\frac{2dn}{3}\\&=dn.\end{aligned}
$$

<a id="b2"></a>

选取 d &gt; 0，使得对所有 n &lt; n<sub>0</sub> 都有 L(n) ≥ dn，即可完成证明。
