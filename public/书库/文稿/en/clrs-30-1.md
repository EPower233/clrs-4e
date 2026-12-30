# 30.1 Representing polynomials

Source pages 1134–1142 · [中文](../zh/clrs-30-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-30-2.md#b0) · [Manual](clrs-sup-2-l-30-2.md#b0)

参校 · 中文第 3 版 · 30.1 多项式的表示 · 第 542 页

<a id="b0"></a>

The coefficient and point-value representations of polynomials are in a sense equivalent: a polynomial in point-value form has a unique counterpart in coefficient form. This section introduces the two representations and shows how to combine them in order to multiply two degree-bound <em>n</em> polynomials in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b1"></a>

### Coefficient representation

<a id="b2"></a>

A <strong><em>coefficient representation</em></strong> of a polynomial A(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>x<sup>j</sup> of degree-bound <em>n</em> is a vector of coefficients <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>). Matrix equations in this chapter generally treat vectors as column vectors.

<a id="b3"></a>

The coefficient representation is convenient for certain operations on polynomials. For example, the operation of <strong><em>evaluating</em></strong> the polynomial <em>A</em>(<em>x</em>) at a given point <em>x</em><sub>0</sub> consists of computing the value of <em>A</em>(<em>x</em><sub>0</sub>). To evaluate a polynomial in Θ(<em>n</em>) time, use <strong><em>Horner’s rule</em></strong>:

<a id="b4"></a>

$$
A(x_0)=a_0+x_0\Bigl(a_1+x_0\bigl(a_2+\cdots+x_0(a_{n-2}+x_0(a_{n-1}))\cdots\bigr)\Bigr).
$$

<a id="b5"></a>

Similarly, adding two polynomials represented by the coefficient vectors <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) and <em>b</em> = (<em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>, … , <em>b</em><sub><em>n</em>−1</sub>) takes Θ(<em>n</em>) time: just produce the coefficient vector <em>c</em> = (<em>c</em><sub>0</sub>, <em>c</em><sub>1</sub>, … , <em>c</em><sub><em>n</em>−1</sub>), where <em>c</em><sub><em>j</em></sub> = <em>a</em><sub><em>j</em></sub> + <em>b</em><sub><em>j</em></sub> for <em>j</em> = 0, 1, … , <em>n</em>− 1.

<a id="b6"></a>

Now, consider multiplying two degree-bound <em>n</em> polynomials <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) represented in coefficient form. The method described by equations (30.1) and (30.2) takes Θ(<em>n</em><sup>2</sup>) time, since it multiplies each coefficient in the vector <em>a</em> by each coefficient in the vector <em>b</em>. The operation of multiplying polynomials in coefficient form seems to be considerably more difficult than that of evaluating a polynomial or adding two polynomials. The resulting coefficient vector <em>c</em>, given by equation (30.2), is also called the <strong><em>convolution</em></strong> of the input vectors <em>a</em> and <em>b</em>, denoted <em>c</em> = <em>a</em> ⊗ <em>b</em>. Since multiplying polynomials and computing convolutions are fundamental computational problems of considerable practical importance, this chapter concentrates on efficient algorithms for them.

<a id="b7"></a>

### Point-value representation

<a id="b8"></a>

A <strong><em>point-value representation</em></strong> of a polynomial <em>A</em>(<em>x</em>) of degree-bound <em>n</em> is a set of <em>n</em> <strong><em>point-value pairs</em></strong> {(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)}

<a id="b9"></a>

such that all of the <em>x</em><sub><em>k</em></sub> are distinct and

<a id="b10"></a>

$$
y_{k} = A(x_{k})\tag{30.3}
$$

<a id="b11"></a>

for <em>k</em> = 0, 1, … , <em>n</em> − 1. A polynomial has many different point-value representations, since any set of <em>n</em> distinct points <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub> can serve as a basis for the representation.

<a id="b12"></a>

Computing a point-value representation for a polynomial given in coefficient form is in principle straightforward, since all you have to do is select <em>n</em> distinct points <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub> and then evaluate <em>A</em>(<em>x</em><sub><em>k</em></sub>) for <em>k</em> = 0, 1, … , <em>n</em> − 1. With Horner’s method, evaluating a polynomial at <em>n</em> points takes Θ(<em>n</em><sup>2</sup>) time. We’ll see later that if you choose the points <em>x</em><sub><em>k</em></sub> cleverly, you can accelerate this computation to run in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b13"></a>

