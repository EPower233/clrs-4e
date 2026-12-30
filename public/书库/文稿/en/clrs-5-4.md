# ★ 5.4 Probabilistic analysis and further uses of indicator random variables

Source pages 202–219 · [中文](../zh/clrs-5-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 5.4 概率分析和指示器随机变量的进一步使用 · 第 87 页

<a id="b0"></a>

This advanced section further illustrates probabilistic analysis by way of four examples. The first determines the probability that in a room of <em>k</em> people, two of them share the same birthday. The second example examines what happens when randomly tossing balls into bins. The third investigates “streaks” of consecutive heads when flipping coins. The final example analyzes a variant of the hiring problem in which you have to make decisions without actually interviewing all the candidates.

<a id="b1"></a>

### 5.4.1 The birthday paradox

<a id="b2"></a>

Our first example is the <strong><em>birthday paradox</em></strong>. How many people must there be in a room before there is a 50% chance that two of them were born on the same day of the year? The answer is surprisingly few. The paradox is that it is in fact far fewer than the number of days in a year, or even half the number of days in a year, as we shall see.

<a id="b3"></a>

To answer this question, we index the people in the room with the integers 1, 2, … , <em>k</em>, where <em>k</em> is the number of people in the room. We ignore the issue of leap years and assume that all years have <em>n</em> = 365 days. For <em>i</em> = 1, 2, … , <em>k</em>, let <em>b</em><sub><em>i</em></sub> be the day of the year on which person <em>i</em>’s birthday falls, where 1 ≤ <em>b</em><sub><em>i</em></sub> ≤ <em>n</em>. We also assume that birthdays are uniformly distributed across the <em>n</em> days of the year, so that Pr {<em>b</em><sub><em>i</em></sub> = <em>r</em>} = 1/<em>n</em> for <em>i</em> = 1, 2, … , <em>k</em> and <em>r</em> = 1, 2, … , <em>n</em>.

<a id="b4"></a>

The probability that two given people, say <em>i</em> and <em>j</em>, have matching birthdays depends on whether the random selection of birthdays is independent. We assume from now on that birthdays are independent, so that the probability that <em>i</em>’s birthday and <em>j</em>’s birthday both fall on day <em>r</em> is

<a id="b5"></a>

$$
\begin{aligned}\Pr\{b_i=r\text{ and }b_j=r\}&=\Pr\{b_i=r\}\Pr\{b_j=r\}\\&=\frac1{n^2}\,.\end{aligned}
$$

<a id="b6"></a>

Thus, the probability that they both fall on the same day is

<a id="b7"></a>

$$
\begin{aligned}\Pr\{b_i=b_j\}&=\sum_{r=1}^n\Pr\{b_i=r\text{ and }b_j=r\}\\&=\sum_{r=1}^n\frac1{n^2}\\&=\frac1n\,.\end{aligned}\tag{5.7}
$$

<a id="b8"></a>

More intuitively, once <em>b</em><sub><em>i</em></sub> is chosen, the probability that <em>b</em><sub><em>j</em></sub> is chosen to be the same day is 1/<em>n</em>. As long as the birthdays are independent, the probability that <em>i</em> and <em>j</em> have the same birthday is the same as the probability that the birthday of one of them falls on a given day.

<a id="b9"></a>

We can analyze the probability of at least 2 out of <em>k</em> people having matching birthdays by looking at the complementary event. The probability that at least two of the birthdays match is 1 minus the probability that all the birthdays are different. The event <em>B</em><sub><em>k</em></sub> that <em>k</em> people have distinct birthdays is

<a id="b10"></a>

$$
B_k=\bigcap_{i=1}^k A_i\,,
$$

<a id="b11"></a>

where <em>A</em><sub><em>i</em></sub> is the event that person <em>i</em>’s birthday is different from person <em>j</em>’s for all <em>j</em> &lt; <em>i</em>. Since we can write <em>B</em><sub><em>k</em></sub> = <em>A</em><sub><em>k</em></sub> ∩ <em>B</em><sub><em>k</em>–1</sub>, we obtain from equation (C.18) on page 1189 the recurrence

<a id="b12"></a>

$$
\Pr \{ B_{k}\}  = \Pr \{ B_{k-1}\}  \Pr \{ A_{k} ∣ B_{k-1}\} ,\allowbreak \tag{5.8}
$$

<a id="b13"></a>

where we take Pr {<em>B</em><sub>1</sub>} = Pr {<em>A</em><sub>1</sub>} = 1 as an initial condition. In other words, the probability that <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>k</em></sub> are distinct birthdays equals the probability that <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>k</em>–1</sub> are distinct birthdays multiplied by the probability that <em>b</em><sub><em>k</em></sub> ≠ <em>b</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … , <em>k</em> – 1, given that <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>k</em>–1</sub> are distinct.

<a id="b14"></a>

If <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>k</em>–1</sub> are distinct, the conditional probability that <em>b</em><sub><em>k</em></sub> ≠ <em>b</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … , <em>k</em> – 1 is Pr {<em>A</em><sub><em>k</em></sub> | <em>B</em><sub><em>k</em>–1</sub>} = (<em>n</em> – <em>k</em> + 1)/<em>n</em>, since out of the <em>n</em> days, <em>n</em> – (<em>k</em> – 1) days are not taken. We iteratively apply the recurrence (5.8) to obtain

<a id="b15"></a>

$$
\begin{aligned}\Pr\{B_k\}&=\Pr\{B_{k-1}\}\Pr\{A_k\mid B_{k-1}\}\\&=\Pr\{B_{k-2}\}\Pr\{A_{k-1}\mid B_{k-2}\}\Pr\{A_k\mid B_{k-1}\}\\&\ \vdots\\&=\Pr\{B_1\}\Pr\{A_2\mid B_1\}\Pr\{A_3\mid B_2\}\cdots\Pr\{A_k\mid B_{k-1}\}\\&=1\cdot\left(\frac{n-1}n\right)\left(\frac{n-2}n\right)\cdots\left(\frac{n-k+1}n\right)\\&=1\cdot\left(1-\frac1n\right)\left(1-\frac2n\right)\cdots\left(1-\frac{k-1}n\right)\,.\end{aligned}
$$

<a id="b16"></a>

Inequality (3.14) on page 66, 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup>, gives us

<a id="b17"></a>

$$
\begin{aligned}\Pr\{B_k\}&\le e^{-\frac{1}{n}}e^{-\frac{2}{n}}\cdots e^{-\frac{(k-1)}{n}}\\&=e^{-\sum_{i=1}^{k-1}\frac{i}{n}}\\&=e^{-\frac{k(k-1)}{2n}}\\&\le\frac12\end{aligned}
$$

<a id="b18"></a>

when –<em>k</em>(<em>k</em> – 1)/2<em>n</em> ≤ ln(1/2). The probability that all <em>k</em> birthdays are distinct is at most 1/2 when <em>k</em>(<em>k</em> – 1) ≥ 2<em>n</em> ln 2 or, solving the quadratic equation, when k ≥ (1 + √(1 + (8 ln 2)n))/2. For <em>n</em> = 365, we must have <em>k</em> ≥ 23.

<a id="b19"></a>

Thus, if at least 23 people are in a room, the probability is at least 1/2 that at least two people have the same birthday. Since a year on Mars is 669 Martian days long, it takes 31 Martians to get the same effect.

<a id="b20"></a>

### An analysis using indicator random variables

<a id="b21"></a>

Indicator random variables afford a simpler but approximate analysis of the birthday paradox. For each pair (<em>i</em>, <em>j</em>) of the <em>k</em> people in the room, define the indicator random variable <em>X</em><sub><em>ij</em></sub>, for 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>k</em>, by

<a id="b22"></a>

$$
\begin{aligned}X_{ij}&=\mathrm I\{\text{person }i\text{ and person }j\text{ have the same birthday}\}\\&=\begin{cases}1&\text{if person }i\text{ and person }j\text{ have the same birthday}\,,\\0&\text{otherwise}\,.\end{cases}\end{aligned}
$$

<a id="b23"></a>

By equation (5.7), the probability that two people have matching birthdays is 1/<em>n</em>, and thus by [Lemma 5.1](clrs-5-2.md#b7) on page 130, we have

<a id="b24"></a>

$$
\begin{aligned}\mathrm E[X_{ij}]&=\Pr\{\text{person }i\text{ and person }j\text{ have the same birthday}\}\\&=\frac1n.\end{aligned}
$$

<a id="b25"></a>

Letting <em>X</em> be the random variable that counts the number of pairs of individuals having the same birthday, we have

<a id="b26"></a>

$$
X=\sum_{i=1}^{k-1}\sum_{j=i+1}^k X_{ij}\,.
$$

<a id="b27"></a>

Taking expectations of both sides and applying linearity of expectation, we obtain

<a id="b28"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{k-1}\sum_{j=i+1}^k X_{ij}\right]\\&=\sum_{i=1}^{k-1}\sum_{j=i+1}^k \mathrm E[X_{ij}]\\&=\binom k2\frac1n\\&=\frac{k(k-1)}{2n}\,.\end{aligned}
$$

<a id="b29"></a>

When <em>k</em>(<em>k</em> – 1) ≥ 2<em>n</em>, therefore, the expected number of pairs of people with the same birthday is at least 1. Thus, if we have at least √(2n) + 1 individuals in a room, we can expect at least two to have the same birthday. For <em>n</em> = 365, if <em>k</em> = 28, the expected number of pairs with the same birthday is (28 · 27)/(2 · 365) ≈ 1.0356. Thus, with at least 28 people, we expect to find at least one matching pair of birthdays. On Mars, with 669 days per year, we need at least 38 Martians.

<a id="b30"></a>

The first analysis, which used only probabilities, determined the number of people required for the probability to exceed 1/2 that a matching pair of birthdays exists, and the second analysis, which used indicator random variables, determined the number such that the expected number of matching birthdays is 1. Although the exact numbers of people differ for the two situations, they are the same asymptotically: Θ(√n).

<a id="b31"></a>

### 5.4.2 Balls and bins

<a id="b32"></a>

Consider a process in which you randomly toss identical balls into <em>b</em> bins, numbered 1, 2, … , <em>b</em>. The tosses are independent, and on each toss the ball is equally likely to end up in any bin. The probability that a tossed ball lands in any given bin is 1/<em>b</em>. If we view the ball-tossing process as a sequence of Bernoulli trials (see Appendix C.4), where success means that the ball falls in the given bin, then each trial has a probability 1/<em>b</em> of success. This model is particularly useful for analyzing hashing (see [Chapter 11](clrs-11.md)), and we can answer a variety of interesting questions about the ball-tossing process. ([Problem C-2](clrs-c-problems.md#b28) asks additional questions about balls and bins.)

<a id="b33"></a>

- <em>How many balls fall in a given bin?</em> The number of balls that fall in a given bin follows the binomial distribution <em>b</em>(<em>k</em>;<em>n</em>, 1/<em>b</em>). If you toss <em>n</em> balls, equation (C.41) on page 1199 tells us that the expected number of balls that fall in the given bin is <em>n</em>/<em>b</em>.

<a id="b34"></a>

- <em>How many balls must you toss, on the average, until a given bin contains a ball?</em> The number of tosses until the given bin receives a ball follows the geometric distribution with probability 1/<em>b</em> and, by equation (C.36) on page 1197, the expected number of tosses until success is 1/(1/<em>b</em>) = <em>b</em>.

<a id="b35"></a>

- <em>How many balls must you toss until every bin contains at least one ball?</em> Let us call a toss in which a ball falls into an empty bin a “hit.” We want to know the expected number <em>n</em> of tosses required to get <em>b</em> hits.

<a id="b36"></a>

Using the hits, we can partition the <em>n</em> tosses into stages. The <em>i</em>th stage consists of the tosses after the (<em>i</em> – 1)st hit up to and including the <em>i</em>th hit. The first stage consists of the first toss, since you are guaranteed to have a hit when all bins are empty. For each toss during the <em>i</em>th stage, <em>i</em> – 1 bins contain balls and <em>b</em> – <em>i</em> + 1 bins are empty. Thus, for each toss in the <em>i</em>th stage, the probability of obtaining a hit is (<em>b</em> – <em>i</em> + 1)/<em>b</em>.

<a id="b37"></a>

Let <em>n</em><sub><em>i</em></sub> denote the number of tosses in the <em>i</em>th stage. The number of tosses required to get <em>b</em> hits is n = ∑<sub>i=1</sub><sup>b</sup> n<sub>i</sub>. Each random variable <em>n</em><sub><em>i</em></sub> has a geometric distribution with probability of success (<em>b</em> – <em>i</em> + 1)/<em>b</em> and thus, by equation (C.36), we have

<a id="b38"></a>

$$
\mathrm E[n_i]=\frac b{b-i+1}\,.
$$

<a id="b39"></a>

By linearity of expectation, we have

<a id="b40"></a>

$$
\begin{aligned}\mathrm E[n]&=\mathrm E\left[\sum_{i=1}^b n_i\right]\\&=\sum_{i=1}^b\mathrm E[n_i]\\&=\sum_{i=1}^b\frac b{b-i+1}\\&=b\sum_{i=1}^b\frac1i&&\text{(by equation (A.14) on page 1144)}\\&=b(\ln b+O(1))&&\text{(by equation (A.9) on page 1142)}\,.\end{aligned}
$$

<a id="b41"></a>

It therefore takes approximately <em>b</em> ln <em>b</em> tosses before we can expect that every bin has a ball. This problem is also known as the <strong><em>coupon collector’s problem</em></strong>, which says that if you are trying to collect each of <em>b</em> different coupons, then you should expect to acquire approximately <em>b</em> ln <em>b</em> randomly obtained coupons in order to succeed.

<a id="b42"></a>

### 5.4.3 Streaks

<a id="b43"></a>

Suppose that you flip a fair coin <em>n</em> times. What is the longest streak of consecutive heads that you expect to see? We’ll prove upper and lower bounds separately to show that the answer is Θ(lg <em>n</em>).

<a id="b44"></a>

We first prove that the expected length of the longest streak of heads is <em>O</em>(lg <em>n</em>). The probability that each coin flip is a head is 1/2. Let <em>A</em><sub><em>ik</em></sub> be the event that a streak of heads of length at least <em>k</em> begins with the <em>i</em>th coin flip or, more precisely, the event that the <em>k</em> consecutive coin flips <em>i</em>, <em>i</em> + 1, … , <em>i</em> + <em>k</em> – 1 yield only heads, where 1 ≤ <em>k</em> ≤ <em>n</em> and 1 ≤ <em>i</em> ≤ <em>n</em> – <em>k</em> + 1. Since coin flips are mutually independent, for any given event <em>A</em><sub><em>ik</em></sub>, the probability that all <em>k</em> flips are heads is

<a id="b45"></a>

$$
\begin{aligned}&\Pr\{A_{ik}\}=\frac1{2^k}\,.\\&\text{For }k=2\lceil\lg n\rceil\,,\\&\begin{aligned}\Pr\{A_{i,2\lceil\lg n\rceil}\}&=\frac1{2^{2\lceil\lg n\rceil}}\\&\le\frac1{2^{2\lg n}}\\&=\frac1{n^2}\,,\end{aligned}\end{aligned}\tag{5.9}
$$

<a id="b46"></a>

and thus the probability that a streak of heads of length at least 2 ⌈lg <em>n</em>⌉ begins in position <em>i</em> is quite small. There are at most <em>n</em> – 2 ⌈lg <em>n</em>⌉ + 1 positions where such a streak can begin. The probability that a streak of heads of length at least 2 ⌈lg <em>n</em>⌉ begins anywhere is therefore

<a id="b47"></a>

$$
\begin{aligned}&\Pr\left\{\bigcup_{i=1}^{n-2\lceil\lg n\rceil+1}A_{i,2\lceil\lg n\rceil}\right\}\\&\qquad\le\sum_{i=1}^{n-2\lceil\lg n\rceil+1}\Pr\{A_{i,2\lceil\lg n\rceil}\}&&\text{(by Boole’s inequality (C.21) on page 1190)}\\&\qquad\le\sum_{i=1}^{n-2\lceil\lg n\rceil+1}\frac1{n^2}\\&\qquad<\sum_{i=1}^n\frac1{n^2}\\&\qquad=\frac1n\,.\end{aligned}\tag{5.10}
$$

<a id="b48"></a>

We can use inequality (5.10) to bound the length of the longest streak. For <em>j</em> = 0, 1, 2, … , <em>n</em>, let <em>L</em><sub><em>j</em></sub> be the event that the longest streak of heads has length exactly <em>j</em>, and let <em>L</em> be the length of the longest streak. By the definition of expected value, we have

<a id="b49"></a>

$$
\mathrm E[L]=\sum_{j=0}^n j\Pr\{L_j\}\,.\tag{5.11}
$$

<a id="b50"></a>

We could try to evaluate this sum using upper bounds on each Pr {<em>L</em><sub><em>j</em></sub>} similar to those computed in inequality (5.10). Unfortunately, this method yields weak bounds. We can use some intuition gained by the above analysis to obtain a good bound, however. For no individual term in the summation in equation (5.11) are both the factors <em>j</em> and Pr {<em>L</em><sub><em>j</em></sub>} large. Why? When <em>j</em> ≥ 2 ⌈lg <em>n</em>⌉, then Pr {<em>L</em><sub><em>j</em></sub>} is very small, and when <em>j</em> &lt; 2 ⌈lg <em>n</em>⌉, then <em>j</em> is fairly small. More precisely, since the events <em>L</em><sub><em>j</em></sub> for <em>j</em> = 0, 1, … , <em>n</em> are disjoint, the probability that a streak of heads of length at least 2 ⌈lg <em>n</em>⌉ begins anywhere is ∑<sub>j=2⌈lg n⌉</sub><sup>n</sup> Pr{L<sub>j</sub>}. Inequality (5.10) tells us that the probability that a streak of heads of length at least 2 ⌈lg <em>n</em>⌉ begins anywhere is less than 1/<em>n</em>, which means that ∑<sub>j=2⌈lg n⌉</sub><sup>n</sup> Pr{L<sub>j</sub>} &lt; 1/n. Also, noting that ∑<sub>j=0</sub><sup>n</sup> Pr{L<sub>j</sub>} = 1, we have that ∑<sub>j=0</sub><sup>2⌈lg n⌉−1</sup> Pr{L<sub>j</sub>} ≤ 1. Thus, we obtain

<a id="b51"></a>

$$
\begin{aligned}\mathrm E[L]&=\sum_{j=0}^n j\Pr\{L_j\}\\&=\sum_{j=0}^{2\lceil\lg n\rceil-1}j\Pr\{L_j\}+\sum_{j=2\lceil\lg n\rceil}^n j\Pr\{L_j\}\\&<\sum_{j=0}^{2\lceil\lg n\rceil-1}(2\lceil\lg n\rceil)\Pr\{L_j\}+\sum_{j=2\lceil\lg n\rceil}^n n\Pr\{L_j\}\\&=2\lceil\lg n\rceil\sum_{j=0}^{2\lceil\lg n\rceil-1}\Pr\{L_j\}+n\sum_{j=2\lceil\lg n\rceil}^n \Pr\{L_j\}\\&<2\lceil\lg n\rceil\cdot1+n\cdot\frac1n\\&=O(\lg n)\,.\end{aligned}
$$

<a id="b52"></a>

The probability that a streak of heads exceeds <em>r</em> ⌈lg <em>n</em>⌉ flips diminishes quickly with <em>r</em>. Let’s get a rough bound on the probability that a streak of at least <em>r</em> ⌈lg <em>n</em>⌉ heads occurs, for <em>r</em> ≥ 1. The probability that a streak of at least <em>r</em> ⌈lg <em>n</em>⌉ heads starts in position <em>i</em> is

<a id="b53"></a>

$$
\begin{aligned}\Pr\{A_{i,r\lceil\lg n\rceil}\}&=\frac1{2^{r\lceil\lg n\rceil}}\\&\le\frac1{n^r}\,.\end{aligned}
$$

<a id="b54"></a>

A streak of at least <em>r</em> ⌈lg <em>n</em>⌉ heads cannot start in the last <em>n</em> – <em>r</em> ⌈lg <em>n</em>⌉ + 1 flips, but let’s overestimate the probability of such a streak by allowing it to start anywhere within the <em>n</em> coin flips. Then the probability that a streak of at least <em>r</em> ⌈lg <em>n</em>⌉ heads occurs is at most

<a id="b55"></a>

$$
\begin{aligned}\Pr\left\{\bigcup_{i=1}^n A_{i,r\lceil\lg n\rceil}\right\}&\le\sum_{i=1}^n\Pr\{A_{i,r\lceil\lg n\rceil}\}&&\text{(by Boole’s inequality (C.21))}\\&\le\sum_{i=1}^n\frac1{n^r}\\&=\frac1{n^{r-1}}\,.\end{aligned}
$$

<a id="b56"></a>

Equivalently, the probability is at least 1 – 1/<em>n</em><sup><em>r</em>–1</sup> that the longest streak has length less than <em>r</em> ⌈lg <em>n</em>⌉.

<a id="b57"></a>

As an example, during <em>n</em> = 1000 coin flips, the probability of encountering a streak of at least 2 ⌈lg <em>n</em>⌉ = 20 heads is at most 1/<em>n</em> = 1/1000. The chance of a streak of at least 3 ⌈lg <em>n</em>⌉ = 30 heads is at most 1/<em>n</em><sup>2</sup> = 1/1,000,000.

<a id="b58"></a>

Let’s now prove a complementary lower bound: the expected length of the longest streak of heads in <em>n</em> coin flips is Ω(lg <em>n</em>). To prove this bound, we look for streaks of length <em>s</em> by partitioning the <em>n</em> flips into approximately <em>n</em>/<em>s</em> groups of <em>s</em> flips each. If we choose <em>s</em> = ⌊(lg <em>n</em>)/2⌋, we’ll see that it is likely that at least one of these groups comes up all heads, which means that it’s likely that the longest streak has length at least <em>s</em> = Ω(lg <em>n</em>). We’ll then show that the longest streak has expected length Ω(lg <em>n</em>).

<a id="b59"></a>

Let’s partition the <em>n</em> coin flips into at least ⌊<em>n</em>/ ⌊(lg <em>n</em>)/2⌋⌋ groups of ⌊(lg <em>n</em>)/2⌋ consecutive flips and bound the probability that no group comes up all heads. By equation (5.9), the probability that the group starting in position <em>i</em> comes up all heads is

<a id="b60"></a>

$$
\begin{aligned}\Pr\{A_{i,\left\lfloor\frac{(\lg n)}{2}\right\rfloor}\}&=\frac1{2^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}}\\&\ge\frac1{\sqrt n}\,.\end{aligned}
$$

<a id="b61"></a>

The probability that a streak of heads of length at least ⌊(lg <em>n</em>)/2⌋ does not begin in position <em>i</em> is therefore at most 1 − 1/√n. Since the ⌊<em>n</em>/ ⌊(lg <em>n</em>)/2⌋⌋ groups are formed from mutually exclusive, independent coin flips, the probability that every one of these groups <em>fails</em> to be a streak of length ⌊(lg <em>n</em>)/2⌋ is at most

<a id="b62"></a>

$$
\begin{aligned}\left(1-\frac{1}{\sqrt n}\right)^{\left\lfloor \frac{n}{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}\right\rfloor}&\le\left(1-\frac{1}{\sqrt n}\right)^{\frac{n}{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}-1}\\&\le\left(1-\frac{1}{\sqrt n}\right)^{\frac{2n}{\lg n}-1}\\&\le e^{-\frac{\left(\frac{2n}{\lg n}-1\right)}{\sqrt n}}\\&=O(e^{-\ln n})\\&=O\left(\frac{1}{n}\right)\,.\end{aligned}\tag{5.12}
$$

<a id="b63"></a>

For this argument, we used inequality (3.14), 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup>, on page 66 and the fact, which you may verify, that (2n/lg n − 1)/√n ≥ ln n for sufficiently large <em>n</em>.

<a id="b64"></a>

We want to bound the probability that the longest streak equals or exceeds ⌊(lg <em>n</em>)/2⌋. To do so, let <em>L</em> be the event that the longest streak of heads equals or exceeds <em>s</em> = ⌊(lg <em>n</em>)/2⌋. Let <span style="text-decoration:overline"><em>L</em></span> be the complementary event, that the longest streak of heads is strictly less than <em>s</em>, so that Pr {<em>L</em>} + Pr {<span style="text-decoration:overline"><em>L</em></span>} = 1. Let <em>F</em> be the event that every group of <em>s</em> flips fails to be a streak of <em>s</em> heads. By inequality (5.12), we have Pr {<em>F</em>} = <em>O</em>(1/<em>n</em>). If the longest streak of heads is less than <em>s</em>, then certainly every group of <em>s</em> flips fails to be a streak of <em>s</em> heads, which means that event <span style="text-decoration:overline"><em>L</em></span> implies event <em>F</em>. Of course, event <em>F</em> could occur even if event <span style="text-decoration:overline"><em>L</em></span> does not (for example, if a streak of <em>s</em> or more heads crosses over the boundary between two groups), and so we have Pr {<span style="text-decoration:overline"><em>L</em></span>} ≤ Pr {<em>F</em>} = <em>O</em>(1/<em>n</em>). Since Pr {<em>L</em>} + Pr {<span style="text-decoration:overline"><em>L</em></span>} = 1, we have that

<a id="b65"></a>

$$
\begin{aligned}\Pr  \{ L\}  &= 1 - \Pr  \{ \overline{L}\}\\&\ge  1 - \Pr  \{ F\}\\&= 1 - O\left(\frac{1}{n}\right).\end{aligned}
$$

<a id="b66"></a>

That is, the probability that the longest streak equals or exceeds ⌊(lg <em>n</em>)/2⌋ is

<a id="b67"></a>

$$
\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \Pr\{L_j\}\ge 1-O\left(\frac{1}{n}\right)\,.\tag{5.13}
$$

<a id="b68"></a>

We can now calculate a lower bound on the expected length of the longest streak, beginning with equation (5.11) and proceeding in a manner similar to our analysis of the upper bound:

<a id="b69"></a>

$$
\begin{aligned}\mathrm E[L]&=\sum_{j=0}^n j\Pr\{L_j\}\\&=\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}j\Pr\{L_j\}+\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n j\Pr\{L_j\}\\&\ge\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}0\cdot \Pr\{L_j\}+\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \left\lfloor\frac{(\lg n)}{2}\right\rfloor \Pr\{L_j\}\\&=0\cdot\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}\Pr\{L_j\}+\left\lfloor\frac{(\lg n)}{2}\right\rfloor\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \Pr\{L_j\}\\&\ge 0+\left\lfloor\frac{(\lg n)}{2}\right\rfloor\left(1-O\left(\frac{1}{n}\right)\right)&&\text{(by inequality (5.13))}\\&=\Omega(\lg n)\,.\end{aligned}
$$

