# Indicator random variables

Source pages 107–109 · [中文](../zh/clrs-sup-2-l-5-2.md) · [目录](../目录.md)

[Textbook](clrs-5-2.md#b0)

<a id="b0"></a>

A simple yet powerful technique for computing the expected value of a random variable. Provides an easy way to convert a probability to an expectation.

<a id="b1"></a>

Helpful in situations in which there may be dependence.

<a id="b2"></a>

Given a sample space and an event A, define the <strong><em>indicator random variable</em></strong>

<a id="b3"></a>

$$
\mathrm I\{A\}=\begin{cases}1&\text{if }A\text{ occurs},\\0&\text{if }A\text{ does not occur}.\end{cases}
$$

<a id="b4"></a>

#### Lemma

<a id="b5"></a>

For an event A, let X<sub>A</sub> = I {A}. Then E \[X<sub>A</sub>\] = Pr {A}.

<a id="b6"></a>

<strong><em>Proof</em></strong> Letting $\overline{A}$ be the complement of A, we have

<a id="b7"></a>

E \[X<sub>A</sub>\] = E \[I {A}\]

<a id="b8"></a>

$$
=1\cdot\Pr\{A\}+0\cdot\Pr\left\{\overline{A}\right\}
$$

(definition of expected value)

$$
=\Pr\{A\}.
$$

(lemma) ∎

<a id="b9"></a>

#### Simple example

<a id="b10"></a>

Determine the expected number of heads from one flip of a fair coin.

<a id="b11"></a>

- Sample space is {H, T}.

<a id="b12"></a>

•

$$
\Pr\{H\}=\Pr\{T\}=\frac12.
$$

<a id="b13"></a>

- Define indicator random variable X<sub>H</sub> = I {H}. X<sub>H</sub> counts the number of heads in one flip.

<a id="b14"></a>

- Since Pr {H} = 1/2, lemma says that E \[X<sub>H</sub>\] = 1/2.

<a id="b15"></a>

#### Slightly more complicated example

<a id="b16"></a>

Determine the expected number of heads in n coin flips.

<a id="b17"></a>

- Let X be a random variable for the number of heads in n flips.

<a id="b18"></a>

- Could compute E $[X]=\sum^{n}_{k=0}k\cdot\Pr\{X=k\}$. In fact, this is what the book does in equation (C.41).

<a id="b19"></a>

- Instead, use indicator random variables.

<a id="b20"></a>

- For i = 1, 2, …, n, define X<sub>i</sub> = I {the ith flip results in event H}.

<a id="b21"></a>

- Then $X=\sum^{n}_{i=1}X_{i}$.

<a id="b22"></a>

- Lemma says that E \[X<sub>i</sub>\] = Pr {H} = 1/2 for i = 1, 2, …, n.

<a id="b23"></a>

- Expected number of heads is E \[X\] = E $[\sum^{n}_{i=1}X_{i}]$.

<a id="b24"></a><a id="b25"></a>

- <strong><em>Problem:</em></strong> We want E $[\sum^{n}_{i=1}X_{i}]$. We have only the individual expectations $\mathrm E[X_1],\allowbreak\mathrm E[X_2],\ldots,\mathrm E[X_n]$.

<a id="b26"></a>

- <strong><em>Solution:</em></strong> Linearity of expectation (equation (C.24)) says that the expectation of the sum equals the sum of the expectations. Thus,

<a id="b27"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n}X_i\right]\\&=\sum_{i=1}^{n}\mathrm E[X_i]\\&=\sum_{i=1}^{n}\frac{1}{2}\\&=\frac{n}{2}.\end{aligned}
$$

<a id="b28"></a>

- Linearity of expectation applies even when there is dependence among the random variables. \[Not an issue in this example, but it can be a great help. The hat-check problem of [Exercise 5.2-5](clrs-5-2.md#b44) is a problem with lots of dependence. See the solution on page 5-12 of this manual.\]

<a id="b29"></a>

### Analysis of the hiring problem

<a id="b30"></a>

Assume that the candidates arrive in a random order.

<a id="b31"></a>

Let X be a random variable that equals the number of times you hire a new office assistant.

<a id="b32"></a>

Define indicator random variables X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub>, where

<a id="b33"></a>

X<sub>i</sub> = I {candidate i is hired}.

<a id="b34"></a>

#### Useful properties:

<a id="b35"></a>

- X = X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>.

<a id="b36"></a>

- Lemma ⇒ E \[X<sub>i</sub>\] = Pr {candidate i is hired}.

<a id="b37"></a>

Need to determine Pr {candidate i is hired}.

<a id="b38"></a>

- Candidate i is hired if and only if candidate i is better than each of candidates

<a id="b39"></a>

$$
1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  i - 1 .
$$

<a id="b40"></a>

- Assumption that the candidates arrive in random order ⇒ candidates 1, 2, …, i arrive in random order ⇒ any one of these first i candidates is equally likely to be the best one so far.

<a id="b41"></a>

- Thus, Pr {candidate i is the best so far} = 1/i.

<a id="b42"></a>

- Which, by the lemma, implies E \[X<sub>i</sub>\] = 1/i.

<a id="b43"></a>

Now compute E \[X\]:

<a id="b44"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n}X_i\right]\\&=\sum_{i=1}^{n}\mathrm E[X_i]\\&=\sum_{i=1}^{n}\frac{1}{i}\end{aligned}
$$

<a id="b45"></a>

$$
=\ln n+O(1)
$$

(equation (A.9): the sum is a harmonic series).

<a id="b46"></a>

Thus, the expected hiring cost is O(c<sub>h</sub> ln n), which is much better than the worst-case cost of O(c<sub>h</sub>n).