The inverse of evaluation—determining the coefficient form of a polynomial from a point-value representation—is <strong><em>interpolation</em></strong>. The following theorem shows that interpolation is well defined when the desired interpolating polynomial must have a degree-bound equal to the given number of point-value pairs.

<a id="b14"></a>

> <strong><em>Theorem 30.1 (Uniqueness of an interpolating polynomial)</em></strong>

<a id="b15"></a>

For any set {(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)} of <em>n</em> point-value pairs such that all the <em>x</em><sub><em>k</em></sub> values are distinct, there is a unique polynomial <em>A</em>(<em>x</em>) of degree-bound <em>n</em> such that <em>y</em><sub><em>k</em></sub> = <em>A</em>(<em>x</em><sub><em>k</em></sub>) for <em>k</em> = 0, 1, … , <em>n</em> − 1.

<a id="b16"></a>

<strong><em>Proof</em></strong> The proof relies on the existence of the inverse of a certain matrix. Equation (30.3) is equivalent to the matrix equation

<a id="b17"></a>

$$
\begin{bmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\\vdots\\a_{n-1}\end{bmatrix}=\begin{bmatrix}y_0\\y_1\\\vdots\\y_{n-1}\end{bmatrix}.\tag{30.4}
$$

<a id="b18"></a>

The matrix on the left is denoted <em>V</em>(<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub>) and is known as a <strong><em>Vandermonde matrix</em></strong>. By [Problem D-1](clrs-d-problems.md#b0) on page 1223, this matrix has determinant

<a id="b19"></a>

$$
\prod_{0\le j<k\le n-1}(x_k-x_j),
$$

<a id="b20"></a>

and therefore, by [Theorem D.5](clrs-d-2.md#b31) on page 1221, it is invertible (that is, nonsingular) if the <em>x</em><sub><em>k</em></sub> are distinct. To solve for the coefficients <em>a</em><sub><em>j</em></sub> uniquely given the point-value representation, use the inverse of the Vandermonde matrix:

<a id="b21"></a>

$$
a = V(x_{0},\allowbreak  x_{1},\allowbreak  \ldots  ,\allowbreak  x_{n-1})^{-1}y. \blacksquare
$$

<a id="b22"></a>

The proof of [Theorem 30.1](clrs-30-1.md#b14) describes an algorithm for interpolation based on solving the set (30.4) of linear equations. [Section 28.1](clrs-28-1.md) shows how to solve these equations in <em>O</em>(<em>n</em><sup>3</sup>) time.

<a id="b23"></a>

A faster algorithm for <em>n</em>-point interpolation is based on <strong><em>Lagrange’s formula</em></strong>:

<a id="b24"></a>

$$
A(x)=\sum_{k=0}^{n-1}y_k\frac{\displaystyle\prod_{j\ne k}(x-x_j)}{\displaystyle\prod_{j\ne k}(x_k-x_j)}.\tag{30.5}
$$

<a id="b25"></a>

You might want to verify that the right-hand side of equation (30.5) is a polynomial of degree-bound <em>n</em> that satisfies <em>A</em>(<em>x</em><sub><em>k</em></sub>) = <em>y</em><sub><em>k</em></sub> for all <em>k</em>. [Exercise 30.1-5](clrs-30-1.md#b62) asks you how to compute the coefficients of <em>A</em> using Lagrange’s formula in Θ(<em>n</em><sup>2</sup>) time.

<a id="b26"></a>

Thus, <em>n</em>-point evaluation and interpolation are well-defined inverse operations that transform between the coefficient representation of a polynomial and a point-value representation.[<sup>1</sup>](clrs-30-notes.md#b5) The algorithms described above for these problems take Θ(<em>n</em><sup>2</sup>) time.

<a id="b27"></a>

The point-value representation is quite convenient for many operations on polynomials. For addition, if <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>) + <em>B</em>(<em>x</em>), then <em>C</em>(<em>x</em><sub><em>k</em></sub>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>) + <em>B</em>(<em>x</em><sub><em>k</em></sub>) for any point <em>x</em><sub><em>k</em></sub>. More precisely, given point-value representations for <em>A</em>,

<a id="b28"></a>

{(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)}, and for <em>B</em>,

<a id="b29"></a>

$$
\{ (x_{0},\allowbreak  y'_{0}),\allowbreak  (x_{1},\allowbreak  y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{n-1},\allowbreak  y'_{n-1})\} ,\allowbreak
$$

<a id="b30"></a>

where <em>A</em> and <em>B</em> are evaluated at the <em>same n</em> points, then a point-value representation for <em>C</em> is

<a id="b31"></a>

$$
\{ (x_{0},\allowbreak  y_{0} + y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1} + y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{n-1},\allowbreak  y_{n-1} + y'_{n-1})\} .
$$

<a id="b32"></a>

Thus the time to add two polynomials of degree-bound <em>n</em> in point-value form is Θ(<em>n</em>).

<a id="b33"></a>

Similarly, the point-value representation is convenient for multiplying polynomials. If <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>), then <em>C</em>(<em>x</em><sub><em>k</em></sub>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>)<em>B</em>(<em>x</em><sub><em>k</em></sub>) for any point <em>x</em><sub><em>k</em></sub>, and to obtain a point-value representation for <em>C</em>, just pointwise multiply a point-value representation for <em>A</em> by a point-value representation for <em>B</em>. Polynomial multiplication differs from polynomial addition in one key aspect, however: degree(<em>C</em>) = degree(<em>A</em>) + degree(<em>B</em>), so that if <em>A</em> and <em>B</em> have degree-bound <em>n</em>, then <em>C</em> has degree-bound 2<em>n</em>. A standard point-value representation for <em>A</em> and <em>B</em> consists of <em>n</em> point-value pairs for each polynomial. Multiplying these together gives <em>n</em> point-value pairs, but 2<em>n</em> pairs are necessary to interpolate a unique polynomial <em>C</em> of degree-bound 2<em>n</em>. (See [Exercise 30.1-4](clrs-30-1.md#b61).) Instead, begin with “extended” point-value representations for <em>A</em> and for <em>B</em> consisting of 2<em>n</em> point-value pairs each. Given an extended point-value representation for <em>A</em>,

<a id="b34"></a>

$$
\{ (x_{0},\allowbreak  y_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}),\allowbreak  \ldots  ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1})\} ,
$$

<a id="b35"></a>

and a corresponding extended point-value representation for <em>B</em>,

<a id="b36"></a>

$$
\{ (x_{0},\allowbreak  y'_{0}),\allowbreak  (x_{1},\allowbreak  y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y'_{2n-1})\} ,\allowbreak
$$

<a id="b37"></a>

then a point-value representation for <em>C</em> is

<a id="b38"></a>

$$
\{ (x_{0},\allowbreak  y_{0}y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1}y'_{2n-1})\} .
$$

<a id="b39"></a>

Given two input polynomials in extended point-value form, multiplying them to obtain the point-value form of the result takes just Θ(<em>n</em>) time, much less than the Θ(<em>n</em><sup>2</sup>) time required to multiply polynomials in coefficient form.

<a id="b40"></a>

Finally, let’s consider how to evaluate a polynomial given in point-value form at a new point. For this problem, the simplest approach known is to first convert the polynomial to coefficient form and then evaluate it at the new point.

<a id="b41"></a>

### Fast multiplication of polynomials in coefficient form

<a id="b42"></a>

Can the linear-time multiplication method for polynomials in point-value form expedite polynomial multiplication in coefficient form? The answer hinges on whether it is possible convert a polynomial quickly from coefficient form to point-value form (evaluate) and vice versa (interpolate).

<a id="b43"></a>

| $\begin{array}{l}a_0,a_1,\ldots,a_{n-1}\\ b_0,b_1,\ldots,b_{n-1}\end{array}$ | Ordinary multiplication<br>⟶<br>Time $\Theta(n^2)$ | $c_0,c_1,\ldots,c_{2n-2}$ | } Coefficient<br>representations |
| --- | --- | --- | --- |
| ↓ Evaluation<br>Time $\Theta(n\lg n)$<br>↓ |   | ↑<br>Interpolation<br>Time $\Theta(n\lg n)$ ↑ |   |
| $\begin{array}{c}A(\omega_{2n}^{0}),B(\omega_{2n}^{0})\\A(\omega_{2n}^{1}),B(\omega_{2n}^{1})\\\vdots\\A(\omega_{2n}^{2n-1}),B(\omega_{2n}^{2n-1})\end{array}$ | Pointwise multiplication<br>⟶<br>Time $\Theta(n)$ | $\begin{array}{c}C(\omega_{2n}^{0})\\C(\omega_{2n}^{1})\\\vdots\\C(\omega_{2n}^{2n-1})\end{array}$ | } Point-value<br>representations |

<a id="b44"></a>

<strong>[Figure 30.1](clrs-30-1.md#b43)</strong> A graphical outline of an efficient polynomial-multiplication process. Representations on the top are in coefficient form, and those on the bottom are in point-value form. The arrows from left to right correspond to the multiplication operation. The <em>ω</em><sub>2<em>n</em></sub> terms are complex (2<em>n</em>)th roots of unity.

<a id="b45"></a>

Any points can serve as evaluation points, but certain evaluation points allow conversion between representations in only Θ(<em>n</em> lg <em>n</em>) time. As we’ll see in [Section 30.2](clrs-30-2.md), if “complex roots of unity” are the evaluation points, then the discrete Fourier transform (or DFT) evaluates and the inverse DFT interpolates. [Section 30.2](clrs-30-2.md) shows how the FFT accomplishes the DFT and inverse DFT operations in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b46"></a>

[Figure 30.1](clrs-30-1.md#b43) shows this strategy graphically. One minor detail concerns degree-bounds. The product of two polynomials of degree-bound <em>n</em> is a polynomial of degree-bound 2<em>n</em>. Before evaluating the input polynomials <em>A</em> and <em>B</em>, therefore, first double their degree-bounds to 2<em>n</em> by adding <em>n</em> high-order coefficients of 0. Because the vectors have 2<em>n</em> elements, use “complex (2<em>n</em>)th roots of unity,” which are denoted by the <em>ω</em><sub>2<em>n</em></sub> terms in [Figure 30.1](clrs-30-1.md#b43).

<a id="b47"></a>

The following procedure takes advantage of the FFT to multiply two polynomials <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) of degree-bound <em>n</em> in Θ(<em>n</em> lg <em>n</em>)-time, where the input and output representations are in coefficient form. The procedure assumes that <em>n</em> is an exact power of 2, so if it isn’t, just add high-order zero coefficients.

<a id="b48"></a>

1\. <strong>Double degree-bound:</strong> Create coefficient representations of <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) as degree-bound 2<em>n</em> polynomials by adding <em>n</em> high-order zero coefficients to each.

<a id="b49"></a>

2\. <strong>Evaluate:</strong> Compute point-value representations of <em>A</em>(<em>x</em>) and <em>B</em>(<em>x</em>) of length 2<em>n</em> by applying the FFT of order 2<em>n</em> on each polynomial. These representations contain the values of the two polynomials at the (2<em>n</em>)th roots of unity.

<a id="b50"></a>

3\. <strong>Pointwise multiply:</strong> Compute a point-value representation for the polynomial <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>) by multiplying these values together pointwise. This representation contains the value of <em>C</em>(<em>x</em>) at each (2<em>n</em>)th root of unity.

<a id="b51"></a>

4\. <strong>Interpolate:</strong> Create the coefficient representation of the polynomial <em>C</em>(<em>x</em>) by applying the FFT on 2<em>n</em> point-value pairs to compute the inverse DFT.

<a id="b52"></a>

Steps (1) and (3) take Θ(<em>n</em>) time, and steps (2) and (4) take Θ(<em>n</em> lg <em>n</em>) time. Thus, once we show how to use the FFT, we will have proven the following.

<a id="b53"></a>

> <strong><em>Theorem 30.2</em></strong>

<a id="b54"></a>

Two polynomials of degree-bound <em>n</em> with both the input and output representations in coefficient form can be multiplied in Θ(<em>n</em> lg <em>n</em>) time. ▪

<a id="b55"></a>

### Exercises

<a id="b56"></a>

<strong>30.1-1</strong> Multiply the polynomials <em>A</em>(<em>x</em>) = 7<em>x</em><sup>3</sup> − <em>x</em><sup>2</sup> + <em>x</em> − 10 and <em>B</em>(<em>x</em>) = 8<em>x</em><sup>3</sup> − 6<em>x</em> + 3 using equations (30.1) and (30.2).

[Solution](clrs-sup-3-s-30-1-1.md#b0) · [Manual](clrs-sup-2-s-30-1-1.md#b0)

<a id="b57"></a>

<strong>30.1-2</strong> Another way to evaluate a polynomial <em>A</em>(<em>x</em>) of degree-bound <em>n</em> at a given point <em>x</em><sub>0</sub> is to divide <em>A</em>(<em>x</em>) by the polynomial (<em>x</em> − <em>x</em><sub>0</sub>), obtaining a quotient polynomial <em>q</em>(<em>x</em>) of degree-bound <em>n</em> − 1 and a remainder <em>r</em>, such that

<a id="b58"></a>

$$
A(x) = q(x)(x - x_{0}) + r.
$$

<a id="b59"></a>

Then we have <em>A</em>(<em>x</em><sub>0</sub>) = <em>r</em>. Show how to compute the remainder <em>r</em> and the coefficients of <em>q</em>(<em>x</em>) from <em>x</em><sub>0</sub> and the coefficients of <em>A</em> in Θ(<em>n</em>) time.

<a id="b60"></a>

<strong>30.1-3</strong> Given a polynomial A(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>x<sup>j</sup>, define A<sup>rev</sup>(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>n−1−j</sub>x<sup>j</sup>. Show how to derive a point-value representation for <em>A</em><sup>rev</sup>(<em>x</em>) from a point-value representation for <em>A</em>(<em>x</em>), assuming that none of the points is 0.

<a id="b61"></a>

<strong>30.1-4</strong> Prove that <em>n</em> distinct point-value pairs are necessary to uniquely specify a polynomial of degree-bound <em>n</em>, that is, if fewer than <em>n</em> distinct point-value pairs are given, they fail to specify a unique polynomial of degree-bound <em>n</em>. (<em>Hint:</em> Using [Theorem 30.1](clrs-30-1.md#b14), what can you say about a set of <em>n</em> − 1 point-value pairs to which you add one more arbitrarily chosen point-value pair?)

[Solution](clrs-sup-3-s-30-1-4.md#b0) · [Manual](clrs-sup-2-s-30-1-4.md#b0)

<a id="b62"></a>

<strong>30.1-5</strong> Show how to use equation (30.5) to interpolate in Θ(<em>n</em><sup>2</sup>) time. (<em>Hint:</em> First compute the coefficient representation of the polynomial ∏<sub><em>j</em></sub>(<em>x</em> − <em>x</em><sub><em>j</em></sub>) and then divide by (<em>x</em> − <em>x</em><sub><em>k</em></sub>) as necessary for the numerator of each term (see [Exercise 30.1-2](clrs-30-1.md#b57)). You can compute each of the <em>n</em> denominators in <em>O</em>(<em>n</em>) time.)

<a id="b63"></a>

<strong>30.1-6</strong> Explain what is wrong with the “obvious” approach to polynomial division using a point-value representation: dividing the corresponding <em>y</em> values. Discuss separately the case in which the division comes out exactly and the case in which it doesn’t.

<a id="b64"></a>

<strong>30.1-7</strong> Consider two sets <em>A</em> and <em>B</em>, each having <em>n</em> integers in the range from 0 to 10<em>n</em>. The <strong><em>Cartesian sum</em></strong> of <em>A</em> and <em>B</em> is defined by

[Solution](clrs-sup-3-s-30-1-7.md#b0) · [Manual](clrs-sup-2-s-30-1-7.md#b0)

<a id="b65"></a>

$$
C=\{x+y:x\in A\ \text{and}\ y\in B\}\,.
$$

<a id="b66"></a>

The integers in <em>C</em> lie in the range from 0 to 20<em>n</em>. Show how, in <em>O</em>(<em>n</em> lg <em>n</em>) time, to find the elements of <em>C</em> and the number of times each element of <em>C</em> is realized as a sum of elements in <em>A</em> and <em>B</em>. (<em>Hint:</em> Represent <em>A</em> and <em>B</em> as polynomials of degree at most 10<em>n</em>.)
