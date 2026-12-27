# D.1 Matrices and matrix operations

原版第 1557–1563 页 · [中文](../zh/clrs-d-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · D.1 矩阵与矩阵运算](../../references/clrs.pdf#page=723)

<a id="b0"></a>

This section reviews some basic concepts of matrix theory and some fundamental properties of matrices.

<a id="b1"></a>

### Matrices and vectors

<a id="b2"></a>

A <strong><em>matrix</em></strong> is a rectangular array of numbers. For example,

<a id="b3"></a>

$$
\begin{aligned}A&=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{pmatrix}\\&=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\end{aligned}\tag{D.1}
$$

<a id="b4"></a>

is a 2 × 3 matrix <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), where for <em>i</em> = 1, 2 and <em>j</em> = 1, 2, 3, the element of the matrix in row <em>i</em> and column <em>j</em> is denoted by <em>a</em><sub><em>ij</em></sub>. By convention, uppercase letters denote matrices and corresponding subscripted lowercase letters denote their elements. We denote the set of all <em>m</em> × <em>n</em> matrices with real-valued entries by ℝ<sup><em>m</em>×<em>n</em></sup> and, in general, the set of <em>m</em> × <em>n</em> matrices with entries drawn from a set <em>S</em> by <em>S</em><sup><em>m</em>×<em>n</em></sup>.

<a id="b5"></a>

The <strong><em>transpose</em></strong> of a matrix <em>A</em> is the matrix <em>A</em><sup>T</sup> obtained by exchanging the rows and columns of <em>A</em>. For the matrix <em>A</em> of equation (D.1),

<a id="b6"></a>

$$
A^{\mathrm T}=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}.
$$

<a id="b7"></a>

A <strong><em>vector</em></strong> is a one-dimensional array of numbers. For example,

<a id="b8"></a>

$$
x=\begin{pmatrix}2\\3\\5\end{pmatrix}
$$

<a id="b9"></a>

is a vector of size 3. We sometimes call a vector of length <em>n</em> an <strong><em>n-vector</em></strong>. By convention, lowercase letters denote vectors, and the <em>i</em>th element of a size-<em>n</em> vector <em>x</em> is denoted by <em>x</em><sub><em>i</em></sub>, for <em>i</em> = 1, 2, … , <em>n</em>. We take the standard form of a vector to be as a <strong><em>column vector</em></strong> equivalent to an <em>n</em> × 1 matrix, whereas the corresponding <strong><em>row vector</em></strong> is obtained by taking the transpose:

<a id="b10"></a>

<em>x</em><sup>T</sup> = ( 2 3 5 ).

<a id="b11"></a>

The <strong><em>unit vector</em></strong> <em>e</em><sub><em>i</em></sub> is the vector whose <em>i</em>th element is 1 and all of whose other elements are 0. Usually, the context makes the size of a unit vector clear.

<a id="b12"></a>

A <strong><em>zero matrix</em></strong> is a matrix all of whose entries are 0. Such a matrix is often denoted 0, since the ambiguity between the number 0 and a matrix of 0s can usually be resolved from context. If a matrix of 0s is intended, then the size of the matrix also needs to be derived from the context.

<a id="b13"></a>

### Square matrices

<a id="b14"></a>

<strong><em>Square</em></strong> <em>n</em> × <em>n</em> matrices arise frequently. Several special cases of square matrices are of particular interest:

<a id="b15"></a>

1\. A <strong><em>diagonal matrix</em></strong> has <em>a</em><sub><em>ij</em></sub> = 0 whenever <em>i</em> ≠ <em>j</em>. Because all of the off-diagonal elements are 0, a succinct way to specify the matrix lists only the elements along the diagonal:

<a id="b16"></a>

$$
\operatorname{diag}(a_{11},a_{22},\ldots,a_{nn})=\begin{pmatrix}a_{11}&0&\ldots&0\\0&a_{22}&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&a_{nn}\end{pmatrix}.
$$

<a id="b17"></a>

2\. The <em>n</em> × <em>n</em> <strong><em>identity matrix</em></strong> <em>I</em><sub><em>n</em></sub> is a diagonal matrix with 1s along the diagonal:

<a id="b18"></a>

$$
\begin{aligned}I_n&=\operatorname{diag}(1,1,\ldots,1)\\&=\begin{pmatrix}1&0&\ldots&0\\0&1&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&1\end{pmatrix}.\end{aligned}
$$

