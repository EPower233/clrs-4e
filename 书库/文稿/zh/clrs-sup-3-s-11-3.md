# 思考题 11-3 解答

原版第 148–150 页 · [English](../en/clrs-sup-3-s-11-3.md) · [目录](../目录.md)

[原题](clrs-11-problems.md#b11)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

a. 一个给定的键散列到某个给定槽的概率为 1/n。假设选定了由 k 个键组成的一个特定集合。这 k 个键都插入指定的槽中，而其余所有键都插入别处的概率为

<a id="b2"></a>

$$
\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}.
$$

<a id="b3"></a>

由于选择这 k 个键有 $\binom{n}{k}$ 种方法，得到

<a id="b4"></a>

$$
Q_k=\left(\frac{1}{n}\right)^k\left(1-\frac{1}{n}\right)^{n-k}\binom{n}{k}.
$$

<a id="b5"></a>

b. 对于 i = 1, 2, …, n，令随机变量 X<sub>i</sub> 表示散列到槽 i 的键的个数，令 A<sub>i</sub> 表示事件 X<sub>i</sub> = k，即恰好有 k 个键散列到槽 i。由 (a) 得 Pr {A} = Q<sub>k</sub>。于是，

<a id="b6"></a>

$$
\begin{aligned}P_{k}&=\Pr\{M=k\}\\&=\Pr\{\max\{X_{i}:1\le i\le n\}=k\}\end{aligned}
$$

<a id="b7"></a>

$$
=\Pr\{\text{存在 }i\text{ 使 }X_i=k\text{，且对所有 }i=1,2,\ldots,n\text{ 都有 }X_i\le k\}
$$

<a id="b8"></a>

$$
\le\Pr\{\text{存在 }i\text{ 使 }X_i=k\}
$$

<a id="b9"></a>

$$
= \Pr  \{ A_{1} ∪ A_{2} ∪ \cdots  ∪ A_{n}\}
$$

<a id="b10"></a>

$$
\le\Pr\{A_1\}+\Pr\{A_2\}+\cdots+\Pr\{A_n\}
$$

（由不等式 (C.21)）

<a id="b11"></a>

$$
= nQ_{k}.
$$

<a id="b12"></a>

c. 首先说明两个事实。第一，1 − 1/n &lt; 1 且 n − k ≥ 0，由此得 (1 − 1/n)<sup>n−k</sup> ≤ 1。第二，n!/(n − k)! = n ⋅ (n − 1) ⋅ (n − 2) ⋯(n − k + 1) &lt; n<sup>k</sup>。利用这些事实和式 (3.25) 的简化形式 k! &gt; (k/e)<sup>k</sup>，得到

<a id="b13"></a>

$$
Q_k=\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}\frac{n!}{k!(n-k)!}
$$

<a id="b14"></a>

$$
\begin{aligned}&\le\frac{n!}{n^kk!(n-k)!}&&\left(\left(1-\frac{1}{n}\right)^{n-k}<1\right)\\&<\frac{1}{k!}&&\left(\frac{n!}{(n-k)!}<n^k\right)\\&<\frac{e^k}{k^k}&&\left(k!>\left(\frac{k}{e}\right)^k\right).\end{aligned}
$$

<a id="b15"></a>

d. 注意，当 n = 2 时，lg lg n = 0，因此严格来说需要假设 n ≥ 3。

<a id="b16"></a>

在 (c) 中，我们已经证明对任意 k 都有 Q<sub>k</sub> &lt; e<sup>k</sup>/k<sup>k</sup>。特别地，该不等式对 k<sub>0</sub> 也成立。因此，只需证明 $e^{k_{0}}/k_{0}^{k_{0}}<1/n^{3}$，或等价地证明 $n^{3}<k_{0}^{k_{0}}/e^{k_{0}}$。

<a id="b17"></a>

两边取对数，得到一个等价条件。

<a id="b18"></a>

$$
\begin{aligned}3\lg n&<k_0(\lg k_0-\lg e)\\&=\frac{c\lg n}{\lg\lg n}(\lg c+\lg\lg n-\lg\lg\lg n-\lg e).\end{aligned}
$$

<a id="b19"></a>

两边同除以 lg n，得到条件

<a id="b20"></a>

$$
\begin{aligned}3&<\frac{c}{\lg\lg n}(\lg c+\lg\lg n-\lg\lg\lg n-\lg e)\\&=c\left(1+\frac{\lg c-\lg e}{\lg\lg n}-\frac{\lg\lg\lg n}{\lg\lg n}\right).\end{aligned}
$$

<a id="b21"></a>

令 x 表示最后一个括号内的表达式。

<a id="b22"></a>

$$
x=\left(1+\frac{\lg c-\lg e}{\lg\lg n}-\frac{\lg\lg\lg n}{\lg\lg n}\right).
$$

<a id="b23"></a>

需要证明存在常数 c &gt; 1 使得 3 &lt; cx。

