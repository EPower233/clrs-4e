# 练习 5.2-2 解答

原版第 114–115 页 · [English](../en/clrs-sup-2-s-5-2-2.md) · [目录](../目录.md)

[原题](clrs-5-2.md#b41)

<a id="b0"></a>

我们注意到三点：

<a id="b1"></a>

1\. 应聘者 1 总会被雇用。

<a id="b2"></a>

2\. 最优秀的应聘者，即排名为 n 的人，总会被雇用。

<a id="b3"></a>

3\. 若最优秀的应聘者是应聘者 1，那么只有这一人会被雇用。

<a id="b4"></a>

因此，要让 `HIRE-ASSISTANT` 恰好雇用两次，应聘者 1 的排名必须是 i ≤ n − 1，而且排名为 i + 1, i + 2, …, n − 1 的所有应聘者都必须在排名为 n 的应聘者之后接受面试。（当 i = n − 1 时，第二个条件自然成立。）

<a id="b5"></a>

设 E<sub>i</sub> 表示应聘者 1 的排名为 i 这一事件。显然，对任意给定的 i，都有 Pr {E<sub>i</sub>} = 1/n。

<a id="b6"></a>

用 j 表示最优秀的应聘者在面试顺序中的位置，令 F 表示应聘者 2, 3, …, j − 1 的排名都严格低于应聘者 1 的排名这一事件。已知事件 E<sub>i</sub> 发生时，若最优秀的应聘者是排名为 i + 1, i + 2, …, n 的 n − i 名应聘者中最先接受面试的人，事件 F 就会发生。因此，Pr {F | E<sub>i</sub>} = 1/(n − i)。

<a id="b7"></a>

最后一个事件记为 A，即 `HIRE-ASSISTANT` 恰好雇用两次。注意到事件 E<sub>1</sub>, E<sub>2</sub>, …, E<sub>n</sub> 两两互斥，有

<a id="b8"></a>

$$
\begin{aligned}A&=F\cap(E_{1}\cup E_{2}\cup\cdots\cup E_{n-1})\\&=(F\cap E_{1})\cup(F\cap E_{2})\cup\cdots\cup(F\cap E_{n-1}).\end{aligned}
$$

<a id="b9"></a>

以及

<a id="b10"></a>

$$
\Pr\{A\}=\sum^{n-1}_{i=1}\Pr\{F\cap E_{i}\}.
$$

<a id="b11"></a>

由式 (C.16)，

<a id="b12"></a>

$$
\begin{aligned}\Pr\{F\cap E_i\}&=\Pr\{F\mid E_i\}\Pr\{E_i\}\\&=\frac1{n-i}\cdot\frac1n,\end{aligned}
$$

<a id="b13"></a>

从而

<a id="b14"></a>

$$
\begin{aligned}\Pr\{A\}&=\sum_{i=1}^{n-1}\frac1{n-i}\cdot\frac1n\\&=\frac1n\sum_{i=1}^{n-1}\frac1{n-i}\\&=\frac1n\left(\frac1{n-1}+\frac1{n-2}+\cdots+\frac11\right)\\&=\frac1n\cdot H_{n-1},\end{aligned}
$$

<a id="b15"></a>

其中 H<sub>n−1</sub> 是第 n 个调和数。

> 校注　上式求和的分母从 1 到 n − 1，因此 Hₙ₋₁ 是第 n − 1 个调和数。原页文字误写为第 n 个。
