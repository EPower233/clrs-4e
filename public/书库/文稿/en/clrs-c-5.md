# ★ C.5 The tails of the binomial distribution

Source pages 1543–1552 · [中文](../zh/clrs-c-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.5 二项分布的尾部 · 第 719 页

<a id="b0"></a>

The probability of having at least, or at most, <em>k</em> successes in <em>n</em> Bernoulli trials, each with probability <em>p</em> of success, is often of more interest than the probability of having exactly <em>k</em> successes. In this section, we investigate the <strong><em>tails</em></strong> of the binomial distribution: the two regions of the distribution <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) that are far from the mean <em>np</em>. We’ll prove several important bounds on (the sum of all terms in) a tail.

<a id="b1"></a>

We first provide a bound on the right tail of the distribution <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>). To determine bounds on the left tail, simply invert the roles of successes and failures.

<a id="b2"></a>

> <strong><em>Theorem C.2</em></strong>

<a id="b3"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em>. Let <em>X</em> be the random variable denoting the total number of successes. Then for 0 ≤ <em>k</em> ≤ <em>n</em>, the probability of at least <em>k</em> successes is

<a id="b4"></a>

$$
\begin{aligned}\Pr\{X\ge k\}&=\sum_{i=k}^n b(i;n,p)\\&\le\binom nk p^k.\end{aligned}
$$

<a id="b5"></a>

<strong><em>Proof</em></strong> For <em>S</em> ⊆ {1, 2, … , <em>n</em>}, let <em>A</em><sub><em>S</em></sub> denote the event that the <em>i</em>th trial is a success for every <em>i</em> ∈ <em>S</em>. Since Pr {<em>A</em><sub><em>S</em></sub>} = <em>p</em><sup><em>k</em></sup>, where |<em>S</em>| = <em>k</em>, we have

<a id="b6"></a>

$$
\begin{aligned}\Pr\{X\ge k\}&=\Pr\{\text{there exists } S\subseteq\{1,2,\ldots,n\}:|S|=k\text{ and }A_S\}\\&=\Pr\left\{\bigcup_{S\subseteq\{1,2,\ldots,n\}:|S|=k}A_S\right\}\\&\le\sum_{S\subseteq\{1,2,\ldots,n\}:|S|=k}\Pr\{A_S\}\qquad\text{(by inequality (C.21) on page 1190)}\\&=\binom nk p^k.\end{aligned}
$$

▪

<a id="b7"></a>

The following corollary restates the theorem for the left tail of the binomial distribution. In general, we’ll leave it to you to adapt the proofs from one tail to the other.

<a id="b8"></a>

> <strong><em>Corollary C.3</em></strong>

<a id="b9"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em>. If <em>X</em> is the random variable denoting the total number of successes, then for 0 ≤ <em>k</em> ≤ <em>n</em>, the probability of at most <em>k</em> successes is

<a id="b10"></a>

$$
\begin{aligned}\Pr\{X\le k\}&=\sum_{i=0}^k b(i;n,p)\\&\le\binom n{n-k}(1-p)^{n-k}\\&=\binom nk(1-p)^{n-k}.\end{aligned}
$$

▪

<a id="b11"></a>

Our next bound concerns the left tail of the binomial distribution. Its corollary shows that, far from the mean, the left tail diminishes exponentially.

<a id="b12"></a>

> <strong><em>Theorem C.4</em></strong>

<a id="b13"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em> and failure with probability <em>q</em> = 1 − <em>p</em>. Let <em>X</em> be the random variable denoting the total number of successes. Then for 0 &lt; <em>k</em> &lt; <em>np</em>, the probability of fewer than <em>k</em> successes is

<a id="b14"></a>

$$
\begin{aligned}\Pr\{X<k\}&=\sum_{i=0}^{k-1} b(i;n,p)\\&<\frac{kq}{np-k}b(k;n,p).\end{aligned}
$$

<a id="b15"></a>

