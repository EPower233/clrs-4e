# Representing polynomials

Source pages 293–296 · [中文](../zh/clrs-sup-1-l-30-2.md) · [目录](../目录.md)

[Textbook](clrs-30-1.md#b0)

<a id="b0"></a>

Each polynomial in point-value form has a unique counterpart in coefficient form. We’ll see these two ways to represent polynomials and how to combine the two representations in order to multiply two degree-bound n polynomials in Θ(n lg n) time.

<a id="b1"></a>

### Coefficient representation

<a id="b2"></a>

The <strong><em>coefficient representation</em></strong> of a polynomial $A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}$ of degree-bound n is a vector of coefficients a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>).

<a id="b3"></a>

> \[In this chapter, matrix equations generally treat vectors as column vectors.\]

<a id="b4"></a>

Operations on polynomials in coefficient representation:

<a id="b5"></a>

<strong><em>Evaluating</em></strong> the polynomial A(x) at a given point x<sub>0</sub> consists of computing the value of A(x<sub>0</sub>). To evaluate a polynomial in Θ(n) time, use <strong><em>Horner’s rule</em></strong>:

<a id="b6"></a>

$$
A(x_0)=a_0+x_0\left(a_1+x_0\left(a_2+\cdots+x_0\left(a_{n-2}+x_0(a_{n-1})\right)\cdots\right)\right).
$$

<a id="b7"></a>

Adding two polynomials represented by the coefficient vectors a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) and b = (b<sub>0</sub>, b<sub>1</sub>, …, b<sub>n−1</sub>) takes Θ(n) time: just produce the coefficient vector c = (c<sub>0</sub>, c<sub>1</sub>, …, c<sub>n−1</sub>), where c<sub>j</sub> = a<sub>j</sub> + b<sub>j</sub> for j = 0, 1, …, n − 1.

<a id="b8"></a>

Multiplying two degree-bound n polynomials A(x) and B(x) represented in coefficient form to get C(x) using the method described in the chapter overview takes Θ(n<sup>2</sup>) time, since it multiplies each coefficient in the vector a by each coefficient in the vector b.

<a id="b9"></a>

The resulting coefficient vector c is also called the <strong><em>convolution</em></strong> of the input vectors a and b, denoted c = a ⊗ b.

<a id="b10"></a>

### Point-value representation

<a id="b11"></a>

A <strong><em>point-value representation</em></strong> of a polynomial A(x) of degree-bound n is a set of n <strong><em>point-value pairs</em></strong> {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)} such that all of the x<sub>k</sub> are distinct and y<sub>k</sub> = A(x<sub>k</sub>) for k = 0, 1, …, n − 1.

<a id="b12"></a>

- A polynomial has many different point-value representations, since any set of n distinct points x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub> can serve as a basis for the representation.

<a id="b13"></a>

- To compute a point-value representation, select n distinct points x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub> and then evaluate A(x<sub>k</sub>) for k = 0, 1, …, n − 1. With Horner’s method, evaluating a polynomial at n points takes time Θ(n<sup>2</sup>). By choosing certain values of x<sub>k</sub>, this computation can run in time Θ(n lg n).

<a id="b14"></a>

- Determining the coefficient form of a polynomial from a point-value representation is called <strong><em>interpolation</em></strong>.

<a id="b15"></a>

- Interpolation is well defined when the desired interpolating polynomial has a degree-bound equal to the given number of point-value pairs, as shown in the following theorem.

<a id="b16"></a>

#### Theorem (Uniqueness of an interpolating polynomial)

<a id="b17"></a>

For any set {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)} of n point-value pairs such that all the x<sub>k</sub> values are distinct, there is a unique polynomial A(x) of degree-bound n such that y<sub>k</sub> = A(x<sub>k</sub>) for k = 0, 1, …, n − 1. ∎

<a id="b18"></a>