<a id="b24"></a>

注意到 lim<sub>n→∞</sub> x = 1，可知存在 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub> 都有 x ≥ 1/2。因此，当 n ≥ n<sub>0</sub> 时，任意常数 c &gt; 6 都符合要求。

<a id="b25"></a>

对于较小的 n 值，具体而言是 3 ≤ n &lt; n<sub>0</sub>，按如下方法处理。由于 n 必须是整数，范围 3 ≤ n &lt; n<sub>0</sub> 内的 n 只有有限多个。可以对每个这样的 n 值计算表达式 x，并确定一个 c 值，使得对 n 的所有取值都有 3 &lt; cx。最终采用的 c 值为以下两个数中较大的一个。

<a id="b26"></a>

- 6，它适用于所有 n ≥ n<sub>0</sub>，另一个数为

<a id="b27"></a>

- max {c: 3 &lt; cx 且 3 ≤ n &lt; n<sub>0</sub>}，即在范围 3 ≤ n &lt; n<sub>0</sub> 内选取的各个 c 值中最大的一个。

<a id="b28"></a>

这样就按要求证明了 $Q_{k_{0}}<1/n^{3}$。

<a id="b29"></a>

为了说明当 k ≥ k<sub>0</sub> 时有 P<sub>k</sub> &lt; 1/n<sup>2</sup>，注意根据 (b)，对所有 k 都有 P<sub>k</sub> ≤ nQ<sub>k</sub>。取 k = k<sub>0</sub> 得 $P_{k_{0}}\le nQ_{k_{0}}<n\cdot(1/n^{3})=1/n^{2}$。对于 k &gt; k<sub>0</sub>，我们将证明可以选取常数 c，使得对所有 k ≥ k<sub>0</sub> 都有 Q<sub>k</sub> &lt; 1/n<sup>3</sup>，从而得出对所有 k ≥ k<sub>0</sub> 都有 P<sub>k</sub> &lt; 1/n<sup>2</sup>。

<a id="b30"></a>

为了按要求选取 c，令 c 足够大，使得 k<sub>0</sub> &gt; 3 &gt; e。于是对所有 k ≥ k<sub>0</sub> 都有 e/k &lt; 1，所以 e<sup>k</sup>/k<sup>k</sup> 随 k 的增大而减小。因此，

<a id="b31"></a>

$$
Q_{k} < \frac{e^{k}}{k^{k}}
$$

<a id="b32"></a>

$$
\begin{aligned}&\le \frac{e^{k_0}}{k^{k_0}}\\&=Q_{k_0}\\&<\frac{1}{n^3}\\\text{其中 }k&\ge k_0.\end{aligned}
$$

> 校注　上文给出的是 Qₖ 的上界。对 k ≥ k₀ &gt; e，应写成 Qₖ &lt; (e/k)^k ≤ (e/k₀)^k₀ &lt; 1/n³。这里不能把上界等同于 Qₖ₀。

<a id="b33"></a>

e. M 的期望为

<a id="b34"></a>

$$
\begin{aligned}\mathrm{E}[M]&=\sum_{k=0}^nk\cdot\Pr\{M=k\}\\ &=\sum_{k=0}^{k_0}k\cdot\Pr\{M=k\}+\sum_{k=k_0+1}^nk\cdot\Pr\{M=k\}\\ &\le\sum_{k=0}^{k_0}k_0\cdot\Pr\{M=k\}+\sum_{k=k_0+1}^nn\cdot\Pr\{M=k\}\\ &\le k_0\sum_{k=0}^{k_0}\Pr\{M=k\}+n\sum_{k=k_0+1}^n\Pr\{M=k\}\\ &=k_0\cdot\Pr\{M\le k_0\}+n\cdot\Pr\{M>k_0\},\end{aligned}
$$

<a id="b35"></a>

由于 k<sub>0</sub> = c lg n/ lg lg n，这正是要证明的结论。

<a id="b36"></a>

要证明 E \[M\] = O(lg n/ lg lg n)，注意到 Pr {M ≤ k<sub>0</sub>} ≤ 1 且

<a id="b37"></a>

$$
\begin{aligned}\Pr\{M>k_0\}&=\sum_{k=k_0+1}^n\Pr\{M=k\}\\ &=\sum_{k=k_0+1}^n P_k\\ &<\sum_{k=k_0+1}^n\frac{1}{n^2}\qquad\text{（由第（d）问）}\\ &<n\cdot\left(\frac{1}{n^2}\right)\\ &=\frac{1}{n}.\end{aligned}
$$

<a id="b38"></a>

可以得出

<a id="b39"></a><a id="b40"></a>

$$
\begin{aligned}\mathrm{E}[M]&\le k_{0}\cdot1+n\cdot\left(\frac{1}{n}\right)\\&=k_{0}+1\\&= O\left(\frac{\lg n}{\lg \lg n}\right).\end{aligned}
$$
