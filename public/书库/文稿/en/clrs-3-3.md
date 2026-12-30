# 3.3 Standard notations and common functions

Source pages 103–113 · [中文](../zh/clrs-3-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-3-4.md#b0) · [Manual](clrs-sup-2-l-3-4.md#b0)

参校 · 中文第 3 版 · 3.2 标准记号与常用函数 · 第 44 页

<a id="b0"></a>

This section reviews some standard mathematical functions and notations and explores the relationships among them. It also illustrates the use of the asymptotic notations.

<a id="b1"></a>

### Monotonicity

<a id="b2"></a>

A function <em>f</em> (<em>n</em>) is <strong><em>monotonically increasing</em></strong> if <em>m</em> ≤ <em>n</em> implies <em>f</em> (<em>m</em>) ≤ <em>f</em> (<em>n</em>). Similarly, it is <strong><em>monotonically decreasing</em></strong> if <em>m</em> ≤ <em>n</em> implies <em>f</em> (<em>m</em>) ≥ <em>f</em> (<em>n</em>). A function <em>f</em> (<em>n</em>) is <strong><em>strictly increasing</em></strong> if <em>m</em> &lt; <em>n</em> implies <em>f</em> (<em>m</em>) &lt; <em>f</em> (<em>n</em>) and <strong><em>strictly decreasing</em></strong> if <em>m</em> &lt; <em>n</em> implies <em>f</em> (<em>m</em>) &gt; <em>f</em> (<em>n</em>).

<a id="b3"></a>

### Floors and ceilings

<a id="b4"></a>

For any real number <em>x</em>, we denote the greatest integer less than or equal to <em>x</em> by ⌊<em>x</em>⌋ (read “the floor of <em>x</em>”) and the least integer greater than or equal to <em>x</em> by ⌈<em>x</em>⌉ (read “the ceiling of <em>x</em>”). The floor function is monotonically increasing, as is the ceiling function.

<a id="b5"></a>

Floors and ceilings obey the following properties. For any integer <em>n</em>, we have

<a id="b6"></a>

$$
\lfloor n\rfloor  = n = \lceil n\rceil .\tag{3.1}
$$

<a id="b7"></a>

For all real <em>x</em>, we have

<a id="b8"></a>

$$
x - 1 < \lfloor x\rfloor  \le  x \le  \lceil x\rceil  < x + 1.\tag{3.2}
$$

<a id="b9"></a>

We also have

<a id="b10"></a>

$$
-\lfloor x\rfloor  = \lceil -x\rceil ,\allowbreak \tag{3.3}
$$

<a id="b11"></a>

or equivalently,

<a id="b12"></a>

$$
-\lceil x\rceil  = \lfloor -x\rfloor .\tag{3.4}
$$

<a id="b13"></a>

For any real number <em>x</em> ≥ 0 and integers <em>a</em>, <em>b</em> &gt; 0, we have

<a id="b14"></a>

$$
\begin{aligned}\left\lceil\frac{\left\lceil \frac{x}{a}\right\rceil}b\right\rceil&=\left\lceil\frac{x}{ab}\right\rceil\,,&\qquad&(3.5)\\\left\lfloor\frac{\left\lfloor \frac{x}{a}\right\rfloor}b\right\rfloor&=\left\lfloor\frac{x}{ab}\right\rfloor\,,&&(3.6)\\\left\lceil\frac ab\right\rceil&\le\frac{a+(b-1)}b\,,&&(3.7)\\\left\lfloor\frac ab\right\rfloor&\ge\frac{a-(b-1)}b\,.&&(3.8)\end{aligned}
$$

<a id="b15"></a>

For any integer <em>n</em> and real number <em>x</em>, we have

<a id="b16"></a>

$$
\lfloor n + x\rfloor  = n + \lfloor x\rfloor ,\allowbreak \tag{3.9}
$$



$$
\lceil n + x\rceil  = n + \lceil x\rceil .\tag{3.10}
$$

<a id="b17"></a>

### Modular arithmetic

<a id="b18"></a>

For any integer <em>a</em> and any positive integer <em>n</em>, the value <em>a</em> mod <em>n</em> is the <strong><em>remainder</em></strong> (or <strong><em>residue</em></strong>) of the quotient <em>a</em>/<em>n</em>:

<a id="b19"></a>

$$
a \bmod n = a - n\left\lfloor \frac{a}{n}\right\rfloor .\tag{3.11}
$$

<a id="b20"></a>

It follows that

<a id="b21"></a>

$$
0 \le  a \bmod  n < n,\allowbreak \tag{3.12}
$$

<a id="b22"></a>

even when <em>a</em> is negative.

<a id="b23"></a>

Given a well-defined notion of the remainder of one integer when divided by another, it is convenient to provide special notation to indicate equality of remainders. If (<em>a</em> mod <em>n</em>) = (<em>b</em> mod <em>n</em>), we write <em>a</em> = <em>b</em> (mod <em>n</em>) and say that <em>a</em> is <strong><em>equivalent</em></strong> to <em>b</em>, modulo <em>n</em>. In other words, <em>a</em> = <em>b</em> (mod <em>n</em>) if <em>a</em> and <em>b</em> have the same remainder when divided by <em>n</em>. Equivalently, <em>a</em> = <em>b</em> (mod <em>n</em>) if and only if <em>n</em> is a divisor of <em>b</em> – <em>a</em>. We write <em>a</em> ≠ <em>b</em> (mod <em>n</em>) if <em>a</em> is not equivalent to <em>b</em>, modulo <em>n</em>.

<a id="b24"></a>

### Polynomials

<a id="b25"></a>

Given a nonnegative integer <em>d</em>, a <strong><em>polynomial in n of degree d</em></strong> is a function <em>p</em>(<em>n</em>) of the form

<a id="b26"></a>

$$
p(n)=\sum_{i=0}^d a_i n^i\,,
$$

<a id="b27"></a>

where the constants <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>d</em></sub> are the <strong><em>coefficients</em></strong> of the polynomial and <em>a</em><sub><em>d</em></sub> ≠ 0. A polynomial is asymptotically positive if and only if <em>a</em><sub><em>d</em></sub> &gt; 0. For an asymptotically positive polynomial <em>p</em>(<em>n</em>) of degree <em>d</em>, we have <em>p</em>(<em>n</em>) = Θ(<em>n</em><sup><em>d</em></sup>). For any real constant <em>a</em> ≥ 0, the function <em>n</em><sup><em>a</em></sup> is monotonically increasing, and for any real constant <em>a</em> ≤ 0, the function <em>n</em><sup><em>a</em></sup> is monotonically decreasing. We say that a function <em>f</em> (<em>n</em>) is <strong><em>polynomially bounded</em></strong> if <em>f</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup><em>k</em></sup>) for some constant <em>k</em>.

