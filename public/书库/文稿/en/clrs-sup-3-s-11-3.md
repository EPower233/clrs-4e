# Solution to Problem 11-3

Source pages 148–150 · [中文](../zh/clrs-sup-3-s-11-3.md) · [目录](../目录.md)

[Question](clrs-11-problems.md#b11)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> A particular key is hashed to a particular slot with probability 1/n. Suppose we select a specific set of k keys. The probability that these k keys are inserted into the slot in question and that all other keys are inserted elsewhere is

<a id="b2"></a>

$$
\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}.
$$

<a id="b3"></a>

Since there are $\binom{n}{k}$ ways to choose our k keys, we get

<a id="b4"></a>

$$
Q_k=\left(\frac{1}{n}\right)^k\left(1-\frac{1}{n}\right)^{n-k}\binom{n}{k}.
$$

<a id="b5"></a>

<strong><em>b.</em></strong> For i = 1, 2, …, n, let X<sub>i</sub> be a random variable denoting the number of keys that hash to slot i, and let A<sub>i</sub> be the event that X<sub>i</sub> = k, i.e., that exactly k keys hash to slot i. From part (a), we have Pr {A} = Q<sub>k</sub>. Then,

<a id="b6"></a>

$$
\begin{aligned}P_{k}&=\Pr\{M=k\}\\&=\Pr\{\max\{X_{i}:1\le i\le n\}=k\}\end{aligned}
$$

<a id="b7"></a>

$$
=\Pr\{\text{there exists }i\text{ such that }X_i=k\text{ and that }X_i\le k\text{ for }i=1,2,\ldots,n\}
$$

<a id="b8"></a>

$$
\le\Pr\{\text{there exists }i\text{ such that }X_i=k\}
$$

<a id="b9"></a>

$$
= \Pr  \{ A_{1} ∪ A_{2} ∪ \cdots  ∪ A_{n}\}
$$

<a id="b10"></a>

$$
\le\Pr\{A_1\}+\Pr\{A_2\}+\cdots+\Pr\{A_n\}
$$

(by inequality (C.21))

<a id="b11"></a>

$$
= nQ_{k}.
$$

<a id="b12"></a>

<strong><em>c.</em></strong> We start by showing two facts. First, 1 − 1/n &lt; 1 and n − k ≥ 0, which imply that (1 − 1/n)<sup>n−k</sup> ≤ 1. Second, n!/(n − k)! = n ⋅ (n − 1) ⋅ (n − 2) ⋯(n − k + 1) &lt; n<sup>k</sup>. Using these facts, along with the simplification k! &gt; (k/e)<sup>k</sup> of equation (3.25), we have

<a id="b13"></a>

$$
Q_k=\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}\frac{n!}{k!(n-k)!}
$$

<a id="b14"></a>

$$
\begin{aligned}&\le\frac{n!}{n^kk!(n-k)!}&&\left(\left(1-\frac{1}{n}\right)^{n-k}<1\right)\\&<\frac{1}{k!}&&\left(\frac{n!}{(n-k)!}<n^k\right)\\&<\frac{e^k}{k^k}&&\left(k!>\left(\frac{k}{e}\right)^k\right).\end{aligned}
$$

<a id="b15"></a>

<strong><em>d.</em></strong> Notice that when n = 2, lg lg n = 0, so to be precise, we need to assume that n ≥ 3.

<a id="b16"></a>

In part (c), we showed that Q<sub>k</sub> &lt; e<sup>k</sup>/k<sup>k</sup> for any k; in particular, this inequality holds for k<sub>0</sub>. Thus, it suffices to show that $e^{k_{0}}/k_{0}^{k_{0}}<1/n^{3}$ or, equivalently, that $n^{3}<k_{0}^{k_{0}}/e^{k_{0}}$.

<a id="b17"></a>

Taking logarithms of both sides gives an equivalent condition:

<a id="b18"></a>

$$
\begin{aligned}3\lg n&<k_0(\lg k_0-\lg e)\\&=\frac{c\lg n}{\lg\lg n}(\lg c+\lg\lg n-\lg\lg\lg n-\lg e).\end{aligned}
$$

<a id="b19"></a>

Dividing both sides by lg n gives the condition

<a id="b20"></a>

$$
\begin{aligned}3&<\frac{c}{\lg\lg n}(\lg c+\lg\lg n-\lg\lg\lg n-\lg e)\\&=c\left(1+\frac{\lg c-\lg e}{\lg\lg n}-\frac{\lg\lg\lg n}{\lg\lg n}\right).\end{aligned}
$$

<a id="b21"></a>

Let x be the last expression in parentheses:

<a id="b22"></a>

$$
x=\left(1+\frac{\lg c-\lg e}{\lg\lg n}-\frac{\lg\lg\lg n}{\lg\lg n}\right).
$$

<a id="b23"></a>

