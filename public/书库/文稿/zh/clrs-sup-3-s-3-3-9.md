# 练习 3.3-9 解答

原版第 29 页 · [English](../en/clrs-sup-3-s-3-3-9.md) · [目录](../目录.md)

[原题](clrs-3-3.md#b118)

<a id="b0"></a>

若 k lg k = Θ(n)，则由第 61 页的对称性可得 n = Θ(k lg k)。两边取自然对数得 lg n = Θ(lg(k lg k)) = Θ(lg k + lg lg k) = Θ(lg k)（略去低阶项 lg lg k）。于是有

<a id="b1"></a>

$$
\frac{n}{\lg n}=\frac{\Theta(k\lg k)}{\Theta(\lg k)}=\Theta\left(\frac{k\lg k}{\lg k}\right)=\Theta(k).
$$

<a id="b2"></a>

再次应用对称性可得 k = Θ(n/ lg n)。
