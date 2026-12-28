# Problems

Source pages 1158–1161 · [中文](../zh/clrs-30-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>30-1 Divide-and-conquer multiplication</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> Show how to multiply two linear polynomials <em>ax</em> + <em>b</em> and <em>cx</em> + <em>d</em> using only three multiplications. (<em>Hint:</em> One of the multiplications is (<em>a</em> + <em>b</em>) · (<em>c</em> + <em>d</em>).)

<a id="b2"></a>

<strong><em>b.</em></strong> Give two divide-and-conquer algorithms for multiplying two polynomials of degree-bound <em>n</em> in Θ(<em>n</em><sup>lg 3</sup>) time. The first algorithm should divide the input polynomial coefficients into a high half and a low half, and the second algorithm should divide them according to whether their index is odd or even.

<a id="b3"></a>

<strong><em>c.</em></strong> Show how to multiply two <em>n</em>-bit integers in <em>O</em>(<em>n</em><sup>lg 3</sup>) steps, where each step operates on at most a constant number of 1-bit values.

<a id="b4"></a>

<strong><em>30-2 Multidimensional fast Fourier transform</em></strong>

<a id="b5"></a>

The 1-dimensional discrete Fourier transform defined by equation (30.8) generalizes to <em>d</em> dimensions. The input is a <em>d</em>-dimensional array <em>A</em> = (<em>a</em><sub><em>j</em>1,<em>j</em>2,…,<em>j</em><sub><em>d</em></sub></sub>) whose dimensions are <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, … , <em>n</em><sub><em>d</em></sub>, where <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>d</em></sub> = <em>n</em>. The <em>d</em>-dimensional discrete Fourier transform is defined by the equation

<a id="b6"></a>

$$
y_{k_1,k_2,\ldots,k_d}=\sum_{j_1=0}^{n_1-1}\sum_{j_2=0}^{n_2-1}\cdots\sum_{j_d=0}^{n_d-1}a_{j_1,j_2,\ldots,j_d}\omega_{n_1}^{j_1 k_1}\omega_{n_2}^{j_2 k_2}\cdots\omega_{n_d}^{j_d k_d}
$$

<a id="b7"></a>

$\text{for }0\le k_1<n_1,\ 0\le k_2<n_2,\ \ldots,\ 0\le k_d<n_d\,.$

<a id="b8"></a>

<strong><em>a.</em></strong> Show how to produce a <em>d</em>-dimensional DFT by computing 1-dimensional DFTs on each dimension in turn. That is, first compute <em>n</em>/<em>n</em><sub>1</sub> separate 1-dimensional DFTs along dimension 1. Then, using the result of the DFTs along dimension 1 as the input, compute <em>n</em>/<em>n</em><sub>2</sub> separate 1-dimensional DFTs along dimension 2. Using this result as the input, compute <em>n</em>/<em>n</em><sub>3</sub> separate 1-dimensional DFTs along dimension 3, and so on, through dimension <em>d</em>.

<a id="b9"></a>

<strong><em>b.</em></strong> Show that the ordering of dimensions does not matter, so that if you compute the 1-dimensional DFTs in any order of the <em>d</em> dimensions, you compute the <em>d</em>-dimensional DFT.

<a id="b10"></a>

<strong><em>c.</em></strong> Show that if you compute each 1-dimensional DFT by computing the fast Fourier transform, the total time to compute a <em>d</em>-dimensional DFT is <em>O</em>(<em>n</em> lg <em>n</em>), independent of <em>d</em>.

<a id="b11"></a>

<strong><em>30-3 Evaluating all derivatives of a polynomial at a point</em></strong>

<a id="b12"></a>

Given a polynomial <em>A</em>(<em>x</em>) of degree-bound <em>n</em>, we define its <em>t</em>th derivative by

<a id="b13"></a>

$$
A^{(t)}(x)=\begin{cases}A(x)&\text{if }t=0,\\\frac{d}{dx}A^{(t-1)}(x)&\text{if }1\le t\le n-1,\\0&\text{if }t\ge n.\end{cases}
$$

<a id="b14"></a>

In this problem, you will show how to determine <em>A</em><sup>(<em>t</em>)</sup>(<em>x</em><sub>0</sub>) for <em>t</em> = 0, 1, …, <em>n</em> − 1, given the coefficient representation (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) of <em>A</em>(<em>x</em>) and a point <em>x</em><sub>0</sub>.

<a id="b15"></a>

<strong><em>a.</em></strong> Given coefficients <em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>, … , <em>b</em><sub><em>n</em>−1</sub> such that

<a id="b16"></a>

$$
A(x)=\sum_{j=0}^{n-1}b_j(x-x_0)^j,
$$

<a id="b17"></a>

show how to compute <em>A</em><sup>(<em>t</em>)</sup>(<em>x</em><sub>0</sub>), for <em>t</em> = 0, 1, … , <em>n</em> − 1, in <em>O</em>(<em>n</em>) time.

<a id="b18"></a>

<strong><em>b.</em></strong> Explain how to find <em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>, … , <em>b</em><sub><em>n</em>−1</sub> in <em>O</em>(<em>n</em> lg <em>n</em>) time, given A(x<sub>0</sub> + ω<sub>n</sub><sup>k</sup>) for <em>k</em> = 0, 1, … , <em>n</em> − 1.

<a id="b19"></a>

<strong><em>c.</em></strong> Prove that

<a id="b20"></a>

$$
A(x_0+\omega_n^k)=\sum_{r=0}^{n-1}\left(\frac{\omega_n^{kr}}{r!}\sum_{j=0}^{n-1}f(j)g(r-j)\right),
$$

<a id="b21"></a>

where <em>f</em>(<em>j</em>) = <em>a</em><sub><em>j</em></sub> · <em>j</em>! and

<a id="b22"></a>

$$
g(l)=\begin{cases}x_0^{-l}/(-l)!&\text{if }-(n-1)\le l\le0,\\0&\text{if }1\le l\le n-1.\end{cases}
$$

<a id="b23"></a>

<strong><em>d.</em></strong> Explain how to evaluate A(x<sub>0</sub> + ω<sub>n</sub><sup>k</sup>) for <em>k</em> = 0, 1, … , <em>n</em> − 1 in <em>O</em>(<em>n</em> lg <em>n</em>) time. Conclude that you can evaluate all nontrivial derivatives of <em>A</em>(<em>x</em>) at <em>x</em><sub>0</sub> in <em>O</em>(<em>n</em> lg <em>n</em>) time.

<a id="b24"></a>

<strong><em>30-4 Polynomial evaluation at multiple points</em></strong>

<a id="b25"></a>

[Problem 2-3](clrs-2-problems.md#b16) showed how to evaluate a polynomial of degree-bound <em>n</em> at a single point in <em>O</em>(<em>n</em>) time using Horner’s rule. This chapter described how to evaluate such a polynomial at all <em>n</em> complex roots of unity in <em>O</em>(<em>n</em> lg <em>n</em>) time using the FFT. Now, you will show how to evaluate a polynomial of degree-bound <em>n</em> at <em>n</em> arbitrary points in <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>) time.

<a id="b26"></a>

To do so, assume that you can compute the polynomial remainder when one such polynomial is divided by another in <em>O</em>(<em>n</em> lg <em>n</em>) time. For example, the remainder of 3<em>x</em><sup>3</sup> + <em>x</em><sup>2</sup> − 3<em>x</em> + 1 when divided by <em>x</em><sup>2</sup> + <em>x</em> + 2 is

<a id="b27"></a>

(3<em>x</em><sup>3</sup> + <em>x</em><sup>2</sup> − 3<em>x</em> + 1) mod (<em>x</em><sup>2</sup> + <em>x</em> + 2) = −7<em>x</em> + 5.

<a id="b28"></a>

Given the coefficient representation of a polynomial A(x) = ∑<sub>k=0</sub><sup>n−1</sup> a<sub>k</sub>x<sup>k</sup> and <em>n</em> points <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub>, your goal is to compute the <em>n</em> values <em>A</em>(<em>x</em><sub>0</sub>), <em>A</em>(<em>x</em><sub>1</sub>), … , <em>A</em>(<em>x</em><sub><em>n</em>−1</sub>). For 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em> − 1, define the polynomials P<sub>ij</sub>(x) = ∏<sub>k=i</sub><sup>j</sup> (x − x<sub>k</sub>) and <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) = <em>A</em>(<em>x</em>) mod <em>P</em><sub><em>ij</em></sub>(<em>x</em>). Note that <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) has degree at most <em>j</em> − <em>i</em>.

