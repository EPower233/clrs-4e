# 思考题 3-2 解答

原版第 30 页 · [English](../en/clrs-sup-3-s-3-2.md) · [目录](../目录.md)

[原题](clrs-3-problems.md#b9)

<a id="b0"></a>

|   | A | B | O | o | Ω | ω | Θ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <strong><em>a.</em></strong> | lg<sup>k</sup> n | n<sup>ϵ</sup> | 是 | 是 | 否 | 否 | 否 |
| <strong><em>b.</em></strong> | n<sup>k</sup> | c<sup>n</sup> | 是 | 是 | 否 | 否 | 否 |
| <strong><em>c.</em></strong> | $\sqrt{n}$ | n<sup>sin n</sup> | 否 | 否 | 否 | 否 | 否 |
| <strong><em>d.</em></strong> | 2<sup>n</sup> | 2<sup>n/2</sup> | 否 | 否 | 是 | 是 | 否 |
| <strong><em>e.</em></strong> | n<sup>lgc</sup> | c<sup>lg n</sup> | 是 | 否 | 是 | 否 | 是 |
| <strong><em>f.</em></strong> | lg(n!) | lg(n<sup>n</sup>) | 是 | 否 | 是 | 否 | 是 |

<a id="b1"></a>

理由如下。

<a id="b2"></a>

a. 任意多对数函数相对于任意指数为正的多项式函数都是小 o。

<a id="b3"></a>

b. 任意多项式函数相对于任意底数为正的指数函数都是小 o。

> 校注　问题 3-2 的题干规定 c &gt; 1。第 (b) 项的理由中，“底数为正”应为“底数大于 1”。例如 c = 1/2 时，cⁿ 趋于 0，常数函数 1 并非它的小 o。表中按题设给出的判断正确。

<a id="b4"></a><a id="b5"></a>

c. 函数 sin n 在 −1 和 1 之间振荡。不存在这样的 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub>，sin n 始终小于、始终大于或始终等于 1/2。因此，也不存在这样的 n<sub>0</sub>，使得 n<sup>sin n</sup> 小于、大于或等于 cn<sup>1/2</sup> 这三种关系中的某一种始终成立，适用于所有 $n \ge  n_{0}$。

<a id="b6"></a>

d. 对商取极限，得到

$$
\begin{aligned}\lim_{n\to\infty}\frac{2^n}{2^{\frac{n}{2}}}&=\lim_{n\to\infty}2^{\frac{n}{2}}=\infty\,.\end{aligned}
$$

<a id="b7"></a>

e. 由式 (3.21) 可知，这两个量相等。

<a id="b8"></a>

f. 由式 (3.28) 得 lg(n!) = Θ(n lg n)。由于 lg(n<sup>n</sup>) = n lg n，这两个函数互为对方的 Θ。
