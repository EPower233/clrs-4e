# Solution to Problem 11-1

Source pages 266–267 · [中文](../zh/clrs-sup-2-s-11-1.md) · [目录](../目录.md)

[Question](clrs-11-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> Since we assume independent uniform permutation hashing, we can use the same observation as is used in [Corollary 11.7](clrs-11-4.md#b46): that inserting a key entails an unsuccessful search followed by placing the key into the first empty slot found. As in the proof of [Theorem 11.6](clrs-11-4.md#b35), if we let X be the random variable denoting the number of probes in an unsuccessful search, then Pr {X ≥ i} ≤ α<sup>i −1</sup>. Since n ≤ m/2, we have α ≤ 1/2. Letting i = p + 1, we have

<a id="b1"></a>

$$
\begin{aligned}\Pr\{X>p\}&=\Pr\{X\ge p+1\}\\&\le\left(\frac12\right)^{(p+1)-1}\\&=2^{-p}.\end{aligned}
$$

<a id="b2"></a>

<strong><em>b.</em></strong> Substituting p = 2 lg n into the statement of part (a) yields that the probability that the ith insertion requires more than p = 2 lg n probes is at most

<a id="b3"></a>

$$
2^{-2\lg n}=(2^{\lg n})^{-2}=n^{-2}=\frac{1}{n^2}.
$$

<a id="b4"></a>

We must deal with the possibility that 2 lg n is not an integer, however. Then the event that the ith insertion requires more than 2 lg n probes is the same as the event that the ith insertion requires more than ⌊2 lg n⌋ probes. Since ⌊2 lg n⌋ &gt; 2 lg n − 1, we have that the probability of this event is at most

<a id="b5"></a>

$$
2^{-\lfloor 2\lg n\rfloor } < 2^{-(2\lg n-1)} = \frac{2}{n^{2}} = O\left(\frac{1}{n^{2}}\right) .
$$

<a id="b6"></a>

<strong><em>c.</em></strong> Let the event A be X &gt; 2 lg n, and for i = 1, 2, …, n, let the event A<sub>i</sub> be X<sub>i</sub> &gt; 2 lg n. In part (b), we showed that Pr {A<sub>i</sub>} = O(1/n<sup>2</sup>) for i = 1, 2, …, n. From how we defined these events, A = A<sub>1</sub> ∪ A<sub>2</sub> ∪ ⋯ ∪ A<sub>n</sub>. Using Boole’s inequality, (C.21), we have

<a id="b7"></a>

$$
\begin{aligned}\Pr\{A\}&\le\Pr\{A_{1}\}+\Pr\{A_{2}\}+\cdots+\Pr\{A_{n}\}\\&\le n\cdot O\left(\frac{1}{n^{2}}\right)\\&=O\left(\frac{1}{n}\right).\end{aligned}
$$

<a id="b8"></a>

<strong><em>d.</em></strong> We use the definition of expectation and break the sum into two parts:

<a id="b9"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{k=1}^n k\cdot\Pr\{X=k\}\\ &=\sum_{k=1}^{\lceil2\lg n\rceil}k\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n k\cdot\Pr\{X=k\}\\ &\le\sum_{k=1}^{\lceil2\lg n\rceil}\lceil2\lg n\rceil\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n n\cdot\Pr\{X=k\}\\ &=\lceil2\lg n\rceil\sum_{k=1}^{\lceil2\lg n\rceil}\Pr\{X=k\}+n\sum_{k=\lceil2\lg n\rceil+1}^n\Pr\{X=k\}.\end{aligned}
$$

<a id="b10"></a>

Since X takes on exactly one value, we have that

<a id="b11"></a>

$$
\begin{aligned}\sum_{k=1}^{\lceil 2\lg n\rceil}\Pr\{X=k\}&=\Pr\{X\le\lceil 2\lg n\rceil\}\le1,\\\sum_{k=\lceil 2\lg n\rceil+1}^{n}\Pr\{X=k\}&\le\Pr\{X>2\lg n\}\\&=O\!\left(\frac{1}{n}\right).\end{aligned}
$$

(by part (c))

<a id="b12"></a>

Therefore,

<a id="b13"></a>

$$
\begin{aligned}\mathrm{E}[X]&\le\lceil2\lg n\rceil\cdot1+n\cdot O\left(\frac{1}{n}\right)\\&=\lceil2\lg n\rceil+O(1)\\&=O(\lg n).\end{aligned}
$$