<a id="b29"></a>

<strong><em>a.</em></strong> Prove that <em>A</em>(<em>x</em>) mod (<em>x</em> − <em>z</em>) = <em>A</em>(<em>z</em>) for any point <em>z</em>.

<a id="b30"></a>

<strong><em>b.</em></strong> Prove that <em>Q</em><sub><em>kk</em></sub>(<em>x</em>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>) and that <em>Q</em><sub>0,<em>n</em>−1</sub>(<em>x</em>) = <em>A</em>(<em>x</em>).

<a id="b31"></a>

<strong><em>c.</em></strong> Prove that for <em>i</em> ≤ <em>k</em> ≤ <em>j</em>, we have both <em>Q</em><sub><em>ik</em></sub>(<em>x</em>) = <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) mod <em>P</em><sub><em>ik</em></sub>(<em>x</em>) and <em>Q</em><sub><em>kj</em></sub>(<em>x</em>) = <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) mod <em>P</em><sub><em>kj</em></sub>(<em>x</em>).

<a id="b32"></a>

<strong><em>d.</em></strong> Give an <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>)-time algorithm to evaluate <em>A</em>(<em>x</em><sub>0</sub>), <em>A</em>(<em>x</em><sub>1</sub>), … , <em>A</em>(<em>x</em><sub><em>n</em>−1</sub>).