<a id="b70"></a>

As with the birthday paradox, we can obtain a simpler, but approximate, analysis using indicator random variables. Instead of determining the expected length of the longest streak, we’ll find the expected number of streaks with at least a given length. Let <em>X</em><sub><em>ik</em></sub> = I {<em>A</em><sub><em>ik</em></sub>} be the indicator random variable associated with a streak of heads of length at least <em>k</em> beginning with the <em>i</em>th coin flip. To count the total number of such streaks, define

<a id="b71"></a>

$$
X_k=\sum_{i=1}^{n-k+1} X_{ik}\,.
$$

<a id="b72"></a>

Taking expectations and using linearity of expectation, we have

<a id="b73"></a>

$$
\begin{aligned}\mathrm E[X_k]&=\mathrm E\left[\sum_{i=1}^{n-k+1} X_{ik}\right]\\&=\sum_{i=1}^{n-k+1}\mathrm E[X_{ik}]\\&=\sum_{i=1}^{n-k+1}\Pr\{A_{ik}\}\\&=\sum_{i=1}^{n-k+1}\frac1{2^k}\\&=\frac{n-k+1}{2^k}\,.\end{aligned}
$$

<a id="b74"></a>

By plugging in various values for <em>k</em>, we can calculate the expected number of streaks of length at least <em>k</em>. If this expected number is large (much greater than 1), then we expect many streaks of length <em>k</em> to occur, and the probability that one occurs is high. If this expected number is small (much less than 1), then we expect to see few streaks of length <em>k</em>, and the probability that one occurs is low. If <em>k</em> = <em>c</em> lg <em>n</em>, for some positive constant <em>c</em>, we obtain

