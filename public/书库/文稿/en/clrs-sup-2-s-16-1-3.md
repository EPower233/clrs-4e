# Solution to Exercise 16.1-3

Source pages 429–430 · [中文](../zh/clrs-sup-2-s-16-1-3.md) · [目录](../目录.md)

[Question](clrs-16-1.md#b27)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let c<sub>i</sub> = cost of ith operation.

<a id="b2"></a>

$$
c_i=\begin{cases}i&\text{if }i\text{ is an exact power of }2,\\1&\text{otherwise}.\end{cases}
$$

<a id="b3"></a>

| Operation | Cost |
| --- | --- |
| 1 | 1 |
| 2 | 2 |
| 3 | 1 |
| 4 | 4 |
| 5 | 1 |
| 6 | 1 |
| 7 | 1 |
| 8 | 8 |
| 9 | 1 |
| 10 | 1 |
| ⋮ | ⋮ |

<a id="b4"></a>

n operations cost

<a id="b5"></a>

$$
\sum^{n}_{i=1}c_{i}\le n+\sum^{\lg n}_{j=0}2^{j}=n+(2n-1)<3n.
$$

<a id="b6"></a>

(Note: Ignoring floor in upper bound of $\sum2^{j}$.)

<a id="b7"></a>

$$
\text{Average cost of operation}=\frac{\text{Total cost}}{\text{\# operations}}<3.
$$

<a id="b8"></a>

By aggregate analysis, the amortized cost per operation = O(1).
