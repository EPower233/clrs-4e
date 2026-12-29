# Solution to Problem 7-3

Source pages 166–167 · [中文](../zh/clrs-sup-2-s-7-3.md) · [目录](../目录.md)

[Question](clrs-7-problems.md#b21)

<a id="b0"></a>

<strong><em>a.</em></strong> For any given element, `RANDOMIZED-PARTITION` has a 1/n probability of placing it into the pivot position, A\[r\]. Since we assume that the elements are distinct, the probability that the ith smallest element is chosen as the pivot is 1/n. Therefore, Pr {X<sub>i</sub>} = E \[X<sub>i</sub>\] = 1/n.

<a id="b1"></a>

<strong><em>b.</em></strong> If `RANDOMIZED-PARTITION` selects the qth smallest element as the pivot, then one recursive call of `RANDOMIZED-QUICKSORT` will be on a subarray of size q − 1, and the other recursive call will be on a subarray of size n − q. `RANDOMIZED-PARTITION` takes Θ(n) time, no matter what. In the recursive case of `RANDOMIZED-QUICKSORT`, if `RANDOMIZED-PARTITION` returns the index of the qth smallest element, then the running time of `RANDOMIZED-QUICKSORT` is given by T(q − 1) + T(n − q) + Θ(n).

<a id="b2"></a>

The indicator random variable X<sub>q</sub> equals 1 only if `RANDOMIZED-PARTITION` returns the index of the qth smallest element, and it equals 0 otherwise. Taking into account all possible values of q, we get that

<a id="b3"></a>

$$
T(n)=\sum^{n}_{q=1}X_{q}(T(q-1)+T(n-q)+\Theta(n)).
$$

<a id="b4"></a>

Taking expectations of both sides gives

<a id="b5"></a>

$$
\mathrm{E}[T(n)]=\mathrm{E}\left[\sum_{q=1}^n X_q(T(q-1)+T(n-q)+\Theta(n))\right].
$$

<strong><em>c.</em></strong>

$$
\begin{aligned}\mathrm{E}[T(n)]&=\mathrm{E}\left[\sum_{q=1}^n X_q(T(q-1)+T(n-q)+\Theta(n))\right]\\ &=\sum_{q=1}^n\mathrm{E}[X_q(T(q-1)+T(n-q)+\Theta(n))]\\ &\qquad\qquad\qquad\text{(linearity of expectation)}\\ &=\sum_{q=1}^n\mathrm{E}[X_q]\,\mathrm{E}[(T(q-1)+T(n-q)+\Theta(n))]\\ &\qquad\qquad\qquad\text{(independence)}\\ &=\sum_{q=1}^n\frac1n\mathrm{E}[(T(q-1)+T(n-q)+\Theta(n))]\\ &=\frac1n\mathrm{E}\left[\sum_{q=1}^n T(q-1)\right]+\frac1n\mathrm{E}\left[\sum_{q=1}^n T(n-q)\right]+\frac1n\mathrm{E}\left[\sum_{q=1}^n\Theta(n)\right]\end{aligned}
$$

<a id="b6"></a>

(linearity of expectation)

<a id="b7"></a>

$$
=\frac{1}{n}\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\frac{1}{n}\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\Theta(n)
$$

(reindexing)

<a id="b8"></a>

$$
=\frac{2}{n}\,\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\Theta(n)
$$

<a id="b9"></a>

$$
=\frac{2}{n}\sum_{q=0}^{n-1}\mathrm{E}[T(q)]+\Theta(n)
$$

(linearity of expectation)

<a id="b10"></a>

$$
=\frac{2}{n}\sum_{q=1}^{n-1}\mathrm{E}[T(q)]+\Theta(n)\qquad\qquad(T(0)=\Theta(1)).
$$

<a id="b11"></a>

<strong><em>d.</em></strong> Splitting the summation as given in the hint yields

<a id="b12"></a>

$$
\begin{aligned}\sum_{q=1}^{n-1}q\lg q&=\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q\lg q+\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\lg q\\ &\le\lg\left(\frac{n}{2}\right)\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q+\lg n\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\\ &=(\lg n-1)\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q+\lg n\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\\ &=\lg n\sum_{q=1}^{n-1}q-\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q\\ &\le\frac12n(n-1)\lg n-\frac12\left(\frac n2-1\right)\frac n2\\ &\le\frac12 n^2\lg n-\frac18n^2\end{aligned}
$$

<a id="b13"></a>

if n ≥ 2.

<a id="b14"></a>

<strong><em>e.</em></strong> Assume that E \[T(n)\] ≤ an lg n + b for some constants a, b &gt; 0 that we get to choose. Choose b such that E \[T(1)\] ≤ b, so that E \[T(n)\] ≤ an lg n + b for n = 1. Then, for n ≥ 2, by substitution we have

<a id="b15"></a>

$$
\begin{aligned}\mathrm{E}[T(n)]&=\frac2n\sum_{q=1}^{n-1}\mathrm{E}[T(q)]+\Theta(n)\\ &\le\frac2n\sum_{q=1}^{n-1}(aq\lg q+b)+\Theta(n)\\ &=\frac{2a}{n}\sum_{q=1}^{n-1}q\lg q+\frac{2b(n-1)}n+\Theta(n)\end{aligned}
$$

<a id="b16"></a>

$$
\le\frac{2a}{n}\left(\frac{n^2}2\lg n-\frac{n^2}8\right)+\frac{2b(n-1)}n+\Theta(n)
$$

(by part (d))

<a id="b17"></a>

$$
\begin{aligned}&<an\lg n-\frac{an}{4}+2b+\Theta(n)\\&=an\lg n+b+\left(\Theta(n)+b-\frac{an}{4}\right)\\&\le an\lg n+b,\end{aligned}
$$

<a id="b18"></a>

since we can choose a large enough that an/4 dominates Θ(n) + b. We conclude that E \[T(n)\] = O(n lg n).
