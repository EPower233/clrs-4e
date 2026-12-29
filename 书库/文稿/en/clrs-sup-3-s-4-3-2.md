# Solution to Exercise 4.3-2

Source page 39 · [中文](../zh/clrs-sup-3-s-4-3-2.md) · [目录](../目录.md)

[Question](clrs-4-3.md#b51)

<a id="b0"></a>

We want to solve the recurrence T(n) = 4T(n/2) + n. Using the substitution method while assuming that T(n) ≤ cn<sup>2</sup> will fail:

<a id="b1"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{2}\right)+n\\&\le 4c\left(\frac n2\right)^2+n\\&=cn^2+n,\end{aligned}
$$

<a id="b2"></a>

which is greater than cn<sup>2</sup>. In order to make the substitution proof work, subtract off a lower-order term and assume that T(n) ≤ cn<sup>2</sup> − dn, where we get to choose d. Now,

<a id="b3"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{2}\right)+n\\&\le 4\left(c\left(\frac n2\right)^2-\frac{dn}{2}\right)+n\\&=cn^2-2dn+n,\end{aligned}
$$

<a id="b4"></a>

which is less than or equal to cn<sup>2</sup> − dn if d ≥ 1.
