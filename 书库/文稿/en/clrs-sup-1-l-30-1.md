# Chapter 30 overview

Source pages 292–293 · [中文](../zh/clrs-sup-1-l-30-1.md) · [目录](../目录.md)

[Textbook](clrs-30.md#b0)

<a id="b0"></a>

### Chapter outline

<a id="b1"></a>

Two ways to represent polynomials: coefficient representation and point-value representation. Takes Θ(n<sup>2</sup>) time to multiply polynomials of degree n in coefficient form, using the straightforward method. But takes only Θ(n) time when in point-value form. Will see how to convert back and forth in Θ(n lg n) time by using the fast Fourier transform (FFT), which will yield a Θ(n lg n)-time algorithm for multiplication in coefficient form.

<a id="b2"></a>

Fourier transforms:

<a id="b3"></a>

- Commonly used in signal processing.

<a id="b4"></a>

- Signal is given in the <strong><em>time domain</em></strong> as a function mapping time to amplitude.

<a id="b5"></a>

- Fourier analysis expresses the signal as a weighted sum of phase-shifted sinusoids of varying frequencies.

<a id="b6"></a>

- Weights and phases associated with the frequencies characterize the signal in the <strong><em>frequency domain</em></strong>.

<a id="b7"></a>

- FFT is a fast way to compute a Fourier transform. We will see how to design a circuit to compute the FFT.

<a id="b8"></a>

<strong><em>Note:</em></strong> In this chapter, i always means $\sqrt{-1}$. We don’t use i to denote an index.

<a id="b9"></a>

### Polynomials

<a id="b10"></a>

A <strong><em>polynomial</em></strong> in the variable x over an algebraic field F represents a function A(x) as a formal sum: $A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}$.

<a id="b11"></a>

- <strong><em>Coefficients</em></strong> of the polynomial: values a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>.

<a id="b12"></a>

- Coefficients and x are drawn from a field F, typically ℂ (complex numbers).

<a id="b13"></a>

- Polynomial A(x) has <strong><em>degree</em></strong> k if its highest nonzero coefficient is a<sub>k</sub>. Notation: degree(A) = k.

<a id="b14"></a>

- Any integer strictly greater than the degree of a polynomial is a <strong><em>degree-bound</em></strong> of the polynomial.

<a id="b15"></a>

A variety of operations extend to polynomials.

<a id="b16"></a>

<strong><em>Polynomial addition</em></strong>: If A(x) and B(x) are polynomials of degree-bound n, their <strong><em>sum</em></strong> is a polynomial C(x) also of degree-bound n, such that C(x) = A(x) + B(x) for all x in the underlying field.

<a id="b17"></a><a id="b18"></a>

If $A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}$ and $B(x)=\sum^{n-1}_{j=0}b_{j}x^{j}$, then $C(x)=\sum^{n-1}_{j=0}c_{j}x^{j}$, where c<sub>j</sub> = a<sub>j</sub> + b<sub>j</sub> for j = 0, 1, …, n − 1.

<a id="b19"></a>

<strong><em>Example:</em></strong> Let A(x) = 6x<sup>3</sup> + 7x<sup>2</sup> − 10x + 9 and B(x) = −2x<sup>3</sup> + 4x − 5. Then,

<a id="b20"></a>

$$
A(x) + B(x) = 4x^{3} + 7x^{2} - 6x + 4 .
$$

<a id="b21"></a>

<strong><em>Polynomial multiplication</em></strong>: If A(x) and B(x) are polynomials of degree-bound n, their <strong><em>product</em></strong> C(x) is a polynomial of degree-bound 2n − 1 such that C(x) = A(x)B(x) for all x in the underlying field.

<a id="b22"></a>

Therefore, $C(x)=\sum^{2n-2}_{j=0}c_{j}x^{j}$, where $c_{j}=\sum^{j}_{k=0}a_{k}b_{j-k}$.

<a id="b23"></a>

<strong><em>Example:</em></strong> Multiply A(x) = 6x<sup>3</sup> + 7x<sup>2</sup> − 10x + 9 and B(x) = −2x<sup>3</sup> + 4x − 5 as follows:

<a id="b24"></a>

$$
\begin{array}{rrrrrrrl}&&&6x^3&+7x^2&-10x&+9&\\&&&-2x^3&&+4x&-5&\\\hline&&&-30x^3&-35x^2&+50x&-45&(\text{multiply }A(x)\text{ by }-5)\\&&24x^4&+28x^3&-40x^2&+36x&&(\text{multiply }A(x)\text{ by }4x)\\-12x^6&-14x^5&+20x^4&-18x^3&&&&(\text{multiply }A(x)\text{ by }-2x^3)\\\hline-12x^6&-14x^5&+44x^4&-20x^3&-75x^2&+86x&-45&\end{array}
$$
