# Problems

Source pages 1568–1572 · [中文](../zh/clrs-d-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>D-1 Vandermonde matrix</em></strong>

<a id="b1"></a>

Given numbers <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub>, prove that the determinant of the

<a id="b2"></a>

### <em>Vandermonde matrix</em>

<a id="b3"></a>

$$
V(x_0,x_1,\ldots,x_{n-1})=\begin{pmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{pmatrix}
$$

<a id="b4"></a>

is

<a id="b5"></a>

$$
\det(V(x_0,x_1,\ldots,x_{n-1}))=\prod_{0\le j<k\le n-1}(x_k-x_j).
$$

<a id="b6"></a>

(<em>Hint:</em> Multiply column <em>i</em> by −<em>x</em><sub>0</sub> and add it to column <em>i</em> + 1 for <em>i</em> = <em>n</em> − 1, <em>n</em> − 2, … , 1, and then use induction.)

<a id="b7"></a>

<strong><em>D-2 Permutations defined by matrix-vector multiplication over GF</em>.</strong><strong>(<em>2</em>)</strong>

<a id="b8"></a>

One class of permutations of the integers in the set <em>S</em><sub><em>n</em></sub> = {0, 1, 2, … , 2<sup><em>n</em></sup> − 1} is defined by matrix multiplication over <em>GF</em>(2), the Galois field of two elements. For each integer <em>x</em> ∈ <em>S</em><sub><em>n</em></sub>, we view its binary representation as an <em>n</em>-bit vector

<a id="b9"></a>

$$
\begin{pmatrix}x_0\\x_1\\x_2\\\vdots\\x_{n-1}\end{pmatrix},
$$

<a id="b10"></a>

where x = ∑<sub>i=0</sub><sup>n−1</sup> x<sub>i</sub>2<sup>i</sup>. If <em>A</em> is an <em>n</em> × <em>n</em> matrix in which each entry is either 0 or 1, then we can define a permutation mapping each value <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> to the number whose binary representation is the matrix-vector product <em>Ax</em>. All this arithmetic is performed over <strong><em>GF</em></strong><strong>(2)</strong>: all values are either 0 or 1, and with one exception, the usual rules of addition and multiplication apply. The exception is that 1 + 1 = 0. You can think of arithmetic over <em>GF</em>(2) as being just like regular integer arithmetic, except that you use only the least-significant bit.

<a id="b11"></a>

As an example, for <em>S</em><sub>2</sub> = {0, 1, 2, 3}, the matrix

<a id="b12"></a>

$$
A=\begin{pmatrix}1&0\\1&1\end{pmatrix}
$$

<a id="b13"></a>

defines the following permutation <em>π</em><sub><em>A</em></sub>: <em>π</em><sub><em>A</em></sub>(0) = 0, <em>π</em><sub><em>A</em></sub>(1) = 3, <em>π</em><sub><em>A</em></sub>(2) = 2, <em>π</em><sub><em>A</em></sub>(3) = 1. To see why <em>π</em><sub><em>A</em></sub>(3) = 1, observe that, working in <em>GF</em>(2),

<a id="b14"></a>

$$
\begin{aligned}\pi_A(3)&=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}\\&=\begin{pmatrix}1\cdot1+0\cdot1\\1\cdot1+1\cdot1\end{pmatrix}\\&=\begin{pmatrix}1\\0\end{pmatrix},\end{aligned}
$$

<a id="b15"></a>

which is the binary representation of 1.

<a id="b16"></a>

For the remainder of this problem, we’ll work over <em>GF</em>(2), and all matrix and vector entries will be 0 or 1. Define the <strong><em>rank</em></strong> of a 0-1 matrix (a matrix for which each entry is either 0 or 1) over <em>GF</em>(2) the same as for a regular matrix, but with all arithmetic that determines linear independence performed over <em>GF</em>(2). We define the <strong><em>range</em></strong> of an <em>n</em> × <em>n</em> 0-1 matrix <em>A</em> by

<a id="b17"></a>

<em>R</em>(<em>A</em>) = {<em>y</em> : <em>y</em> = <em>Ax</em> for some <em>x</em> ∈ <em>S</em><sub><em>n</em></sub>},

<a id="b18"></a>

so that <em>R</em>(<em>A</em>) is the set of numbers in <em>S</em><sub><em>n</em></sub> that are produced by multiplying each value <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> by <em>A</em>.

<a id="b19"></a>

<strong><em>a.</em></strong> If <em>r</em> is the rank of matrix <em>A</em>, prove that |<em>R</em>(<em>A</em>)| = 2<sup><em>r</em></sup>. Conclude that <em>A</em> defines a permutation on <em>S</em><sub><em>n</em></sub> only if <em>A</em> has full rank.

<a id="b20"></a>

For a given <em>n</em> × <em>n</em> matrix <em>A</em> and a given value <em>y</em> ∈ <em>R</em>(<em>A</em>), we define the <strong><em>preimage</em></strong> of <em>y</em> by

<a id="b21"></a>

<em>P</em> (<em>A</em>, <em>y</em>) = {<em>x</em> : <em>Ax</em> = <em>y</em>},

<a id="b22"></a>

so that <em>P</em>(<em>A</em>, <em>y</em>) is the set of values in <em>S</em><sub><em>n</em></sub> that map to <em>y</em> when multiplied by <em>A</em>.

<a id="b23"></a>

<strong><em>b.</em></strong> If <em>r</em> is the rank of <em>n</em> × <em>n</em> matrix <em>A</em> and <em>y</em> ∈ <em>R</em>(<em>A</em>), prove that |<em>P</em>(<em>A</em>, <em>y</em>)| = 2<sup><em>n</em>−<em>r</em></sup>.

<a id="b24"></a>

Let 0 ≤ <em>m</em> ≤ <em>n</em>, and suppose that we partition the set <em>S</em><sub><em>n</em></sub> into blocks of consecutive numbers, where the <em>i</em>th block consists of the 2<sup><em>m</em></sup> numbers <em>i</em>2<sup><em>m</em></sup>, <em>i</em>2<sup><em>m</em></sup> + 1, <em>i</em>2<sup><em>m</em></sup> +2, … , (<em>i</em> +1)2<sup><em>m</em></sup> −1. For any subset <em>S</em> ⊆ <em>S</em><sub><em>n</em></sub>, define <em>B</em>(<em>S</em>, <em>m</em>) to be the set of size-2<sup><em>m</em></sup> blocks of <em>S</em><sub><em>n</em></sub> containing some element of <em>S</em>. As an example, when <em>n</em> = 3, <em>m</em> = 1, and <em>S</em> = {1, 4, 5}, then <em>B</em>(<em>S</em>, <em>m</em>) consists of blocks 0 (since 1 is in the 0th block) and 2 (since both 4 and 5 belong to block 2).

<a id="b25"></a>

<strong><em>c.</em></strong> Let <em>r</em> be the rank of the lower left (<em>n</em> − <em>m</em>) × <em>m</em> submatrix of <em>A</em>, that is, the matrix formed by taking the intersection of the bottom <em>n</em> − <em>m</em> rows and the leftmost <em>m</em> columns of <em>A</em>. Let <em>S</em> be any size-2<sup><em>m</em></sup> block of <em>S</em><sub><em>n</em></sub>, and let <em>S</em>′ = {<em>y</em> : <em>y</em> = <em>Ax</em> for some <em>x</em> ∈ <em>S</em>}. Prove that |<em>B</em>(<em>S</em>′, <em>m</em>)| = 2<sup><em>r</em></sup> and that for each block in <em>B</em>(<em>S</em>′, <em>m</em>), exactly 2<sup><em>m</em>−<em>r</em></sup> numbers in <em>S</em> map to that block.

<a id="b26"></a>

Because multiplying the zero vector by any matrix yields a zero vector, the set of permutations of <em>S</em><sub><em>n</em></sub> defined by multiplying by <em>n</em> × <em>n</em> 0-1 matrices with full rank over <em>GF</em>(2) cannot include all permutations of <em>S</em><sub><em>n</em></sub>. Let’s extend the class of permutations defined by matrix-vector multiplication to include an additive term, so that <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> maps to <em>Ax</em> + <em>c</em>, where <em>c</em> is an <em>n</em>-bit vector and addition is performed over <em>GF</em>(2). For example, when

<a id="b27"></a>

$$
A=\begin{pmatrix}1&0\\1&1\end{pmatrix}
$$

<a id="b28"></a>

and

<a id="b29"></a>

$$
c=\begin{pmatrix}0\\1\end{pmatrix},
$$

<a id="b30"></a>

we get the following permutation <em>π</em><sub><em>A,c</em></sub>: <em>π</em><sub><em>A,c</em></sub>(0) = 2, <em>π</em><sub><em>A,c</em></sub>(1) = 1, <em>π</em><sub><em>A,c</em></sub>(2) = 0, <em>π</em><sub><em>A,c</em></sub>(3) = 3. We call any permutation that maps <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> to <em>Ax</em> + <em>c</em>, for some <em>n</em> × <em>n</em> 0-1 matrix <em>A</em> with full rank and some <em>n</em>-bit vector <em>c</em>, a <strong><em>linear permutation</em></strong>.

<a id="b31"></a>

<strong><em>d.</em></strong> Use a counting argument to show that the number of linear permutations of <em>S</em><sub><em>n</em></sub> is much less than the number of permutations of <em>S</em><sub><em>n</em></sub>.

<a id="b32"></a>

<strong><em>e.</em></strong> Give an example of a value of <em>n</em> and a permutation of <em>S</em><sub><em>n</em></sub> that cannot be achieved by any linear permutation. (<em>Hint:</em> For a given permutation, think about how multiplying a matrix by a unit vector relates to the columns of the matrix.)
