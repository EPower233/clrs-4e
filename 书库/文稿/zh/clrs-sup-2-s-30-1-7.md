# 练习 30.1-7 解答

原版第 692 页 · [English](../en/clrs-sup-2-s-30-1-7.md) · [目录](../目录.md)

[原题](clrs-30-1.md#b64)

<a id="b0"></a><a id="b1"></a>

构造次数界为 10n 的多项式 $A(x)=\sum^{10n-1}_{j=0}a_{j}x^{j}$，其中 a<sub>j</sub> = 1 的条件是 j ∈ A，否则 a<sub>j</sub> = 0。

<a id="b2"></a><a id="b3"></a>

用同样的方法构造 B(x)，令 $B(x)=\sum^{10n-1}_{j=0}b_{j}x^{j}$，其中若 j ∈ B，则 b<sub>j</sub> = 1，否则 b<sub>j</sub> = 0。

<a id="b4"></a>

用[第 30.1 节](clrs-30-1.md)介绍的方法将 A(x) 与 B(x) 相乘，在 O(n lg n) 时间内得到乘积 C(x)。

<a id="b5"></a>

要找出 C 的元素，考察 C(x) 中的每一项 c<sub>j</sub>x<sup>j</sup>。若 c<sub>j</sub> 为正，则 j ∈ C。C 中每个元素表示为 A 和 B 中各一个元素之和的方式数为 c<sub>j</sub>，因为产生系数 c<sub>j</sub> 的各次乘法涵盖了从 A 和 B 中各取一个元素相加得到 C 中相应元素的所有可能方式。
