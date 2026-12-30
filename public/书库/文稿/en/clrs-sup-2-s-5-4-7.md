# Solution to Exercise 5.4-7

Source pages 121–122 · [中文](../zh/clrs-sup-2-s-5-4-7.md) · [目录](../目录.md)

[Question](clrs-5-4.md#b100)

<a id="b0"></a>

First we determine the expected number of empty bins. We define a random variable X to be the number of empty bins, so that we want to compute E \[X\]. Next, for i = 1, 2, …, n, we define the indicator random variable Y<sub>i</sub> = I {bin i is empty}. Thus,

<a id="b1"></a>

$$
X=\sum^{n}_{i=1}Y_{i},
$$

<a id="b2"></a>

and so

<a id="b3"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^nY_i\right]\\&=\sum_{i=1}^n\mathrm E[Y_i]\qquad\text{(by linearity of expectation)}\end{aligned}
$$

<a id="b4"></a>

$$
=\sum_{i=1}^n\Pr\{\text{bin }i\text{ is empty}\}
$$

(by [Lemma 5.1](clrs-5-2.md#b7)).

<a id="b5"></a>

Let us focus on a specific bin, say bin i. We view a toss as a success if it misses bin i and as a failure if it lands in bin i. We have n independent Bernoulli trials, each with probability of success 1 − 1/n. In order for bin i to be empty, we need n successes in n trials. Using a binomial distribution, therefore, we have that

<a id="b6"></a>

$$
\Pr\{\text{bin }i\text{ is empty}\}=\binom nn\left(1-\frac1n\right)^n\left(\frac1n\right)^0
$$

<a id="b7"></a>

$$
=\left(1-\frac1n\right)^n.
$$

<a id="b8"></a>

Thus,

<a id="b9"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n}\left(1-\frac{1}{n}\right)^n\\&=n\left(1-\frac{1}{n}\right)^n.\end{aligned}
$$

<a id="b10"></a>

By equation (3.16), as n approaches ∞, the quantity (1 − 1/n)<sup>n</sup> approaches 1/e, and so E \[X\] approaches n/e.

<a id="b11"></a>

Now we determine the expected number of bins with exactly one ball. We redefine X to be number of bins with exactly one ball, and we redefine Y<sub>i</sub> to be I {bin i gets exactly one ball}. As before, we find that

<a id="b12"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^n\Pr\{\text{bin }i\text{ gets exactly one ball}\}.
$$

<a id="b13"></a>

Again focusing on bin i, we need exactly n−1 successes in n independent Bernoulli trials, and so

<a id="b14"></a>

$$
\begin{aligned}\Pr\{\text{bin }i\text{ gets exactly one ball}\}&=\binom{n}{n-1}\left(1-\frac1n\right)^{n-1}\left(\frac1n\right)^1\end{aligned}
$$

<a id="b15"></a>

$$
\begin{aligned}&=n\cdot\left(1-\frac{1}{n}\right)^{n-1}\frac{1}{n}\\&=\left(1-\frac{1}{n}\right)^{n-1},\end{aligned}
$$

<a id="b16"></a>

and so

<a id="b17"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n}\left(1-\frac{1}{n}\right)^{n-1}\\&=n\left(1-\frac{1}{n}\right)^{n-1}.\end{aligned}
$$

<a id="b18"></a>

Because

<a id="b19"></a>

$$
n\left(1-\frac1n\right)^{n-1}=\frac{n\left(1-\frac1n\right)^n}{1-\frac1n},
$$

<a id="b20"></a>

as n approaches ∞, we find that E \[X\] approaches

<a id="b21"></a>

$$
\frac{\frac{n}{e}}{1-\frac{1}{n}}=\frac{n^2}{e(n-1)}.
$$