<a id="b28"></a>

### Exponentials

<a id="b29"></a>

For all real <em>a</em> &gt; 0, <em>m</em>, and <em>n</em>, we have the following identities:

<a id="b30"></a>

$$
\begin{aligned}a^{0} &= 1 ,\\a^{1} &= a ,\\a^{-1} &= \frac{1}{a} ,\\(a^{m})^{n} &= a^{mn} ,\\(a^{m})^{n} &= (a^{n})^{m} ,\\a^{m}a^{n} &= a^{m+n} .\end{aligned}
$$

<a id="b31"></a>

For all <em>n</em> and <em>a</em> ≥ 1, the function <em>a</em><sup><em>n</em></sup> is monotonically increasing in <em>n</em>. When convenient, we assume that 0<sup>0</sup> = 1.

<a id="b32"></a>

We can relate the rates of growth of polynomials and exponentials by the following fact. For all real constants <em>a</em> &gt; 1 and <em>b</em>, we have

<a id="b33"></a>

$$
\lim_{n\to\infty}\frac{n^b}{a^n}=0\,,
$$

<a id="b34"></a>

from which we can conclude that

<a id="b35"></a>

$$
n^{b} = o(a^{n}).\tag{3.13}
$$

<a id="b36"></a>

Thus, any exponential function with a base strictly greater than 1 grows faster than any polynomial function.

<a id="b37"></a>

Using <em>e</em> to denote 2.71828 …, the base of the natural-logarithm function, we have for all real <em>x</em>,

<a id="b38"></a>