<a id="b19"></a>

When <em>I</em> appears without a subscript, its size derives from the context. The <em>i</em>th column of an identity matrix is the unit vector <em>e</em><sub><em>i</em></sub>.

<a id="b20"></a>

3\. A <strong><em>tridiagonal matrix</em></strong> <em>T</em> is one for which <em>t</em><sub><em>ij</em></sub> = 0 if |<em>i</em> − <em>j</em> | &gt; 1. Nonzero entries appear only on the main diagonal, immediately above the main diagonal (<em>t</em><sub><em>i,i</em>+1</sub> for <em>i</em> = 1, 2, … , <em>n</em> − 1), or immediately below the main diagonal (<em>t</em><sub><em>i</em>+1,<em>i</em></sub> for <em>i</em> = 1, 2, … , <em>n</em> − 1):

<a id="b21"></a>

$$
T=\begin{pmatrix}t_{11}&t_{12}&0&0&\ldots&0&0&0\\t_{21}&t_{22}&t_{23}&0&\ldots&0&0&0\\0&t_{32}&t_{33}&t_{34}&\ldots&0&0&0\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\0&0&0&0&\ldots&t_{n-2,n-2}&t_{n-2,n-1}&0\\0&0&0&0&\ldots&t_{n-1,n-2}&t_{n-1,n-1}&t_{n-1,n}\\0&0&0&0&\ldots&0&t_{n,n-1}&t_{nn}\end{pmatrix}.
$$

<a id="b22"></a>

4\. An <strong><em>upper-triangular matrix</em></strong> <em>U</em> is one for which <em>u</em><sub><em>ij</em></sub> = 0 if <em>i</em> &gt; <em>j</em>. All entries below the diagonal are 0:

<a id="b23"></a>

$$
U=\begin{pmatrix}u_{11}&u_{12}&\ldots&u_{1n}\\0&u_{22}&\ldots&u_{2n}\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&u_{nn}\end{pmatrix}.
$$

<a id="b24"></a>

An upper-triangular matrix is <strong><em>unit upper-triangular</em></strong> if it has all 1s along the diagonal.

<a id="b25"></a>

5\. A <strong><em>lower-triangular matrix</em></strong> <em>L</em> is one for which <em>l</em><sub><em>ij</em></sub> = 0 if <em>i</em> &lt; <em>j</em>. All entries above the diagonal are 0:

<a id="b26"></a>

$$
L=\begin{pmatrix}l_{11}&0&\ldots&0\\l_{21}&l_{22}&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\l_{n1}&l_{n2}&\ldots&l_{nn}\end{pmatrix}.
$$

<a id="b27"></a>

A lower-triangular matrix is <strong><em>unit lower-triangular</em></strong> if it has all 1s along the diagonal.

<a id="b28"></a>

6\. A <strong><em>permutation matrix</em></strong> <em>P</em> has exactly one 1 in each row or column, and 0s elsewhere. An example of a permutation matrix is

<a id="b29"></a>

$$
P=\begin{pmatrix}0&1&0&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&0&0&0&1\\0&0&1&0&0\end{pmatrix}.
$$

<a id="b30"></a>

Such a matrix is called a permutation matrix because multiplying a vector <em>x</em> by a permutation matrix has the effect of permuting (rearranging) the elements of <em>x</em>. [Exercise D.1-4](clrs-d-1.md#b67) explores additional properties of permutation matrices.

<a id="b31"></a>

7\. A <strong><em>symmetric matrix</em></strong> <em>A</em> satisfies the condition <em>A</em> = <em>A</em><sup>T</sup>. For example,

<a id="b32"></a>

$$
\begin{pmatrix}1&2&3\\2&6&4\\3&4&5\end{pmatrix}
$$

<a id="b33"></a>

is a symmetric matrix.

<a id="b34"></a>

### Basic matrix operations

<a id="b35"></a>

The elements of a matrix or vector are <strong><em>scalar numbers</em></strong> from a number system, such as the real numbers, the complex numbers, or integers modulo a prime. The number system defines how to add and multiply scalars. These definitions extend to encompass addition and multiplication of matrices.

<a id="b36"></a>

We define <strong><em>matrix addition</em></strong> as follows. If <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) and <em>B</em> = (<em>b</em><sub><em>ij</em></sub>) are <em>m</em> × <em>n</em> matrices, then their matrix sum <em>C</em> = (<em>c</em><sub><em>ij</em></sub>) = <em>A</em> + <em>B</em> is the <em>m</em> × <em>n</em> matrix defined by

