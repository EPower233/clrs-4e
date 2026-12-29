# Solution to Exercise 3.1-1

Source page 55 · [中文](../zh/clrs-sup-2-s-3-1-1.md) · [目录](../目录.md)

[Question](clrs-3-1.md#b23)

<a id="b0"></a>

If the input size n is not an exact multiple of 3, then divide the array A so that the leftmost and middle sections have ⌊n/3⌋ positions each, and the rightmost section has n − 2 ⌊n/3⌋ &gt; ⌊n/3⌋ positions. Use the same argument as in the book, but for an input that has the ⌊n/3⌋ largest values starting in the leftmost section. Each such value must move through the middle ⌊n/3⌋ positions en route to its final position in the rightmost section, one position at a time. Therefore, the total number of executions of line 6 of `INSERTION-SORT` is at least

<a id="b1"></a>

$$
\left\lfloor\frac{n}{3}\right\rfloor\cdot\left\lfloor\frac{n}{3}\right\rfloor>\left(\frac{n}{3}-1\right)\left(\frac{n}{3}-1\right)
$$

(by equation (3.2))

<a id="b2"></a>

$$
\begin{aligned}&=\frac{n^{2}}{9}-\frac{2n}{3}+1\\&=\Omega(n^{2}).\end{aligned}
$$