<a id="b75"></a>

$$
\begin{aligned}\mathrm E[X_{c\lg n}]&=\frac{n-c\lg n+1}{2^{c\lg n}}\\&=\frac{n-c\lg n+1}{n^c}\\&=\frac1{n^{c-1}}-\frac{\frac{(c\lg n-1)}{n}}{n^{c-1}}\\&=\Theta\left(\frac{1}{n^{c-1}}\right)\,.\end{aligned}
$$

<a id="b76"></a>

If <em>c</em> is large, the expected number of streaks of length <em>c</em> lg <em>n</em> is small, and we conclude that they are unlikely to occur. On the other hand, if <em>c</em> = 1/2, then we obtain E \[<em>X</em><sub>(1/2) lg <em>n</em></sub>\] = Θ(1/<em>n</em><sup>1/2–1</sup>) = Θ(<em>n</em><sup>1/2</sup>), and we expect there to be numerous streaks of length (1/2) lg <em>n</em>. Therefore, one streak of such a length is likely to occur. We can conclude that the expected length of the longest streak is Θ(lg <em>n</em>).

<a id="b77"></a>

### 5.4.4 The online hiring problem

<a id="b78"></a>

As a final example, let’s consider a variant of the hiring problem. Suppose now that you do not wish to interview all the candidates in order to find the best one. You also want to avoid hiring and firing as you find better and better applicants. Instead, you are willing to settle for a candidate who is close to the best, in exchange for hiring exactly once. You must obey one company requirement: after each interview you must either immediately offer the position to the applicant or immediately reject the applicant. What is the trade-off between minimizing the amount of interviewing and maximizing the quality of the candidate hired?

