# 5.2 Indicator random variables

Source pages 189–194 · [中文](../zh/clrs-5-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-5-2.md#b0) · [Manual](clrs-sup-2-l-5-2.md#b0)

参校 · 中文第 3 版 · 5.2 指示器随机变量 · 第 81 页

<a id="b0"></a>

In order to analyze many algorithms, including the hiring problem, we use indicator random variables. Indicator random variables provide a convenient method for converting between probabilities and expectations. Given a sample space <em>S</em> and an event <em>A</em>, the <strong><em>indicator random variable</em></strong> I {<em>A</em>} associated with event <em>A</em> is defined as

<a id="b1"></a>

$$
\mathrm I\{A\}=\begin{cases}1&\text{if }A\text{ occurs}\,,\\0&\text{if }A\text{ does not occur}\,.\end{cases}\tag{5.1}
$$

<a id="b2"></a>

As a simple example, let us determine the expected number of heads obtained when flipping a fair coin. The sample space for a single coin flip is <em>S</em> = {<em>H</em>, <em>T</em>}, with Pr {<em>H</em>} = Pr {<em>T</em>} = 1/2. We can then define an indicator random variable <em>X</em><sub><em>H</em></sub>, associated with the coin coming up heads, which is the event <em>H</em>. This variable counts the number of heads obtained in this flip, and it is 1 if the coin comes up heads and 0 otherwise. We write

<a id="b3"></a>

$$
\begin{aligned}X_H&=\mathrm I\{H\}\\&=\begin{cases}1&\text{if }H\text{ occurs}\,,\\0&\text{if }T\text{ occurs}\,.\end{cases}\end{aligned}
$$

<a id="b4"></a>

The expected number of heads obtained in one flip of the coin is simply the expected value of our indicator variable <em>X</em><sub><em>H</em></sub>:

<a id="b5"></a>

$$
\begin{aligned}E [X_{H}] &= E [I \{ H\} ]\\&= 1 \cdot  \Pr  \{ H\}  + 0 \cdot  \Pr  \{ T\}\\&= 1 \cdot \left(\frac{1}{2}\right) + 0 \cdot \left(\frac{1}{2}\right)\\&= \frac{1}{2}.\end{aligned}
$$

<a id="b6"></a>

Thus the expected number of heads obtained by one flip of a fair coin is 1/2. As the following lemma shows, the expected value of an indicator random variable associated with an event <em>A</em> is equal to the probability that <em>A</em> occurs.

<a id="b7"></a>

> <strong><em>Lemma 5.1</em></strong>

<a id="b8"></a>

Given a sample space <em>S</em> and an event <em>A</em> in the sample space <em>S</em>, let <em>X</em><sub><em>A</em></sub> = I {<em>A</em>}. Then E \[<em>X</em><sub><em>A</em></sub>\] = Pr {<em>A</em>}.

<a id="b9"></a>

<strong><em>Proof</em></strong> By the definition of an indicator random variable from equation (5.1) and the definition of expected value, we have

<a id="b10"></a>

$$
\begin{aligned}E [X_{A}] &= E [I \{ A\} ]\\&= 1 \cdot  \Pr  \{ A\}  + 0 \cdot  \Pr  \{ \overline{A}\}\\&= \Pr  \{ A\} ,\allowbreak\end{aligned}
$$

<a id="b11"></a>

where <span style="text-decoration:overline"><em>A</em></span> denotes <em>S</em> – <em>A</em>, the complement of <em>A</em>. ▪

<a id="b12"></a>

Although indicator random variables may seem cumbersome for an application such as counting the expected number of heads on a flip of a single coin, they are useful for analyzing situations that perform repeated random trials. In [Appendix C](clrs-c.md), for example, indicator random variables provide a simple way to determine the expected number of heads in <em>n</em> coin flips. One option is to consider separately the probability of obtaining 0 heads, 1 head, 2 heads, etc. to arrive at the result of equation (C.41) on page 1199. Alternatively, we can employ the simpler method proposed in equation (C.42), which uses indicator random variables implicitly. Making this argument more explicit, let <em>X</em><sub><em>i</em></sub> be the indicator random variable associated with the event in which the <em>i</em>th flip comes up heads: <em>X</em><sub><em>i</em></sub> = I {the <em>i</em>th flip results in the event <em>H</em>}. Let <em>X</em> be the random variable denoting the total number of heads in the <em>n</em> coin flips, so that

<a id="b13"></a>

$$
X=\sum_{i=1}^n X_i\,.
$$

<a id="b14"></a>

In order to compute the expected number of heads, take the expectation of both sides of the above equation to obtain

<a id="b15"></a>

$$
\mathrm E[X]=\mathrm E\left[\sum_{i=1}^n X_i\right]\,.\tag{5.2}
$$

<a id="b16"></a>

By [Lemma 5.1](clrs-5-2.md#b7), the expectation of each of the random variables is E \[<em>X</em><sub><em>i</em></sub>\] = 1/2 for <em>i</em> = 1, 2, … , <em>n</em>. Then we can compute the sum of the expectations: ∑<sub>i=1</sub><sup>n</sup> E\[X<sub>i</sub>\] = n/2. But equation (5.2) calls for the expectation of the sum, not the sum of the expectations. How can we resolve this conundrum? Linearity of expectation, equation (C.24) on page 1192, to the rescue: <em>the expectation of the sum always equals the sum of the expectations</em>. Linearity of expectation applies even when there is dependence among the random variables. Combining indicator random variables with linearity of expectation gives us a powerful technique to compute expected values when multiple events occur. We now can compute the expected number of heads:

<a id="b17"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\mathrm E[X_i]\\&=\sum_{i=1}^n\frac{1}{2}\\&=\frac{n}{2}\,.\end{aligned}
$$

<a id="b18"></a>

Thus, compared with the method used in equation (C.41), indicator random variables greatly simplify the calculation. We use indicator random variables throughout this book.

<a id="b19"></a>

### Analysis of the hiring problem using indicator random variables

<a id="b20"></a>

Returning to the hiring problem, we now wish to compute the expected number of times that you hire a new office assistant. In order to use a probabilistic analysis, let’s assume that the candidates arrive in a random order, as discussed in [Section 5.1](clrs-5-1.md). (We’ll see in [Section 5.3](clrs-5-3.md) how to remove this assumption.) Let <em>X</em> be the random variable whose value equals the number of times you hire a new office assistant. We could then apply the definition of expected value from equation (C.23) on page 1192 to obtain

<a id="b21"></a>

$$
\mathrm E[X]=\sum_{x=1}^n x\,\Pr\{X=x\}\,,
$$

<a id="b22"></a>

but this calculation would be cumbersome. Instead, let’s simplify the calculation by using indicator random variables.

<a id="b23"></a>

To use indicator random variables, instead of computing E \[<em>X</em>\] by defining just one variable denoting the number of times you hire a new office assistant, think of the process of hiring as repeated random trials and define <em>n</em> variables indicating whether each particular candidate is hired. In particular, let <em>X</em><sub><em>i</em></sub> be the indicator random variable associated with the event in which the <em>i</em>th candidate is hired. Thus,

<a id="b24"></a>

$$
\begin{aligned}X_i&=\mathrm I\{\text{candidate }i\text{ is hired}\}\\&=\begin{cases}1&\text{if candidate }i\text{ is hired}\,,\\0&\text{if candidate }i\text{ is not hired}\,,\end{cases}\end{aligned}
$$

<a id="b25"></a>

and

<a id="b26"></a>

$$
X = X_{1} + X_{2} + \cdots  + X_{n}.\tag{5.3}
$$

<a id="b27"></a>

[Lemma 5.1](clrs-5-2.md#b7) gives

<a id="b28"></a>

E \[<em>X</em><sub><em>i</em></sub>\] = Pr {candidate <em>i</em> is hired},

<a id="b29"></a>

and we must therefore compute the probability that lines 5–6 of HIRE-ASSISTANT are executed.

<a id="b30"></a>

Candidate <em>i</em> is hired, in line 6, exactly when candidate <em>i</em> is better than each of candidates 1 through <em>i</em> – 1. Because we have assumed that the candidates arrive in a random order, the first <em>i</em> candidates have appeared in a random order. Any one of these first <em>i</em> candidates is equally likely to be the best qualified so far. Candidate <em>i</em> has a probability of 1/<em>i</em> of being better qualified than candidates 1 through <em>i</em> – 1 and thus a probability of 1/<em>i</em> of being hired. By [Lemma 5.1](clrs-5-2.md#b7), we conclude that

<a id="b31"></a>

$$
E[X_{i}] = \frac{1}{i}.\tag{5.4}
$$

<a id="b32"></a>

Now we can compute E \[<em>X</em>\]:

<a id="b33"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]&&\text{(by equation (5.3))}&\quad&(5.5)\\&=\sum_{i=1}^n\mathrm E[X_i]&&\text{(by equation (C.24), linearity of expectation)}\\&=\sum_{i=1}^n\frac1i&&\text{(by equation (5.4))}\\&=\ln n+O(1)&&\text{(by equation (A.9), the harmonic series)}\,.&&(5.6)\end{aligned}
$$

<a id="b34"></a>

Even though you interview <em>n</em> people, you actually hire only approximately ln <em>n</em> of them, on average. We summarize this result in the following lemma.

<a id="b35"></a>

> <strong><em>Lemma 5.2</em></strong>

<a id="b36"></a>

Assuming that the candidates are presented in a random order, algorithm HIRE-ASSISTANT has an average-case total hiring cost of <em>O</em>(<em>c</em><sub><em>h</em></sub> ln <em>n</em>).

<a id="b37"></a>

<strong><em>Proof</em></strong> The bound follows immediately from our definition of the hiring cost and equation (5.6), which shows that the expected number of hires is approximately ln <em>n</em>. ▪

<a id="b38"></a>

The average-case hiring cost is a significant improvement over the worst-case hiring cost of <em>O</em>(<em>c</em><sub><em>h</em></sub><em>n</em>).

<a id="b39"></a>

### Exercises

<a id="b40"></a>

<strong>5.2-1</strong> In HIRE-ASSISTANT, assuming that the candidates are presented in a random order, what is the probability that you hire exactly one time? What is the probability that you hire exactly <em>n</em> times?

[Solution](clrs-sup-3-s-5-2-1.md#b0) · [Manual](clrs-sup-2-s-5-2-1.md#b0)

<a id="b41"></a>

<strong>5.2-2</strong> In HIRE-ASSISTANT, assuming that the candidates are presented in a random order, what is the probability that you hire exactly twice?

[Solution](clrs-sup-3-s-5-2-2.md#b0) · [Manual](clrs-sup-2-s-5-2-2.md#b0)

<a id="b42"></a>

<strong>5.2-3</strong> Use indicator random variables to compute the expected value of the sum of <em>n</em> dice.

[Solution](clrs-sup-3-s-5-2-3.md#b0) · [Manual](clrs-sup-2-s-5-2-3.md#b0)

<a id="b43"></a>

<strong>5.2-4</strong> This exercise asks you to (partly) verify that linearity of expectation holds even if the random variables are not independent. Consider two 6-sided dice that are rolled independently. What is the expected value of the sum? Now consider the case where the first die is rolled normally and then the second die is set equal to the value shown on the first die. What is the expected value of the sum? Now consider the case where the first die is rolled normally and the second die is set equal to 7 minus the value of the first die. What is the expected value of the sum?

[Solution](clrs-sup-3-s-5-2-4.md#b0) · [Manual](clrs-sup-2-s-5-2-4.md#b0)

<a id="b44"></a>

<strong>5.2-5</strong> Use indicator random variables to solve the following problem, which is known as the <strong><em>hat-check problem</em></strong>. Each of <em>n</em> customers gives a hat to a hat-check person at a restaurant. The hat-check person gives the hats back to the customers in a random order. What is the expected number of customers who get back their own hat?

[Solution](clrs-sup-3-s-5-2-5.md#b0) · [Manual](clrs-sup-2-s-5-2-5.md#b0)

<a id="b45"></a>

<strong>5.2-6</strong> Let <em>A</em>\[1 : <em>n</em>\] be an array of <em>n</em> distinct numbers. If <em>i</em> &lt; <em>j</em> and <em>A</em>\[<em>i</em>\] &gt; <em>A</em>\[<em>j</em>\], then the pair (<em>i</em>, <em>j</em>) is called an <strong><em>inversion</em></strong> of <em>A</em>. (See [Problem 2-4](clrs-2-problems.md#b28) on page 47 for more on inversions.) Suppose that the elements of <em>A</em> form a uniform random permutation of 〈1, 2, … , <em>n</em>〉. Use indicator random variables to compute the expected number of inversions.

[Solution](clrs-sup-3-s-5-2-6.md#b0) · [Manual](clrs-sup-2-s-5-2-6.md#b0)