<strong><em>Proof</em></strong> We bound the series ∑<sub>i=0</sub><sup>k−1</sup> b(i; n, p) by a geometric series using the technique from [Section A.2](clrs-a-2.md), page 1147. For <em>i</em> = 1, 2, … , <em>k</em>, equation (C.45) gives

<a id="b16"></a>

$$
\begin{aligned}\frac{b(i-1;n,p)}{b(i;n,p)}&=\frac{iq}{(n-i+1)p}\\&<\frac{iq}{(n-i)p}\\&\le\frac{kq}{(n-k)p}.\end{aligned}
$$

<a id="b17"></a>

If we let

<a id="b18"></a>

$$
\begin{aligned}x&=\frac{kq}{(n-k)p}\\&<\frac{kq}{(n-np)p}\\&=\frac{kq}{nqp}\\&=\frac{k}{np}\\&<1,\end{aligned}
$$

<a id="b19"></a>

it follows that

<a id="b20"></a>

$$
b(i - 1; n,\allowbreak  p) < xb(i; n,\allowbreak  p)
$$

<a id="b21"></a>

for 0 &lt; <em>i</em> ≤ <em>k</em>. Iteratively applying this inequality <em>k</em> − <em>i</em> times gives

<a id="b22"></a>

$$
b(i; n,\allowbreak  p) < x^{k-i} b(k; n,\allowbreak  p)
$$

<a id="b23"></a>

for 0 ≤ <em>i</em> &lt; <em>k</em>, and hence

<a id="b24"></a>

$$
\begin{aligned}\sum_{i=0}^{k-1}b(i;n,p)&<\sum_{i=0}^{k-1} x^{k-i}b(k;n,p)\\&<b(k;n,p)\sum_{i=1}^\infty x^i\\&=\frac{x}{1-x}b(k;n,p)\\&=\frac{\frac{kq}{((n-k)p)}}{\frac{((n-k)p-kq)}{((n-k)p)}}b(k;n,p)\\&=\frac{kq}{np-kp-kq}b(k;n,p)\\&=\frac{kq}{np-k}b(k;n,p).\end{aligned}
$$

▪

<a id="b25"></a>

> <strong><em>Corollary C.5</em></strong>

<a id="b26"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em> and failure with probability <em>q</em> = 1 − <em>p</em>. Then for 0 &lt; <em>k</em> ≤ <em>np</em>/2, the probability of fewer than <em>k</em> successes is less than half the probability of fewer than <em>k</em> + 1 successes.

<a id="b27"></a>

<strong><em>Proof</em></strong> Because <em>k</em> ≤ <em>np</em>/2, we have

<a id="b28"></a>

$$
\begin{aligned}\frac{kq}{np-k}&\le\frac{\left(\frac{np}{2}\right)q}{np-\left(\frac{np}{2}\right)}\\&=\frac{\left(\frac{np}{2}\right)q}{\frac{np}{2}}\\&\le1,\end{aligned}\tag{C.46}
$$

<a id="b29"></a>