<a id="b79"></a>

We can model this problem in the following way. After meeting an applicant, you are able to give each one a score. Let <em>score</em>(<em>i</em>) denote the score you give to the <em>i</em>th applicant, and assume that no two applicants receive the same score. After you have seen <em>j</em> applicants, you know which of the <em>j</em> has the highest score, but you do not know whether any of the remaining <em>n</em> – <em>j</em> applicants will receive a higher score. You decide to adopt the strategy of selecting a positive integer <em>k</em> &lt; <em>n</em>, interviewing and then rejecting the first <em>k</em> applicants, and hiring the first applicant thereafter who has a higher score than all preceding applicants. If it turns out that the best-qualified applicant was among the first <em>k</em> interviewed, then you hire the <em>n</em>th applicant—the last one interviewed. We formalize this strategy in the procedure ONLINE-MAXIMUM(<em>k</em>, <em>n</em>), which returns the index of the candidate you wish to hire.

<a id="b80"></a>

```
ONLINE-MAXIMUM(k, n)
1  best-score = –∞
2  for i = 1 to k
3      if score(i) > best-score
4          best-score = score(i)
5  for i = k + 1 to n
6      if score(i) > best-score
7          return i
8  return n
```

<a id="b81"></a>

If we determine, for each possible value of <em>k</em>, the probability that you hire the most qualified applicant, then you can choose the best possible <em>k</em> and implement the strategy with that value. For the moment, assume that <em>k</em> is fixed. Let <em>M</em>(<em>j</em>) = max {<em>score</em>(<em>i</em>) : 1 ≤ <em>i</em> ≤ <em>j</em>} denote the maximum score among applicants 1 through <em>j</em>. Let <em>S</em> be the event that you succeed in choosing the best-qualified applicant, and let <em>S</em><sub><em>i</em></sub> be the event that you succeed when the best-qualified applicant is the <em>i</em>th one interviewed. Since the various <em>S</em><sub><em>i</em></sub> are disjoint, we have that Pr{S} = ∑<sub>i=1</sub><sup>n</sup> Pr{S<sub>i</sub>}. Noting that you never succeed when the best-qualified applicant is one of the first <em>k</em>, we have that Pr {<em>S</em><sub><em>i</em></sub>} = 0 for <em>i</em> = 1, 2, … , <em>k</em>. Thus, we obtain

