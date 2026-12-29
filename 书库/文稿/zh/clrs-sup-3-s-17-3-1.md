# 练习 17.3-1 解答

原版第 257 页 · [English](../en/clrs-sup-3-s-17-3-1.md) · [目录](../目录.md)

[原题](clrs-17-3.md#b49)

<a id="b0"></a>

在 `LEFT-ROTATE` 末尾增加以下两行。

<a id="b1"></a>

$$
x.\max  = \max  \{ x.\mathrm{int}.\mathrm{high},\allowbreak  x.\mathrm{left}.\max ,\allowbreak  x.\mathrm{right}.\max \}  y.\max  = \max  \{ y.\mathrm{int}.\mathrm{high},\allowbreak  x.\max ,\allowbreak  y.\mathrm{right}.\max \}
$$
