# C.4 The geometric and binomial distributions

原版第 1536–1543 页 · [中文](../zh/clrs-c-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · C.4 几何分布与二项分布](../../references/clrs.pdf#page=716)

<a id="b0"></a>

A <strong><em>Bernoulli trial</em></strong> is an experiment with only two possible outcomes: <strong><em>success</em></strong>, which occurs with probability <em>p</em>, and <strong><em>failure</em></strong>, which occurs with probability <em>q</em> = 1 − <em>p</em>. A coin flip serves as an example where, depending on your point of view, heads equates to success and tails to failure. When we speak of <strong><em>Bernoulli trials</em></strong> collectively, we mean that the trials are mutually independent and, unless we specifically say otherwise, that each has the same probability <em>p</em> for success. Two important distributions arise from Bernoulli trials: the geometric distribution and the binomial distribution.

<a id="b1"></a>

### The geometric distribution

<a id="b2"></a>

Consider a sequence of Bernoulli trials, each with a probability <em>p</em> of success and a probability <em>q</em> = 1 − <em>p</em> of failure. How many trials occur before a success? Define the random variable <em>X</em> to be the number of trials needed to obtain a success. Then <em>X</em> has values in the range {1, 2, …}, and for <em>k</em> ≥ 1,

<a id="b3"></a>

![Figure C.1 A geometric distribution with probability p = 1/3 of success and a probabili…](../../assets/clrs/i21982.jpg)

<a id="b4"></a>

<strong>[Figure C.1](clrs-c-4.md#b3)</strong> A geometric distribution with probability <em>p</em> = 1/3 of success and a probability <em>q</em> = 1 − <em>p</em> of failure. The expectation of the distribution is 1/<em>p</em> = 3.

<a id="b5"></a>

Pr{X = k} = q<sup>k−1</sup> p,  (C.35)

<a id="b6"></a>

since <em>k</em> − 1 failures occur before the first success. A probability distribution satisfying equation (C.35) is said to be a <strong><em>geometric distribution</em></strong>. [Figure C.1](clrs-c-4.md#b3) illustrates such a distribution.

<a id="b7"></a>

Assuming that <em>q</em> &lt; 1, we can calculate the expectation of a geometric distribution:

<a id="b8"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{k=1}^\infty kq^{k-1}p\\&=\frac pq\sum_{k=0}^\infty kq^k\\&=\frac pq\cdot\frac q{(1-q)^2}&&\text{(by equation (A.11) on page 1142)}\\&=\frac pq\cdot\frac q{p^2}\\&=1/p.\end{aligned}\tag{C.36}
$$

<a id="b9"></a>

Thus, on average, it takes 1/<em>p</em> trials before a success occurs, an intuitive result. As [Exercise C.4-3](clrs-c-4.md#b42) asks you to show, the variance is

<a id="b10"></a>

Var\[X\] = q/p<sup>2</sup>.  (C.37)

<a id="b11"></a>

As an example, suppose that you repeatedly roll two dice until you obtain either a seven or an eleven. Of the 36 possible outcomes, 6 yield a seven and 2 yield an eleven. Thus, the probability of success is <em>p</em> = 8/36 = 2/9, and you’d have to roll 1/<em>p</em> = 9/2 = 4.5 times on average to obtain a seven or eleven.

<a id="b12"></a>

### The binomial distribution

<a id="b13"></a>

How many successes occur during <em>n</em> Bernoulli trials, where a success occurs with probability <em>p</em> and a failure with probability <em>q</em> = 1 − <em>p</em>? Define the random variable <em>X</em> to be the number of successes in <em>n</em> trials. Then <em>X</em> has values in the range {0, 1, … , <em>n</em>}, and for <em>k</em> = 0, 1, … , <em>n</em>,

<a id="b14"></a>

$$
\Pr\{X=k\}=\binom nk p^k q^{n-k},\tag{C.38}
$$

<a id="b15"></a>

since there are $\tbinom nk$ ways to pick which <em>k</em> of the <em>n</em> trials are successes, and the probability that each occurs is <em>p</em><sup><em>k</em></sup><em>q</em><sup><em>n</em>−<em>k</em></sup>. A probability distribution satisfying equation (C.38) is said to be a <strong><em>binomial distribution</em></strong>. For convenience, we define the family of binomial distributions using the notation

<a id="b16"></a>

$$
b(k;n,p)=\binom nk p^k(1-p)^{n-k}.\tag{C.39}
$$

<a id="b17"></a>

[Figure C.2](clrs-c-4.md#b21) illustrates a binomial distribution. The name “binomial” comes from the right-hand side of equation (C.38) being the <em>k</em>th term of the expansion of (<em>p</em> +<em>q</em>)<sup><em>n</em></sup>. Consequently, since <em>p</em> + <em>q</em> = 1, equation (C.4) on page 1181 gives

<a id="b18"></a>

$$
\sum_{k=0}^n b(k;n,p)=1,\tag{C.40}
$$

<a id="b19"></a>

as axiom 2 of the probability axioms requires.

<a id="b20"></a>

We can compute the expectation of a random variable having a binomial distribution from equations (C.9) and (C.40). Let <em>X</em> be a random variable that follows the binomial distribution <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>), and let <em>q</em> = 1 − <em>p</em>. The definition of expectation gives

<a id="b21"></a>

![Figure C.2 The binomial distribution b(k; 15, 1/3) resulting from n = 15 Bernoulli tria…](../../assets/clrs/i21996.jpg)

<a id="b22"></a>

<strong>[Figure C.2](clrs-c-4.md#b21)</strong> The binomial distribution <em>b</em>(<em>k</em>; 15, 1/3) resulting from <em>n</em> = 15 Bernoulli trials, each with probability <em>p</em> = 1/3 of success. The expectation of the distribution is <em>np</em> = 5.

<a id="b23"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{k=0}^n k\cdot\Pr\{X=k\}\\&=\sum_{k=0}^n k\cdot b(k;n,p)\\&=\sum_{k=1}^n k\binom nk p^k q^{n-k}\\&=np\sum_{k=1}^n\binom{n-1}{k-1}p^{k-1}q^{n-k}&&\text{(by equation (C.9) on page 1183)}\\&=np\sum_{k=0}^{n-1}\binom{n-1}k p^k q^{(n-1)-k}\\&=np\sum_{k=0}^{n-1} b(k;n-1,p)\\&=np&&\text{(by equation (C.40))}.\end{aligned}\tag{C.41}
$$

<a id="b24"></a>

Linearity of expectation produces the same result with substantially less algebra. Let <em>X</em><sub><em>i</em></sub> be the random variable describing the number of successes in the <em>i</em>th trial. Then E\[<em>X</em><sub><em>i</em></sub>\] = <em>p</em> · 1 + <em>q</em> · 0 = <em>p</em>, and the expected number of successes for <em>n</em> trials is

<a id="b25"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\mathrm E\,[X_i]&&\text{(by equation (C.24) on page 1192)}\\&=\sum_{i=1}^n p\\&=np.\end{aligned}\tag{C.42}
$$

<a id="b26"></a>

We can use the same approach to calculate the variance of the distribution. By equation (C.31), Var\[X<sub>i</sub>\] = E\[X<sub>i</sub><sup>2</sup>\] − E<sup>2</sup>\[X<sub>i</sub>\]. Since <em>X</em><sub><em>i</em></sub> takes on only the values 0 and 1, we have X<sub>i</sub><sup>2</sup> = X<sub>i</sub>, which implies E\[X<sub>i</sub><sup>2</sup>\] = E\[X<sub>i</sub>\] = p. Hence,

<a id="b27"></a>

Var\[X<sub>i</sub>\] = p − p<sup>2</sup> = p(1 − p) = pq.  (C.43)

<a id="b28"></a>

To compute the variance of <em>X</em>, we take advantage of the independence of the <em>n</em> trials. By equation (C.33), we have

<a id="b29"></a>

$$
\begin{aligned}\operatorname{Var}[X]&=\operatorname{Var}\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\operatorname{Var}[X_i]\\&=\sum_{i=1}^n pq\\&=npq.\end{aligned}\tag{C.44}
$$

<a id="b30"></a>

As [Figure C.2](clrs-c-4.md#b21) shows, the binomial distribution <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) increases with <em>k</em> until it reaches the mean <em>np</em>, and then it decreases. To prove that the distribution always behaves in this manner, examine the ratio of successive terms:

<a id="b31"></a>

$$
\begin{aligned}\frac{b(k;n,p)}{b(k-1;n,p)}&=\frac{\binom nk p^k q^{n-k}}{\binom n{k-1}p^{k-1}q^{n-k+1}}\\&=\frac{n!\,(k-1)!\,(n-k+1)!\,p}{k!\,(n-k)!\,n!\,q}\\&=\frac{(n-k+1)p}{kq}\\&=1+\frac{(n-k+1)p-kq}{kq}\\&=1+\frac{(n-k+1)p-k(1-p)}{kq}\\&=1+\frac{(n+1)p-k}{kq}.\end{aligned}\tag{C.45}
$$

<a id="b32"></a>

This ratio is greater than 1 precisely when (<em>n</em> + 1)<em>p</em> − <em>k</em> is positive. Consequently, <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) &gt; <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>) for <em>k</em> &lt; (<em>n</em> + 1)<em>p</em> (the distribution increases), and <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) &lt; <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>) for <em>k</em> &gt; (<em>n</em> + 1)<em>p</em> (the distribution decreases). If (<em>n</em> + 1)<em>p</em> is an integer, then for <em>k</em> = (<em>n</em> + 1)<em>p</em>, the ratio <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>)/<em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>) equals 1, so that <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) = <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>). In this case, the distribution has two maxima: at <em>k</em> = (<em>n</em>+1)<em>p</em> and at <em>k</em>−1 = (<em>n</em>+1)<em>p</em>−1 = <em>np</em>−<em>q</em>. Otherwise, it attains a maximum at the unique integer <em>k</em> that lies in the range <em>np</em> − <em>q</em> &lt; <em>k</em> &lt; (<em>n</em> + 1)<em>p</em>.

