# Solution to Exercise 23.2-5

Source pages 593–594 · [中文](../zh/clrs-sup-2-s-23-2-5.md) · [目录](../目录.md)

[Question](clrs-23-2.md#b45)

<a id="b0"></a>

The alternative definition of Π is incorrect. Try it on the following matrix W:

<a id="b1"></a>

$$
\begin{bmatrix}0&1&\infty&\infty\\\infty&0&-3&1\\\infty&3&0&4\\\infty&\infty&\infty&0\end{bmatrix}.
$$

<a id="b2"></a>

The resulting Π matrix should be

<a id="b3"></a>

$$
\begin{bmatrix}\mathrm{NIL}&1&2&2\\\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&3\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\end{bmatrix},
$$

<a id="b4"></a>

but instead comes to

<a id="b5"></a>

$$
\begin{bmatrix}\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&2&\mathrm{NIL}\end{bmatrix}.
$$
