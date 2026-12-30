# Solution to Exercise 32.2-4

Source page 399 · [中文](../zh/clrs-sup-3-s-32-2-4.md) · [目录](../目录.md)

[Question](clrs-32-2.md#b30)

<a id="b0"></a>

If files A and B are the same, then obviously A(x) = B(x). So now suppose that the files differ, but that A(x) = B(x) or, equivalently,

<a id="b1"></a>

$$
\left(\sum_{i=0}^{n-1}(a_i-b_i)x^i\right)\bmod q=0.
$$

<a id="b2"></a>

By [Exercise 31.4-4](clrs-31-4.md#b52), the polynomial $\sum^{n-1}_{i=0}(a_{i}-b_{i})x^{i}$ has at most n distinct zeros modulo q, so that there are at most n values of x such that A(x) = B(x). There are q &gt; 1000n choices for x, and so the probability that A(x) = B(x) is at most

<a id="b3"></a>

$$
\frac{n}{q} < \frac{n}{(1000n)} = \frac{1}{1000} .
$$