We need to show that there exists a constant c &gt; 1 such that 3 &lt; cx.

<a id="b24"></a>

Noting that lim<sub>n→∞</sub> x = 1, we see that there exists n<sub>0</sub> such that x ≥ 1/2 for all n ≥ n<sub>0</sub>. Thus, any constant c &gt; 6 works for n ≥ n<sub>0</sub>.

<a id="b25"></a>

We handle smaller values of n—in particular, 3 ≤ n &lt; n<sub>0</sub>—as follows. Since n is constrained to be an integer, there are a finite number of n in the range 3 ≤ n &lt; n<sub>0</sub>. We can evaluate the expression x for each such value of n and determine a value of c for which 3 &lt; cx for all values of n. The final value of c that we use is the larger of

<a id="b26"></a>

- 6, which works for all n ≥ n<sub>0</sub>, and

<a id="b27"></a>

- max {c: 3 &lt; cx and 3 ≤ n &lt; n<sub>0</sub>}, i.e., the largest value of c that we chose for the range 3 ≤ n &lt; n<sub>0</sub>.

<a id="b28"></a>

Thus, we have shown that $Q_{k_{0}}<1/n^{3}$, as desired.

<a id="b29"></a>

To see that P<sub>k</sub> &lt; 1/n<sup>2</sup> for k ≥ k<sub>0</sub>, we observe that by part (b), P<sub>k</sub> ≤ nQ<sub>k</sub> for all k. Choosing k = k<sub>0</sub> gives $P_{k_{0}}\le nQ_{k_{0}}<n\cdot(1/n^{3})=1/n^{2}$. For k &gt; k<sub>0</sub>, we will show that we can pick the constant c such that Q<sub>k</sub> &lt; 1/n<sup>3</sup> for all k ≥ k<sub>0</sub>, and thus conclude that P<sub>k</sub> &lt; 1/n<sup>2</sup> for all k ≥ k<sub>0</sub>.

<a id="b30"></a>

To pick c as required, we let c be large enough that k<sub>0</sub> &gt; 3 &gt; e. Then e/k &lt; 1 for all k ≥ k<sub>0</sub>, and so e<sup>k</sup>/k<sup>k</sup> decreases as k increases. Thus,

<a id="b31"></a>

$$
Q_{k} < \frac{e^{k}}{k^{k}}
$$

<a id="b32"></a>

$$
\begin{aligned}&\le \frac{e^{k_0}}{k^{k_0}}\\&=Q_{k_0}\\&<\frac{1}{n^3}\\\text{for }k&\ge k_0.\end{aligned}
$$

> 校注　上文给出的是 Qₖ 的上界。对 k ≥ k₀ &gt; e，应写成 Qₖ &lt; (e/k)^k ≤ (e/k₀)^k₀ &lt; 1/n³。这里不能把上界等同于 Qₖ₀。

<a id="b33"></a>

<strong><em>e.</em></strong> The expectation of M is

<a id="b34"></a>

$$
\begin{aligned}\mathrm{E}[M]&=\sum_{k=0}^nk\cdot\Pr\{M=k\}\\ &=\sum_{k=0}^{k_0}k\cdot\Pr\{M=k\}+\sum_{k=k_0+1}^nk\cdot\Pr\{M=k\}\\ &\le\sum_{k=0}^{k_0}k_0\cdot\Pr\{M=k\}+\sum_{k=k_0+1}^nn\cdot\Pr\{M=k\}\\ &\le k_0\sum_{k=0}^{k_0}\Pr\{M=k\}+n\sum_{k=k_0+1}^n\Pr\{M=k\}\\ &=k_0\cdot\Pr\{M\le k_0\}+n\cdot\Pr\{M>k_0\},\end{aligned}
$$

<a id="b35"></a>

which is what we needed to show, since k<sub>0</sub> = c lg n/ lg lg n.

<a id="b36"></a>

To show that E \[M\] = O(lg n/ lg lg n), note that Pr {M ≤ k<sub>0</sub>} ≤ 1 and

<a id="b37"></a>

$$
\begin{aligned}\Pr\{M>k_0\}&=\sum_{k=k_0+1}^n\Pr\{M=k\}\\ &=\sum_{k=k_0+1}^n P_k\\ &<\sum_{k=k_0+1}^n\frac{1}{n^2}\qquad\text{(by part (d))}\\ &<n\cdot\left(\frac{1}{n^2}\right)\\ &=\frac{1}{n}.\end{aligned}
$$

<a id="b38"></a>

We conclude that

<a id="b39"></a><a id="b40"></a>

$$
\begin{aligned}\mathrm{E}[M]&\le k_{0}\cdot1+n\cdot\left(\frac{1}{n}\right)\\&=k_{0}+1\\&= O\left(\frac{\lg n}{\lg \lg n}\right).\end{aligned}
$$
