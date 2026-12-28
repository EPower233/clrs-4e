# A.2 Bounding summations

Source pages 1475–1483 · [中文](../zh/clrs-a-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · A.2 确定求和时间的界 · 第 688 页

<a id="b0"></a>

You can choose from several techniques to bound the summations that describe the running times of algorithms. Here are some of the most frequently used methods.

<a id="b1"></a>

### Mathematical induction

<a id="b2"></a>

The most basic way to evaluate a series is to use mathematical induction. As an example, let’s prove that the arithmetic series ∑<sub>k=1</sub><sup>n</sup> k evaluates to <em>n</em>(<em>n</em> + 1)/2. For <em>n</em> = 1, we have that <em>n</em>(<em>n</em> + 1)/2 = 1 · 2/2 = 1, which equals ∑<sub>k=1</sub><sup>1</sup> k. With the inductive assumption that it holds for <em>n</em>, we prove that it holds for <em>n</em> + 1. We have

<a id="b3"></a>

$$
\begin{aligned}\sum_{k=1}^{n+1}k&=\sum_{k=1}^n k+(n+1)\\&=\frac{n(n+1)}{2}+(n+1)\\&=\frac{n^2+n+2n+2}{2}\\&=\frac{(n+1)(n+2)}{2}.\end{aligned}
$$

<a id="b4"></a>

You don’t always need to guess the exact value of a summation in order to use mathematical induction. Instead, you can use induction to prove an upper or lower bound on a summation. As an example, let’s prove the asymptotic upper bound ∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> = O(3<sup>n</sup>). More specifically, we’ll prove that ∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> ≤ c 3<sup>n</sup> for some constant <em>c</em>. For the initial condition <em>n</em> = 0, we have ∑<sub>k=0</sub><sup>0</sup> 3<sup>k</sup> = 1 ≤ c as long as <em>c</em> ≥ 1. Assuming that the bound holds for <em>n</em>, we prove that it holds for <em>n</em> + 1. We have

<a id="b5"></a>

$$
\begin{aligned}\sum_{k=0}^{n+1}3^k&=\sum_{k=0}^n3^k+3^{n+1}\\&\le c3^n+3^{n+1}&&\text{(by the inductive hypothesis)}\\&=\left(\frac13+\frac1c\right)c3^{n+1}\\&\le c3^{n+1}\end{aligned}
$$

<a id="b6"></a>

as long as (1/3 + 1/<em>c</em>) ≤ 1 or, equivalently, <em>c</em> ≥ 3/2. Thus, ∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> = O(3<sup>n</sup>), as we wished to show.

<a id="b7"></a>

You need to take care when using asymptotic notation to prove bounds by induction. Consider the following fallacious proof that ∑<sub>k=1</sub><sup>n</sup> k = O(n). Certainly, ∑<sub>k=1</sub><sup>1</sup> k = O(1). Assuming that the bound holds for <em>n</em>, we now prove it for <em>n</em> + 1:

<a id="b8"></a>

$$
\begin{aligned}\sum_{k=1}^{n+1}k&=\sum_{k=1}^n k+(n+1)\\&=O(n)+(n+1)&&\textcolor{#AB3544}{\Longleftarrow\textit{ wrong!}}\\&=O(n+1).\end{aligned}
$$

<a id="b9"></a>

The bug in the argument is that the “constant” hidden by the “big-oh” grows with <em>n</em> and thus is not constant. We have not shown that the same constant works for <em>all n</em>.

<a id="b10"></a>

### Bounding the terms

<a id="b11"></a>

You can sometimes obtain a good upper bound on a series by bounding each term of the series, and it often suffices to use the largest term to bound the others. For example, a quick upper bound on the arithmetic series (A.1) is

<a id="b12"></a>

$$
\begin{aligned}\sum_{k=1}^n k&\le\sum_{k=1}^n n\\&=n^2.\end{aligned}
$$

<a id="b13"></a>

In general, for a series ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>, if we let <em>a</em><sub>max</sub> = max {<em>a</em><sub><em>k</em></sub> : 1 ≤ <em>k</em> ≤ <em>n</em>}, then

<a id="b14"></a>

$$
\sum_{k=1}^n a_k\le n\cdot a_{\max}.
$$

<a id="b15"></a>

The technique of bounding each term in a series by the largest term is a weak method when the series can in fact be bounded by a geometric series. Given the series ∑<sub>k=0</sub><sup>n</sup> a<sub>k</sub>, suppose that <em>a</em><sub><em>k</em>+1</sub>/<em>a</em><sub><em>k</em></sub> ≤ <em>r</em> for all <em>k</em> ≥ 0, where 0 &lt; <em>r</em> &lt; 1 is a constant. You can bound the sum by an infinite decreasing geometric series, since <em>a</em><sub><em>k</em></sub> ≤ <em>a</em><sub>0</sub><em>r</em><sup><em>k</em></sup>, and thus

<a id="b16"></a>

$$
\begin{aligned}\sum_{k=0}^n a_k&\le \sum_{k=0}^\infty a_0r^k\\&=a_0\sum_{k=0}^\infty r^k&&\text{(A.15)}\\&=a_0\frac{1}{1-r}.&&\text{(A.16)}\end{aligned}
$$

<a id="b17"></a>

You can apply this method to bound the summation ∑<sub>k=0</sub><sup>∞</sup> (k/3<sup>k</sup>). In order to start the summation at <em>k</em> = 0, rewrite it as ∑<sub>k=0</sub><sup>∞</sup> ((k + 1)/3<sup>k+1</sup>). The first term (<em>a</em><sub>0</sub>) is 1/3, and the ratio (<em>r</em>) of consecutive terms is

<a id="b18"></a>

$$
\begin{aligned}\frac{\frac{(k+2)}{3^{k+2}}}{\frac{(k+1)}{3^{k+1}}}&=\frac13\cdot\frac{k+2}{k+1}\\&\le\frac23\end{aligned}
$$

<a id="b19"></a>

for all <em>k</em> ≥ 0. Thus, we have

<a id="b20"></a>

$$
\begin{aligned}\sum_{k=1}^\infty\frac{k}{3^k}&=\sum_{k=0}^\infty\frac{k+1}{3^{k+1}}\\&\le\frac13\cdot\frac1{1-\frac{2}{3}}\\&=1.\end{aligned}
$$

<a id="b21"></a>

A common bug in applying this method is to show that the ratio of consecutive terms is less than 1 and then to assume that the summation is bounded by a geometric series. An example is the infinite harmonic series, which diverges since

<a id="b22"></a>

$$
\begin{aligned}\sum_{k=1}^\infty\frac1k&=\lim_{n\to\infty}\sum_{k=1}^n\frac1k\\&=\lim_{n\to\infty}\Theta(\lg n)\\&=\infty.\end{aligned}
$$

<a id="b23"></a>

The ratio of the (<em>k</em>+1)st and <em>k</em>th terms in this series is <em>k</em>/(<em>k</em>+1) &lt; 1, but the series is not bounded by a decreasing geometric series. To bound a series by a geometric series, you need to show that there is an <em>r</em> &lt; 1, which is a <em>constant</em>, such that the ratio of all pairs of consecutive terms never exceeds <em>r</em>. In the harmonic series, no such <em>r</em> exists because the ratio becomes arbitrarily close to 1.

<a id="b24"></a>

### Splitting summations

<a id="b25"></a>

One way to obtain bounds on a difficult summation is to express the series as the sum of two or more series by partitioning the range of the index and then to bound each of the resulting series. For example, let’s find a lower bound on the arithmetic series ∑<sub>k=1</sub><sup>n</sup> k, which we have already seen has an upper bound of <em>n</em><sup>2</sup>. You might attempt to bound each term in the summation by the smallest term, but since that term is 1, you would get a lower bound of <em>n</em> for the summation—far off from the upper bound of <em>n</em><sup>2</sup>.

<a id="b26"></a>

You can obtain a better lower bound by first splitting the summation. Assume for convenience that <em>n</em> is even, so that

<a id="b27"></a>

$$
\begin{aligned}\sum_{k=1}^n k&=\sum_{k=1}^{\frac{n}{2}}k+\sum_{k=\frac{n}{2}+1}^n k\\&\ge\sum_{k=1}^{\frac{n}{2}}0+\sum_{k=\frac{n}{2}+1}^n\frac n2\\&=\left(\frac n2\right)^2\\&=\Omega(n^2),\end{aligned}
$$

<a id="b28"></a>

which is an asymptotically tight bound, since ∑<sub>k=1</sub><sup>n</sup> k = O(n<sup>2</sup>).

<a id="b29"></a>

For a summation arising from the analysis of an algorithm, you can sometimes split the summation and ignore a constant number of the initial terms. Generally, this technique applies when each term <em>a</em><sub><em>k</em></sub> in a summation ∑<sub>k=0</sub><sup>n</sup> a<sub>k</sub> is independent of <em>n</em>. Then for any constant <em>k</em><sub>0</sub> &gt; 0, you can write

<a id="b30"></a>

$$
\begin{aligned}\sum_{k=0}^n a_k&=\sum_{k=0}^{k_0-1}a_k+\sum_{k=k_0}^n a_k\\&=\Theta(1)+\sum_{k=k_0}^n a_k,\end{aligned}
$$

<a id="b31"></a>

since the initial terms of the summation are all constant and there are a constant number of them. You can then use other methods to bound ∑<sub>k=k<sub>0</sub></sub><sup>n</sup> a<sub>k</sub>. This technique applies to infinite summations as well. For example, let’s find an asymptotic upper bound on ∑<sub>k=0</sub><sup>∞</sup> k<sup>2</sup>/2<sup>k</sup>. The ratio of consecutive terms is

<a id="b32"></a>

$$
\begin{aligned}\frac{\frac{(k+1)^2}{2^{k+1}}}{\frac{k^2}{2^k}}&=\frac{(k+1)^2}{2k^2}\\&\le \frac{8}{9}\end{aligned}
$$

<a id="b33"></a>

if <em>k</em> ≥ 3. Thus, you can split the summation into

<a id="b34"></a>

$$
\begin{aligned}\sum_{k=0}^\infty\frac{k^2}{2^k}&=\sum_{k=0}^2\frac{k^2}{2^k}+\sum_{k=3}^\infty\frac{k^2}{2^k}\\&=\sum_{k=0}^2\frac{k^2}{2^k}+\sum_{k=0}^\infty\frac{(k+3)^2}{2^{k+3}}&&\text{(by reindexing)}\\&\le\sum_{k=0}^2\frac{k^2}{2^k}+\frac98\sum_{k=0}^\infty\left(\frac89\right)^k&&\text{(by inequality (A.15))}\\&=\left(0+\frac{1}{2}+1\right)+\frac{\frac{9}{8}}{1-\frac{8}{9}}&&\text{(by equation (A.16))}\\&=O(1).\end{aligned}
$$

<a id="b35"></a>

The technique of splitting summations can help determine asymptotic bounds in much more difficult situations. For example, here is one way to obtain a bound of <em>O</em>(lg <em>n</em>) on the harmonic series (A.9):

<a id="b36"></a>

$$
H_n=\sum_{k=1}^n\frac1k.
$$

<a id="b37"></a>

The idea is to split the range 1 to <em>n</em> into ⌊lg <em>n</em>⌋ + 1 pieces and upper-bound the contribution of each piece by 1. For <em>i</em> = 0, 1, … , ⌊lg <em>n</em>⌋, the <em>i</em>th piece consists of the terms starting at 1/2<sup><em>i</em></sup> and going up to but not including 1/2<sup><em>i</em>+1</sup>. The last piece might contain terms not in the original harmonic series, giving

<a id="b38"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&\le\sum_{i=0}^{\lfloor\lg n\rfloor}\sum_{j=0}^{2^i-1}\frac1{2^i+j}\\&\le\sum_{i=0}^{\lfloor\lg n\rfloor}\sum_{j=0}^{2^i-1}\frac1{2^i}\\&=\sum_{i=0}^{\lfloor\lg n\rfloor}\left(2^i\cdot\frac1{2^i}\right)\\&=\sum_{i=0}^{\lfloor\lg n\rfloor}1\\&\le\lg n+1.\end{aligned}\tag{A.17}
$$

<a id="b39"></a>

### Approximation by integrals

<a id="b40"></a>

When a summation has the form ∑<sub>k=m</sub><sup>n</sup> f(k), where <em>f</em> (<em>k</em>) is a monotonically increasing function, you can approximate it by integrals:

<a id="b41"></a>

$$
\int_{m-1}^{n}f(x)\,dx\le\sum_{k=m}^n f(k)\le\int_m^{n+1}f(x)\,dx.\tag{A.18}
$$

<a id="b42"></a>

[Figure A.1](clrs-a-2.md#b52) justifies this approximation. The summation is represented as the area of the rectangles in the figure, and the integral is the blue region under the curve. When <em>f</em> (<em>k</em>) is a monotonically decreasing function, you can use a similar method to provide the bounds

<a id="b43"></a>

$$
\int_m^{n+1}f(x)\,dx\le\sum_{k=m}^n f(k)\le\int_{m-1}^{n}f(x)\,dx.\tag{A.19}
$$

<a id="b44"></a>

The integral approximation (A.19) can be used to prove the tight bounds in inequality (A.10) for the <em>n</em>th harmonic number. The lower bound is

<a id="b45"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&\ge\int_1^{n+1}\frac{dx}{x}\\&=\ln(n+1),\end{aligned}\tag{A.20}
$$

<a id="b46"></a>

For the upper bound, the integral approximation gives

<a id="b47"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&=\sum_{k=2}^n\frac1k+1\\&\le\int_1^n\frac{dx}{x}+1\\&=\ln n+1.\end{aligned}\tag{A.21}
$$

<a id="b48"></a>

### Exercises

<a id="b49"></a>

<strong>A.2-1</strong> Show that ∑<sub>k=1</sub><sup>n</sup> 1/k<sup>2</sup> is bounded above by a constant.

<a id="b50"></a>

<strong>A.2-2</strong> Find an asymptotic upper bound on the summation

<a id="b51"></a>

$$
\sum_{k=0}^{\lfloor\lg n\rfloor}\left\lceil \frac{n}{2^k}\right\rceil.
$$

<a id="b52"></a>

![Figure A.1 Approximation of @21103 by integrals. The area of each rectangle is shown wi…](../../assets/clrs/i21102.jpg)

<a id="b53"></a>

<strong>[Figure A.1](clrs-a-2.md#b52)</strong> Approximation of ∑<sub>k=m</sub><sup>n</sup> f(k) by integrals. The area of each rectangle is shown within the rectangle, and the total rectangle area represents the value of the summation. The integral is represented by the blue area under the curve. Comparing areas in <strong>(a)</strong> gives the lower bound ∫<sub>m−1</sub><sup>n</sup> f(x) dx ≤ ∑<sub>k=m</sub><sup>n</sup> f(k). Shifting the rectangles one unit to the right gives the upper bound ∑<sub>k=m</sub><sup>n</sup> f(k) ≤ ∫<sub>m</sub><sup>n+1</sup> f(x) dx in <strong>(b)</strong>.

<a id="b54"></a>

<strong>A.2-3</strong> Show that the <em>n</em>th harmonic number is Ω(lg <em>n</em>) by splitting the summation.

<a id="b55"></a>

<strong>A.2-4</strong> Approximate ∑<sub>k=1</sub><sup>n</sup> k<sup>3</sup> with an integral.

<a id="b56"></a>

<strong>A.2-5</strong> Why can’t you use the integral approximation (A.19) directly on ∑<sub>k=1</sub><sup>n</sup> 1/k to obtain an upper bound on the <em>n</em>th harmonic number?
