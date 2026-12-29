# Solution to Exercise 2.3-4

Source page 15 · [中文](../zh/clrs-sup-3-s-2-3-4.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b56)

<a id="b0"></a>

The base case is when n = 2, and we have n lg n = 2 lg 2 = 2 ⋅ 1 = 2.

<a id="b1"></a>

For the inductive step, our inductive hypothesis is that T(n/2) = (n/2) lg(n/2). Then

<a id="b2"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+n\\&=2\left(\frac{n}{2}\right)\lg\left(\frac{n}{2}\right)+n\\&=n(\lg n-1)+n\\&=n\lg n-n+n\\&=n\lg n,\end{aligned}
$$

<a id="b3"></a>

which completes the inductive proof for exact powers of 2.
