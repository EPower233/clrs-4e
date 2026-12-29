# Solution to Exercise 19.2-3

Source page 265 · [中文](../zh/clrs-sup-3-s-19-2-3.md) · [目录](../目录.md)

[Question](clrs-19-2.md#b21)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

We want to show how to assign O(1) charges to `MAKE-SET` and `FIND-SET` and an O(lg n) charge to `UNION` such that the charges for a sequence of these operations are enough to cover the cost of the sequence—O(m + n lg n), according to the theorem. When talking about the charge for each kind of operation, it is helpful to also be able to talk about the number of each kind of operation.

<a id="b2"></a>

Consider the usual sequence of m `MAKE-SET`, `UNION`, and `FIND-SET` operations, n of which are `MAKE-SET` operations, and let u &lt; n be the number of `UNION` operations. (Recall the discussion in [Section 19.1](clrs-19-1.md) about there being at most n − 1 `UNION` operations.) Then there are n `MAKE-SET` operations, u `UNION` operations, and m − n − u `FIND-SET` operations.

<a id="b3"></a>

The theorem didn’t separately name the number u of `UNION` operations; rather, it bounded the number by n. If you go through the proof of the theorem with u `UNION` operations, you get the time bound O(m − u + u lg u) = O(m + u lg u) for the sequence of operations. That is, the actual time taken by the sequence of operations is at most c(m + u lg u), for some constant c.

<a id="b4"></a>

Thus, we want to assign operation charges such that

<a id="b5"></a>

(`MAKE-SET` charge) ⋅ n + (`FIND-SET` charge) ⋅ (m − n − u)

<a id="b6"></a>

$$
\begin{array}{l}+\,(\text{U}\scriptstyle\text{NION}\textstyle\text{ charge})\qquad\cdot\,u\\\hline\ge\,c(m+u\lg u),\end{array}
$$

<a id="b7"></a>

so that the amortized costs give an upper bound on the actual costs.

<a id="b8"></a>

The following assignments work, where c′ ≥ c is some constant:

<a id="b9"></a>

- `MAKE-SET`: c′

<a id="b10"></a>

- `FIND-SET`: c′

<a id="b11"></a>

- `UNION`: c′(lg n + 1)

<a id="b12"></a>

Substituting into the above sum gives

<a id="b13"></a>

$$
\begin{aligned}c^{\prime}n+c^{\prime}(m-n-u)+c^{\prime}(\lg n+1)u&=c^{\prime}m+c^{\prime}u\lg n\\&=c^{\prime}(m+u\lg n)\\&>c(m+u\lg u).\end{aligned}
$$