<strong><em>Proof</em></strong> The equations y<sub>k</sub> = A(x<sub>k</sub>) for k = 0, 1, …, n − 1 are equivalent to the matrix equation

<a id="b19"></a>

$$
\begin{bmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\\vdots\\a_{n-1}\end{bmatrix}=\begin{bmatrix}y_0\\y_1\\\vdots\\y_{n-1}\end{bmatrix}.
$$

<a id="b20"></a>

The matrix on the left is the <strong><em>Vandermonde matrix</em></strong>, denoted V(x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub>), and its determinant is nonzero because the interpolation points are distinct. \[The formula for the determinant appears in the textbook. We don’t need the formula for the determinant, just that it is nonzero.\] Because the Vandermonde matrix has a nonzero determinant, it is invertible. Thus, given the vector y = (y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n−1</sub>), the coefficients a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) are given by a = V(x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub>)<sup>−1</sup>y. ∎

> 校注　方阵可逆的条件是行列式非零。这里各插值点互异，范德蒙德行列式是各对插值点之差的乘积，因而非零。原页只说明行列式存在，理由不充分。

<a id="b21"></a>

The coefficients of A can be computed in Θ(n<sup>2</sup>) time using Lagrange’s formula

<a id="b22"></a>

> \[given in [section 30.1](clrs-30-1.md)\]. Therefore, n-point evaluation and interpolation are well-defined inverse operations that transform between the coefficient representation of a polynomial and a point-value representation, and they can be computed in time Θ(n<sup>2</sup>).

<a id="b23"></a>

### Operations on point-value representations

<a id="b24"></a><a id="b25"></a>