$$
e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots=\sum_{i=0}^{\infty}\frac{x^i}{i!}\,,
$$

<a id="b39"></a>

where “!” denotes the factorial function defined later in this section. For all real <em>x</em>, we have the inequality

<a id="b40"></a>

$$
1 + x \le  e^{x},\allowbreak \tag{3.14}
$$

<a id="b41"></a>

where equality holds only when <em>x</em> = 0. When |<em>x</em>| ≤ 1, we have the approximation

<a id="b42"></a>

$$
1 + x \le  e^{x} \le  1 + x + x^{2}.\tag{3.15}
$$

<a id="b43"></a>

When <em>x</em> → 0, the approximation of <em>e</em><sup><em>x</em></sup> by 1 + <em>x</em> is quite good:

<a id="b44"></a>

$$
e^{x} = 1 + x + \Theta (x^{2}).
$$

<a id="b45"></a>

(In this equation, the asymptotic notation is used to describe the limiting behavior as <em>x</em> → 0 rather than as <em>x</em> → ∞.) We have for all <em>x</em>,

<a id="b46"></a>

<math displaystyle="true"><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo lspace="0" rspace="0">∞</mo></mrow></munder><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mfrac><mi>x</mi><mi>n</mi></mfrac></mrow><mo>)</mo></mrow><mi>n</mi></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msup><mi>e</mi><mi>x</mi></msup><mo lspace="0" rspace="0">.</mo></math>(3.16)

<a id="b47"></a>

### Logarithms

<a id="b48"></a>

We use the following notations:

<a id="b49"></a>

|   |   |   |
| --- | --- | --- |
| lg <em>n</em> = | log<sub>2</sub> <em>n</em> | (binary logarithm), |
| ln <em>n</em> = | log<sub><em>e</em></sub> <em>n</em> | (natural logarithm), |
| lg<sup><em>k</em></sup> <em>n</em> = | (lg <em>n</em>)<sup><em>k</em></sup> | (exponentiation), |
| lg lg <em>n</em> = | lg(lg <em>n</em>) | (composition). |

<a id="b50"></a>

We adopt the following notational convention: in the absence of parentheses, <em>a logarithm function applies only to the next term in the formula</em>, so that lg <em>n</em> + 1 means (lg <em>n</em>) + 1 and not lg(<em>n</em> + 1).

<a id="b51"></a>

For any constant <em>b</em> &gt; 1, the function log<sub><em>b</em></sub> <em>n</em> is undefined if <em>n</em> ≤ 0, strictly increasing if <em>n</em> &gt; 0, negative if 0 &lt; <em>n</em> &lt; 1, positive if <em>n</em> &gt; 1, and 0 if <em>n</em> = 1. For all real <em>a</em> &gt; 0, <em>b</em> &gt; 0, <em>c</em> &gt; 0, and <em>n</em>, we have

<a id="b52"></a>

$$
\begin{aligned}a&=b^{\log_b a}\,,&\qquad&(3.17)\\\log_c(ab)&=\log_c a+\log_c b\,,&&(3.18)\\\log_b a^n&=n\log_b a\,,\\\log_b a&=\frac{\log_c a}{\log_c b}\,,&&(3.19)\\\log_b\left(\frac{1}{a}\right)&=-\log_b a\,,&&(3.20)\\\log_b a&=\frac{1}{\log_a b}\,,\\a^{\log_b c}&=c^{\log_b a}\,,&&(3.21)\end{aligned}
$$

<a id="b53"></a>

where, in each equation above, logarithm bases are not 1.

<a id="b54"></a>

