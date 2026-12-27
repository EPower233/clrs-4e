# D.2 Basic matrix properties

原版第 1563–1568 页 · [中文](../zh/clrs-d-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · D.2 矩阵的基本性质](../../references/clrs.pdf#page=726)

<a id="b0"></a>

We now define some basic properties pertaining to matrices: inverses, linear dependence and independence, rank, and determinants. We also define the class of positive-definite matrices.

<a id="b1"></a>

### Matrix inverses, ranks, and determinants

<a id="b2"></a>

The <strong><em>inverse</em></strong> of an <em>n</em> × <em>n</em> matrix <em>A</em> is the <em>n</em> × <em>n</em> matrix, denoted <em>A</em><sup>−1</sup> (if it exists), such that <em>AA</em><sup>−1</sup> = <em>I</em><sub><em>n</em></sub> = <em>A</em><sup>−1</sup><em>A</em>. For example,

<a id="b3"></a>

$$
\begin{pmatrix}1&1\\1&0\end{pmatrix}^{-1}=\begin{pmatrix}0&1\\1&-1\end{pmatrix}.
$$

<a id="b4"></a>

Many nonzero <em>n</em> × <em>n</em> matrices do not have inverses. A matrix without an inverse is called <strong><em>noninvertible</em></strong>, or <strong><em>singular</em></strong>. An example of a nonzero singular matrix is

<a id="b5"></a>

$$
\begin{pmatrix}1&0\\1&0\end{pmatrix}.
$$

<a id="b6"></a>

If a matrix has an inverse, it is called <strong><em>invertible</em></strong>, or <strong><em>nonsingular</em></strong>. Matrix inverses, when they exist, are unique. (See [Exercise D.2-1](clrs-d-2.md#b44).) If <em>A</em> and <em>B</em> are nonsingular <em>n</em> × <em>n</em> matrices, then

<a id="b7"></a>

(<em>BA</em>)<sup>−1</sup> = <em>A</em><sup>−1</sup><em>B</em><sup>−1</sup>.

<a id="b8"></a>

The inverse operation commutes with the transpose operation:

<a id="b9"></a>

(<em>A</em><sup>−1</sup>)<sup>T</sup> = (<em>A</em><sup>T</sup>)<sup>−1</sup>.

<a id="b10"></a>

The vectors <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> are <strong><em>linearly dependent</em></strong> if there exist coefficients <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>, … , <em>c</em><sub><em>n</em></sub>, not all of which are 0, such that <em>c</em><sub>1</sub><em>x</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em><sub>2</sub> + ⋯ + <em>c</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub> = 0. The row vectors <em>x</em><sub>1</sub> = ( 1 2 3 ), <em>x</em><sub>2</sub> = ( 2 6 4 ), and <em>x</em><sub>3</sub> = (4 11 9 ) are linearly dependent, for example, since 2<em>x</em><sub>1</sub>+3<em>x</em><sub>2</sub>−2<em>x</em><sub>3</sub> = 0. If vectors are not linearly dependent, they are <strong><em>linearly independent</em></strong>. For example, the columns of an identity matrix are linearly independent.

<a id="b11"></a>

The <strong><em>column rank</em></strong> of a nonzero <em>m</em> × <em>n</em> matrix <em>A</em> is the size of the largest set of linearly independent columns of <em>A</em>. Similarly, the <strong><em>row rank</em></strong> of <em>A</em> is the size of the largest set of linearly independent rows of <em>A</em>. A fundamental property of any matrix <em>A</em> is that its row rank always equals its column rank, so that we can simply refer to the <strong><em>rank</em></strong> of <em>A</em>. The rank of an <em>m</em> × <em>n</em> matrix is an integer between 0 and min {<em>m</em>, <em>n</em>}, inclusive. (The rank of a zero matrix is 0, and the rank of an <em>n</em> × <em>n</em> identity matrix is <em>n</em>.) An alternate, but equivalent and often more useful, definition is that the rank of a nonzero <em>m</em>×<em>n</em> matrix <em>A</em> is the smallest number <em>r</em> such that there exist matrices <em>B</em> and <em>C</em> of respective sizes <em>m</em> × <em>r</em> and <em>r</em> × <em>n</em> such that <em>A</em> = <em>BC</em>. A square <em>n</em> × <em>n</em> matrix has <strong><em>full rank</em></strong> if its rank is <em>n</em>. An <em>m</em> × <em>n</em> matrix has <strong><em>full column rank</em></strong> if its rank is <em>n</em>. The following theorem gives a fundamental property of ranks.

<a id="b12"></a>

> <strong><em>Theorem D.1</em></strong>

<a id="b13"></a>

A square matrix has full rank if and only if it is nonsingular. ▪

<a id="b14"></a>

A <strong><em>null vector</em></strong> for a matrix <em>A</em> is a nonzero vector <em>x</em> such that <em>Ax</em> = 0. The following theorem (whose proof is left as [Exercise D.2-7](clrs-d-2.md#b50)) and its corollary relate the notions of column rank and singularity to null vectors.

<a id="b15"></a>

> <strong><em>Theorem D.2</em></strong>

<a id="b16"></a>

A matrix has full column rank if and only if it does not have a null vector. ▪

<a id="b17"></a>

> <strong><em>Corollary D.3</em></strong>

<a id="b18"></a>

A square matrix is singular if and only if it has a null vector. ▪

<a id="b19"></a>

The <em>ij</em>th <strong><em>minor</em></strong> of an <em>n</em>×<em>n</em> matrix <em>A</em>, for <em>n</em> &gt; 1, is the (<em>n</em>−1)×(<em>n</em>−1) matrix <em>A</em><sub>\[<em>ij</em>\]</sub> obtained by deleting the <em>i</em>th row and <em>j</em>th column of <em>A</em>. The <strong><em>determinant</em></strong> of an <em>n</em>×<em>n</em> matrix <em>A</em> is defined recursively in terms of its minors by

<a id="b20"></a>

$$
\det(A)=\begin{cases}a_{11}&\text{if }n=1,\\\displaystyle\sum_{j=1}^n(-1)^{1+j}a_{1j}\det(A_{[1j]})&\text{if }n>1.\end{cases}
$$

<a id="b21"></a>

The term (−1)<sup><em>i</em>+<em>j</em></sup> det(<em>A</em><sub>\[<em>ij</em>\]</sub>) is known as the <strong><em>cofactor</em></strong> of the element <em>a</em><sub><em>ij</em></sub>.

<a id="b22"></a>

The following theorems, whose proofs are omitted, express fundamental properties of the determinant.

<a id="b23"></a>

> <strong><em>Theorem D.4 (Determinant properties)</em></strong>

<a id="b24"></a>

The determinant of a square matrix <em>A</em> has the following properties:

<a id="b25"></a>

- If any row or any column of <em>A</em> is zero, then det(<em>A</em>) = 0.

<a id="b26"></a>

- The determinant of <em>A</em> is multiplied by <em>λ</em> if the entries of any one row (or any one column) of <em>A</em> are all multiplied by <em>λ</em>.

<a id="b27"></a>

- The determinant of <em>A</em> is unchanged if the entries in one row (respectively, column) are added to those in another row (respectively, column).

<a id="b28"></a>

- The determinant of <em>A</em> equals the determinant of <em>A</em><sup>T</sup>.

<a id="b29"></a>

- The determinant of <em>A</em> is multiplied by −1 if any two rows (or any two columns) are exchanged.

<a id="b30"></a>

Also, for any square matrices <em>A</em> and <em>B</em>, we have det(<em>AB</em>) = det(<em>A</em>) det(<em>B</em>). ▪

<a id="b31"></a>

> <strong><em>Theorem D.5</em></strong>

<a id="b32"></a>

An <em>n</em> × <em>n</em> matrix <em>A</em> is singular if and only if det(<em>A</em>) = 0. ▪

<a id="b33"></a>

### Positive-definite matrices

<a id="b34"></a>

Positive-definite matrices play an important role in many applications. An <em>n</em> × <em>n</em> matrix <em>A</em> is <strong><em>positive-definite</em></strong> if <em>x</em><sup>T</sup><em>Ax</em> &gt; 0 for all <em>n</em>-vectors <em>x</em> ≠ 0. For example, the identity matrix is positive-definite, since if <em>x</em> = ( <em>x</em><sub>1</sub> <em>x</em><sub>2</sub> ⋯ <em>x</em><sub><em>n</em></sub>)<sup>T</sup> is a nonzero vector, then

<a id="b35"></a>

$$
\begin{aligned}x^{\mathrm T}I_n x&=x^{\mathrm T}x\\&=\sum_{i=1}^n x_i^2\\&>0.\end{aligned}
$$

<a id="b36"></a>

Matrices that arise in applications are often positive-definite due to the following theorem.

<a id="b37"></a>

> <strong><em>Theorem D.6</em></strong>

<a id="b38"></a>

For any matrix <em>A</em> with full column rank, the matrix <em>A</em><sup>T</sup><em>A</em> is positive-definite.

<a id="b39"></a>

<strong><em>Proof</em></strong> We must show that <em>x</em><sup>T</sup>(<em>A</em><sup>T</sup><em>A</em>)<em>x</em> &gt; 0 for any nonzero vector <em>x</em>. For any vector <em>x</em>,

<a id="b40"></a>

<em>x</em><sup>T</sup>(<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = (<em>Ax</em>)<sup>T</sup>(<em>Ax</em>) (by [Exercise D.1-2](clrs-d-1.md#b65))<br>= ∥<em>Ax</em>∥<sup>2</sup>.

<a id="b41"></a>

The value ∥<em>Ax</em>∥<sup>2</sup> is just the sum of the squares of the elements of the vector <em>Ax</em>. Therefore, ∥<em>Ax</em>∥<sup>2</sup> ≥ 0. We’ll show by contradiction that ∥<em>Ax</em>∥<sup>2</sup> &gt; 0. Suppose that ∥<em>Ax</em>∥<sup>2</sup> = 0. Then, every element of <em>Ax</em> is 0, which is to say <em>Ax</em> = 0. Since <em>A</em> has full column rank, [Theorem D.2](clrs-d-2.md#b15) says that <em>x</em> = 0, which contradicts the requirement that <em>x</em> is nonzero. Hence, <em>A</em><sup>T</sup><em>A</em> is positive-definite. ▪

<a id="b42"></a>

[Section 28.3](clrs-28-3.md) explores other properties of positive-definite matrices. [Section 33.3](clrs-33-3.md) uses a similar condition, known as positive-semidefinite. An <em>n</em> × <em>n</em> matrix <em>A</em> is <strong><em>positive-semidefinite</em></strong> if <em>x</em><sup>T</sup><em>Ax</em> ≥ 0 for all <em>n</em>-vectors <em>x</em> ≠ 0.

<a id="b43"></a>

### Exercises

<a id="b44"></a>

<strong>D.2-1</strong> Prove that matrix inverses are unique, that is, if <em>B</em> and <em>C</em> are inverses of <em>A</em>, then <em>B</em> = <em>C</em>.

<a id="b45"></a>

<strong>D.2-2</strong> Prove that the determinant of a lower-triangular or upper-triangular matrix is equal to the product of its diagonal elements. Prove that the inverse of a lower-triangular matrix, if it exists, is lower-triangular.

<a id="b46"></a>

<strong>D.2-3</strong> Prove that if <em>P</em> is a permutation matrix, then <em>P</em> is invertible, its inverse is <em>P</em><sup>T</sup>, and <em>P</em><sup>T</sup> is a permutation matrix.

<a id="b47"></a>

<strong>D.2-4</strong> Let <em>A</em> and <em>B</em> be <em>n</em> × <em>n</em> matrices such that <em>AB</em> = <em>I</em>. Prove that if <em>A</em>′ is obtained from <em>A</em> by adding row <em>j</em> into row <em>i</em>, where <em>i</em> ≠ <em>j</em>, then subtracting column <em>i</em> from column <em>j</em> of <em>B</em> yields the inverse <em>B</em>′ of <em>A</em>′.

<a id="b48"></a>

<strong>D.2-5</strong> Let <em>A</em> be a nonsingular <em>n</em> × <em>n</em> matrix with complex entries. Show that every entry of <em>A</em><sup>−1</sup> is real if and only if every entry of <em>A</em> is real.

<a id="b49"></a>

<strong>D.2-6</strong> Show that if <em>A</em> is a nonsingular, symmetric, <em>n</em> × <em>n</em> matrix, then <em>A</em><sup>−1</sup> is symmetric. Show that if <em>B</em> is an arbitrary <em>m</em> × <em>n</em> matrix, then the <em>m</em> × <em>m</em> matrix given by the product <em>BAB</em><sup>T</sup> is symmetric.

<a id="b50"></a>

<strong>D.2-7</strong> Prove [Theorem D.2](clrs-d-2.md#b15). That is, show that a matrix <em>A</em> has full column rank if and only if <em>Ax</em> = 0 implies <em>x</em> = 0. (<em>Hint:</em> Express the linear dependence of one column on the others as a matrix-vector equation.)

<a id="b51"></a>

<strong>D.2-8</strong> Prove that for any two compatible matrices <em>A</em> and <em>B</em>,

<a id="b52"></a>

rank(<em>AB</em>) ≤ min {rank(<em>A</em>), rank(<em>B</em>)},

<a id="b53"></a>

where equality holds if either <em>A</em> or <em>B</em> is a nonsingular square matrix. (<em>Hint:</em> Use the alternate definition of the rank of a matrix.)