<a id="b82"></a>

$$
\Pr\{S\}=\sum_{i=k+1}^n\Pr\{S_i\}\,.\tag{5.14}
$$

<a id="b83"></a>

We now compute Pr {<em>S</em><sub><em>i</em></sub>}. In order to succeed when the best-qualified applicant is the <em>i</em>th one, two things must happen. First, the best-qualified applicant must be in position <em>i</em>, an event which we denote by <em>B</em><sub><em>i</em></sub>. Second, the algorithm must not select any of the applicants in positions <em>k</em> + 1 through <em>i</em> – 1, which happens only if, for each <em>j</em> such that <em>k</em> + 1 ≤ <em>j</em> ≤ <em>i</em> – 1, line 6 finds that <em>score</em>(<em>j</em>) &lt; <em>best</em><em>-score</em>. (Because scores are unique, we can ignore the possibility of <em>score</em>(<em>j</em>) = <em>best</em><em>-score</em>.) In other words, all of the values <em>score</em>(<em>k</em> + 1) through <em>score</em>(<em>i</em> – 1) must be less than <em>M</em>(<em>k</em>). If any are greater than <em>M</em>(<em>k</em>), the algorithm instead returns the index of the first one that is greater. We use <em>O</em><sub><em>i</em></sub> to denote the event that none of the applicants in position <em>k</em> + 1 through <em>i</em> – 1 are chosen. Fortunately, the two events <em>B</em><sub><em>i</em></sub> and <em>O</em><sub><em>i</em></sub> are independent. The event <em>O</em><sub><em>i</em></sub> depends only on the relative ordering of the values in positions 1 through <em>i</em> – 1, whereas <em>B</em><sub><em>i</em></sub> depends only on whether the value in position <em>i</em> is greater than the values in all other positions. The ordering of the values in positions 1 through <em>i</em> – 1 does not affect whether the value in position <em>i</em> is greater than all of them, and the value in position <em>i</em> does not affect the ordering of the values in positions 1 through <em>i</em> – 1. Thus, we can apply equation (C.17) on page 1188 to obtain Pr {<em>S</em><sub><em>i</em></sub>} = Pr {<em>B</em><sub><em>i</em></sub> ∩ <em>O</em><sub><em>i</em></sub>} = Pr {<em>B</em><sub><em>i</em></sub>} Pr {<em>O</em><sub><em>i</em></sub>}.

