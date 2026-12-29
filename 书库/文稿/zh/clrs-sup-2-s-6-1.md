# 思考题 6-1 解答

原版第 146 页 · [English](../en/clrs-sup-2-s-6-1.md) · [目录](../目录.md)

[原题](clrs-6-problems.md#b0)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

a. 对同一个输入数组运行过程 `BUILD-MAX-HEAP` 和 `BUILD-MAX-HEAP`′，得到的堆未必相同。考虑下面的反例。

<a id="b2"></a>

输入数组 A：

<a id="b3"></a>

$$
A\quad\begin{array}{|c|c|c|}\hline 1&2&3\\\hline\end{array}
$$

<a id="b4"></a>

`BUILD-MAX-HEAP`(A):

<a id="b5"></a>

![Diagram from Solution to Problem 6-1](../../assets/supfig/c148.svg)

<a id="b6"></a>

`BUILD-MAX-HEAP`′(A):

<a id="b7"></a>

![Diagram from Solution to Problem 6-1](../../assets/supfig/c149.svg)

<a id="b8"></a>

b. 由于共调用 n − 1 次 `MAX-HEAP-INSERT`，每次耗时 O(lg n)，因此直接得到时间上界 O(n lg n)。为证明下界 Ω(n lg n)，考虑输入数组严格递增的情形。每次调用 `MAX-HEAP-INSERT` 都会使 `HEAP-INCREASE-KEY` 一直上行到根。由于结点 i 的深度为 ⌊lg i⌋，总时间为

<a id="b9"></a>

$$
\begin{aligned}\sum_{i=1}^n\Theta(\lfloor\lg i\rfloor)&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta\left(\left\lfloor\lg\left\lceil \frac{n}{2}\right\rceil\right\rfloor\right)\\&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta\left(\left\lfloor\lg\left(\frac{n}{2}\right)\right\rfloor\right)\\&=\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta(\lfloor\lg n-1\rfloor)\\&\ge\left(\frac{n}{2}\right)\cdot\Theta(\lg n)\\&=\Omega(n\lg n).\end{aligned}
$$

<a id="b10"></a>

因此，在最坏情况下，`BUILD-MAX-HEAP` ′ 构造含 n 个元素的堆需要 Θ(n lg n) 时间。
