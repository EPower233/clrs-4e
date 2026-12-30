# 练习 4.4-3 解答

原版第 43 页 · [English](../en/clrs-sup-3-s-4-4-3.md) · [目录](../目录.md)

[原题](clrs-4-4.md#b47)

<a id="b0"></a>

为了用代入法证明 T(n) = Ω(n lg n)，我们猜测 T(n) ≥ dn lg n，其中 d &gt; 0 为待选的常数。设 c &gt; 0 是递归式中 Θ(n) 项的常数，得到

<a id="b1"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{3}\right)+T\left(\frac{2n}{3}\right)+cn\\&\ge\left(\frac{dn}{3}\right)\lg\left(\frac{n}{3}\right)+\left(\frac{2dn}{3}\right)\lg\left(\frac{2n}{3}\right)+cn\\&=\left(\frac{dn}{3}\right)\lg n-\left(\frac{dn}{3}\right)\lg 3+\left(\frac{2dn}{3}\right)\lg n+\left(\frac{2dn}{3}\right)\lg\left(\frac{2}{3}\right)+cn\\&=dn\lg n-\left(\frac{dn}{3}\right)\lg 3+\left(\frac{2dn}{3}\right)\lg\left(\frac{2}{3}\right)+cn\\&\ge dn\lg n\end{aligned}
$$

<a id="b2"></a>

只要 −(dn/3) lg 3 + (2dn/3) lg(2/3) + cn ≥ 0 即可。这个要求等价于 d ≤ c/((1/3) lg 3 − (2/3) lg(2/3))。由于右端的分母为正，可以选出这样的 d &gt; 0。因此，T(n) = Ω(n lg n)。又因为教材已经证明了 T(n) = O(n lg n)，所以 T(n) = Θ(n lg n)。
