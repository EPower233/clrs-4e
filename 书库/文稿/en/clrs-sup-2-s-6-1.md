# Solution to Problem 6-1

Source page 146 · [中文](../zh/clrs-sup-2-s-6-1.md) · [目录](../目录.md)

[Question](clrs-6-problems.md#b0)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> The procedures `BUILD-MAX-HEAP` and `BUILD-MAX-HEAP`′ do not always create the same heap when run on the same input array. Consider the following counterexample.

<a id="b2"></a>

Input array A:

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

<strong><em>b.</em></strong> An upper bound of O(n lg n) time follows immediately from there being n − 1 calls to `MAX-HEAP-INSERT`, each taking O(lg n) time. For a lower bound of Ω(n lg n), consider the case in which the input array is given in strictly increasing order. Each call to `MAX-HEAP-INSERT` causes `HEAP-INCREASE-KEY` to go all the way up to the root. Since the depth of node i is ⌊lg i⌋, the total time is

<a id="b9"></a>

$$
\begin{aligned}\sum_{i=1}^n\Theta(\lfloor\lg i\rfloor)&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta\left(\left\lfloor\lg\left\lceil \frac{n}{2}\right\rceil\right\rfloor\right)\\&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta\left(\left\lfloor\lg\left(\frac{n}{2}\right)\right\rfloor\right)\\&=\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\Theta(\lfloor\lg n-1\rfloor)\\&\ge\left(\frac{n}{2}\right)\cdot\Theta(\lg n)\\&=\Omega(n\lg n).\end{aligned}
$$

<a id="b10"></a>

In the worst case, therefore, `BUILD-MAX-HEAP`′ requires Θ(n lg n) time to build an n-element heap.
