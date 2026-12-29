# Solution to Exercise 5.2-3

Source page 115 · [中文](../zh/clrs-sup-2-s-5-2-3.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b42)

<a id="b0"></a>

For i = 1, 2, …, 6, define the indicator random variable

<a id="b1"></a><a id="b2"></a>

$$
\begin{aligned}X_i&=\mathrm I\{i\text{ is rolled}\}\\&=\begin{cases}1&\text{if }i\text{ is rolled},\\0&\text{if }i\text{ is not rolled}.\end{cases}\end{aligned}
$$

<a id="b3"></a>

Since each face value has a probability of 1/6 of being rolled, E \[X<sub>i</sub>\] = 1/6, for

<a id="b4"></a>

$$
i = 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  6 .
$$

<a id="b5"></a>

Now define a random variable Y<sub>j</sub> that is equal to the value rolled on die j, where j = 1, 2, …, n. Then,

<a id="b6"></a>

$$
\begin{aligned}\mathrm E[Y_j]&=\sum_{i=1}^6 i\mathrm E[X_i]\\&=\sum_{i=1}^6 i\frac16\\&=\frac16\sum_{i=1}^6 i\\&=\frac72.\end{aligned}
$$

<a id="b7"></a>

Finally, define a random variable Z equal to the sum of the n dice rolls. We want to compute E\[Z\]. Therefore, we have

<a id="b8"></a>

$$
\begin{aligned}\mathrm E[Z]&=\sum_{j=1}^n\mathrm E[Y_j]\\&=\sum_{j=1}^n\frac72\\&=\frac{7n}{2},\end{aligned}
$$

<a id="b9"></a>

and so 7n/2 is the expected sum of n dice rolls.
