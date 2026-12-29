# 练习 3.3-5 解答

原版第 58–59 页 · [English](../en/clrs-sup-2-s-3-3-5.md) · [目录](../目录.md)

[原题](clrs-3-3.md#b112)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

⌈lg n⌉! 没有多项式上界，而 ⌈lg lg n⌉! 有。

<a id="b2"></a>

证明函数 f(n) 有多项式上界，等价于证明 lg f(n) = O(lg n)，理由如下。

<a id="b3"></a>

- 若 f(n) 有多项式上界，则存在正常数 c、k 和 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub> 都有 0 ≤ f(n) ≤ cn<sup>k</sup>。不失一般性，假设 c ≥ 1，因为若 c &lt; 1，则由 f(n) ≤ cn<sup>k</sup> 可得 f(n) ≤ n<sup>k</sup>。再假设 n<sub>0</sub> ≥ 2，从而由 n ≥ n<sub>0</sub> 可得 lg c ≤ (lg c)(lg n)。于是有

<a id="b4"></a>

$$
\begin{aligned}\lg f(n)&\le\lg c+k\lg n\\&\le(\lg c+k)\lg n,\end{aligned}
$$

<a id="b5"></a>

由于 c 和 k 均为常数，这意味着 lg f(n) = O(lg n)。

<a id="b6"></a>

- 现在假设 lg f(n) = O(lg n)，则存在正常数 c 和 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub> 都有 0 ≤ lg f(n) ≤ c lg n。于是有

<a id="b7"></a>

$$
0 \le  f(n) = 2^{\mathrm{lgf}(n)} \le  2^{\mathrm{clg} n} = (2^{\lg  n})^{c} = n^{c}
$$

<a id="b8"></a>

这对所有 n ≥ n<sub>0</sub> 都成立，因此 f(n) 有多项式上界。

<a id="b9"></a>

在下面的证明中，我们将用到以下两个事实。

<a id="b10"></a>

1\. lg(n!) = Θ(n lg n)（由式 (3.28)）。

<a id="b11"></a>

2\. ⌈lg n⌉ = Θ(lg n)，这是因为

<a id="b12"></a>

- ⌈lg n⌉ ≥ lg n，并且

<a id="b13"></a>

- 对所有 n ≥ 2 都有 ⌈lg n⌉ &lt; lg n + 1 ≤ 2 lg n。

<a id="b14"></a>

有

<a id="b15"></a><a id="b16"></a><a id="b17"></a>

$$
\begin{aligned}\lg (\lceil \lg  n\rceil !) &= \Theta (\lceil \lg  n\rceil  \lg  \lceil \lg  n\rceil )\\&= \Theta ((\lg  n)(\lg  \lg  n))\\&= \omega (\lg  n).\end{aligned}
$$

<a id="b18"></a>

因此，lg(⌈lg n⌉!) 不是 O(lg n)，从而 ⌈lg n⌉! 没有多项式上界。

<a id="b19"></a>

还有

<a id="b20"></a><a id="b21"></a><a id="b22"></a>

$$
\begin{aligned}\lg (\lceil \lg  \lg  n\rceil !) &= \Theta (\lceil \lg  \lg  n\rceil  \lg  \lceil \lg  \lg  n\rceil )\\&= \Theta ((\lg  \lg  n)(\lg  \lg  \lg  n))\\&= o((\lg  \lg  n)^{2})\end{aligned}
$$

<a id="b23"></a>

$$
\begin{aligned}&=o(\lg^{2}(\lg n))\\&=o(\lg n).\end{aligned}
$$

<a id="b24"></a>

上面的最后一步利用了这样一条性质，即任意多对数函数都比任意正幂次的多项式函数增长得慢。换言之，对常数 a, b &gt; 0，有 lg<sup>b</sup> n = o(n<sup>a</sup>)。用 lg n 代替 n，用 2 代替 b，用 1 代替 a，得到

<a id="b25"></a>

$$
\lg ^{2}(\lg  n) = o(\lg  n) .
$$

<a id="b26"></a>

因此，lg(⌈lg lg n⌉!) = O(lg n)，从而 ⌈lg lg n⌉! 有多项式上界。