<a id="b37"></a>

<em>c</em><sub><em>ij</em></sub> = <em>a</em><sub><em>ij</em></sub> + <em>b</em><sub><em>ij</em></sub>

<a id="b38"></a>

for <em>i</em> = 1, 2, … , <em>m</em> and <em>j</em> = 1, 2, … , <em>n</em>. That is, matrix addition is performed componentwise. A zero matrix is the identity for matrix addition:

<a id="b39"></a>

<em>A</em> + 0 = <em>A</em> = 0 + <em>A</em>.

<a id="b40"></a>

If is <em>λ</em> a scalar number and <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) is a matrix, then <em>λA</em> = (<em>λa</em><sub><em>ij</em></sub>) is the <strong><em>scalar multiple</em></strong> of <em>A</em> obtained by multiplying each of its elements by <em>λ</em>. As a special case, we define the <strong><em>negative</em></strong> of a matrix <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) to be −1 · <em>A</em> = −<em>A</em>, so that the <em>ij</em>th entry of −<em>A</em> is −<em>a</em><sub><em>ij</em></sub>. Thus,

<a id="b41"></a>

<em>A</em> + (−<em>A</em>) = 0 = (−<em>A</em>) + <em>A</em>.

<a id="b42"></a>

The negative of a matrix defines <strong><em>matrix subtraction</em></strong>: <em>A</em> − <em>B</em> = <em>A</em> + (−<em>B</em>).

<a id="b43"></a>

We define <strong><em>matrix multiplication</em></strong> as follows. Start with two matrices <em>A</em> and <em>B</em> that are <strong><em>compatible</em></strong> in the sense that the number of columns of <em>A</em> equals the number of rows of <em>B</em>. (In general, an expression containing a matrix product <em>AB</em> is always assumed to imply that matrices <em>A</em> and <em>B</em> are compatible.) If <em>A</em> = (<em>a</em><sub><em>ik</em></sub>) is a <em>p</em> × <em>q</em> matrix and <em>B</em> = (<em>b</em><sub><em>kj</em></sub>) is a <em>q</em> × <em>r</em> matrix, then their matrix product <em>C</em> = <em>AB</em> is the <em>p</em> × <em>r</em> matrix <em>C</em> = (<em>c</em><sub><em>ij</em></sub>), where

<a id="b44"></a>

$$
c_{ij}=\sum_{k=1}^q a_{ik}\,b_{kj}\tag{D.2}
$$

<a id="b45"></a>

for <em>i</em> = 1, 2, … , <em>m</em> and <em>j</em> = 1, 2, … , <em>p</em>. The procedure RECTANGULAR-MATRIX-MULTIPLY on page 374 implements matrix multiplication in the straightforward manner based on equation (D.2), assuming that <em>C</em> is initialized to 0, using <em>pqr</em> multiplications and <em>p</em>(<em>q</em> − 1)<em>r</em> additions for a running time of Θ(<em>pqr</em>). If the matrices are <em>n</em>×<em>n</em> square matrices, so that <em>n</em> = <em>p</em> = <em>q</em> = <em>r</em>, the pseudocode reduces to MATRIX-MULTIPLY on page 81, whose running time is Θ(<em>n</em><sup>3</sup>). ([Section 4.2](clrs-4-2.md) describes an asymptotically faster Θ(<em>n</em><sup>lg7</sup>)-time algorithm due to V. Strassen.)

<a id="b46"></a>

Matrices have many (but not all) of the algebraic properties typical of numbers. Identity matrices are identities for matrix multiplication:

<a id="b47"></a>

<em>I</em><sub><em>m</em></sub><em>A</em> = <em>AI</em><sub><em>n</em></sub> = <em>A</em>

<a id="b48"></a>

for any <em>m</em> × <em>n</em> matrix <em>A</em>. Multiplying by a zero matrix gives a zero matrix:

<a id="b49"></a>

<em>A</em> · 0 = 0.

<a id="b50"></a>

Matrix multiplication is associative:

<a id="b51"></a>

<em>A</em>(<em>BC</em>) = (<em>AB</em>)<em>C</em>

