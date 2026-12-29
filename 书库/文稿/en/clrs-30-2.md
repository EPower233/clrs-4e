# 30.2 The DFT and FFT

Source pages 1142–1152 · [中文](../zh/clrs-30-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-30-3.md#b0) · [Manual](clrs-sup-2-l-30-3.md#b0)

参校 · 中文第 3 版 · 30.2 DFT与FFT · 第 545 页

<a id="b0"></a>

In [Section 30.1](clrs-30-1.md), we claimed that by computing the DFT and its inverse by using the FFT, it is possible to evaluate and interpolate a degree <em>n</em> polynomial at the complex roots of unity in Θ(<em>n</em> lg <em>n</em>) time. This section defines complex roots of unity, studies their properties, defines the DFT, and then shows how the FFT computes the DFT and its inverse in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b1"></a>

### Complex roots of unity

<a id="b2"></a>

A <strong><em>complex nth root of unity</em></strong> is a complex number <em>ω</em> such that

<a id="b3"></a>

$$
\omega ^{n} = 1.
$$

<a id="b4"></a>

There are exactly <em>n</em> complex <em>n</em>th roots of unity: <em>e</em><sup>2<em>πik</em>/<em>n</em></sup> for <em>k</em> = 0, 1, … , <em>n</em> − 1. To interpret this formula, use the definition of the exponential of a complex number:

<a id="b5"></a>

$$
e^{iu} = \cos (u) + i \sin (u) .
$$

<a id="b6"></a>

[Figure 30.2](clrs-30-2.md#b7) shows that the <em>n</em> complex roots of unity are equally spaced around the circle of unit radius centered at the origin of the complex plane. The value

<a id="b7"></a>

![Figure 30.2 The values of @16897 in the complex plane, where ω8 = e2πi/8 is the princip…](../../assets/credC3/fig-155.svg)

<a id="b8"></a>

<strong>[Figure 30.2](clrs-30-2.md#b7)</strong> The values of ω<sub>8</sub><sup>0</sup>, ω<sub>8</sub><sup>1</sup>, …, ω<sub>8</sub><sup>7</sup> in the complex plane, where <em>ω</em><sub>8</sub> = <em>e</em><sup>2<em>πi</em>/8</sup> is the principal 8th root of unity.

<a id="b9"></a>

$$
\omega _{n} = e^{\frac{2\pi i}{n}}\tag{30.6}
$$

<a id="b10"></a>

is the <strong><em>principal nth root of unity</em></strong>.[<sup>2</sup>](clrs-30-notes.md#b6) All other complex <em>n</em>th roots of unity are powers of <em>ω</em><sub><em>n</em></sub>.

<a id="b11"></a>

The <em>n</em> complex <em>n</em>th roots of unity,

<a id="b12"></a>

$$
\omega _{n}^{0},\allowbreak  \omega _{n}^{1},\allowbreak  \ldots ,\allowbreak  \omega _{n}^{n-1},\allowbreak
$$

<a id="b13"></a>

form a group under multiplication (see [Section 31.3](clrs-31-3.md)). This group has the same structure as the additive group (ℤ<sub><em>n</em></sub>, +) modulo <em>n</em>, since ω<sub>n</sub><sup>n</sup> = ω<sub>n</sub><sup>0</sup> = 1 implies that ω<sub>n</sub><sup>j</sup>ω<sub>n</sub><sup>k</sup> = ω<sub>n</sub><sup>j+k</sup> = ω<sub>n</sub><sup>(j+k) mod n</sup>. Similarly, ω<sub>n</sub><sup>−1</sup> = ω<sub>n</sub><sup>n−1</sup>. The following lemmas furnish some essential properties of the complex <em>n</em>th roots of unity.

<a id="b14"></a>

> <strong><em>Lemma 30.3 (Cancellation lemma)</em></strong>

<a id="b15"></a>

For any integers <em>n</em> &gt; 0, <em>k</em> ≥ 0, and <em>d</em> &gt; 0,

<a id="b16"></a>

$$
\omega _{dn}^{dk} = \omega _{n}^{k}.\tag{30.7}
$$

<a id="b17"></a>

<strong><em>Proof</em></strong> The lemma follows directly from equation (30.6), since

<a id="b18"></a>

$$
\begin{aligned}\omega_{dn}^{dk}&=\left(e^{\frac{2\pi i}{dn}}\right)^{dk}\\&=\left(e^{\frac{2\pi i}{n}}\right)^k\\&=\omega_n^k.\end{aligned}
$$

▪

<a id="b19"></a>

> <strong><em>Corollary 30.4</em></strong>

<a id="b20"></a>

For any even integer <em>n</em> &gt; 0,

<a id="b21"></a>

$$
\omega _{n}^{\frac{n}{2}} = \omega _{2} = -1.
$$

<a id="b22"></a>

<strong><em>Proof</em></strong> The proof is left as [Exercise 30.2-1](clrs-30-2.md#b91). ▪

<a id="b23"></a>

> <strong><em>Lemma 30.5 (Halving lemma)</em></strong>

<a id="b24"></a>

If <em>n</em> &gt; 0 is even, then the squares of the <em>n</em> complex <em>n</em>th roots of unity are the <em>n</em>/2 complex (<em>n</em>/2)th roots of unity.

<a id="b25"></a>

<strong><em>Proof</em></strong> By the cancellation lemma, (ω<sub>n</sub><sup>k</sup>)<sup>2</sup> = ω<sub>n/2</sub><sup>k</sup> for any nonnegative integer <em>k</em>. Squaring all of the complex <em>n</em>th roots of unity produces each (<em>n</em>/2)th root of unity exactly twice, since

<a id="b26"></a>

$$
\begin{aligned}\left(\omega_n^{k+\frac{n}{2}}\right)^2&=\omega_n^{2k+n}\\&=\omega_n^{2k}\omega_n^n\\&=\omega_n^{2k}\\&=(\omega_n^k)^2.\end{aligned}
$$

<a id="b27"></a>

Thus ω<sub>n</sub><sup>k</sup> and ω<sub>n</sub><sup>k+n/2</sup> have the same square. We could also have used [Corollary 30.4](clrs-30-2.md#b19) to prove this property, since ω<sub>n</sub><sup>n/2</sup> = −1 implies ω<sub>n</sub><sup>k+n/2</sup> = ω<sub>n</sub><sup>k</sup>ω<sub>n</sub><sup>n/2</sup> = −ω<sub>n</sub><sup>k</sup>, and thus (ω<sub>n</sub><sup>k+n/2</sup>)<sup>2</sup> = (−ω<sub>n</sub><sup>k</sup>)<sup>2</sup> = (ω<sub>n</sub><sup>k</sup>)<sup>2</sup>. ▪

<a id="b28"></a>

As we’ll see, the halving lemma is essential to the divide-and-conquer approach for converting between coefficient and point-value representations of polynomials, since it guarantees that the recursive subproblems are only half as large.

<a id="b29"></a>

> <strong><em>Lemma 30.6 (Summation lemma)</em></strong>

<a id="b30"></a>

For any integer <em>n</em> ≥ 1 and nonzero integer <em>k</em> not divisible by <em>n</em>,

<a id="b31"></a>

$$
\sum_{j=0}^{n-1}(\omega_n^k)^j=0.
$$

<a id="b32"></a>

<strong><em>Proof</em></strong> Equation (A.6) on page 1142 applies to complex values as well as to reals, giving

<a id="b33"></a>

$$
\begin{aligned}\sum_{j=0}^{n-1}(\omega_n^k)^j&=\frac{(\omega_n^k)^n-1}{\omega_n^k-1}\\&=\frac{(\omega_n^n)^k-1}{\omega_n^k-1}\\&=\frac{(1)^k-1}{\omega_n^k-1}\\&=0.\end{aligned}
$$

<a id="b34"></a>

To see that the denominator is not 0, note that ω<sub>n</sub><sup>k</sup> = 1 only when <em>k</em> is divisible by <em>n</em>, which the lemma statement prohibits. ▪

<a id="b35"></a>

### The DFT

<a id="b36"></a>

Recall the goal of evaluating a polynomial

<a id="b37"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j
$$

<a id="b38"></a>

of degree-bound <em>n</em> at ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, ω<sub>n</sub><sup>2</sup>, …, ω<sub>n</sub><sup>n−1</sup> (that is, at the <em>n</em> complex <em>n</em>th roots of unity).[<sup>3</sup>](clrs-30-notes.md#b7) The polynomial <em>A</em> is given in coefficient form: <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em>−1</sub>). Let us define the results <em>y</em><sub><em>k</em></sub>, for <em>k</em> = 0, 1, … , <em>n</em> − 1, by

<a id="b39"></a>

$$
\begin{aligned}y_k&=A(\omega_n^k)\\&=\sum_{j=0}^{n-1}a_j\omega_n^{kj}.\end{aligned}\tag{30.8}
$$

<a id="b40"></a>

The vector <em>y</em> = (<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, … , <em>y</em><sub><em>n</em>−1</sub>) is the <strong><em>discrete Fourier transform (DFT)</em></strong> of the coefficient vector <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>). We also write <em>y</em> = DFT<sub><em>n</em></sub>(<em>a</em>).

<a id="b41"></a>

### The FFT

<a id="b42"></a>

The <strong><em>fast Fourier transform (FFT)</em></strong> takes advantage of the special properties of the complex roots of unity to compute DFT<sub><em>n</em></sub>(<em>a</em>) in Θ(<em>n</em> lg <em>n</em>) time, as opposed to the Θ(<em>n</em><sup>2</sup>) time of the straightforward method. Assume throughout that <em>n</em> is an exact power of 2. Although strategies for dealing with sizes that are not exact powers of 2 are known, they are beyond the scope of this book.

<a id="b43"></a>

The FFT method employs a divide-and-conquer strategy, using the even-indexed and odd-indexed coefficients of <em>A</em>(<em>x</em>) separately to define the two new polynomials <em>A</em><sup>even</sup>(<em>x</em>) and <em>A</em><sup>odd</sup>(<em>x</em>) of degree-bound <em>n</em>/2:

<a id="b44"></a>

$$
A^{\mathrm{even}}(x) = a_{0} + a_{2}x + a_{4}x^{2} + \cdots + a_{n-2}x^{\frac{n}{2}-1} ,
$$

<a id="b45"></a>

$$
A^{\mathrm{odd}}(x) = a_{1} + a_{3}x + a_{5}x^{2} + \cdots + a_{n-1}x^{\frac{n}{2}-1} .
$$

<a id="b46"></a>

Note that <em>A</em><sup>even</sup> contains all the even-indexed coefficients of <em>A</em> (the binary representation of the index ends in 0) and <em>A</em><sup>odd</sup> contains all the odd-indexed coefficients (the binary representation of the index ends in 1). It follows that

<a id="b47"></a>

$$
A(x) = A^{\mathrm{even}}(x^{2}) + xA^{\mathrm{odd}}(x^{2}),\allowbreak \tag{30.9}
$$

<a id="b48"></a>

so that the problem of evaluating <em>A</em>(<em>x</em>) at ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n−1</sup> reduces to

<a id="b49"></a>

1\. evaluating the degree-bound <em>n</em>/2 polynomials <em>A</em><sup>even</sup>(<em>x</em>) and <em>A</em><sup>odd</sup>(<em>x</em>) at the points

<a id="b50"></a>

$$
(\omega _{n}^{0})^{2},\allowbreak  (\omega _{n}^{1})^{2},\allowbreak  \ldots ,\allowbreak  (\omega _{n}^{n-1})^{2},\allowbreak \tag{30.10}
$$

<a id="b51"></a>

and then

<a id="b52"></a>

2\. combining the results according to equation (30.9).

<a id="b53"></a>

By the halving lemma, the list of values (30.10) consists not of <em>n</em> distinct values but only of the <em>n</em>/2 complex (<em>n</em>/2)th roots of unity, with each root occurring exactly twice. Therefore, the FFT recursively evaluates the polynomials <em>A</em><sup>even</sup> and <em>A</em><sup>odd</sup> of degree-bound <em>n</em>/2 at the <em>n</em>/2 complex (<em>n</em>/2)th roots of unity. These subproblems have exactly the same form as the original problem, but are half the size, dividing an <em>n</em>-element DFT<sub><em>n</em></sub> computation into two <em>n</em>/2-element DFT<sub><em>n</em>/2</sub> computations. This decomposition is the basis for the [FFT](clrs-30-2.md#b57) procedure, which computes the DFT of an <em>n</em>-element vector <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>), where <em>n</em> is an exact power of 2.

<a id="b54"></a>

The FFT procedure works as follows. Lines 1–2 represent the base case of the recursion. The DFT of 1 element is the element itself, since in this case

<a id="b55"></a>

$$
\begin{aligned}y_{0} &= a_{0} \omega _{1}^{0}\\&= a_{0} \cdot  1\\&= a_{0}.\end{aligned}
$$

<a id="b56"></a>

Lines 5–6 define the coefficient vectors for the polynomials <em>A</em><sup>even</sup> and <em>A</em><sup>odd</sup>. Lines 3, 4, and 12 guarantee that <em>ω</em> is updated properly so that whenever lines 10–11 are executed, ω = ω<sub>n</sub><sup>k</sup>. (Keeping a running value of <em>ω</em> from iteration to iteration saves time over computing ω<sub>n</sub><sup>k</sup> from scratch each time through the <strong>for</strong> loop.[<sup>4</sup>](clrs-30-notes.md#b8)) Lines 7–8 perform the recursive DFT<sub><em>n</em>/2</sub> computations, setting, for <em>k</em> = 0, 1, … , <em>n</em>/2 − 1,

<a id="b57"></a>

```
FFT(a, n)
 1  if n == 1
 2      return a   // DFT of 1 element is the element itself
 3  ω_{n} = e^{2πi/n}
 4  ω = 1
 5  a^{even} = (a₀, a₂, … , a_{n−2})
 6  a^{odd} = (a₁, a₃, … , a_{n−1})
 7  y^{even} = FFT(a^{even}, n/2)
 8  y^{odd} = FFT(a^{odd}, n/2)
 9  for k = 0 to n/2 − 1   // at this point, ω = ω_{n}^{k}
10      y_{k} = y_{k}^{even} + ω y_{k}^{odd}
11      y_{k+(n/2)} = y_{k}^{even} − ω y_{k}^{odd}
12      ω = ωω_{n}
13  return y
```

<a id="b58"></a>

$$
\begin{aligned}y_k^{\mathrm{even}}&=A^{\mathrm{even}}\left(\omega_{\frac{n}{2}}^k\right),\\y_k^{\mathrm{odd}}&=A^{\mathrm{odd}}\left(\omega_{\frac{n}{2}}^k\right),\end{aligned}
$$

<a id="b59"></a>

or, since ω<sub>n/2</sub><sup>k</sup> = ω<sub>n</sub><sup>2k</sup> by the cancellation lemma,

<a id="b60"></a>

$$
\begin{aligned}y_k^{\mathrm{even}}&=A^{\mathrm{even}}(\omega_n^{2k}),\\y_k^{\mathrm{odd}}&=A^{\mathrm{odd}}(\omega_n^{2k}).\end{aligned}
$$

<a id="b61"></a>

Lines 10–11 combine the results of the recursive DFT<sub><em>n</em>/2</sub> calculations. For the first <em>n</em>/2 results <em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, … , <em>y</em><sub><em>n</em>/2−1</sub>, line 10 yields

<a id="b62"></a>

$$
\begin{aligned}y_k&=y_k^{\mathrm{even}}+\omega_n^k y_k^{\mathrm{odd}}\\&=A^{\mathrm{even}}(\omega_n^{2k})+\omega_n^k A^{\mathrm{odd}}(\omega_n^{2k})\\&=A(\omega_n^k)\qquad\text{(by equation (30.9))}.\end{aligned}
$$

<a id="b63"></a>

For <em>y</em><sub><em>n</em>/2</sub>, <em>y</em><sub><em>n</em>/2+1</sub>, … , <em>y</em><sub><em>n</em>−1</sub>, letting <em>k</em> = 0, 1, … , <em>n</em>/2 − 1, line 11 yields

<a id="b64"></a>

$$
\begin{aligned}y_{k+\left(\frac{n}{2}\right)}&=y_k^{\mathrm{even}}-\omega_n^k y_k^{\mathrm{odd}}\\&=y_k^{\mathrm{even}}+\omega_n^{k+\left(\frac{n}{2}\right)}y_k^{\mathrm{odd}}&&\text{(since }\omega_n^{k+\left(\frac{n}{2}\right)}=-\omega_n^k)\\&=A^{\mathrm{even}}(\omega_n^{2k})+\omega_n^{k+\left(\frac{n}{2}\right)} A^{\mathrm{odd}}(\omega_n^{2k})\\&=A^{\mathrm{even}}(\omega_n^{2k+n})+\omega_n^{k+\left(\frac{n}{2}\right)} A^{\mathrm{odd}}(\omega_n^{2k+n})&&\text{(since }\omega_n^{2k+n}=\omega_n^{2k})\\&=A\left(\omega_n^{k+\left(\frac{n}{2}\right)}\right)&&\text{(by equation (30.9))}.\end{aligned}
$$

<a id="b65"></a>

Thus the vector <em>y</em> returned by FFT is indeed the DFT of the input vector <em>a</em>.

<a id="b66"></a>

Lines 10 and 11 multiply each value y<sub>k</sub><sup>odd</sup> by ω<sub>n</sub><sup>k</sup>, for <em>k</em> = 0, 1, … , <em>n</em>/2 − 1.

<a id="b67"></a>

Line 10 adds this product to y<sub>k</sub><sup>even</sup>, and line 11 subtracts it. Because each factor ω<sub>n</sub><sup>k</sup> appears in both its positive and negative forms, we call the factors ω<sub>n</sub><sup>k</sup> <strong><em>twiddle factors</em></strong>.

<a id="b68"></a>

To determine the running time of the procedure FFT, note that exclusive of the recursive calls, each invocation takes Θ(<em>n</em>) time, where <em>n</em> is the length of the input vector. The recurrence for the running time is therefore

<a id="b69"></a>

$$
\begin{aligned}T(n) &= 2T\left(\frac{n}{2}\right) + \Theta (n)\\&= \Theta (n \lg  n),\allowbreak\end{aligned}
$$

<a id="b70"></a>

by case 2 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8)). Thus the FFT can evaluate a polynomial of degree-bound <em>n</em> at the complex <em>n</em>th roots of unity in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b71"></a>

### Interpolation at the complex roots of unity

<a id="b72"></a>

The polynomial multiplication scheme entails converting from coefficient form to point-value form by evaluating the polynomial at the complex roots of unity, pointwise multiplying, and finally converting from point-value form back to coefficient form by interpolating. We’ve just seen how to evaluate, so now we’ll see how to interpolate the complex roots of unity by a polynomial. To interpolate, we’ll write the DFT as a matrix equation and then look at the form of the matrix inverse.

<a id="b73"></a>

From equation (30.4), we can write the DFT as the matrix product <em>y</em> = <em>V</em><sub><em>n</em></sub><em>a</em>, where <em>V</em><sub><em>n</em></sub> is a Vandermonde matrix containing the appropriate powers of <em>ω</em><sub><em>n</em></sub>:

<a id="b74"></a>

$$
\begin{bmatrix}y_0\\y_1\\y_2\\y_3\\\vdots\\y_{n-1}\end{bmatrix}=\begin{bmatrix}1&1&1&1&\cdots&1\\1&\omega_n&\omega_n^2&\omega_n^3&\cdots&\omega_n^{n-1}\\1&\omega_n^2&\omega_n^4&\omega_n^6&\cdots&\omega_n^{2(n-1)}\\1&\omega_n^3&\omega_n^6&\omega_n^9&\cdots&\omega_n^{3(n-1)}\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\1&\omega_n^{n-1}&\omega_n^{2(n-1)}&\omega_n^{3(n-1)}&\cdots&\omega_n^{(n-1)(n-1)}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\a_2\\a_3\\\vdots\\a_{n-1}\end{bmatrix}.
$$

<a id="b75"></a>

The (<em>k</em>, <em>j</em>) entry of <em>V</em><sub><em>n</em></sub> is ω<sub>n</sub><sup>kj</sup>, for <em>j</em>, <em>k</em> = 0, 1, … , <em>n</em> − 1. The exponents of the entries of <em>V</em><sub><em>n</em></sub> form a multiplication table for factors 0 to <em>n</em> − 1.

<a id="b76"></a>

For the inverse operation, which we write as a = DFT<sub>n</sub><sup>−1</sup>(y), multiply <em>y</em> by the matrix V<sub>n</sub><sup>−1</sup>, the inverse of <em>V</em><sub><em>n</em></sub>.

<a id="b77"></a>

> <strong><em>Theorem 30.7</em></strong>

<a id="b78"></a>

For <em>j</em>, <em>k</em> = 0, 1, … , <em>n</em> − 1, the (<em>j</em>, <em>k</em>) entry of V<sub>n</sub><sup>−1</sup> is ω<sub>n</sub><sup>−jk</sup>/n.

<a id="b79"></a>

<strong><em>Proof</em></strong> We show that V<sub>n</sub><sup>−1</sup>V<sub>n</sub> = I<sub>n</sub>, the <em>n</em> × <em>n</em> identity matrix. Consider the (<em>k</em>, <em>k</em>′) entry of V<sub>n</sub><sup>−1</sup>V<sub>n</sub>:

<a id="b80"></a>

$$
\begin{aligned}[V_n^{-1}V_n]_{kk'}&=\sum_{j=0}^{n-1}\left(\frac{\omega_n^{-jk}}{n}\right)(\omega_n^{jk'})\\&=\sum_{j=0}^{n-1}\frac{\omega_n^{j(k'-k)}}{n}.\end{aligned}
$$

<a id="b81"></a>

This summation equals 1 if <em>k</em>′ = <em>k</em>, and it is 0 otherwise by the summation lemma ([Lemma 30.6](clrs-30-2.md#b29)). Note that in order for the summation lemma to apply, <em>k</em>′ − <em>k</em> must not be divisible by <em>n</em>. Indeed, it is not, since −(<em>n</em> − 1) ≤ <em>k</em>′ − <em>k</em> ≤ <em>n</em> − 1. ▪

<a id="b82"></a>

With the inverse matrix V<sub>n</sub><sup>−1</sup> defined, DFT<sub>n</sub><sup>−1</sup>(y) is given by

<a id="b83"></a>

$$
\begin{aligned}a_j&=\sum_{k=0}^{n-1}y_k\frac{\omega^{-jk}}{n}\\&=\frac1n\sum_{k=0}^{n-1}y_k\omega_n^{-kj}\end{aligned}\tag{30.11}
$$

<a id="b84"></a>

for <em>j</em> = 0, 1, … , <em>n</em> − 1. By comparing equations (30.8) and (30.11), you can see that if you modify the FFT algorithm to switch the roles of <em>a</em> and <em>y</em>, replace <em>ω</em><sub><em>n</em></sub> by ω<sub>n</sub><sup>−1</sup>, and divide each element of the result by <em>n</em>, you get the inverse DFT (see [Exercise 30.2-4](clrs-30-2.md#b94)). Thus, DFT<sub>n</sub><sup>−1</sup> is computable in Θ(<em>n</em> lg <em>n</em>) time as well.

<a id="b85"></a>

Thus, the FFT and the inverse FFT provide a way to transform a polynomial of degree-bound <em>n</em> back and forth between its coefficient representation and a point-value representation in only Θ(<em>n</em> lg <em>n</em>) time. In the context of polynomial multiplication, we have shown the following about the convolution <em>a</em> ⊗ <em>b</em> of vectors <em>a</em> and <em>b</em>:

<a id="b86"></a>

> <strong><em>Theorem 30.8 (Convolution theorem)</em></strong>

<a id="b87"></a>

For any two vectors <em>a</em> and <em>b</em> of length <em>n</em>, where <em>n</em> is an exact power of 2,

<a id="b88"></a>

$$
a ⊗ b = \mathrm{DFT}_{2n}^{-1}(\mathrm{DFT}_{2n}(a) \cdot  \mathrm{DFT}_{2n}(b)),\allowbreak
$$

<a id="b89"></a>

where the vectors <em>a</em> and <em>b</em> are padded with 0s to length 2<em>n</em> and · denotes the componentwise product of two 2<em>n</em>-element vectors. ▪

<a id="b90"></a>

### Exercises

<a id="b91"></a>

<strong>30.2-1</strong> Prove [Corollary 30.4](clrs-30-2.md#b19).

[Solution](clrs-sup-3-s-30-2-1.md#b0) · [Manual](clrs-sup-2-s-30-2-1.md#b0)

<a id="b92"></a>

<strong>30.2-2</strong> Compute the DFT of the vector (0, 1, 2, 3).

[Solution](clrs-sup-3-s-30-2-2.md#b0) · [Manual](clrs-sup-2-s-30-2-2.md#b0)

<a id="b93"></a>

<strong>30.2-3</strong> Do [Exercise 30.1-1](clrs-30-1.md#b56) by using the Θ(<em>n</em> lg <em>n</em>)-time scheme.

<a id="b94"></a>

<strong>30.2-4</strong> Write pseudocode to compute DFT<sub>n</sub><sup>−1</sup> in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b95"></a>

<strong>30.2-5</strong> Describe the generalization of the FFT procedure to the case in which <em>n</em> is an exact power of 3. Give a recurrence for the running time, and solve the recurrence.

<a id="b96"></a>

<strong>★ 30.2-6</strong> Instead of performing an <em>n</em>-element FFT over the field of complex numbers (where <em>n</em> is an exact power of 2), let’s use the ring ℤ<sub><em>m</em></sub> of integers modulo <em>m</em>, where <em>m</em> = 2<sup><em>tn</em>/2</sup> + 1 and <em>t</em> is an arbitrary positive integer. We can use <em>ω</em> = 2<sup><em>t</em></sup> instead of <em>ω</em><sub><em>n</em></sub> as a principal <em>n</em>th root of unity, modulo <em>m</em>. Prove that the DFT and the inverse DFT are well defined in this system.

<a id="b97"></a>

<strong>30.2-7</strong> Given a list of values <em>z</em><sub>0</sub>, <em>z</em><sub>1</sub>, … , <em>z</em><sub><em>n</em>−1</sub> (possibly with repetitions), show how to find the coefficients of a polynomial <em>P</em>(<em>x</em>) of degree-bound <em>n</em> + 1 that has zeros only at <em>z</em><sub>0</sub>, <em>z</em><sub>1</sub>, … , <em>z</em><sub><em>n</em>−1</sub> (possibly with repetitions). Your procedure should run in <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>) time. (<em>Hint:</em> The polynomial <em>P</em>(<em>x</em>) has a zero at <em>z</em><sub><em>j</em></sub> if and only if <em>P</em>(<em>x</em>) is a multiple of (<em>x</em> − <em>z</em><sub><em>j</em></sub>).)

[Solution](clrs-sup-3-s-30-2-7.md#b0) · [Manual](clrs-sup-2-s-30-2-7.md#b0)

<a id="b98"></a>

<strong>★ 30.2-8</strong> The <strong><em>chirp transform</em></strong> of a vector <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) is the vector <em>y</em> = (<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, … , <em>y</em><sub><em>n</em>−1</sub>), where y<sub>k</sub> = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>z<sub>k</sub><sup>j</sup> and <em>z</em> is any complex number. The DFT is therefore a special case of the chirp transform, obtained by taking <em>z</em> = <em>ω</em><sub><em>n</em></sub>. Show how to evaluate the chirp transform for any complex number <em>z</em> in <em>O</em>(<em>n</em> lg <em>n</em>) time. (<em>Hint:</em> Use the equation

<a id="b99"></a>

$$
y_k=z^{\frac{k^2}{2}}\sum_{j=0}^{n-1}\left(a_j z^{\frac{j^2}{2}}\right)\left(z^{-\frac{(k-j)^2}{2}}\right)
$$

<a id="b100"></a>

to view the chirp transform as a convolution.)
