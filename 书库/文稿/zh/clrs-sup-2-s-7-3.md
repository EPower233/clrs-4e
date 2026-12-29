# 思考题 7-3 解答

原版第 166–167 页 · [English](../en/clrs-sup-2-s-7-3.md) · [目录](../目录.md)

[原题](clrs-7-problems.md#b21)

<a id="b0"></a>

a. 对任意给定的元素，`RANDOMIZED-PARTITION` 将它放到主元位置 A\[r\] 的概率为 1/n。由于假设各元素互不相同，第 i 小的元素被选为主元的概率为 1/n。因此，Pr {X<sub>i</sub>} = E \[X<sub>i</sub>\] = 1/n。

<a id="b1"></a>

b. 如果 `RANDOMIZED-PARTITION` 选中第 q 小的元素作为主元，那么 `RANDOMIZED-QUICKSORT` 的一次递归调用处理规模为 q − 1 的子数组，另一次递归调用则处理规模为 n − q 的子数组。无论如何，`RANDOMIZED-PARTITION` 都需要 Θ(n) 时间。在 `RANDOMIZED-QUICKSORT` 的递归情形中，如果 `RANDOMIZED-PARTITION` 返回第 q 小的元素的下标，那么 `RANDOMIZED-QUICKSORT` 的运行时间为 T(q − 1) + T(n − q) + Θ(n)。

<a id="b2"></a>

只有当 `RANDOMIZED-PARTITION` 返回第 q 小的元素的下标时，指示器随机变量 X<sub>q</sub> 才等于 1，否则等于 0。考虑 q 的所有可能取值，可得

<a id="b3"></a>

$$
T(n)=\sum^{n}_{q=1}X_{q}(T(q-1)+T(n-q)+\Theta(n)).
$$

<a id="b4"></a>

对两边取期望得

<a id="b5"></a>

$$
\mathrm{E}[T(n)]=\mathrm{E}\left[\sum_{q=1}^n X_q(T(q-1)+T(n-q)+\Theta(n))\right].
$$

<strong><em>c.</em></strong>

$$
\begin{aligned}\mathrm{E}[T(n)]&=\mathrm{E}\left[\sum_{q=1}^n X_q(T(q-1)+T(n-q)+\Theta(n))\right]\\ &=\sum_{q=1}^n\mathrm{E}[X_q(T(q-1)+T(n-q)+\Theta(n))]\\ &\qquad\qquad\qquad\text{（期望的线性性质）}\\ &=\sum_{q=1}^n\mathrm{E}[X_q]\,\mathrm{E}[(T(q-1)+T(n-q)+\Theta(n))]\\ &\qquad\qquad\qquad\text{（独立性）}\\ &=\sum_{q=1}^n\frac1n\mathrm{E}[(T(q-1)+T(n-q)+\Theta(n))]\\ &=\frac1n\mathrm{E}\left[\sum_{q=1}^n T(q-1)\right]+\frac1n\mathrm{E}\left[\sum_{q=1}^n T(n-q)\right]+\frac1n\mathrm{E}\left[\sum_{q=1}^n\Theta(n)\right]\end{aligned}
$$

<a id="b6"></a>

（由期望的线性性质）

<a id="b7"></a>

$$
=\frac{1}{n}\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\frac{1}{n}\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\Theta(n)
$$

（变换求和下标）

<a id="b8"></a>

$$
=\frac{2}{n}\,\mathrm{E}\left[\sum_{q=0}^{n-1}T(q)\right]+\Theta(n)
$$

<a id="b9"></a>

$$
=\frac{2}{n}\sum_{q=0}^{n-1}\mathrm{E}[T(q)]+\Theta(n)
$$

（由期望的线性性质）

<a id="b10"></a>

$$
=\frac{2}{n}\sum_{q=1}^{n-1}\mathrm{E}[T(q)]+\Theta(n)\qquad\qquad(T(0)=\Theta(1)).
$$

<a id="b11"></a>

d. 按提示拆分求和式，得到

<a id="b12"></a>

$$
\begin{aligned}\sum_{q=1}^{n-1}q\lg q&=\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q\lg q+\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\lg q\\ &\le\lg\left(\frac{n}{2}\right)\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q+\lg n\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\\ &=(\lg n-1)\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q+\lg n\sum_{q=\left\lceil \frac{n}{2}\right\rceil}^{n-1}q\\ &=\lg n\sum_{q=1}^{n-1}q-\sum_{q=1}^{\left\lceil \frac{n}{2}\right\rceil-1}q\\ &\le\frac12n(n-1)\lg n-\frac12\left(\frac n2-1\right)\frac n2\\ &\le\frac12 n^2\lg n-\frac18n^2\end{aligned}
$$

<a id="b13"></a>

条件是 n ≥ 2。

<a id="b14"></a>

e. 假设 E \[T(n)\] ≤ an lg n + b，其中 a, b &gt; 0 是可自行选取的常数。选取 b 使得 E \[T(1)\] ≤ b，这样当 n = 1 时，就有 E \[T(n)\] ≤ an lg n + b。于是，对 n ≥ 2，用代入法可得

<a id="b15"></a>

$$
\begin{aligned}\mathrm{E}[T(n)]&=\frac2n\sum_{q=1}^{n-1}\mathrm{E}[T(q)]+\Theta(n)\\ &\le\frac2n\sum_{q=1}^{n-1}(aq\lg q+b)+\Theta(n)\\ &=\frac{2a}{n}\sum_{q=1}^{n-1}q\lg q+\frac{2b(n-1)}n+\Theta(n)\end{aligned}
$$

<a id="b16"></a>

$$
\le\frac{2a}{n}\left(\frac{n^2}2\lg n-\frac{n^2}8\right)+\frac{2b(n-1)}n+\Theta(n)
$$

（由第 (d) 问）

<a id="b17"></a>

$$
\begin{aligned}&<an\lg n-\frac{an}{4}+2b+\Theta(n)\\&=an\lg n+b+\left(\Theta(n)+b-\frac{an}{4}\right)\\&\le an\lg n+b,\end{aligned}
$$

<a id="b18"></a>

这是因为我们可以将 a 取得足够大，使 an/4 占优于 Θ(n) + b。由此得出 E \[T(n)\] = O(n lg n)。
