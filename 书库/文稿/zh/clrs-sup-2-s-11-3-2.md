# 练习 11.3-2 解答

原版第 264 页 · [English](../en/clrs-sup-2-s-11-3-2.md) · [目录](../目录.md)

[原题](clrs-11-3.md#b105)

<a id="b0"></a>

每次对一个字符应用除法散列法的散列函数 h(k) = k mod m，并累积所得的值。也就是说，对于字符串 s = ⟨s<sub>1</sub>, …, s<sub>r</sub>⟩，计算

<a id="b1"></a>

$$
\textstyle h(s)=\sum^{r}_{i=1}(s_{i}\bmod m).
$$
