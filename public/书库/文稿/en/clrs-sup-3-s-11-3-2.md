# Solution to Exercise 11.3-2

Source page 144 · [中文](../zh/clrs-sup-3-s-11-3-2.md) · [目录](../目录.md)

[Question](clrs-11-3.md#b105)

<a id="b0"></a>

Apply the division method’s hash function h(k) = k mod m on one character at a time, accumulating the values. That is, for a string s = ⟨s<sub>1</sub>, …, s<sub>r</sub>⟩, compute

<a id="b1"></a>

$$
\textstyle h(s)=\sum^{r}_{i=1}(s_{i}\bmod m).
$$
