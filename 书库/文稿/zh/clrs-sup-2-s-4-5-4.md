# 练习 4.5-4 解答

原版第 92 页 · [English](../en/clrs-sup-2-s-4-5-4.md) · [目录](../目录.md)

[原题](clrs-4-5.md#b45)

<a id="b0"></a>

当 a = 1、b = 2 且 f(n) = lg n 时，要使 af(n/b) ≤ cf(n) 成立，就需要 (lg(n/2))/ lg n &lt; c。因为 lg(n/2) = lg n − 1，所以需要 (lg n − 1)/ lg n &lt; c。而对于任意常数 c &lt; 1，都有无穷多个 n 值使这个不等式不成立。

<a id="b1"></a>

此外，由于 $n^{\log_{b}a}=n^{0}$，不存在使 lg n = Ω(n<sup>ϵ</sup>) 成立的常数 ϵ &gt; 0。
