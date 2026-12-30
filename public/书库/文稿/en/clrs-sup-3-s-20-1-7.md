# Solution to Exercise 20.1-7

Source page 280 · [中文](../zh/clrs-sup-3-s-20-1-7.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b25)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

$$
BB^{\text{T}}(i,j)=\sum_{e\in E}b_{ie}b^{\text{T}}_{ej}=\sum_{e\in E}b_{ie}b_{je}.
$$

<a id="b2"></a>

- If i = j, then b<sub>ie</sub>b<sub>je</sub> = 1 (it is 1 ⋅ 1 or (−1) ⋅ (−1)) whenever e enters or leaves vertex i, and 0 otherwise.

<a id="b3"></a>

- If i ≠ j, then b<sub>ie</sub>b<sub>je</sub> = −1 when e = (i, j) or e = (j, i), and 0 otherwise.

<a id="b4"></a>

Thus,

<a id="b5"></a>

$$
BB^{\mathrm T}(i,j)=\begin{cases} \text{in-degree of }i+\text{out-degree of }i&\text{if }i=j,\\ -(\text{\# of edges connecting }i\text{ and }j)&\text{if }i\ne j. \end{cases}
$$