<a id="b84"></a>

We have Pr {<em>B</em><sub><em>i</em></sub>} = 1/<em>n</em> since the maximum is equally likely to be in any one of the <em>n</em> positions. For event <em>O</em><sub><em>i</em></sub> to occur, the maximum value in positions 1 through <em>i</em> –1, which is equally likely to be in any of these <em>i</em> – 1 positions, must be in one of the first <em>k</em> positions. Consequently, Pr {<em>O</em><sub><em>i</em></sub>} = <em>k</em>/(<em>i</em> – 1) and Pr {<em>S</em><sub><em>i</em></sub>} = <em>k</em>/(<em>n</em>(<em>i</em> – 1)). Using equation (5.14), we have

<a id="b85"></a>

$$
\begin{aligned}\Pr\{S\}&=\sum_{i=k+1}^n\Pr\{S_i\}\\&=\sum_{i=k+1}^n\frac k{n(i-1)}\\&=\frac kn\sum_{i=k+1}^n\frac1{i-1}\\&=\frac kn\sum_{i=k}^{n-1}\frac1i\,.\end{aligned}
$$

<a id="b86"></a>

We approximate by integrals to bound this summation from above and below. By the inequalities (A.19) on page 1150, we have

<a id="b87"></a>

$$
\int_k^n\frac1x\,dx\le\sum_{i=k}^{n-1}\frac1i\le\int_{k-1}^{n-1}\frac1x\,dx\,.
$$

