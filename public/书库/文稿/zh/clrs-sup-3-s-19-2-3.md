# 练习 19.2-3 解答

原版第 265 页 · [English](../en/clrs-sup-3-s-19-2-3.md) · [目录](../目录.md)

[原题](clrs-19-2.md#b21)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

要说明如何对 `MAKE-SET` 和 `FIND-SET` 各收取 O(1) 的费用，对 `UNION` 收取 O(lg n) 的费用，使得对这些操作组成的序列所收取的费用足以支付整个序列的代价。根据定理，这一代价为 O(m + n lg n)。讨论每种操作的收费时，同时考察每种操作的次数会很有帮助。

<a id="b2"></a>

照例考虑由 m 次 `MAKE-SET`、`UNION` 和 `FIND-SET` 操作组成的序列，其中 n 次为 `MAKE-SET` 操作，并设 `UNION` 操作的次数为 u &lt; n。（回想[第 19.1 节](clrs-19-1.md)的讨论，`UNION` 操作至多有 n − 1 次。）于是，`MAKE-SET` 操作有 n 次，`UNION` 操作有 u 次，`FIND-SET` 操作有 m − n − u 次。

<a id="b3"></a>

定理中没有单独用 u 表示 `UNION` 操作的次数，只给出了上界 n。如果在定理的证明中按 u 次 `UNION` 操作来分析，就会得到操作序列的时间界 O(m − u + u lg u) = O(m + u lg u)。也就是说，对某个常数 c，该操作序列实际花费的时间至多为 c(m + u lg u)。

<a id="b4"></a>

因此，我们希望为各操作确定收费标准，使得

<a id="b5"></a>

（`MAKE-SET` 的收费）⋅ n +（`FIND-SET` 的收费）⋅ (m − n − u)

<a id="b6"></a>

$$
\begin{array}{l}+\,(\text{U}\scriptstyle\text{NION}\textstyle\text{ 的收费})\qquad\cdot\,u\\\hline\ge\,c(m+u\lg u),\end{array}
$$

<a id="b7"></a>

从而摊还代价给出了实际代价的上界。

<a id="b8"></a>

以下收费标准符合要求，其中 c′ ≥ c 是某个常数：

<a id="b9"></a>

- `MAKE-SET`: c′

<a id="b10"></a>

- `FIND-SET`: c′

<a id="b11"></a>

- `UNION`: c′(lg n + 1)

<a id="b12"></a>

代入上面的和式，得到

<a id="b13"></a>

$$
\begin{aligned}c^{\prime}n+c^{\prime}(m-n-u)+c^{\prime}(\lg n+1)u&=c^{\prime}m+c^{\prime}u\lg n\\&=c^{\prime}(m+u\lg n)\\&>c(m+u\lg u).\end{aligned}
$$