<a id="b33"></a>

The following lemma provides an upper bound on the binomial distribution.

<a id="b34"></a>

> <strong><em>Lemma C.1</em></strong>

<a id="b35"></a>

Let <em>n</em> ≥ 0, let 0 &lt; <em>p</em> &lt; 1, let <em>q</em> = 1 − <em>p</em>, and let 0 ≤ <em>k</em> ≤ <em>n</em>. Then

<a id="b36"></a>

$$
b(k;n,p)\le\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.
$$

<a id="b37"></a>

<strong><em>Proof</em></strong> We have

<a id="b38"></a>

$\begin{aligned}b(k;n,p)&=\binom nk p^k q^{n-k}\\&\le\left(\frac nk\right)^k\left(\frac n{n-k}\right)^{n-k}p^k q^{n-k}&&\text{(by inequality (C.7) on page 1182)}\\&=\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.\end{aligned}$ ▪

<a id="b39"></a>

### Exercises

<a id="b40"></a>

<strong>C.4-1</strong> Verify axiom 2 of the probability axioms for the geometric distribution.

<a id="b41"></a>

<strong>C.4-2</strong> How many times on average do you need to flip six fair coins before obtaining three heads and three tails?

<a id="b42"></a>

<strong>C.4-3</strong> Show that the variance of the geometric distribution is <em>q</em>/<em>p</em><sup>2</sup>. (<em>Hint:</em> Use [Exercise A.1-6](clrs-a-1.md#b66) on page 1144.)

<a id="b43"></a>

<strong>C.4-4</strong> Show that <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) = <em>b</em>(<em>n</em> − <em>k</em>; <em>n</em>, <em>q</em>), where <em>q</em> = 1 − <em>p</em>.

<a id="b44"></a>

<strong>C.4-5</strong> Show that the value of the maximum of the binomial distribution <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) is approximately 1/√(2πnpq), where <em>q</em> = 1 − <em>p</em>.