<a id="b88"></a>

Evaluating these definite integrals gives us the bounds

<a id="b89"></a>

$$
\frac kn(\ln n-\ln k)\le\Pr\{S\}\le\frac kn(\ln(n-1)-\ln(k-1))\,,
$$

<a id="b90"></a>

which provide a rather tight bound for Pr {<em>S</em>}. Because you wish to maximize your probability of success, let us focus on choosing the value of <em>k</em> that maximizes the lower bound on Pr {<em>S</em>}. (Besides, the lower-bound expression is easier to maximize than the upper-bound expression.) Differentiating the expression (<em>k</em>/<em>n</em>)(ln <em>n</em> – ln <em>k</em>) with respect to <em>k</em>, we obtain

<a id="b91"></a>

$$
\frac1n(\ln n-\ln k-1)\,.
$$

<a id="b92"></a>

Setting this derivative equal to 0, we see that you maximize the lower bound on the probability when ln <em>k</em> = ln <em>n</em> – 1 = ln(<em>n</em>/<em>e</em>) or, equivalently, when <em>k</em> = <em>n</em>/<em>e</em>. Thus, if you implement our strategy with <em>k</em> = <em>n</em>/<em>e</em>, you succeed in hiring the best-qualified applicant with probability at least 1/<em>e</em>.

