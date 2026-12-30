# 练习 8.1-3 解答

原版第 179 页 · [English](../en/clrs-sup-2-s-8-1-3.md) · [目录](../目录.md)

[原题](clrs-8-1.md#b21)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

若排序算法对 m 种输入排列都能在线性时间内运行完毕，则决策树中由相应的 m 个叶结点及其祖先组成的部分，其高度 h 为线性量级。

<a id="b2"></a>

使用与[定理 8.1](clrs-8-1.md#b9) 的证明相同的论证，可以说明当 m = n!/2、n!/n 或 n!/2<sup>n</sup> 时，这不可能成立。

<a id="b3"></a>

由 2<sup>h</sup> ≥ m 得 h ≥ lg m。对于这里给出的 m 的所有可能取值，都有 lg m = Ω(n lg n)，因此 h = Ω(n lg n)。

<a id="b4"></a>

具体来说，利用式 (3.25)：

<a id="b5"></a>

$$
\begin{aligned}\lg\frac{n!}{2}&=\lg n!-1\ge n\lg n-n\lg e-1,\\ \lg\frac{n!}{n}&=\lg n!-\lg n\ge n\lg n-n\lg e-\lg n,\\ \lg\frac{n!}{2^n}&=\lg n!-n\ge n\lg n-n\lg e-n.\end{aligned}
$$