since <em>q</em> ≤ 1. Letting <em>X</em> be the random variable denoting the number of successes, [Theorem C.4](clrs-c-5.md#b12) and inequality (C.46) imply that the probability of fewer than <em>k</em> successes is

<a id="b30"></a>

$$
\Pr\{X<k\}=\sum_{i=0}^{k-1}b(i;n,p)<b(k;n,p).
$$

<a id="b31"></a>

Thus we have

<a id="b32"></a>

$$
\begin{aligned}\frac{\Pr\{X<k\}}{\Pr\{X<k+1\}}&=\frac{\sum_{i=0}^{k-1}b(i;n,p)}{\sum_{i=0}^k b(i;n,p)}\\&=\frac{\sum_{i=0}^{k-1}b(i;n,p)}{\sum_{i=0}^{k-1}b(i;n,p)+b(k;n,p)}\\&<\frac{1}{2},\end{aligned}
$$

<a id="b33"></a>

since ∑<sub>i=0</sub><sup>k−1</sup> b(i; n, p) &lt; b(k; n, p). ▪

<a id="b34"></a>

Bounds on the right tail follow similarly. [Exercise C.5-2](clrs-c-5.md#b71) asks you to prove them.

<a id="b35"></a>

> <strong><em>Corollary C.6</em></strong>

<a id="b36"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em>. Let <em>X</em> be the random variable denoting the total number of successes. Then for <em>np</em> &lt; <em>k</em> &lt; <em>n</em>, the probability of more than <em>k</em> successes is

<a id="b37"></a>

$$
\begin{aligned}\Pr\{X>k\}&=\sum_{i=k+1}^n b(i;n,p)\\&<\frac{(n-k)p}{k-np}b(k;n,p).\end{aligned}
$$

▪

<a id="b38"></a>

> <strong><em>Corollary C.7</em></strong>

<a id="b39"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where success occurs with probability <em>p</em> and failure with probability <em>q</em> = 1 − <em>p</em>. Then for (<em>np</em> + <em>n</em>)/2 &lt; <em>k</em> &lt; <em>n</em>, the probability of more than <em>k</em> successes is less than half the probability of more than <em>k</em> − 1 successes. ▪

<a id="b40"></a>

The next theorem considers <em>n</em> Bernoulli trials, each with a probability <em>p</em><sub><em>i</em></sub> of success, for <em>i</em> = 1, 2, … , <em>n</em>. As the subsequent corollary shows, we can use the theorem to provide a bound on the right tail of the binomial distribution by setting <em>p</em><sub><em>i</em></sub> = <em>p</em> for each trial.

<a id="b41"></a>

> <strong><em>Theorem C.8</em></strong>

<a id="b42"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where in the <em>i</em>th trial, for <em>i</em> = 1, 2, … , <em>n</em>, success occurs with probability <em>p</em><sub><em>i</em></sub> and failure occurs with probability <em>q</em><sub><em>i</em></sub> = 1 − <em>p</em><sub><em>i</em></sub>. Let <em>X</em> be the random variable describing the total number of successes, and let <em>μ</em> = E\[<em>X</em>\]. Then for <em>r</em> &gt; <em>μ</em>,

<a id="b43"></a>

$$
\Pr\{X-\mu\ge r\}\le\left(\frac{\mu e}{r}\right)^r.
$$

<a id="b44"></a>

<strong><em>Proof</em></strong> Since for any <em>α</em> &gt; 0, the function <em>e</em><sup><em>αx</em></sup> strictly increases in <em>x</em>,

<a id="b45"></a>

$$
\Pr \{ X - μ \ge  r\}  = \Pr \{ e^{\alpha (X-μ)} \ge  e^{\alpha r}\} ,\allowbreak \tag{C.47}
$$

<a id="b46"></a>

where we will determine <em>α</em> later. Using Markov’s inequality (C.34), we obtain

<a id="b47"></a>

$$
\Pr \{ e^{\alpha (X-μ)} \ge  e^{\alpha r}\}  \le  E[e^{\alpha (X-μ)}] e^{-\alpha r},\allowbreak \tag{C.48}
$$

<a id="b48"></a>

The bulk of the proof consists of bounding E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\] and substituting a suitable value for <em>α</em> in inequality (C.48). First, we evaluate E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\]. Using the technique of indicator random variables (see [Section 5.2](clrs-5-2.md)), let <em>X</em><sub><em>i</em></sub> = I {the <em>i</em>th Bernoulli trial is a success} for <em>i</em> = 1, 2, … , <em>n</em>. That is, <em>X</em><sub><em>i</em></sub> is the random variable that is 1 if the <em>i</em>th Bernoulli trial is a success and 0 if it is a failure. Thus, we have

<a id="b49"></a>

$$
X=\sum_{i=1}^n X_i,
$$

<a id="b50"></a>

and by linearity of expectation,

<a id="b51"></a>