By equation [(3.19)](clrs-3-3.md#b52), changing the base of a logarithm from one constant to another changes the value of the logarithm by only a constant factor. Consequently, we often use the notation “lg <em>n</em>” when we don’t care about constant factors, such as in <em>O</em>-notation. Computer scientists find 2 to be the most natural base for logarithms because so many algorithms and data structures involve splitting a problem into two parts.

<a id="b55"></a>

There is a simple series expansion for ln(1 + <em>x</em>) when |<em>x</em>| &lt; 1:

<a id="b56"></a>

$$
\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\frac{x^5}5-\cdots\,.\tag{3.22}
$$

<a id="b57"></a>

We also have the following inequalities for <em>x</em> &gt; – 1:

<a id="b58"></a>

<math displaystyle="true"><mfrac><mi>x</mi><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></mfrac></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi mathvariant="normal">ln</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi>x</mi><mo>,</mo></math>(3.23)

<a id="b59"></a>

where equality holds only for <em>x</em> = 0.

<a id="b60"></a>

We say that a function <em>f</em> (<em>n</em>) is <strong><em>polylogarithmically bounded</em></strong> if <em>f</em> (<em>n</em>) = <em>O</em>(lg<sup><em>k</em></sup> <em>n</em>) for some constant <em>k</em>. We can relate the growth of polynomials and polylogarithms by substituting lg <em>n</em> for <em>n</em> and 2<sup><em>a</em></sup> for <em>a</em> in equation [(3.13)](clrs-3-3.md#b35). For all real constants <em>a</em> &gt; 0 and <em>b</em>, we have

<a id="b61"></a>

$$
\lg ^{b} n = o(n^{a}).\tag{3.24}
$$

<a id="b62"></a>

Thus, any positive polynomial function grows faster than any polylogarithmic function.

<a id="b63"></a>

### Factorials

<a id="b64"></a>

The notation <em>n</em>! (read “<em>n</em> factorial”) is defined for integers <em>n</em> ≥ 0 as

<a id="b65"></a>

$$
n!=\begin{cases}1&\text{if }n=0\,,\\n\cdot(n-1)!&\text{if }n>0\,.\end{cases}
$$

<a id="b66"></a>

Thus, <em>n</em>! = 1 · 2 · 3 ⋯ <em>n</em>.

<a id="b67"></a>

A weak upper bound on the factorial function is <em>n</em>! ≤ <em>n</em><sup><em>n</em></sup>, since each of the <em>n</em> terms in the factorial product is at most <em>n</em>. <strong><em>Stirling’s approximation</em></strong>,

<a id="b68"></a>

$$
n!=\sqrt{2\pi n}\left(\frac ne\right)^n\left(1+\Theta\left(\frac1n\right)\right)\,,\tag{3.25}
$$

<a id="b69"></a>

where <em>e</em> is the base of the natural logarithm, gives us a tighter upper bound, and a lower bound as well. [Exercise 3.3-4](clrs-3-3.md#b108) asks you to prove the three facts

<a id="b70"></a>

$$
n! = o(n^{n}),\allowbreak \tag{3.26}
$$



$$
n! = \omega (2^{n}),\allowbreak \tag{3.27}
$$



$$
\lg (n!) = \Theta (n \lg  n),\allowbreak \tag{3.28}
$$

<a id="b71"></a>

where Stirling’s approximation is helpful in proving equation [(3.28)](clrs-3-3.md#b70). The following equation also holds for all <em>n</em> ≥ 1:

<a id="b72"></a>

<math displaystyle="true"><mi>n</mi><mo>!</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msqrt><mrow><mn>2</mn><mi>π</mi><mi>n</mi></mrow></msqrt><msup><mrow><mo>(</mo><mrow><mfrac><mi>n</mi><mi>e</mi></mfrac></mrow><mo>)</mo></mrow><mi>n</mi></msup><msup><mi>e</mi><mrow><msub><mi>α</mi><mi>n</mi></msub></mrow></msup><mo lspace="0" rspace="0">.</mo></math>(3.29)

<a id="b73"></a>

where

<a id="b74"></a>

$$
\frac{1}{12n+1}<\alpha_n<\frac{1}{12n}\,.
$$

<a id="b75"></a>

### Functional iteration

<a id="b76"></a>

We use the notation <em>f</em><sup>(<em>i</em>)</sup> (<em>n</em>) to denote the function <em>f</em> (<em>n</em>) iteratively applied <em>i</em> times to an initial value of <em>n</em>. Formally, let <em>f</em> (<em>n</em>) be a function over the reals. For nonnegative integers <em>i</em>, we recursively define

<a id="b77"></a>

$$
f^{(i)}(n)=\begin{cases}n&\text{if }i=0\,,\\f(f^{(i-1)}(n))&\text{if }i>0\,.\end{cases}\tag{3.30}
$$

<a id="b78"></a>

For example, if <em>f</em> (<em>n</em>) = 2<em>n</em>, then <em>f</em><sup>(<em>i</em>)</sup> (<em>n</em>) = 2<sup><em>i</em></sup><em>n</em>.

<a id="b79"></a>

### The iterated logarithm function

<a id="b80"></a>

We use the notation lg<sup>\*</sup><em>n</em> (read “log star of <em>n</em>”) to denote the iterated logarithm, defined as follows. Let lg<sup>(<em>i</em>)</sup> <em>n</em> be as defined above, with <em>f</em> (<em>n</em>) = lg <em>n</em>. Because the logarithm of a nonpositive number is undefined, lg<sup><em>(i)</em></sup> <em>n</em> is defined only if lg<sup>(<em>i</em>–1)</sup> <em>n</em> &gt; 0. Be sure to distinguish lg<sup>(<em>i</em>)</sup> <em>n</em> (the logarithm function applied <em>i</em> times in succession, starting with argument <em>n</em>) from lg<sup><em>i</em></sup> <em>n</em> (the logarithm of <em>n</em> raised to the <em>i</em>th power). Then we define the iterated logarithm function as

<a id="b81"></a>

$$
\lg ^{*}n = \min  \{ i \ge  0 : \lg ^{(i)} n \le  1\} .
$$

<a id="b82"></a>

The iterated logarithm is a <em>very</em> slowly growing function:

<a id="b83"></a>

$$
\begin{aligned}\lg ^{*} 2 &= 1,\allowbreak\\\lg ^{*} 4 &= 2,\allowbreak\\\lg ^{*} 16 &= 3,\allowbreak\end{aligned}
$$

<a id="b84"></a>

$$
\lg ^{*} 65536 = 4,\allowbreak
$$



$$
\lg ^{*} (2^{65536}) = 5.
$$

<a id="b85"></a>

Since the number of atoms in the observable universe is estimated to be about 10<sup>80</sup>, which is much less than 2<sup>65536</sup> = 10<sup>65536/lg 10</sup> ≈ 10<sup>19,728</sup>, we rarely encounter an input size <em>n</em> for which lg<sup>\*</sup> <em>n</em> &gt; 5.

<a id="b86"></a>

### Fibonacci numbers

<a id="b87"></a>

We define the <strong><em>Fibonacci numbers</em></strong> <em>F</em><sub><em>i</em></sub>, for <em>i</em> ≥ 0, as follows:

<a id="b88"></a>

$$
F_i=\begin{cases}0&\text{if }i=0\,,\\1&\text{if }i=1\,,\\F_{i-1}+F_{i-2}&\text{if }i\ge2\,.\end{cases}\tag{3.31}
$$

<a id="b89"></a>

Thus, after the first two, each Fibonacci number is the sum of the two previous ones, yielding the sequence

<a id="b90"></a>

0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ….

<a id="b91"></a>

Fibonacci numbers are related to the <strong><em>golden ratio</em></strong> <em>ϕ</em> and its conjugate ϕ̂, which are the two roots of the equation

<a id="b92"></a>

$$
x^{2} = x + 1.
$$

<a id="b93"></a>

As [Exercise 3.3-7](clrs-3-3.md#b114) asks you to prove, the golden ratio is given by

<a id="b94"></a>

$$
\begin{aligned}\phi&=\frac{1+\sqrt5}2\\&=1.61803\ldots\,,\end{aligned}\tag{3.32}
$$

<a id="b95"></a>

and its conjugate, by

<a id="b96"></a>

$$
\begin{aligned}\widehat\phi&=\frac{1-\sqrt5}2\\&=-.61803\ldots\,.\end{aligned}\tag{3.33}
$$

<a id="b97"></a>

Specifically, we have

<a id="b98"></a>

$$
F_i=\frac{\phi^i-\widehat\phi^i}{\sqrt5}\,,
$$

<a id="b99"></a>

which can be proved by induction ([Exercise 3.3-8](clrs-3-3.md#b115)). Since |ϕ̂| &lt; 1, we have

<a id="b100"></a>

$$
\begin{aligned}\frac{|\widehat\phi^i|}{\sqrt5}&<\frac1{\sqrt5}\\&<\frac12\,,\end{aligned}
$$

<a id="b101"></a>

which implies that

<a id="b102"></a>

$$
F_i=\left\lfloor\frac{\phi^i}{\sqrt5}+\frac12\right\rfloor\,,\tag{3.34}
$$

<a id="b103"></a>

which is to say that the <em>i</em>th Fibonacci number <em>F</em><sub><em>i</em></sub> is equal to ϕ<sup>i</sup>/√5 rounded to the nearest integer. Thus, Fibonacci numbers grow exponentially.

<a id="b104"></a>

### Exercises

<a id="b105"></a>

<strong>3.3-1</strong> Show that if <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) are monotonically increasing functions, then so are the functions <em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>) and <em>f</em> (<em>g</em>(<em>n</em>)), and if <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) are in addition nonnegative, then <em>f</em> (<em>n</em>) · <em>g</em>(<em>n</em>) is monotonically increasing.

<a id="b106"></a>

<strong>3.3-2</strong> Prove that ⌊<em>αn</em>⌋ + ⌈(1 – <em>α</em>)<em>n</em>⌉ = <em>n</em> for any integer <em>n</em> and real number <em>α</em> in the range 0 ≤ <em>α</em> ≤ 1.

[Solution](clrs-sup-3-s-3-3-2.md#b0) · [Manual](clrs-sup-2-s-3-3-2.md#b0)

<a id="b107"></a>

<strong>3.3-3</strong> Use equation [(3.14)](clrs-3-3.md#b40) or other means to show that (<em>n</em> + <em>o</em>(<em>n</em>))<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>) for any real constant <em>k</em>. Conclude that ⌈<em>n</em>⌉<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>) and ⌊<em>n</em>⌋<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>).

<a id="b108"></a>

<strong>3.3-4</strong> Prove the following:

<a id="b109"></a>

<strong><em>a.</em></strong> Equation [(3.21)](clrs-3-3.md#b52).

<a id="b110"></a>

<strong><em>b.</em></strong> Equations [(3.26)–(3.28)](clrs-3-3.md#b70).

<a id="b111"></a>

<strong><em>c.</em></strong>

$$
\lg(\Theta(n))=\Theta(\lg n).
$$

<a id="b112"></a>

<strong>★ 3.3-5</strong> Is the function ⌈lg <em>n</em>⌉! polynomially bounded? Is the function ⌈lg lg <em>n</em>⌉! polynomially bounded?

[Solution](clrs-sup-3-s-3-3-5.md#b0) · [Manual](clrs-sup-2-s-3-3-5.md#b0)

<a id="b113"></a>

<strong>★ 3.3-6</strong> Which is asymptotically larger: lg(lg<sup>\*</sup> <em>n</em>) or lg<sup>\*</sup>(lg <em>n</em>)?

[Solution](clrs-sup-3-s-3-3-6.md#b0) · [Manual](clrs-sup-2-s-3-3-6.md#b0)

<a id="b114"></a>

<strong>3.3-7</strong> Show that the golden ratio <em>ϕ</em> and its conjugate ϕ̂ both satisfy the equation <em>x</em><sup>2</sup> = <em>x</em> + 1.

[Solution](clrs-sup-3-s-3-3-7.md#b0) · [Manual](clrs-sup-2-s-3-3-7.md#b0)

<a id="b115"></a>

<strong>3.3-8</strong> Prove by induction that the <em>i</em>th Fibonacci number satisfies the equation

[Solution](clrs-sup-3-s-3-3-8.md#b0) · [Manual](clrs-sup-2-s-3-3-8.md#b0)

<a id="b116"></a>

$$
F_{i} = \frac{(\phi ^{i} - \hat{\phi}^{i})}{\sqrt{5}},
$$

<a id="b117"></a>

where <em>ϕ</em> is the golden ratio and ϕ̂ is its conjugate.

<a id="b118"></a>

<strong>3.3-9</strong> Show that <em>k</em> lg <em>k</em> = Θ(<em>n</em>) implies <em>k</em> = Θ(<em>n</em>/lg <em>n</em>).

[Solution](clrs-sup-3-s-3-3-9.md#b0) · [Manual](clrs-sup-2-s-3-3-9.md#b0)
