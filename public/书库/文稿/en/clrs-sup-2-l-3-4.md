# Standard notations and common functions

Source pages 52–54 · [中文](../zh/clrs-sup-2-l-3-4.md) · [目录](../目录.md)

[Textbook](clrs-3-3.md#b0)

<a id="b0"></a>

> \[You probably do not want to use lecture time going over all the definitions and properties given in [Section 3.3](clrs-3-3.md), but it might be worth spending a few minutes of lecture time on some of the following.\]

<a id="b1"></a>

### Monotonicity

<a id="b2"></a>

- f(n) is <strong><em>monotonically increasing</em></strong> if m ≤ n ⇒ f(m) ≤ f(n).

<a id="b3"></a>

- f(n) is <strong><em>monotonically decreasing</em></strong> if m ≥ n ⇒ f(m) ≥ f(n).

> 校注　原页把递减定义中的两个不等号印成了同向。保留前件 m ≥ n 时，单调递减应满足 f(m) ≤ f(n)，允许两者相等。

<a id="b4"></a>

- f(n) is <strong><em>strictly increasing</em></strong> if m &lt; n ⇒ f(m) &lt; f(n).

<a id="b5"></a>

- f(n) is <strong><em>strictly decreasing</em></strong> if m &gt; n ⇒ f(m) &gt; f(n).

> 校注　严格递减要求自变量增大时函数值严格减小。这里应为 m &gt; n ⇒ f(m) &lt; f(n)，原页后件误印为大于号。

<a id="b6"></a>

### Exponentials

<a id="b7"></a>

Useful identities:

<a id="b8"></a>

$$
\begin{aligned}a^{-1}&=\frac{1}{a},\\(a^{m})^{n}&=a^{mn},\\a^{m}a^{n}&=a^{m+n}.\end{aligned}
$$

<a id="b9"></a>

Can relate rates of growth of polynomials and exponentials: for all real constants a and b such that a &gt; 1,

<a id="b10"></a>

$$
\lim_{n\to\infty}\frac{n^b}{a^n}=0,
$$

<a id="b11"></a>

which implies that n<sup>b</sup> = o(a<sup>n</sup>).

<a id="b12"></a>

A suprisingly useful inequality: for all real x,

<a id="b13"></a>

$$
e^{x} \ge  1 + x.
$$

<a id="b14"></a>

As x gets closer to 0, e<sup>x</sup> gets closer to 1 + x.

<a id="b15"></a>

### Logarithms

<a id="b16"></a>

Notations:

<a id="b17"></a>

lg n = log<sub>2</sub> n (binary logarithm),

<a id="b18"></a>

ln n = log<sub>e</sub> n (natural logarithm),

<a id="b19"></a>

lg<sup>k</sup> n = (lg n)<sup>k</sup> (exponentiation),

<a id="b20"></a>

$$
\lg\lg n=\lg(\lg n)
$$

(composition).

<a id="b21"></a>

Logarithm functions apply only to the next term in the formula, so that lg n + k means (lg n) + k, and <em>not</em> lg(n + k).

<a id="b22"></a>

In the expression log<sub>b</sub> a:

<a id="b23"></a>

- Hold b constant ⇒ the expression is strictly increasing as a increases.

<a id="b24"></a>

- Hold a constant ⇒ the expression is strictly decreasing as b increases.

<a id="b25"></a>

Useful identities for all real a &gt; 0, b &gt; 0, c &gt; 0, and n, and where logarithm bases are not 1:

<a id="b26"></a>

$$
\begin{aligned}a&=b^{\log_b a},\\\log_c(ab)&=\log_c a+\log_c b,\\\log_b a^n&=n\log_b a,\\\log_b a&=\frac{\log_c a}{\log_c b},\\\log_b\left(\frac{1}{a}\right)&=-\log_b a,\\\log_b a&=\frac{1}{\log_a b},\\a^{\log_b c}&=c^{\log_b a}.\end{aligned}
$$

<a id="b27"></a>

> \[For the last equality, can show by taking log<sub>b</sub> of both sides:

<a id="b28"></a>

$$
\begin{aligned}\log_{b}a^{\log_{b}c}&=(\log_{b}c)(\log_{b}a),\\\log_{b}c^{\log_{b}a}&=(\log_{b}a)(\log_{b}c).]\end{aligned}
$$

<a id="b29"></a>

Changing the base of a logarithm from one constant to another only changes the value by a constant factor, so we usually don’t worry about logarithm bases in asymptotic notation. Convention is to use lg within asymptotic notation, unless the base actually matters.

<a id="b30"></a>

Just as polynomials grow more slowly than exponentials, logarithms grow more slowly than polynomials. In $\lim_{n\to\infty}\frac{n^b}{a^n}=0$, substitute lg n for n and 2<sup>a</sup> for a:

<a id="b31"></a>

$$
\lim_{n\to\infty}\frac{\lg^b n}{(2^a)^{\lg n}}=\lim_{n\to\infty}\frac{\lg^b n}{n^a}=0,
$$

<a id="b32"></a>

implying that lg<sup>b</sup> n = o(n<sup>a</sup>).

<a id="b33"></a>

### Factorials

<a id="b34"></a>

n! = 1 ⋅ 2 ⋅ 3 ⋅ n. Special case: 0! = 1.

<a id="b35"></a>

Can use <strong><em>Stirling’s approximation</em></strong>,

<a id="b36"></a>

$$
n!=\sqrt{2\pi  n}\left(\frac{n}{e}\right)^n\left(1+\Theta\left(\frac{1}{n}\right)\right),
$$

<a id="b37"></a>

to derive that lg(n!) = Θ(n lg n).
