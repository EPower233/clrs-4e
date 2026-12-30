# Solution to Exercise 32.1-3

Source pages 397–398 · [中文](../zh/clrs-sup-3-s-32-1-3.md) · [目录](../目录.md)

[Question](clrs-32-1.md#b10)

<a id="b0"></a>

For any given shift amount, the ith character of the pattern is compared—that is, at least i characters are compared—only if the first i − 1 characters match the text. The probability that a pattern character matches a text character is 1/d, and so the probability that the first i − 1 characters match is 1/d<sup>i −1</sup>.

<a id="b1"></a>

For a given shift amount, let X be the random variable equaling how many characters of the pattern are compared. We have

<a id="b2"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^\infty\Pr\{X\ge i\}\quad\text{(by equation (C.28))}
$$

<a id="b3"></a>

$$
=\sum^{m}_{i=1}\Pr\{X\ge i\}
$$

(because Pr {X = i} = 0 for i &gt; m)

<a id="b4"></a>

$$
\begin{aligned}&=\sum_{i=1}^{m}\frac{1}{d^{i-1}}\\&=\sum_{i=0}^{m-1}\left(\frac{1}{d}\right)^i\\&=\frac{\left(\frac{1}{d}\right)^m-1}{\left(\frac{1}{d}\right)-1}\quad\text{(by equation (A.6))}\\&=\frac{1-d^{-m}}{1-d^{-1}}.\end{aligned}
$$

<a id="b5"></a>

By linearity of expectation and summing over all n − m + 1 possible shifts, we get that the expected number of character comparisons equals

<a id="b6"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}.
$$

<a id="b7"></a>

Because d ≥ 2, we have

<a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\frac{1-d^{-m}}{1-d^{-1}}&\le\frac{1-d^{-m}}{1-\frac{1}{2}}\\&=2(1-d^{-m})\\&< 2,\allowbreak\end{aligned}
$$

<a id="b10"></a>

and so

<a id="b11"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}<2(n-m+1).
$$