$$
\mu=\mathrm E\,[X]=\mathrm E\left[\sum_{i=1}^n X_i\right]=\sum_{i=1}^n\mathrm E\,[X_i]=\sum_{i=1}^n p_i,
$$

<a id="b52"></a>

which implies

<a id="b53"></a>

$$
X-\mu=\sum_{i=1}^n(X_i-p_i).
$$

<a id="b54"></a>

To evaluate E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\], we substitute for <em>X</em> − <em>μ</em>, obtaining

<a id="b55"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X-\mu)}\right]&=\mathrm E\left[e^{\alpha\sum_{i=1}^n(X_i-p_i)}\right]\\&=\mathrm E\left[\prod_{i=1}^n e^{\alpha(X_i-p_i)}\right]\\&=\prod_{i=1}^n\mathrm E\left[e^{\alpha(X_i-p_i)}\right],\end{aligned}
$$

<a id="b56"></a>

which follows from equation (C.27), since the mutual independence of the random variables <em>X</em><sub><em>i</em></sub> implies the mutual independence of the random variables e<sup>α(X<sub>i</sub>−p<sub>i</sub>)</sup> (see [Exercise C.3-5](clrs-c-3.md#b62)). By the definition of expectation,

<a id="b57"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X_i-p_i)}\right]&=e^{\alpha(1-p_i)}p_i+e^{\alpha(0-p_i)}q_i\\&=p_i e^{\alpha q_i}+q_i e^{-\alpha p_i}\\&\le p_i e^\alpha+1\\&\le\exp(p_i e^\alpha),\end{aligned}\tag{C.49}
$$

<a id="b58"></a>

where exp(<em>x</em>) denotes the exponential function: exp(<em>x</em>) = <em>e</em><sup><em>x</em></sup>. (Inequality (C.49) follows from the inequalities <em>α</em> &gt; 0, <em>q</em><sub><em>i</em></sub> ≤ 1, e<sup>αq<sub>i</sub></sup> ≤ e<sup>α</sup>, and e<sup>−αp<sub>i</sub></sup> ≤ 1. The last line follows from inequality (3.14) on page 66.) Consequently,

<a id="b59"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X-\mu)}\right]&=\prod_{i=1}^n\mathrm E\left[e^{\alpha(X_i-p_i)}\right]\\&\le\prod_{i=1}^n\exp(p_i e^\alpha)\\&=\exp\left(\sum_{i=1}^n p_i e^\alpha\right)\\&=\exp(\mu e^\alpha),\end{aligned}\tag{C.50}
$$

<a id="b60"></a>

since μ = ∑<sub>i=1</sub><sup>n</sup> p<sub>i</sub>. Therefore, from equation (C.47) and inequalities (C.48) and (C.50), it follows that

<a id="b61"></a>

$$
\Pr \{ X - μ \ge  r\}  \le  \exp (μe^{\alpha } - \alpha r).\tag{C.51}
$$

<a id="b62"></a>

