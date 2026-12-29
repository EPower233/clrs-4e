# Solution to Exercise 17.3-1

Source page 257 · [中文](../zh/clrs-sup-3-s-17-3-1.md) · [目录](../目录.md)

[Question](clrs-17-3.md#b49)

<a id="b0"></a>

To the end of `LEFT-ROTATE`, add the following two lines:

<a id="b1"></a>

$$
x.\max  = \max  \{ x.\mathrm{int}.\mathrm{high},\allowbreak  x.\mathrm{left}.\max ,\allowbreak  x.\mathrm{right}.\max \}  y.\max  = \max  \{ y.\mathrm{int}.\mathrm{high},\allowbreak  x.\max ,\allowbreak  y.\mathrm{right}.\max \}
$$
