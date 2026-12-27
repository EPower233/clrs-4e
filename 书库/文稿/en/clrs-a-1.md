# A.1 Summation formulas and properties

原版第 1469–1475 页 · [中文](../zh/clrs-a-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · A.1 求和公式及其性质](../../references/clrs.pdf#page=686)

<a id="b0"></a>

Given a sequence <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub> of numbers, where <em>n</em> is a nonnegative integer, the finite sum <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + … + <em>a</em><sub><em>n</em></sub> can be expressed as ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>. If <em>n</em> = 0, the value of the summation is defined to be 0. The value of a finite series is always well defined, and the order in which its terms are added does not matter.

<a id="b1"></a>

Given an infinite sequence <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … of numbers, we can write their infinite sum <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + … as ∑<sub>k=1</sub><sup>∞</sup> a<sub>k</sub>, which means lim<sub>n→∞</sub> ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>. If the limit does not exist, the series <strong><em>diverges</em></strong>, and otherwise, it <strong><em>converges</em></strong>. The terms of a convergent series cannot always be added in any order. You can, however, rearrange the terms of an <strong><em>absolutely convergent series</em></strong>, that is, a series ∑<sub>k=1</sub><sup>∞</sup> a<sub>k</sub> for which the series ∑<sub>k=1</sub><sup>∞</sup> |a<sub>k</sub>| also converges.

<a id="b2"></a>

### Linearity

<a id="b3"></a>

For any real number <em>c</em> and any finite sequences <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub> and <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>n</em></sub>,

<a id="b4"></a>

$$
\sum_{k=1}^n(ca_k+b_k)=c\sum_{k=1}^n a_k+\sum_{k=1}^n b_k.
$$

<a id="b5"></a>

The linearity property also applies to infinite convergent series.

<a id="b6"></a>

The linearity property applies to summations incorporating asymptotic notation. For example,

<a id="b7"></a>

$$
\sum_{k=1}^n\Theta(f(k))=\Theta\left(\sum_{k=1}^n f(k)\right).
$$

<a id="b8"></a>

In this equation, the Θ-notation on the left-hand side applies to the variable <em>k</em>, but on the right-hand side, it applies to <em>n</em>. Such manipulations also apply to infinite convergent series.

<a id="b9"></a>

### Arithmetic series

<a id="b10"></a>

The summation

<a id="b11"></a>

$$
\sum_{k=1}^n k=1+2+\cdots+n,
$$

<a id="b12"></a>

is an <strong><em>arithmetic series</em></strong> and has the value

<a id="b13"></a>

$$
\begin{aligned}\sum_{k=1}^n k&=\frac{n(n+1)}{2}&&\text{(A.1)}\\&=\Theta(n^2).&&\text{(A.2)}\end{aligned}
$$

<a id="b14"></a>

A <strong><em>general arithmetic series</em></strong> includes an additive constant <em>a</em> ≥ 0 and a constant coefficient <em>b</em> &gt; 0 in each term, but has the same total asymptotically:

<a id="b15"></a>

$$
\sum_{k=1}^n(a+bk)=\Theta(n^2).\tag{A.3}
$$

<a id="b16"></a>

### Sums of squares and cubes

<a id="b17"></a>

The following formulas apply to summations of squares and cubes:

<a id="b18"></a>

$$
\begin{aligned}\sum_{k=0}^n k^2&=\frac{n(n+1)(2n+1)}{6},&&\text{(A.4)}\\\sum_{k=0}^n k^3&=\frac{n^2(n+1)^2}{4}.&&\text{(A.5)}\end{aligned}
$$

<a id="b19"></a>

### Geometric series

<a id="b20"></a>

For real <em>x</em> ≠ 1, the summation

<a id="b21"></a>

$$
\sum_{k=0}^n x^k=1+x+x^2+\cdots+x^n
$$

<a id="b22"></a>

is a <strong><em>geometric series</em></strong> and has the value

<a id="b23"></a>

$$
\sum_{k=0}^n x^k=\frac{x^{n+1}-1}{x-1}.\tag{A.6}
$$

<a id="b24"></a>

The infinite decreasing geometric series occurs when the summation is infinite and |<em>x</em>| &lt; 1:

<a id="b25"></a>

$$
\sum_{k=0}^\infty x^k=\frac{1}{1-x}.\tag{A.7}
$$

<a id="b26"></a>

If we assume that 0<sup>0</sup> = 1, these formulas apply even when <em>x</em> = 0.

<a id="b27"></a>

### Harmonic series

<a id="b28"></a>

For positive integers <em>n</em>, the <em>n</em>th <strong><em>harmonic number</em></strong> is

<a id="b29"></a>

$$
\begin{aligned}H_n&=1+\frac12+\frac13+\frac14+\cdots+\frac1n\\&=\sum_{k=1}^n\frac1k&&\text{(A.8)}\\&=\ln n+O(1).&&\text{(A.9)}\end{aligned}
$$

<a id="b30"></a>

Inequalities (A.20) and (A.21) on page 1150 provide the stronger bounds

<a id="b31"></a>

ln(n + 1) ≤ H<sub>n</sub> ≤ ln n + 1.  (A.10)

<a id="b32"></a>

### Integrating and differentiating series

<a id="b33"></a>

Integrating or differentiating the formulas above yields additional formulas. For example, differentiating both sides of the infinite geometric series (A.7) and multiplying by <em>x</em> gives

<a id="b34"></a>

$$
\begin{aligned}&\sum_{k=0}^{\infty}kx^k=\frac{x}{(1-x)^2}\\&\text{for }|x|<1.\end{aligned}\tag{A.11}
$$

<a id="b35"></a>

### Telescoping series

<a id="b36"></a>

For any sequence <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em></sub>,

<a id="b37"></a>

$$
\sum_{k=1}^n(a_k-a_{k-1})=a_n-a_0,\tag{A.12}
$$

<a id="b38"></a>

since each of the terms <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em>−1</sub> is added in exactly once and subtracted out exactly once. We say that the sum <strong><em>telescopes</em></strong>. Similarly,

<a id="b39"></a>

$$
\sum_{k=0}^{n-1}(a_k-a_{k+1})=a_0-a_n.
$$

<a id="b40"></a>

As an example of a telescoping sum, consider the series

<a id="b41"></a>

$$
\sum_{k=1}^{n-1}\frac1{k(k+1)}.
$$

<a id="b42"></a>

Rewriting each term as

<a id="b43"></a>

$$
\frac1{k(k+1)}=\frac1k-\frac1{k+1},
$$

<a id="b44"></a>

gives

<a id="b45"></a>

$$
\begin{aligned}\sum_{k=1}^{n-1}\frac1{k(k+1)}&=\sum_{k=1}^{n-1}\left(\frac1k-\frac1{k+1}\right)\\&=1-\frac1n.\end{aligned}
$$

<a id="b46"></a>

### Reindexing summations

<a id="b47"></a>

A series can sometimes be simplified by changing its index, often reversing the order of summation. Consider the series ∑<sub>k=0</sub><sup>n</sup> a<sub>n−k</sub>. Because the terms in this summation are <em>a</em><sub><em>n</em></sub>, <em>a</em><sub><em>n</em>−1</sub>, … , <em>a</em><sub>0</sub>, we can reverse the order of indices by letting <em>j</em> = <em>n</em> − <em>k</em> and rewrite this summation as

<a id="b48"></a>

$$
\sum_{k=0}^n a_{n-k}=\sum_{j=0}^n a_j.\tag{A.13}
$$

<a id="b49"></a>

Generally, if the summation index appears in the body of the sum with a minus sign, it’s worth thinking about reindexing.

<a id="b50"></a>

As an example, consider the summation

<a id="b51"></a>

$$
\sum_{k=1}^n\frac{1}{n-k+1}.
$$

<a id="b52"></a>

The index <em>k</em> appears with a negative sign in 1/(<em>n</em> − <em>k</em> + 1). And indeed, we can simplify this summation, this time setting <em>j</em> = <em>n</em> − <em>k</em> + 1, yielding

<a id="b53"></a>

$$
\sum_{k=1}^n\frac{1}{n-k+1}=\sum_{j=1}^n\frac1j,\tag{A.14}
$$

<a id="b54"></a>

which is just the harmonic series (A.8).

<a id="b55"></a>

### Products

<a id="b56"></a>

The finite product <em>a</em><sub>1</sub><em>a</em><sub>2</sub> … <em>a</em><sub><em>n</em></sub> can be expressed as

<a id="b57"></a>

$$
\prod_{k=1}^n a_k.
$$

<a id="b58"></a>

If <em>n</em> = 0, the value of the product is defined to be 1. You can convert a formula with a product to a formula with a summation by using the identity

<a id="b59"></a>

$$
\lg\left(\prod_{k=1}^n a_k\right)=\sum_{k=1}^n\lg a_k.
$$

<a id="b60"></a>

### Exercises

<a id="b61"></a>

<strong>A.1-1</strong> Prove that ∑<sub>k=1</sub><sup>n</sup> O(f<sub>k</sub>(i)) = O(∑<sub>k=1</sub><sup>n</sup> f<sub>k</sub>(i)) by using the linearity property of summations.

<a id="b62"></a>

<strong>A.1-2</strong> Find a simple formula for ∑<sub>k=1</sub><sup>n</sup> (2k − 1).

<a id="b63"></a>

<strong>A.1-3</strong> Interpret the decimal number 111,111,111 in light of equation (A.6).

<a id="b64"></a>

<strong>A.1-4</strong> Evaluate the infinite series 1 − ½ + ¼ − ⅛ + 1/16 − ⋯.

<a id="b65"></a>

<strong>A.1-5</strong> Let <em>c</em> ≥ 0 be a constant. Show that ∑<sub>k=1</sub><sup>n</sup> k<sup>c</sup> = Θ(n<sup>c+1</sup>).

<a id="b66"></a>

<strong>A.1-6</strong> Show that ∑<sub>k=0</sub><sup>∞</sup> k<sup>2</sup>x<sup>k</sup> = x(1 + x)/(1 − x)<sup>3</sup> for |<em>x</em>| &lt; 1.

<a id="b67"></a>

<strong>A.1-7</strong> Prove that ∑<sub>k=1</sub><sup>n</sup> √(k lg k) = Θ(n<sup>3/2</sup> lg<sup>1/2</sup> n). (<em>Hint:</em> Show the asymptotic upper and lower bounds separately.)

<a id="b68"></a>

<strong>★ A.1-8</strong> Show that ∑<sub>k=1</sub><sup>n</sup> 1/(2k − 1) = ln(√n) + O(1) by manipulating the harmonic series.

<a id="b69"></a>

<strong>★ A.1-9</strong> Show that ∑<sub>k=0</sub><sup>∞</sup> (k − 1)/2<sup>k</sup> = 0.

<a id="b70"></a>

<strong>★ A.1-10</strong> Evaluate the sum ∑<sub>k=1</sub><sup>∞</sup> (2k + 1)x<sup>2k</sup> for |x| &lt; 1.

<a id="b71"></a>

<strong>★ A.1-11</strong> Evaluate the product ∏<sub>k=2</sub><sup>n</sup> (1 − 1/k<sup>2</sup>).
