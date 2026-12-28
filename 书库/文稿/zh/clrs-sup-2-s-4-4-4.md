# 练习 4.4-4 解答

原版第 90–91 页 · [English](../en/clrs-sup-2-s-4-4-4.md) · [目录](../目录.md)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

$$
T(n) = T(\alpha n) + T((1 - \alpha )n) + cn
$$

<a id="b2"></a>

教材中给出了递归式 T(n) = T(n/3) + T(2n/3) + cn 的解。这个递归式可以用类似方法求解。

<a id="b3"></a>

不失一般性，令 α ≥ 1 − α，从而 0 &lt; 1 − α ≤ 1/2 且 1/2 ≤ α &lt; 1。

<a id="b4"></a>

![Diagram from Solution to Exercise 4.4-4](../../assets/supfig/c142.svg)

<a id="b5"></a>

递归树有 log<sub>1/(1−α)</sub> n 层是满的，每层贡献的代价为 cn，因此猜测下界为 Ω(n log<sub>1/(1−α)</sub> n) = Ω(n lg n)。整棵树有 log<sub>1/α</sub> n 层，每层贡献的代价 ≤ cn，因此猜测上界为 O(n log<sub>1/α</sub> n) = O(n lg n)。

<a id="b6"></a>

现在用代入法证明 T(n) = Θ(n lg n)。要证明上界，需要证明对于适当的常数 d &gt; 0，有 T(n) ≤ dn lg n。

<a id="b7"></a>

$$
\begin{aligned}T(n)&=T(\alpha n)+T((1-\alpha)n)+cn\\&\le d\alpha n\lg(\alpha n)+d(1-\alpha)n\lg((1-\alpha)n)+cn\\&=d\alpha n\lg\alpha+d\alpha n\lg n+d(1-\alpha)n\lg(1-\alpha)+d(1-\alpha)n\lg n+cn\\&=dn\lg n+dn(\alpha\lg\alpha+(1-\alpha)\lg(1-\alpha))+cn\\&\le dn\lg n,\end{aligned}
$$

<a id="b8"></a>

只要 dn(α lg α + (1 − α) lg(1 − α)) + cn ≤ 0 即可。这一条件等价于

<a id="b9"></a>

$$
d(\alpha  \lg  \alpha  + (1 - \alpha ) \lg (1 - \alpha )) \le  -c.
$$

<a id="b10"></a>

由于 1/2 ≤ α &lt; 1 且 0 &lt; 1 − α ≤ 1/2，所以 lg α &lt; 0 且 lg(1 − α) &lt; 0。于是 α lg α + (1 − α) lg(1 − α) &lt; 0，因此将不等式两边乘以这个因子时，需要把不等号反向，得到

<a id="b11"></a>

$$
d\ge\frac{-c}{\alpha\lg\alpha+(1-\alpha)\lg(1-\alpha)}
$$

<a id="b12"></a>

即

<a id="b13"></a>

$$
d\ge\frac{c}{-\alpha\lg\alpha+{}-(1-\alpha)\lg(1-\alpha)}.
$$

<a id="b14"></a>

右端的分数是正常数，所以只要选取任意大于或等于这个分数的 d 值即可。

<a id="b15"></a>

要证明下界，需要证明对于适当的常数 d &gt; 0，有 T(n) ≥ dn lg n。可以沿用上界的证明，把 ≤ 换成 ≥，就得到如下要求。

<a id="b16"></a>

$$
0<d\le\frac{c}{-\alpha\lg\alpha-(1-\alpha)\lg(1-\alpha)}.
$$

<a id="b17"></a>

因此，T(n) = Θ(n lg n)。
