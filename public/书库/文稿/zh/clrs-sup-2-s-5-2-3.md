# 练习 5.2-3 解答

原版第 115 页 · [English](../en/clrs-sup-2-s-5-2-3.md) · [目录](../目录.md)

[原题](clrs-5-2.md#b42)

<a id="b0"></a>

对于 i = 1, 2, …, 6，定义指示器随机变量

<a id="b1"></a><a id="b2"></a>

$$
\begin{aligned}X_i&=\mathrm I\{i\text{ 为掷出的点数}\}\\&=\begin{cases}1&\text{若掷出 }i,\\0&\text{若未掷出 }i.\end{cases}\end{aligned}
$$

<a id="b3"></a>

由于掷出每个点数的概率都是 1/6，因此 E \[X<sub>i</sub>\] = 1/6，其中

<a id="b4"></a>

$$
i = 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  6 .
$$

<a id="b5"></a>

现在定义随机变量 Y<sub>j</sub>，其值为第 j 枚骰子掷出的点数，其中 j = 1, 2, …, n。于是，

<a id="b6"></a>

$$
\begin{aligned}\mathrm E[Y_j]&=\sum_{i=1}^6 i\mathrm E[X_i]\\&=\sum_{i=1}^6 i\frac16\\&=\frac16\sum_{i=1}^6 i\\&=\frac72.\end{aligned}
$$

<a id="b7"></a>

最后，定义随机变量 Z，等于 n 次掷骰所得的点数之和。我们要求的是 E\[Z\]。因此有

<a id="b8"></a>

$$
\begin{aligned}\mathrm E[Z]&=\sum_{j=1}^n\mathrm E[Y_j]\\&=\sum_{j=1}^n\frac72\\&=\frac{7n}{2},\end{aligned}
$$

<a id="b9"></a>

所以，n 次掷骰所得点数之和的期望为 7n/2。
