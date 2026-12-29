# 练习 5.2-4 解答

原版第 116 页 · [English](../en/clrs-sup-2-s-5-2-4.md) · [目录](../目录.md)

[原题](clrs-5-2.md#b43)

<a id="b0"></a>

由[练习 5.2-3](clrs-5-2.md#b42) 可知，两枚骰子的点数之和的期望为 7（在 7n/2 中取 n = 2）。

<a id="b1"></a>

对于正常掷第一枚骰子、将第二枚骰子的点数设为与第一枚相同的情形，定义指示器随机变量

<a id="b2"></a>

X<sub>i</sub> = I {i 是第一枚骰子掷出的点数}.

<a id="b3"></a>

对 i = 1, …, 6，有 E \[X<sub>i</sub>\] = 1/6。定义随机变量 Y 为两枚骰子的点数之和，则

<a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\mathrm E[Y]&=\sum_{i=1}^6 2i\mathrm E[X_i]\\&=\sum_{i=1}^6 2i\frac16\\&=\frac13\sum_{i=1}^6 i\\&= 7.\end{aligned}
$$

<a id="b6"></a>

对于正常掷第一枚骰子、将第二枚骰子的点数设为 7 减去第一枚骰子的点数的情形，仍像上面那样定义指示器随机变量 X<sub>i</sub> 和变量 Y。这时有

<a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\mathrm E[Y]&=\sum_{i=1}^6(i+(7-i))\mathrm E[X_i]\\&=\sum_{i=1}^6 7\cdot\frac16\\&= 7.\end{aligned}
$$
