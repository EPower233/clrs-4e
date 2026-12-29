# Solution to Exercise 13.4-7

Source page 312 · [中文](../zh/clrs-sup-2-s-13-4-7.md) · [目录](../目录.md)

[Question](clrs-13-4.md#b47)

<a id="b0"></a>

Case 1 occurs only if x’s sibling w is red. If x.p were red, then there would be two reds in a row, namely x.p (which is also w.p) and w, and these two red nodes would have been consecutive even before calling `RB-DELETE`.
