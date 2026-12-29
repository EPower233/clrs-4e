# 练习 3.3-8 解答

原版第 29 页 · [English](../en/clrs-sup-3-s-3-3-8.md) · [目录](../目录.md)

[原题](clrs-3-3.md#b115)

<a id="b0"></a>

有两个基本情形，分别为 i = 0 和 i = 1。当 i = 0 时，有

<a id="b1"></a><a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}\frac{\varphi^0-\hat{\varphi}^0}{\sqrt{5}}&=\frac{1-1}{\sqrt{5}}\\&= 0\\&= F_{0},\allowbreak\end{aligned}
$$

<a id="b4"></a>

当 i = 1 时，有

<a id="b5"></a><a id="b6"></a><a id="b7"></a>

$$
\begin{aligned}\frac{\phi^1-\hat\phi^1}{\sqrt5}&=\frac{(1+\sqrt5)-(1-\sqrt5)}{2\sqrt5}\\&=\frac{2\sqrt5}{2\sqrt5}\\&= 1\\&= F_{1}.\end{aligned}
$$

<a id="b8"></a>

对于归纳情形，归纳假设为 $F_{i-1}=(\varphi^{i-1}-\hat{\varphi}^{i-1})/\sqrt{5}$ 且 $F_{i-2}=(\varphi^{i-2}-\hat{\varphi}^{i-2})/\sqrt{5}$。于是有

<a id="b9"></a>

$$
F_i=F_{i-1}+F_{i-2}
$$

（式 (3.31)）

<a id="b10"></a>

$$
\begin{aligned}&=\frac{\phi^{i-1}-\hat\phi^{i-1}}{\sqrt5}+\frac{\phi^{i-2}-\hat\phi^{i-2}}{\sqrt5}&&\text{(归纳假设)}\\&=\frac{\phi^{i-2}(\phi+1)-\hat\phi^{i-2}(\hat\phi+1)}{\sqrt5}\\&=\frac{\phi^{i-2}\phi^2-\hat\phi^{i-2}\hat\phi^2}{\sqrt5}&&\text{(练习 3.3-7)}\\&=\frac{\phi^i-\hat\phi^i}{\sqrt5}.\end{aligned}
$$
