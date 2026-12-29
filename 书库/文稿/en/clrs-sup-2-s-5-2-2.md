# Solution to Exercise 5.2-2

Source pages 114–115 · [中文](../zh/clrs-sup-2-s-5-2-2.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b41)

<a id="b0"></a>

We make three observations:

<a id="b1"></a>

1\. Candidate 1 is always hired.

<a id="b2"></a>

2\. The best candidate, i.e., the one whose rank is n, is always hired.

<a id="b3"></a>

3\. If the best candidate is candidate 1, then that is the only candidate hired.

<a id="b4"></a>

Therefore, in order for `HIRE-ASSISTANT` to hire exactly twice, candidate 1 must have rank i ≤ n − 1 and all candidates whose ranks are i + 1, i + 2, …, n − 1 must be interviewed after the candidate whose rank is n. (When i = n − 1, this second condition vacuously holds.)

<a id="b5"></a>

Let E<sub>i</sub> be the event in which candidate 1 has rank i; clearly, Pr {E<sub>i</sub>} = 1/n for any given value of i.

<a id="b6"></a>

Letting j denote the position in the interview order of the best candidate, let F be the event in which candidates 2, 3, …, j − 1 have ranks strictly less than the rank of candidate 1. Given that event E<sub>i</sub> has occurred, event F occurs when the best candidate is the first one interviewed out of the n − i candidates whose ranks are i + 1, i + 2, …, n. Thus, Pr {F | E<sub>i</sub>} = 1/(n − i).

<a id="b7"></a>

Our final event is A, which occurs when `HIRE-ASSISTANT` hires exactly twice. Noting that the events E<sub>1</sub>, E<sub>2</sub>, …, E<sub>n</sub> are disjoint, we have

<a id="b8"></a>

$$
\begin{aligned}A&=F\cap(E_{1}\cup E_{2}\cup\cdots\cup E_{n-1})\\&=(F\cap E_{1})\cup(F\cap E_{2})\cup\cdots\cup(F\cap E_{n-1}).\end{aligned}
$$

<a id="b9"></a>

and

<a id="b10"></a>

$$
\Pr\{A\}=\sum^{n-1}_{i=1}\Pr\{F\cap E_{i}\}.
$$

<a id="b11"></a>

By equation (C.16),

<a id="b12"></a>

$$
\begin{aligned}\Pr\{F\cap E_i\}&=\Pr\{F\mid E_i\}\Pr\{E_i\}\\&=\frac1{n-i}\cdot\frac1n,\end{aligned}
$$

<a id="b13"></a>

and so

<a id="b14"></a>

$$
\begin{aligned}\Pr\{A\}&=\sum_{i=1}^{n-1}\frac1{n-i}\cdot\frac1n\\&=\frac1n\sum_{i=1}^{n-1}\frac1{n-i}\\&=\frac1n\left(\frac1{n-1}+\frac1{n-2}+\cdots+\frac11\right)\\&=\frac1n\cdot H_{n-1},\end{aligned}
$$

<a id="b15"></a>

where H<sub>n−1</sub> is the nth harmonic number.

> 校注　上式求和的分母从 1 到 n − 1，因此 Hₙ₋₁ 是第 n − 1 个调和数。原页文字误写为第 n 个。
