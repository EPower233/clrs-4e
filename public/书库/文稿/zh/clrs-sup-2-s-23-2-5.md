# 练习 23.2-5 解答

原版第 593–594 页 · [English](../en/clrs-sup-2-s-23-2-5.md) · [目录](../目录.md)

[原题](clrs-23-2.md#b45)

<a id="b0"></a>

Π 的另一种定义不正确。可以用下面的矩阵 W 试一试。

<a id="b1"></a>

$$
\begin{bmatrix}0&1&\infty&\infty\\\infty&0&-3&1\\\infty&3&0&4\\\infty&\infty&\infty&0\end{bmatrix}.
$$

<a id="b2"></a>

所得的 Π 矩阵应该为

<a id="b3"></a>

$$
\begin{bmatrix}\mathrm{NIL}&1&2&2\\\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&3\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\end{bmatrix},
$$

<a id="b4"></a>

实际得到的却是

<a id="b5"></a>

$$
\begin{bmatrix}\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\end{bmatrix}.
$$
