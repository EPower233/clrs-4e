# 练习 20.1-7 解答

原版第 280 页 · [English](../en/clrs-sup-3-s-20-1-7.md) · [目录](../目录.md)

[原题](clrs-20-1.md#b25)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

$$
BB^{\text{T}}(i,j)=\sum_{e\in E}b_{ie}b^{\text{T}}_{ej}=\sum_{e\in E}b_{ie}b_{je}.
$$

<a id="b2"></a>

- 若 i = j，则每当 e 进入或离开顶点 i 时，都有 b<sub>ie</sub>b<sub>je</sub> = 1（即 1 ⋅ 1 或 (−1) ⋅ (−1)），否则乘积为 0。

<a id="b3"></a>

- 若 i ≠ j，则当 e = (i, j) 或 e = (j, i) 时，b<sub>ie</sub>b<sub>je</sub> = −1，否则乘积为 0。

<a id="b4"></a>

因此，

<a id="b5"></a>

$$
BB^{\mathrm T}(i,j)=\begin{cases} i\text{ 的入度}+i\text{ 的出度}&\text{若 }i=j,\\ -(\text{连接 }i\text{ 和 }j\text{ 的边数})&\text{若 }i\ne j. \end{cases}
$$