<a id="b45"></a>

<strong>★ C.4-6</strong> Show that the probability of no successes in <em>n</em> Bernoulli trials, each with probability <em>p</em> = 1/<em>n</em> of success, is approximately 1/<em>e</em>. Show that the probability of exactly one success is also approximately 1/<em>e</em>.

<a id="b46"></a>

<strong>★ C.4-7</strong> Professor Rosencrantz flips a fair coin <em>n</em> times, and so does Professor Guildenstern. Show that the probability that they get the same number of heads is $\tbinom{2n}n/4^n$. (<em>Hint:</em> For Professor Rosencrantz, call a head a success, and for Professor Guildenstern, call a tail a success.) Use your argument to verify the identity

<a id="b47"></a>

$$
\sum_{k=0}^n\binom nk^2=\binom{2n}n.
$$

<a id="b48"></a>

<strong>★ C.4-8</strong> Show that for 0 ≤ <em>k</em> ≤ <em>n</em>,

<a id="b49"></a>

<em>b</em>(<em>k</em>; <em>n</em>, 1/2) ≤ 2<sup><em>n H</em>(<em>k</em>/<em>n</em>)−<em>n</em></sup>,

<a id="b50"></a>

where <em>H</em>(<em>x</em>) is the entropy function (C.8) on page 1182.

<a id="b51"></a>

<strong>★ C.4-9</strong> Consider <em>n</em> Bernoulli trials, where for <em>i</em> = 1, 2, … , <em>n</em>, the <em>i</em>th trial has probability <em>p</em><sub><em>i</em></sub> of success, and let <em>X</em> be the random variable denoting the total number of successes. Let <em>p</em> ≥ <em>p</em><sub><em>i</em></sub> for all <em>i</em> = 1, 2, … , <em>n</em>. Prove that for 1 ≤ <em>k</em> ≤ <em>n</em>,

<a id="b52"></a>

$$
\Pr\{X<k\}\ge\sum_{i=0}^{k-1}b(i;n,p).
$$

<a id="b53"></a>

<strong>★ C.4-10</strong> Let <em>X</em> be the random variable for the total number of successes in a set <em>A</em> of <em>n</em> Bernoulli trials, where the <em>i</em>th trial has a probability <em>p</em><sub><em>i</em></sub> of success, and let <em>X</em>′ be the random variable for the total number of successes in a second set <em>A</em>′ of <em>n</em> Bernoulli trials, where the <em>i</em>th trial has a probability p′<sub>i</sub> ≥ p<sub>i</sub> of success. Prove that for 0 ≤ <em>k</em> ≤ <em>n</em>,

<a id="b54"></a>

Pr {<em>X</em>′ ≥ <em>k</em>} ≥ Pr {<em>X</em> ≥ <em>k</em>}.

<a id="b55"></a>

(<em>Hint:</em> Show how to obtain the Bernoulli trials in <em>A</em>′ by an experiment involving the trials of <em>A</em>, and use the result of [Exercise C.3-7](clrs-c-3.md#b66).)
