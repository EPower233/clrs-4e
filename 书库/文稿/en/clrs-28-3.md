# 28.3 Symmetric positive-definite matrices and least-squares approximation

原版第 1084–1094 页 · [中文](../zh/clrs-28-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.3 对称正定矩阵和最小二乘逼近](../../references/clrs.pdf#page=503)

<a id="b0"></a>

Symmetric positive-definite matrices have many interesting and desirable properties. An <em>n</em> × <em>n</em> matrix <em>A</em> is <strong><em>symmetric positive-definite</em></strong> if <em>A</em> = <em>A</em><sup>T</sup>(<em>A</em> is symmetric) and <em>x</em><sup>T</sup><em>Ax</em> &gt; 0 for all <em>n</em>-vectors <em>x</em> ≠ 0 (<em>A</em> is positive-definite). Symmetric positive-definite matrices are nonsingular, and an LU decomposition on them will not divide by 0. This section proves these and several other important properties of symmetric positive-definite matrices. We’ll also see an interesting application to curve fitting by a least-squares approximation.

<a id="b1"></a>

The first property we prove is perhaps the most basic.

<a id="b2"></a>

> <strong><em>Lemma 28.3</em></strong>

<a id="b3"></a>

Any positive-definite matrix is nonsingular.

<a id="b4"></a>

<strong><em>Proof</em></strong> Suppose that a matrix <em>A</em> is singular. Then by [Corollary D.3](clrs-d-2.md#b17) on page 1221, there exists a nonzero vector <em>x</em> such that <em>Ax</em> = 0. Hence, <em>x</em><sup>T</sup><em>Ax</em> = 0, and <em>A</em> cannot be positive-definite. ▪

<a id="b5"></a>

The proof that an LU decomposition on a symmetric positive-definite matrix <em>A</em> won’t divide by 0 is more involved. We begin by proving properties about certain submatrices of <em>A</em>. Define the <em>k</em>th <strong><em>leading submatrix</em></strong> of <em>A</em> to be the matrix <em>A</em><sub><em>k</em></sub> consisting of the intersection of the first <em>k</em> rows and first <em>k</em> columns of <em>A</em>.

<a id="b6"></a>

> <strong><em>Lemma 28.4</em></strong>

<a id="b7"></a>

If <em>A</em> is a symmetric positive-definite matrix, then every leading submatrix of <em>A</em> is symmetric and positive-definite.

<a id="b8"></a>

<strong><em>Proof</em></strong> Since <em>A</em> is symmetric, each leading submatrix <em>A</em><sub><em>k</em></sub> is also symmetric. We’ll prove that <em>A</em><sub><em>k</em></sub> is positive-definite by contradiction. If <em>A</em><sub><em>k</em></sub> is not positive-definite, then there exists a <em>k</em>-vector <em>x</em><sub><em>k</em></sub> ≠ 0 such that x<sub>k</sub><sup>T</sup>A<sub>k</sub>x<sub>k</sub> ≤ 0. Let <em>A</em> be <em>n</em> × <em>n</em>, and

<a id="b9"></a>

$$
A=\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\tag{28.16}
$$

<a id="b10"></a>

for submatrices <em>B</em> (which is (<em>n</em>−<em>k</em>)×<em>k</em>) and <em>C</em> (which is (<em>n</em>−<em>k</em>)×(<em>n</em>−<em>k</em>)). Define the <em>n</em>-vector x = ( x<sub>k</sub><sup>T</sup> 0 )<sup>T</sup>, where <em>n</em> − <em>k</em> 0s follow <em>x</em><sub><em>k</em></sub>. Then we have

<a id="b11"></a>

$$
\begin{aligned}x^{\mathrm T}Ax&=\begin{pmatrix}x_k^{\mathrm T}&0\end{pmatrix}\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\begin{pmatrix}x_k\\0\end{pmatrix}\\&=\begin{pmatrix}x_k^{\mathrm T}&0\end{pmatrix}\begin{pmatrix}A_k x_k\\Bx_k\end{pmatrix}\\&=x_k^{\mathrm T}A_k x_k\\&\le0,\end{aligned}
$$

<a id="b12"></a>

which contradicts <em>A</em> being positive-definite. ▪

<a id="b13"></a>

We now turn to some essential properties of the Schur complement. Let <em>A</em> be a symmetric positive-definite matrix, and let <em>A</em><sub><em>k</em></sub> be a leading <em>k</em> × <em>k</em> submatrix of <em>A</em>. Partition <em>A</em> once again according to equation (28.16). Equation (28.10) generalizes to define the <strong><em>Schur complement</em></strong> <em>S</em> of <em>A</em> with respect to <em>A</em><sub><em>k</em></sub> as

<a id="b14"></a>

S = C − BA<sub>k</sub><sup>−1</sup>B<sup>T</sup>.  (28.17)

<a id="b15"></a>

(By [Lemma 28.4](clrs-28-3.md#b6), <em>A</em><sub><em>k</em></sub> is symmetric and positive-definite, and therefore, A<sub>k</sub><sup>−1</sup> exists by [Lemma 28.3](clrs-28-3.md#b2), and <em>S</em> is well defined.) The earlier definition (28.10) of the Schur complement is consistent with equation (28.17) by letting <em>k</em> = 1.

<a id="b16"></a>

The next lemma shows that the Schur-complement matrices of symmetric positive-definite matrices are themselves symmetric and positive-definite. We used this result in [Theorem 28.2](clrs-28-2.md#b20), and its corollary will help prove that LU decomposition works for symmetric positive-definite matrices.

<a id="b17"></a>

> <strong><em>Lemma 28.5 (Schur complement lemma)</em></strong>

<a id="b18"></a>

If <em>A</em> is a symmetric positive-definite matrix and <em>A</em><sub><em>k</em></sub> is a leading <em>k</em> × <em>k</em> submatrix of <em>A</em>, then the Schur complement <em>S</em> of <em>A</em> with respect to <em>A</em><sub><em>k</em></sub> is symmetric and positive-definite.

<a id="b19"></a>

<strong><em>Proof</em></strong> Because <em>A</em> is symmetric, so is the submatrix <em>C</em>. By [Exercise D.2-6](clrs-d-2.md#b49) on page 1223, the product BA<sub>k</sub><sup>−1</sup>B<sup>T</sup> is symmetric. Since <em>C</em> and BA<sub>k</sub><sup>−1</sup>B<sup>T</sup> are symmetric, then by [Exercise D.1-1](clrs-d-1.md#b64) on page 1219, so is <em>S</em>.

<a id="b20"></a>

It remains to show that <em>S</em> is positive-definite. Consider the partition of <em>A</em> given in equation (28.16). For any nonzero vector <em>x</em>, we have <em>x</em><sup>T</sup><em>Ax</em> &gt; 0 by the assumption that <em>A</em> is positive-definite. Let the subvectors <em>y</em> and <em>z</em> consist of the first <em>k</em> and last <em>n</em> − <em>k</em> elements in <em>x</em>, respectively, and thus they are compatible with <em>A</em><sub><em>k</em></sub> and <em>C</em>, respectively. Because A<sub>k</sub><sup>−1</sup> exists, we have

<a id="b21"></a>

$$
\begin{aligned}x^{\mathrm T}Ax&=\begin{pmatrix}y^{\mathrm T}&z^{\mathrm T}\end{pmatrix}\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\begin{pmatrix}y\\z\end{pmatrix}\\&=\begin{pmatrix}y^{\mathrm T}&z^{\mathrm T}\end{pmatrix}\begin{pmatrix}A_k y+B^{\mathrm T}z\\By+Cz\end{pmatrix}\\&=y^{\mathrm T}A_k y+y^{\mathrm T}B^{\mathrm T}z+z^{\mathrm T}By+z^{\mathrm T}Cz\\&=(y+A_k^{-1}B^{\mathrm T}z)^{\mathrm T}A_k(y+A_k^{-1}B^{\mathrm T}z)+z^{\mathrm T}(C-BA_k^{-1}B^{\mathrm T})z,\end{aligned}\tag{28.18}
$$

<a id="b22"></a>

This last equation, which you can verify by multiplying through, amounts to “completing the square” of the quadratic form. (See [Exercise 28.3-2](clrs-28-3.md#b83).)

<a id="b23"></a>

Since <em>x</em><sup>T</sup><em>Ax</em> &gt; 0 holds for any nonzero <em>x</em>, pick any nonzero <em>z</em> and then choose y = −A<sub>k</sub><sup>−1</sup>B<sup>T</sup>z, which causes the first term in equation (28.18) to vanish, leaving

<a id="b24"></a>

$$
z^{\mathrm T}(C-BA_k^{-1}B^{\mathrm T})z=z^{\mathrm T}Sz
$$

<a id="b25"></a>

as the value of the expression. For any <em>z</em> ≠ 0, we therefore have <em>z</em><sup>T</sup><em>Sz</em> = <em>x</em><sup>T</sup><em>Ax</em> &gt; 0, and thus <em>S</em> is positive-definite. ▪

<a id="b26"></a>

> <strong><em>Corollary 28.6</em></strong>

<a id="b27"></a>

LU decomposition of a symmetric positive-definite matrix never causes a division by 0.

<a id="b28"></a>

<strong><em>Proof</em></strong> Let <em>A</em> be an <em>n</em> × <em>n</em> symmetric positive-definite matrix. In fact, we’ll prove a stronger result than the statement of the corollary: every pivot is strictly positive. The first pivot is <em>a</em><sub>11</sub>. Let <em>e</em><sub>1</sub> be the length-<em>n</em> unit vector ( 1 0 0 ⋯ 0 )<sup>T</sup>, so that a<sub>11</sub> = e<sub>1</sub><sup>T</sup>Ae<sub>1</sub>, which is positive because <em>e</em><sub>1</sub> is nonzero and <em>A</em> is positive definite. Since the first step of LU decomposition produces the Schur complement of <em>A</em> with respect to <em>A</em><sub>1</sub> = (<em>a</em><sub>11</sub>), [Lemma 28.5](clrs-28-3.md#b17) implies by induction that all pivots are positive. ▪

<a id="b29"></a>

### Least-squares approximation

<a id="b30"></a>

One important application of symmetric positive-definite matrices arises in fitting curves to given sets of data points. You are given a set of <em>m</em> data points

<a id="b31"></a>

(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>), … , (<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>),

<a id="b32"></a>

where you know that the <em>y</em><sub><em>i</em></sub> are subject to measurement errors. You wish to determine a function <em>F</em>(<em>x</em>) such that the approximation errors

<a id="b33"></a>

η<sub>i</sub> = F(x<sub>i</sub>) − y<sub>i</sub>  (28.19)

<a id="b34"></a>

are small for <em>i</em> = 1, 2, … , <em>m</em>. The form of the function <em>F</em> depends on the problem at hand. Let’s assume that it has the form of a linearly weighted sum

<a id="b35"></a>

$$
F(x)=\sum_{j=1}^n c_j f_j(x),
$$

<a id="b36"></a>

where the number <em>n</em> of summands and the specific <strong><em>basis functions</em></strong> <em>f</em><sub><em>j</em></sub> are chosen based on knowledge of the problem at hand. A common choice is <em>f</em><sub><em>j</em></sub>(<em>x</em>) = <em>x</em><sup><em>j</em>−1</sup>, which means that

<a id="b37"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup> + ⋯ + <em>c</em><sub><em>n</em></sub><em>x</em><sup><em>n</em>−1</sup>

<a id="b38"></a>

is a polynomial of degree <em>n</em> − 1 in <em>x</em>. Thus, if you are given <em>m</em> data points (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>), … , (<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>), you need to calculate <em>n</em> coefficients <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>, … , <em>c</em><sub><em>n</em></sub> that minimize the approximation errors <em>η</em><sub>1</sub>, <em>η</em><sub>2</sub>, … , <em>η</em><sub><em>m</em></sub>.

<a id="b39"></a>

By choosing <em>n</em> = <em>m</em>, you can calculate each <em>y</em><sub><em>i</em></sub> <em>exactly</em> in equation (28.19). Such a high-degree polynomial <em>F</em> “fits the noise” as well as the data, however, and generally gives poor results when used to predict <em>y</em> for previously unseen values of <em>x</em>. It is usually better to choose <em>n</em> significantly smaller than <em>m</em> and hope that by choosing the coefficients <em>c</em><sub><em>j</em></sub> well, you can obtain a function <em>F</em> that finds the significant patterns in the data points without paying undue attention to the noise. Some theoretical principles exist for choosing <em>n</em>, but they are beyond the scope of this text. In any case, once you choose a value of <em>n</em> that is less than <em>m</em>, you end up with an overdetermined set of equations whose solution you wish to approximate. Let’s see how to do so.

<a id="b40"></a>

Let

<a id="b41"></a>

$$
A=\begin{pmatrix}f_1(x_1)&f_2(x_1)&\ldots&f_n(x_1)\\f_1(x_2)&f_2(x_2)&\ldots&f_n(x_2)\\\vdots&\vdots&\ddots&\vdots\\f_1(x_m)&f_2(x_m)&\ldots&f_n(x_m)\end{pmatrix}
$$

<a id="b42"></a>

denote the matrix of values of the basis functions at the given points, that is, <em>a</em><sub><em>ij</em></sub> = <em>f</em><sub><em>j</em></sub>(<em>x</em><sub><em>i</em></sub>). Let <em>c</em> = (<em>c</em><sub><em>k</em></sub>) denote the desired <em>n</em>-vector of coefficients. Then,

<a id="b43"></a>

$$
\begin{aligned}Ac&=\begin{pmatrix}f_1(x_1)&f_2(x_1)&\ldots&f_n(x_1)\\f_1(x_2)&f_2(x_2)&\ldots&f_n(x_2)\\\vdots&\vdots&\ddots&\vdots\\f_1(x_m)&f_2(x_m)&\ldots&f_n(x_m)\end{pmatrix}\begin{pmatrix}c_1\\c_2\\\vdots\\c_n\end{pmatrix}\\&=\begin{pmatrix}F(x_1)\\F(x_2)\\\vdots\\F(x_m)\end{pmatrix}\end{aligned}
$$

<a id="b44"></a>

is the <em>m</em>-vector of “predicted values” for <em>y</em>. Thus,

<a id="b45"></a>

<em>η</em> = <em>Ac</em> − <em>y</em>

<a id="b46"></a>

is the <em>m</em>-vector of <strong><em>approximation errors</em></strong>.

<a id="b47"></a>

To minimize approximation errors, let’s minimize the norm of the error vector <em>η</em>, which gives a <strong><em>least-squares solution</em></strong>, since

<a id="b48"></a>

$$
\lVert\eta\rVert=\left(\sum_{i=1}^m\eta_i^2\right)^{1/2}.
$$

<a id="b49"></a>

Because

<a id="b50"></a>

$$
\lVert\eta\rVert^2=\lVert Ac-y\rVert^2=\sum_{i=1}^m\left(\sum_{j=1}^n a_{ij}c_j-y_i\right)^2,
$$

<a id="b51"></a>

to minimize ∥<em>η</em>∥, differentiate ∥<em>η</em>∥<sup>2</sup> with respect to each <em>c</em><sub><em>k</em></sub> and then set the result to 0:

<a id="b52"></a>

$$
\frac{d\,\lVert\eta\rVert^2}{dc_k}=\sum_{i=1}^m2\left(\sum_{j=1}^n a_{ij}c_j-y_i\right)a_{ik}=0.\tag{28.20}
$$

<a id="b53"></a>

The <em>n</em> equations (28.20) for <em>k</em> = 1, 2, … , <em>n</em> are equivalent to the single matrix equation

<a id="b54"></a>

(<em>Ac</em> − <em>y</em>)<sup>T</sup> <em>A</em> = 0

<a id="b55"></a>

or, equivalently (using [Exercise D.1-2](clrs-d-1.md#b65) on page 1219), to

<a id="b56"></a>

<em>A</em><sup>T</sup>(<em>Ac</em> − <em>y</em>) = 0,

<a id="b57"></a>

which implies

<a id="b58"></a>

A<sup>T</sup>Ac = A<sup>T</sup>y.  (28.21)

<a id="b59"></a>

In statistics, equation (28.21) is called the <strong><em>normal equation</em></strong>. The matrix <em>A</em><sup>T</sup><em>A</em> is symmetric by [Exercise D.1-2](clrs-d-1.md#b65), and if <em>A</em> has full column rank, then by [Theorem D.6](clrs-d-2.md#b37) on page 1222, <em>A</em><sup>T</sup><em>A</em> is positive-definite as well. Hence, (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup> exists, and the solution to equation (28.21) is

<a id="b60"></a>

c = ((A<sup>T</sup>A)<sup>−1</sup>A<sup>T</sup>) y<br>= A<sup>+</sup>y,  (28.22)

<a id="b61"></a>

where the matrix <em>A</em><sup>+</sup> = ((<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>) is the <strong><em>pseudoinverse</em></strong> of the matrix <em>A</em>. The pseudoinverse naturally generalizes the notion of a matrix inverse to the case in which <em>A</em> is not square. (Compare equation (28.22) as the approximate solution to <em>Ac</em> = <em>y</em> with the solution <em>A</em><sup>−1</sup><em>b</em> as the exact solution to <em>Ax</em> = <em>b</em>.)

<a id="b62"></a>

As an example of producing a least-squares fit, suppose that you have five data points

<a id="b63"></a>

(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>) = (−1, 2),<br>(<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>) = (1, 1),<br>(<em>x</em><sub>3</sub>, <em>y</em><sub>3</sub>) = (2, 1),<br>(<em>x</em><sub>4</sub>, <em>y</em><sub>4</sub>) = (3, 0),<br>(<em>x</em><sub>5</sub>, <em>y</em><sub>5</sub>) = (5, 3),

<a id="b64"></a>

shown as orange dots in [Figure 28.3](clrs-28-3.md#b69), and you want to fit these points with a quadratic polynomial

<a id="b65"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup>.

<a id="b66"></a>

Start with the matrix of basis-function values

<a id="b67"></a>

$$
A=\begin{pmatrix}1&x_1&x_1^2\\1&x_2&x_2^2\\1&x_3&x_3^2\\1&x_4&x_4^2\\1&x_5&x_5^2\end{pmatrix}=\begin{pmatrix}1&-1&1\\1&1&1\\1&2&4\\1&3&9\\1&5&25\end{pmatrix},
$$

<a id="b68"></a>

whose pseudoinverse is

<a id="b69"></a>

![Figure 28.3 The least-squares fit of a quadratic polynomial to the set of five data poi…](../../assets/clrs/i15966.jpg)

<a id="b70"></a>

<strong>[Figure 28.3](clrs-28-3.md#b69)</strong> The least-squares fit of a quadratic polynomial to the set of five data points {(−1, 2), (1, 1), (2, 1), (3, 0), (5, 3)}. The orange dots are the data points, and the blue dots are their estimated values predicted by the polynomial <em>F</em>(<em>x</em>) = 1.2 − 0.757<em>x</em> + 0.214<em>x</em><sup>2</sup>, the quadratic polynomial that minimizes the sum of the squared errors, plotted in blue. Each orange line shows the error for one data point.

<a id="b71"></a>

$$
A^+=\begin{pmatrix}0.500&0.300&0.200&0.100&-0.100\\-0.388&0.093&0.190&0.193&-0.088\\0.060&-0.036&-0.048&-0.036&0.060\end{pmatrix}.
$$

<a id="b72"></a>

Multiplying <em>y</em> by <em>A</em><sup>+</sup> gives the coefficient vector

<a id="b73"></a>

$$
c=\begin{pmatrix}1.200\\-0.757\\0.214\end{pmatrix},
$$

<a id="b74"></a>

which corresponds to the quadratic polynomial

<a id="b75"></a>

<em>F</em>(<em>x</em>) = 1.200 − 0.757<em>x</em> + 0.214<em>x</em><sup>2</sup>

<a id="b76"></a>

as the closest-fitting quadratic to the given data, in a least-squares sense.

<a id="b77"></a>

As a practical matter, you would typically solve the normal equation (28.21) by multiplying <em>y</em> by <em>A</em><sup>T</sup> and then finding an LU decomposition of <em>A</em><sup>T</sup><em>A</em>. If <em>A</em> has full rank, the matrix <em>A</em><sup>T</sup><em>A</em> is guaranteed to be nonsingular, because it is symmetric and positive-definite. (See [Exercise D.1-2](clrs-d-1.md#b65) and [Theorem D.6](clrs-d-2.md#b37).)

<a id="b78"></a>

![Figure 28.4 A least-squares fit of a curve of the form](../../assets/clrs/i15971.jpg)

<a id="b79"></a>

<strong>[Figure 28.4](clrs-28-3.md#b78)</strong> A least-squares fit of a curve of the form <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup> + <em>c</em><sub>4</sub> sin(2<em>πx</em>) + <em>c</em><sub>5</sub> cos(2<em>πx</em>) for the carbon-dioxide concentrations measured in Mauna Loa, Hawaii from 1990[<sup>1</sup>](../../original/0.pdf#page=1097) to 2019, where <em>x</em> is the number of years elapsed since 1990. This curve is the famous “Keeling curve,” illustrating curve-fitting to nonpolynomial formulas. The sine and cosine terms allow modeling of seasonal variations in CO<sub>2</sub> concentrations. The red curve shows the measured CO<sub>2</sub> concentrations. The best fit, shown in black, has the form 352.83 + 1.39<em>x</em> + 0.02<em>x</em><sup>2</sup> + 2.83 sin(2<em>πx</em>) − 0.94 cos(2<em>πx</em>).

<a id="b80"></a>

We close this section with an example in [Figure 28.4](clrs-28-3.md#b78), illustrating that a curve can also fit a nonpolynomial function. The curve confirms one aspect of climate change: that carbon dioxide (CO<sub>2</sub>) concentrations have steadily increased over a period of 29 years. Linear and quadratic terms model the annual increase, and sine and cosine terms model seasonal variations.

<a id="b81"></a>

### Exercises

<a id="b82"></a>

<strong>28.3-1</strong> Prove that every diagonal element of a symmetric positive-definite matrix is positive.

<a id="b83"></a>

<strong>28.3-2</strong> Let $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ be a 2 × 2 symmetric positive-definite matrix. Prove that its determinant <em>ac</em> − <em>b</em><sup>2</sup> is positive by “completing the square” in a manner similar to that used in the proof of [Lemma 28.5](clrs-28-3.md#b17).

<a id="b84"></a>

<strong>28.3-3</strong> Prove that the maximum element in a symmetric positive-definite matrix lies on the diagonal.

<a id="b85"></a>

<strong>28.3-4</strong> Prove that the determinant of each leading submatrix of a symmetric positive-definite matrix is positive.

<a id="b86"></a>

<strong>28.3-5</strong> Let <em>A</em><sub><em>k</em></sub> denote the <em>k</em>th leading submatrix of a symmetric positive-definite matrix <em>A</em>. Prove that det(<em>A</em><sub><em>k</em></sub>)/det(<em>A</em><sub><em>k</em>−1</sub>) is the <em>k</em>th pivot during LU decomposition, where, by convention, det(<em>A</em><sub>0</sub>) = 1.

<a id="b87"></a>

<strong>28.3-6</strong> Find the function of the form

<a id="b88"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> lg <em>x</em> + <em>c</em><sub>3</sub><em>e</em><sup><em>x</em></sup>

<a id="b89"></a>

that is the best least-squares fit to the data points

<a id="b90"></a>

(1, 1), (2, 1), (3, 3), (4, 8).

<a id="b91"></a>

<strong>28.3-7</strong> Show that the pseudoinverse <em>A</em><sup>+</sup> satisfies the following four equations:

<a id="b92"></a>

<em>AA</em><sup>+</sup><em>A</em> = <em>A</em>,<br><em>A</em><sup>+</sup><em>AA</em><sup>+</sup> = <em>A</em><sup>+</sup>,<br>(<em>AA</em><sup>+</sup>)<sup>T</sup> = <em>AA</em><sup>+</sup>,<br>(<em>A</em><sup>+</sup><em>A</em>)<sup>T</sup> = <em>A</em><sup>+</sup><em>A</em>.