<strong><em>Addition:</em></strong> If C(x) = A(x) + B(x), then C(x<sub>k</sub>) = A(x<sub>k</sub>) + B(x<sub>k</sub>) for any point x<sub>k</sub>. Given point-value representations for A, {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)}, and for B, {(x<sub>0</sub>, y′<sub>0</sub>), (x<sub>1</sub>, y′<sub>1</sub>), …, (x<sub>n−1</sub>, y′<sub>n−1</sub>)}, where A and B are evaluated at the <em>same</em> n points, then a point-value representation for C is $\{(x_0,y_0+y'_0),\allowbreak (x_1,y_1+y'_1),\allowbreak\ldots,\allowbreak (x_{n-1},y_{n-1}+y'_{n-1})\}$.

<a id="b26"></a>

⇒ Can add two polynomials of degree-bound n in point-value form in time Θ(n).

<a id="b27"></a>

<strong><em>Multiplication:</em></strong> If C(x) = A(x)B(x), then have C(x<sub>k</sub>) = A(x<sub>k</sub>)B(x<sub>k</sub>) for any point x<sub>k</sub>.

<a id="b28"></a>

- To obtain a point-value representation for C, pointwise multiply a point-value representation for A by a point-value representation for B.

<a id="b29"></a>

- Recall: in polynomial multiplication, degree(C) = degree(A) + degree(B).

<a id="b30"></a>

- Therefore, if A and B have degree-bound n, then C has degree-bound 2n.

<a id="b31"></a>

- A standard point-value representation for A and B consists of n point-value pairs for each polynomial. Multiplying these together gives n point-value pairs, but 2n pairs are necessary to interpolate a unique polynomial C of degree-bound 2n.

<a id="b32"></a>

- Therefore, begin with “extended” point-value representations for A and for B consisting of 2n point-value pairs each.

<a id="b33"></a>

Given an extended point-value representation for A, {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>2n−1</sub>, y<sub>2n−1</sub>)}, and a corresponding extended point-value representation for B, {(x<sub>0</sub>, y′<sub>0</sub>), (x<sub>1</sub>, y′<sub>1</sub>), …, (x<sub>2n−1</sub>, y′<sub>2n−1</sub>)}, then a point-value representation for C is

<a id="b34"></a>

$$
\{ (x_{0},\allowbreak  y_{0}y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1}y'_{2n-1})\} .
$$

<a id="b35"></a>

⇒ Multiplying polynomials in point-value form takes just Θ(n) time.

<a id="b36"></a>

<strong><em>Evaluation at a new point:</em></strong> The simplest approach is to first convert the polynomial from point-value form to coefficient form and then evaluate it at the new point.

<a id="b37"></a>

### Fast multiplication of polynomials in coefficient form

<a id="b38"></a>

Idea:

<a id="b39"></a>

- Want to use linear-time multiplication method for polynomials in point-value form to expedite polynomial multiplication in coefficient form.

<a id="b40"></a>

- Need to be able to evaluate and interpolate quickly.

<a id="b41"></a>

- Any points can be evaluation points, but certain evaluation points allow to convert between representations in Θ(n lg n) time.

<a id="b42"></a>

- We’ll see how to use “complex roots of unity” as the evaluation points for fast conversion.

<a id="b43"></a>

> \[The figure below illustrates this strategy. The representations on the top are in coefficient form. Those on the bottom are in point-value form. Arrows from left to right correspond to the multiplication operation. The ω<sub>2n</sub> terms are complex (2n)th roots of unity, since degree-bounds must be doubled to 2n.\]

<a id="b44"></a>

| $\begin{gathered}a_0,a_1,\ldots,a_{n-1}\\b_0,b_1,\ldots,b_{n-1}\end{gathered}$ | Ordinary multiplication<br>$\longrightarrow$<br>Time $\Theta(n^2)$ | $c_0,c_1,\ldots,c_{2n-2}$ | Coefficient representations |
| --- | --- | --- | --- |
| Evaluation<br>$\big\downarrow$<br>Time $\Theta(n\lg n)$ |   | Interpolation<br>$\big\uparrow$<br>Time $\Theta(n\lg n)$ |   |
| $\begin{gathered}A(\omega_{2n}^{0}),\,B(\omega_{2n}^{0})\\A(\omega_{2n}^{1}),\,B(\omega_{2n}^{1})\\\vdots\\A(\omega_{2n}^{2n-1}),\,B(\omega_{2n}^{2n-1})\end{gathered}$ | Pointwise multiplication<br>$\longrightarrow$<br>Time $\Theta(n)$ | $\begin{gathered}C(\omega_{2n}^{0})\\C(\omega_{2n}^{1})\\\vdots\\C(\omega_{2n}^{2n-1})\end{gathered}$ | Point-value representations |

<a id="b45"></a>

To multiply two polynomials A(x) and B(x) of degree-bound n in Θ(n lg n)-time, where the input and output representations are in coefficient form, use the FFT to evaluate and interpolate:

<a id="b46"></a>

1\. <em>Double degree-bound:</em> Create coefficient representations of A(x) and B(x) as degree-bound 2n polynomials by adding n high-order zero coefficients to each. Time: Θ(n).

<a id="b47"></a>

2\. <em>Evaluate:</em> Compute point-value representations of A(x) and B(x) of length 2n by applying the FFT of order 2n on each polynomial. These representations contain the values of the two polynomials at the (2n)th roots of unity. Time: Θ(n lg n).

<a id="b48"></a>

3\. <em>Pointwise multiply:</em> Compute a point-value representation for the polynomial C(x) = A(x)B(x) by multiplying these values together pointwise. This representation contains the value of C(x) at each (2n)th root of unity. Time: Θ(n).

<a id="b49"></a>

4\. <em>Interpolate:</em> Create the coefficient representation of the polynomial C(x) by applying the FFT on 2n point-value pairs to compute the inverse DFT. Time: Θ(n lg n).

<a id="b50"></a>

Total time: Θ(n lg n).

<a id="b51"></a>

FFT taking Θ(n lg n) time proves the following theorem:

<a id="b52"></a>

#### Theorem

<a id="b53"></a>

It is possible to multiply two polynomials of degree-bound n in time Θ(n lg n) with both the input and output representations in coefficient form. ∎
