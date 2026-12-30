# Solution to Exercise 3.3-5

Source pages 27–28 · [中文](../zh/clrs-sup-3-s-3-3-5.md) · [目录](../目录.md)

[Question](clrs-3-3.md#b112)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

⌈lg n⌉! is not polynomially bounded, but ⌈lg lg n⌉! is.

<a id="b2"></a>

Proving that a function f(n) is polynomially bounded is equivalent to proving that lg f(n) = O(lg n) for the following reasons.

<a id="b3"></a>

- If f(n) is polynomially bounded, then there exist positive constants c, k, and n<sub>0</sub> such that 0 ≤ f(n) ≤ cn<sup>k</sup> for all n ≥ n<sub>0</sub>. Without loss of generality, assume that c ≥ 1, since if c &lt; 1, then f(n) ≤ cn<sup>k</sup> implies that f(n) ≤ n<sup>k</sup>. Assume also that n<sub>0</sub> ≥ 2, so that n ≥ n<sub>0</sub> implies that lg c ≤ (lg c)(lg n). Then, we have

<a id="b4"></a>

$$
\begin{aligned}\lg f(n)&\le\lg c+k\lg n\\&\le(\lg c+k)\lg n,\end{aligned}
$$

<a id="b5"></a>

which, since c and k are constants, means that lg f(n) = O(lg n).

<a id="b6"></a>

- Now suppose that lg f(n) = O(lg n). Then there exist positive constants c and n<sub>0</sub> such that 0 ≤ lg f(n) ≤ c lg n for all n ≥ n<sub>0</sub>. Then, we have

<a id="b7"></a>

$$
0 \le  f(n) = 2^{\mathrm{lgf}(n)} \le  2^{\mathrm{clg} n} = (2^{\lg  n})^{c} = n^{c}
$$

<a id="b8"></a>

for all n ≥ n<sub>0</sub>, so that f(n) is polynomially bounded.

<a id="b9"></a>

In the following proofs, we will make use of the following two facts:

<a id="b10"></a>

1\. lg(n!) = Θ(n lg n) (by equation (3.28)).

<a id="b11"></a>

2\. ⌈lg n⌉ = Θ(lg n), because

<a id="b12"></a>

- ⌈lg n⌉ ≥ lg n, and

<a id="b13"></a>

- ⌈lg n⌉ &lt; lg n + 1 ≤ 2 lg n for all n ≥ 2.

<a id="b14"></a>

We have

<a id="b15"></a><a id="b16"></a><a id="b17"></a>

$$
\begin{aligned}\lg (\lceil \lg  n\rceil !) &= \Theta (\lceil \lg  n\rceil  \lg  \lceil \lg  n\rceil )\\&= \Theta ((\lg  n)(\lg  \lg  n))\\&= \omega (\lg  n).\end{aligned}
$$

<a id="b18"></a>

Therefore, lg(⌈lg n⌉!) is not O(lg n), and so ⌈lg n⌉! is not polynomially bounded.

<a id="b19"></a>

We also have

<a id="b20"></a><a id="b21"></a><a id="b22"></a>

$$
\begin{aligned}\lg (\lceil \lg  \lg  n\rceil !) &= \Theta (\lceil \lg  \lg  n\rceil  \lg  \lceil \lg  \lg  n\rceil )\\&= \Theta ((\lg  \lg  n)(\lg  \lg  \lg  n))\\&= o((\lg  \lg  n)^{2})\end{aligned}
$$

<a id="b23"></a>

$$
\begin{aligned}&=o(\lg^{2}(\lg n))\\&=o(\lg n).\end{aligned}
$$

<a id="b24"></a>

The last step above follows from the property that any polylogarithmic function grows more slowly than any positive polynomial function, i.e., that for constants a, b &gt; 0, we have lg<sup>b</sup> n = o(n<sup>a</sup>). Substitute lg n for n, 2 for b, and 1 for a, giving

<a id="b25"></a>

$$
\lg ^{2}(\lg  n) = o(\lg  n) .
$$

<a id="b26"></a>

Therefore, lg(⌈lg lg n⌉!) = O(lg n), and so ⌈lg lg n⌉! is polynomially bounded.
