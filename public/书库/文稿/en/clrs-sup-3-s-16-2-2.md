# Solution to Exercise 16.2-2

Source pages 237–238 · [中文](../zh/clrs-sup-3-s-16-2-2.md) · [目录](../目录.md)

[Question](clrs-16-2.md#b18)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let c<sub>i</sub> = cost of ith operation.

<a id="b2"></a>

$$
c_i=\begin{cases}i&\text{if }i\text{ is an exact power of }2,\\1&\text{otherwise}.\end{cases}
$$

<a id="b3"></a>

Charge each operation $3 (amortized cost ĉ<sub>i</sub>).

<a id="b4"></a>

- If i is not an exact power of 2, pay $1, and store $2 as credit.

<a id="b5"></a>

- If i is an exact power of 2, pay $i, using stored credit.

<a id="b6"></a>

| Operation | Amortized cost | Actual cost | Credit remaining |
| --- | --- | --- | --- |
| 1 | 3 | 1 | 2 |
| 2 | 3 | 2 | 3 |
| 3 | 3 | 1 | 5 |
| 4 | 3 | 4 | 4 |
| 5 | 3 | 1 | 6 |
| 6 | 3 | 1 | 8 |
| 7 | 3 | 1 | 10 |
| 8 | 3 | 8 | 5 |
| 9 | 3 | 1 | 7 |
| 10 | 3 | 1 | 9 |
| ⋮ | ⋮ | ⋮ | ⋮ |

<a id="b7"></a>

Since the amortized cost is $3 per operation, $\displaystyle \sum^{n}_{i=1}\hat{c}_{i}=3n$.

<a id="b8"></a>

$$
\text{We know from Exercise 16.1-3 that }\sum_{i=1}^n c_i<3n.
$$

<a id="b9"></a>

Then we have $\displaystyle \sum^{n}_{i=1}\hat{c}_{i}\ge\sum^{n}_{i=1}c_{i}\Rightarrow$ credit = amortized cost − actual cost ≥ 0.

<a id="b10"></a>

Since the amortized cost of each operation is O(1), and the amount of credit never goes negative, the total cost of n operations is O(n).