<a id="b52"></a>

for compatible matrices <em>A</em>, <em>B</em>, and <em>C</em>. Matrix multiplication distributes over addition:

<a id="b53"></a>

<em>A</em>(<em>B</em> + <em>C</em>) = <em>AB</em> + <em>AC</em>,<br>(<em>B</em> + <em>C</em>)<em>D</em> = <em>BD</em> + <em>CD</em>.

<a id="b54"></a>

For <em>n</em> &gt; 1, multiplication of <em>n</em> × <em>n</em> matrices is not commutative. For example, if $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, then $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ and $BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}$.

<a id="b55"></a>

We define matrix-vector products or vector-vector products as if the vector were the equivalent <em>n</em> × 1 matrix (or a 1 × <em>n</em> matrix, in the case of a row vector). Thus, if <em>A</em> is an <em>m</em> × <em>n</em> matrix and <em>x</em> is an <em>n</em>-vector, then <em>Ax</em> is an <em>m</em>-vector. If <em>x</em> and <em>y</em> are <em>n</em>-vectors, then

<a id="b56"></a>

$$
x^{\mathrm T}y=\sum_{i=1}^n x_i\,y_i
$$

<a id="b57"></a>

is a scalar number (actually a 1 × 1 matrix) called the <strong><em>inner product</em></strong> of <em>x</em> and <em>y</em>. We also use the notation 〈<em>x</em>, <em>y</em>〉 to denote <em>x</em><sup>T</sup><em>y</em>. The inner-product operator is commutative: 〈<em>x</em>, <em>y</em>〉 = 〈<em>y</em>, <em>x</em>〉. The matrix <em>xy</em><sup>T</sup> is an <em>n</em> × <em>n</em> matrix <em>Z</em> called the <strong><em>outer product</em></strong> of <em>x</em> and <em>y</em>, where <em>z</em><sub><em>ij</em></sub> = <em>x</em><sub><em>i</em></sub><em>y</em><sub><em>j</em></sub>. The <strong><em>(euclidean) norm</em></strong> ∥<em>x</em>∥ of an <em>n</em>-vector <em>x</em> is defined by

<a id="b58"></a>

‖x‖ = (x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + ⋯ + x<sub>n</sub><sup>2</sup>)<sup>1/2</sup><br>= (x<sup>T</sup>x)<sup>1/2</sup>.

<a id="b59"></a>

Thus, the norm of <em>x</em> is its length in <em>n</em>-dimensional euclidean space. A useful fact, which follows from the equality

<a id="b60"></a>

<math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mn>1</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><mo>+</mo><mo lspace="0" rspace="0">⋯</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mi>n</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mn>1</mn><mo lspace="0" rspace="0">/</mo><mn>2</mn></mrow></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>a</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo>+</mo><mo lspace="0" rspace="0">⋯</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><msup><mrow><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mn>1</mn><mo lspace="0" rspace="0">/</mo><mn>2</mn></mrow></msup></math>

<a id="b61"></a>

is that for any real number <em>a</em> and <em>n</em>-vector <em>x</em>,

<a id="b62"></a>

‖ax‖ = |a| ‖x‖.  (D.3)

<a id="b63"></a>

### Exercises

<a id="b64"></a>

<strong>D.1-1</strong> Show that if <em>A</em> and <em>B</em> are symmetric <em>n</em> × <em>n</em> matrices, then so are <em>A</em> + <em>B</em> and <em>A</em> − <em>B</em>.

<a id="b65"></a>

<strong>D.1-2</strong> Prove that (<em>AB</em>)<sup>T</sup> = <em>B</em><sup>T</sup><em>A</em><sup>T</sup> and that <em>A</em><sup>T</sup><em>A</em> is always a symmetric matrix.

<a id="b66"></a>

<strong>D.1-3</strong> Prove that the product of two lower-triangular matrices is lower-triangular.

<a id="b67"></a>

<strong>D.1-4</strong> Prove that if <em>P</em> is an <em>n</em> × <em>n</em> permutation matrix and <em>A</em> is an <em>n</em> × <em>n</em> matrix, then the matrix product <em>PA</em> is <em>A</em> with its rows permuted, and the matrix product <em>AP</em> is <em>A</em> with its columns permuted. Prove that the product of two permutation matrices is a permutation matrix.
