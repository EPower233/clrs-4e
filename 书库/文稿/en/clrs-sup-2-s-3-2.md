# Solution to Problem 3-2

Source page 61 · [中文](../zh/clrs-sup-2-s-3-2.md) · [目录](../目录.md)

[Question](clrs-3-problems.md#b9)

<a id="b0"></a>

|   | A | B | O | o | Ω | ω | Θ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <strong><em>a.</em></strong> | lg<sup>k</sup> n | n<sup>ϵ</sup> | yes | yes | no | no | no |
| <strong><em>b.</em></strong> | n<sup>k</sup> | c<sup>n</sup> | yes | yes | no | no | no |
| <strong><em>c.</em></strong> | $\sqrt{n}$ | n<sup>sin n</sup> | no | no | no | no | no |
| <strong><em>d.</em></strong> | 2<sup>n</sup> | 2<sup>n/2</sup> | no | no | yes | yes | no |
| <strong><em>e.</em></strong> | n<sup>lgc</sup> | c<sup>lg n</sup> | yes | no | yes | no | yes |
| <strong><em>f.</em></strong> | lg(n!) | lg(n<sup>n</sup>) | yes | no | yes | no | yes |

<a id="b1"></a>

Reasons:

<a id="b2"></a>

<strong><em>a.</em></strong> Any polylogarithmic function is little-oh of any polynomial function with a positive exponent.

<a id="b3"></a>

<strong><em>b.</em></strong> Any polynomial function is little-oh of any exponential function with a positive base.

> 校注　问题 3-2 的题干规定 c &gt; 1。第 (b) 项的理由中，“底数为正”应为“底数大于 1”。例如 c = 1/2 时，cⁿ 趋于 0，常数函数 1 并非它的小 o。表中按题设给出的判断正确。

<a id="b4"></a><a id="b5"></a>

<strong><em>c.</em></strong> The function sin n oscillates between −1 and 1. There is no value n<sub>0</sub> such that sin n is less than, greater than, or equal to 1/2 for all n ≥ n<sub>0</sub>, and so there is no value n<sub>0</sub> such that n<sup>sin n</sup> is less than, greater than, or equal to cn<sup>1/2</sup> for all $n \ge  n_{0}$.

<a id="b6"></a>

<strong><em>d.</em></strong> Take the limit of the quotient:

$$
\begin{aligned}\lim_{n\to\infty}\frac{2^n}{2^{\frac{n}{2}}}&=\lim_{n\to\infty}2^{\frac{n}{2}}=\infty\,.\end{aligned}
$$

<a id="b7"></a>

<strong><em>e.</em></strong> By equation (3.21), these quantities are equal.

<a id="b8"></a>

<strong><em>f.</em></strong> By equation (3.28), lg(n!) = Θ(n lg n). Since lg(n<sup>n</sup>) = n lg n, these functions are Θ of each other.
