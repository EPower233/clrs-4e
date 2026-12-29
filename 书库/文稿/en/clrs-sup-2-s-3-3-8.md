# Solution to Exercise 3.3-8

Source page 60 · [中文](../zh/clrs-sup-2-s-3-3-8.md) · [目录](../目录.md)

[Question](clrs-3-3.md#b115)

<a id="b0"></a>

We have two base cases: i = 0 and i = 1. For i = 0, we have

<a id="b1"></a><a id="b2"></a><a id="b3"></a>

$$
\begin{aligned}\frac{\varphi^0-\hat{\varphi}^0}{\sqrt{5}}&=\frac{1-1}{\sqrt{5}}\\&= 0\\&= F_{0},\allowbreak\end{aligned}
$$

<a id="b4"></a>

and for i = 1, we have

<a id="b5"></a><a id="b6"></a><a id="b7"></a>

$$
\begin{aligned}\frac{\phi^1-\hat\phi^1}{\sqrt5}&=\frac{(1+\sqrt5)-(1-\sqrt5)}{2\sqrt5}\\&=\frac{2\sqrt5}{2\sqrt5}\\&= 1\\&= F_{1}.\end{aligned}
$$

<a id="b8"></a>

For the inductive case, the inductive hypothesis is that $F_{i-1}=(\varphi^{i-1}-\hat{\varphi}^{i-1})/\sqrt{5}$ and $F_{i-2}=(\varphi^{i-2}-\hat{\varphi}^{i-2})/\sqrt{5}$. We have

<a id="b9"></a>

$$
F_i=F_{i-1}+F_{i-2}
$$

(equation (3.31))

<a id="b10"></a>

$$
\begin{aligned}&=\frac{\phi^{i-1}-\hat\phi^{i-1}}{\sqrt5}+\frac{\phi^{i-2}-\hat\phi^{i-2}}{\sqrt5}&&\text{(inductive hypothesis)}\\&=\frac{\phi^{i-2}(\phi+1)-\hat\phi^{i-2}(\hat\phi+1)}{\sqrt5}\\&=\frac{\phi^{i-2}\phi^2-\hat\phi^{i-2}\hat\phi^2}{\sqrt5}&&\text{(Exercise 3.3-7)}\\&=\frac{\phi^i-\hat\phi^i}{\sqrt5}.\end{aligned}
$$