Choosing <em>α</em> = ln(<em>r</em>/<em>μ</em>) (see [Exercise C.5-7](clrs-c-5.md#b85)), we obtain

<a id="b63"></a>

$$
\begin{aligned}\Pr\{X-\mu\ge r\}&\le\exp\left(\mu e^{\ln\left(\frac{r}{\mu}\right)}-r\ln\left(\frac{r}{\mu}\right)\right)\\&=\exp\left(r-r\ln\left(\frac{r}{\mu}\right)\right)\\&=\frac{e^r}{\left(\frac{r}{\mu}\right)^r}\\&=\left(\frac{\mu e}r\right)^r.\end{aligned}
$$

▪

<a id="b64"></a>

When applied to Bernoulli trials in which each trial has the same probability of success, [Theorem C.8](clrs-c-5.md#b41) yields the following corollary bounding the right tail of a binomial distribution.

<a id="b65"></a>

> <strong><em>Corollary C.9</em></strong>

<a id="b66"></a>

Consider a sequence of <em>n</em> Bernoulli trials, where in each trial success occurs with probability <em>p</em> and failure occurs with probability <em>q</em> = 1 − <em>p</em>. Then for <em>r</em> &gt; <em>np</em>,

<a id="b67"></a>

$$
\begin{aligned}\Pr\{X-np\ge r\}&=\sum_{k=\lceil np+r\rceil}^n b(k;n,p)\\&\le\left(\frac{npe}r\right)^r.\end{aligned}
$$

<a id="b68"></a>

<strong><em>Proof</em></strong> By equation (C.41), we have <em>μ</em> = E\[<em>X</em>\] = <em>np</em>. ▪

<a id="b69"></a>

### Exercises

<a id="b70"></a>

<strong>★ C.5-1</strong> Which is more likely: getting exactly <em>n</em> heads in 2<em>n</em> flips of a fair coin, or <em>n</em> heads in <em>n</em> flips of a fair coin?

<a id="b71"></a>

<strong>★ C.5-2</strong> Prove [Corollaries C.6](clrs-c-5.md#b35) and [C.7](clrs-c-5.md#b38).

<a id="b72"></a>

<strong>★ C.5-3</strong> Show that

<a id="b73"></a>

$$
\sum_{i=0}^{k-1}\binom ni a^i<(a+1)^n\,\frac{k}{na-k(a+1)}\,b\left(k;n,\frac{a}{(a+1)}\right)
$$

<a id="b74"></a>

for all <em>a</em> &gt; 0 and all <em>k</em> such that 0 &lt; <em>k</em> &lt; <em>na</em>/(<em>a</em> + 1).

<a id="b75"></a>

<strong>★ C.5-4</strong> Prove that if 0 &lt; <em>k</em> &lt; <em>np</em>, where 0 &lt; <em>p</em> &lt; 1 and <em>q</em> = 1 − <em>p</em>, then

<a id="b76"></a>

$$
\sum_{i=0}^{k-1}p^i q^{n-i}<\frac{kq}{np-k}\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.
$$

<a id="b77"></a>

<strong>★ C.5-5</strong> Use [Theorem C.8](clrs-c-5.md#b41) to show that

<a id="b78"></a>

$$
\Pr\{\mu-X\ge r\}\le\left(\frac{(n-\mu)e}r\right)^r
$$

<a id="b79"></a>

for <em>r</em> &gt; <em>n</em> − <em>μ</em>. Similarly, use [Corollary C.9](clrs-c-5.md#b65) to show that

<a id="b80"></a>

$$
\Pr\{np-X\ge r\}\le\left(\frac{nqe}r\right)^r
$$

<a id="b81"></a>

$$
\text{for }r>n-np\,.
$$

<a id="b82"></a>

<strong>★ C.5-6</strong> Consider a sequence of <em>n</em> Bernoulli trials, where in the <em>i</em>th trial, for <em>i</em> = 1, 2, … , <em>n</em>, success occurs with probability <em>p</em><sub><em>i</em></sub> and failure occurs with probability <em>q</em><sub><em>i</em></sub> = 1 − <em>p</em><sub><em>i</em></sub>. Let <em>X</em> be the random variable describing the total number of successes, and let <em>μ</em> = E\[<em>X</em>\]. Show that for <em>r</em> ≥ 0,

<a id="b83"></a>

$$
\Pr \{ X - μ \ge r\} \le e^{-\frac{r^{2}}{2n}}.
$$

<a id="b84"></a>

(<em>Hint:</em> Prove that p<sub>i</sub>e<sup>αq<sub>i</sub></sup> + q<sub>i</sub>e<sup>−αp<sub>i</sub></sup> ≤ e<sup>α<sup>2</sup>/2</sup>. Then follow the outline of the proof of [Theorem C.8](clrs-c-5.md#b41), using this inequality in place of inequality (C.49).)

<a id="b85"></a>

<strong>★ C.5-7</strong> Show that choosing <em>α</em> = ln(<em>r</em>/<em>μ</em>) minimizes the right-hand side of inequality (C.51).
