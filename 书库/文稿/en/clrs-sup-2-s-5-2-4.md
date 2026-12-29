# Solution to Exercise 5.2-4

Source page 116 · [中文](../zh/clrs-sup-2-s-5-2-4.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b43)

<a id="b0"></a>

From [Exercise 5.2-3](clrs-5-2.md#b42), the expected value of the sum of two dice is 7 (7n/2 for n = 2).

<a id="b1"></a>

For the case in which the first die is rolled normally and the second die is set equal to the first die’s value, define the indicator random variable

<a id="b2"></a>

X<sub>i</sub> = I {i is rolled on the first die}.

<a id="b3"></a>

We have E \[X<sub>i</sub>\] = 1/6 for i = 1, …, 6. Define a random variable Y that is equal to the sum of the two dice, so that

<a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\mathrm E[Y]&=\sum_{i=1}^6 2i\mathrm E[X_i]\\&=\sum_{i=1}^6 2i\frac16\\&=\frac13\sum_{i=1}^6 i\\&= 7.\end{aligned}
$$

<a id="b6"></a>

For the case in which the first die is rolled normally and the second die is set to 7 minus the value of the first die, define the indicator random variables X<sub>i</sub> and Y as above. This time, we have

<a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\mathrm E[Y]&=\sum_{i=1}^6(i+(7-i))\mathrm E[X_i]\\&=\sum_{i=1}^6 7\cdot\frac16\\&= 7.\end{aligned}
$$