<a id="b33"></a>

<strong><em>30-5 FFT using modular arithmetic</em></strong>

<a id="b34"></a>

As defined, the discrete Fourier transform requires computation with complex numbers, which can result in a loss of precision due to round-off errors. For some problems, the answer is known to contain only integers, and a variant of the FFT based on modular arithmetic can guarantee that the answer is calculated exactly. An example of such a problem is that of multiplying two polynomials with integer coefficients. [Exercise 30.2-6](clrs-30-2.md#b96) gives one approach, using a modulus of length Ω(<em>n</em>) bits to handle a DFT on <em>n</em> points. This problem explores another approach that uses a modulus of the more reasonable length <em>O</em>(lg <em>n</em>), but it requires that you understand the material of [Chapter 31](clrs-31.md). Let <em>n</em> be an exact power of 2.

<a id="b35"></a>

<strong><em>a.</em></strong> You wish to search for the smallest <em>k</em> such that <em>p</em> = <em>kn</em> + 1 is prime. Give a simple heuristic argument why you might expect <em>k</em> to be approximately ln <em>n</em>. (The value of <em>k</em> might be much larger or smaller, but you can reasonably expect to examine <em>O</em>(lg <em>n</em>) candidate values of <em>k</em> on average.) How does the expected length of <em>p</em> compare to the length of <em>n</em>?

<a id="b36"></a>

Let <em>g</em> be a generator of ℤ<sub>p</sub><sup>\*</sup>, and let <em>w</em> = <em>g</em><sup><em>k</em></sup> mod <em>p</em>.

<a id="b37"></a>

<strong><em>b.</em></strong> Argue that the DFT and the inverse DFT are well-defined inverse operations modulo <em>p</em>, where <em>w</em> is used as a principal <em>n</em>th root of unity.

<a id="b38"></a>

<strong><em>c.</em></strong> Show how to make the FFT and its inverse work modulo <em>p</em> in <em>O</em>(<em>n</em> lg <em>n</em>) time, where operations on words of <em>O</em>(lg <em>n</em>) bits take unit time. Assume that the algorithm is given <em>p</em> and <em>w</em>.

<a id="b39"></a>

<strong><em>d.</em></strong> Compute the DFT modulo <em>p</em> = 17 of the vector (0, 5, 3, 7, 7, 2, 1, 6). (<em>Hint:</em> Verify and use the fact that <em>g</em> = 3 is a generator of ℤ<sub>17</sub><sup>\*</sup>.)