<a id="b93"></a>

### Exercises

<a id="b94"></a>

<strong>5.4-1</strong> How many people must there be in a room before the probability that someone has the same birthday as you do is at least 1/2? How many people must there be before the probability that at least two people have a birthday on July 4 is greater than 1/2?

<a id="b95"></a>

<strong>5.4-2</strong> How many people must there be in a room before the probability that two people have the same birthday is at least 0.99? For that many people, what is the expected number of pairs of people who have the same birthday?

<a id="b96"></a>

<strong>5.4-3</strong> You toss balls into <em>b</em> bins until some bin contains two balls. Each toss is independent, and each ball is equally likely to end up in any bin. What is the expected number of ball tosses?

<a id="b97"></a>

<strong>★ 5.4-4</strong> For the analysis of the birthday paradox, is it important that the birthdays be mutually independent, or is pairwise independence sufficient? Justify your answer.

<a id="b98"></a>

<strong>★ 5.4-5</strong> How many people should be invited to a party in order to make it likely that there are <em>three</em> people with the same birthday?

<a id="b99"></a>

<strong>★ 5.4-6</strong> What is the probability that a <em>k</em>-string (defined on page 1179) over a set of size <em>n</em> forms a <em>k</em>-permutation? How does this question relate to the birthday paradox?

<a id="b100"></a>

<strong>★ 5.4-7</strong> You toss <em>n</em> balls into <em>n</em> bins, where each toss is independent and the ball is equally likely to end up in any bin. What is the expected number of empty bins? What is the expected number of bins with exactly one ball?

[Solution](clrs-sup-3-s-5-4-7.md#b0) · [Manual](clrs-sup-2-s-5-4-7.md#b0)

<a id="b101"></a>

<strong>★ 5.4-8</strong> Sharpen the lower bound on streak length by showing that in <em>n</em> flips of a fair coin, the probability is at least 1 – 1/<em>n</em> that a streak of length lg <em>n</em> – 2 lg lg <em>n</em> consecutive heads occurs.
