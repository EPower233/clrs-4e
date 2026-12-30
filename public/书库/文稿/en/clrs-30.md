# 30 Polynomials and the FFT

Source pages 1132–1134 · [中文](../zh/clrs-30.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-30-1.md#b0) · [Manual](clrs-sup-2-l-30-1.md#b0)

参校 · 中文第 3 版 · 第30章 多项式与快速傅里叶变换 · 第 541 页

<a id="b0"></a>

The straightforward method of adding two polynomials of degree <em>n</em> takes Θ(<em>n</em>) time, but the straightforward method of multiplying them takes Θ(<em>n</em><sup>2</sup>) time. This chapter will show how the fast Fourier transform, or FFT, can reduce the time to multiply polynomials to Θ(<em>n</em> lg <em>n</em>).

<a id="b1"></a>

The most common use for Fourier transforms, and hence the FFT, is in signal processing. A signal is given in the <strong><em>time domain</em></strong>: as a function mapping time to amplitude. Fourier analysis expresses the signal as a weighted sum of phase-shifted sinusoids of varying frequencies. The weights and phases associated with the frequencies characterize the signal in the <strong><em>frequency domain</em></strong>. Among the many everyday applications of FFT’s are compression techniques used to encode digital video and audio information, including MP3 files. Many fine books delve into the rich area of signal processing, and the chapter notes reference a few of them.

<a id="b2"></a>

### Polynomials

<a id="b3"></a>

A <strong><em>polynomial</em></strong> in the variable <em>x</em> over an algebraic field <em>F</em> represents a function <em>A</em>(<em>x</em>) as a formal sum:

<a id="b4"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j.
$$

<a id="b5"></a>

The values <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub> are the <strong><em>coefficients</em></strong> of the polynomial. The coefficients and <em>x</em> are drawn from a field <em>F</em>, typically the set ℂ of complex numbers. A polynomial <em>A</em>(<em>x</em>) has <strong><em>degree</em></strong> <em>k</em> if its highest nonzero coefficient is <em>a</em><sub><em>k</em></sub>, in which case we say that degree(<em>A</em>) = <em>k</em>. Any integer strictly greater than the degree of a polynomial is a <strong><em>degree-bound</em></strong> of that polynomial. Therefore, the degree of a polynomial of degree-bound <em>n</em> may be any integer between 0 and <em>n</em> − 1, inclusive.

<a id="b6"></a>

A variety of operations extend to polynomials. For <strong><em>polynomial addition</em></strong>, if <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) are polynomials of degree-bound <em>n</em>, their <strong><em>sum</em></strong> is a polynomial <em>C</em>(<em>x</em>), also of degree-bound <em>n</em>, such that <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)+<em>B</em>(<em>x</em>) for all <em>x</em> in the underlying field. That is, if

<a id="b7"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j\quad\text{and}\quad B(x)=\sum_{j=0}^{n-1}b_j x^j,
$$

<a id="b8"></a>

then

<a id="b9"></a>

$$
C(x)=\sum_{j=0}^{n-1}c_j x^j,
$$

<a id="b10"></a>

where <em>c</em><sub><em>j</em></sub> = <em>a</em><sub><em>j</em></sub> + <em>b</em><sub><em>j</em></sub> for <em>j</em> = 0, 1, … , <em>n</em> − 1. For example, given the polynomials <em>A</em>(<em>x</em>) = 6<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 10<em>x</em> + 9 and <em>B</em>(<em>x</em>) = −2<em>x</em><sup>3</sup> + 4<em>x</em> − 5, their sum is <em>C</em>(<em>x</em>) = 4<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 6<em>x</em> + 4.

<a id="b11"></a>

For <strong><em>polynomial multiplication</em></strong>, if <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) are polynomials of degree-bound <em>n</em>, their <strong><em>product</em></strong> <em>C</em>(<em>x</em>) is a polynomial of degree-bound 2<em>n</em> − 1 such that <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>) for all <em>x</em> in the underlying field. You probably have multiplied polynomials before, by multiplying each term in <em>A</em>(<em>x</em>) by each term in <em>B</em>(<em>x</em>) and then combining terms with equal powers. For example, you can multiply <em>A</em>(<em>x</em>) = 6<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 10<em>x</em> + 9 and <em>B</em>(<em>x</em>) = −2<em>x</em><sup>3</sup> + 4<em>x</em> − 5 as follows:

<a id="b12"></a>

$$
\begin{array}{rrrrrrrl}&&&6x^3&+7x^2&-10x&+9\\&&&-2x^3&&+4x&-5\\\hline&&&-30x^3&-35x^2&+50x&-45&\text{(multiply }A(x)\text{ by }{-5})\\&&24x^4&+28x^3&-40x^2&+36x&&\text{(multiply }A(x)\text{ by }4x)\\-12x^6&-14x^5&+20x^4&-18x^3&&&&\text{(multiply }A(x)\text{ by }{-2x^3})\\\hline-12x^6&-14x^5&+44x^4&-20x^3&-75x^2&+86x&-45\end{array}
$$

<a id="b13"></a>

Another way to express the product <em>C</em>(<em>x</em>) is

<a id="b14"></a>

$$
C(x)=\sum_{j=0}^{2n-2}c_j x^j,\tag{30.1}
$$

<a id="b15"></a>

where

<a id="b16"></a>

$$
c_j=\sum_{k=0}^j a_k b_{j-k},\tag{30.2}
$$

<a id="b17"></a>

(By the definition of degree, <em>a</em><sub><em>k</em></sub> = 0 for all <em>k</em> &gt; degree(<em>A</em>) and <em>b</em><sub><em>k</em></sub> = 0 for all <em>k</em> &gt; degree(<em>B</em>).) If <em>A</em> is a polynomial of degree-bound <em>n</em><sub>a</sub> and <em>B</em> is a polynomial of degree-bound <em>n</em><sub><em>b</em></sub>, then <em>C</em> must be a polynomial of degree-bound <em>n</em><sub>a</sub> + <em>n</em><sub><em>b</em></sub> − 1, because degree(<em>C</em>) = degree(<em>A</em>) + degree(<em>B</em>). Since a polynomial of degree-bound <em>k</em> is also a polynomial of degree-bound <em>k</em> + 1, we normally make the somewhat simpler statement that the product polynomial <em>C</em> is a polynomial of degree-bound <em>n</em><sub>a</sub> + <em>n</em><sub><em>b</em></sub>.

<a id="b18"></a>

### Chapter outline

<a id="b19"></a>

[Section 30.1](clrs-30-1.md) presents two ways to represent polynomials: the coefficient representation and the point-value representation. The straightforward method for multiplying polynomials of degree <em>n</em>—equations (30.1) and (30.2)—takes Θ(<em>n</em><sup>2</sup>) time with polynomials represented in coefficient form, but only Θ(<em>n</em>) time with point-value form. Converting between the two representations, however, reduces the time to multiply polynomials to just Θ(<em>n</em> lg <em>n</em>). To see why this approach works, you must first understand complex roots of unity, which [Section 30.2](clrs-30-2.md) covers. [Section 30.2](clrs-30-2.md) then uses the FFT and its inverse to perform the conversions. Because the FFT is used so often in signal processing, it is often implemented as a circuit in hardware, and [Section 30.3](clrs-30-3.md) illustrates the structure of such circuits.

<a id="b20"></a>

This chapter relies on complex numbers, and within this chapter the symbol <em>i</em> denotes √(−1) exclusively.
