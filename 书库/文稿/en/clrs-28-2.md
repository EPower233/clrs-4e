# 28.2 Inverting matrices

原版第 1077–1084 页 · [中文](../zh/clrs-28-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.2 矩阵求逆](../../references/clrs.pdf#page=500)

<a id="b0"></a>

Although you can use equation (28.3) to solve a system of linear equations by computing a matrix inverse, in practice you are better off using more numerically stable techniques, such as LUP decomposition. Sometimes, however, you really do need to compute a matrix inverse. This section shows how to use LUP decomposition to compute a matrix inverse. It also proves that matrix multiplication and computing the inverse of a matrix are equivalently hard problems, in that (subject to technical conditions) an algorithm for one can solve the other in the same asymptotic running time. Thus, you can use Strassen’s algorithm (see [Section 4.2](clrs-4-2.md)) for matrix multiplication to invert a matrix. Indeed, Strassen’s original paper was motivated by the idea that a set of a linear equations could be solved more quickly than by the usual method.

<a id="b1"></a>

### Computing a matrix inverse from an LUP decomposition

<a id="b2"></a>

Suppose that you have an LUP decomposition of a matrix <em>A</em> in the form of three matrices <em>L</em>, <em>U</em>, and <em>P</em> such that <em>PA</em> = <em>LU</em>. Using LUP-SOLVE, you can solve an equation of the form <em>Ax</em> = <em>b</em> in Θ(<em>n</em><sup>2</sup>) time. Since the LUP decomposition depends on <em>A</em> but not <em>b</em>, you can run LUP-SOLVE on a second set of equations of the form <em>Ax</em> = <em>b</em>′ in Θ(<em>n</em><sup>2</sup>) additional time. In general, once you have the LUP decomposition of <em>A</em>, you can solve, in Θ(<em>kn</em><sup>2</sup>) time, <em>k</em> versions of the equation <em>Ax</em> = <em>b</em> that differ only in the vector <em>b</em>.

<a id="b3"></a>

Let’s think of the equation

<a id="b4"></a>

AX = I<sub>n</sub>,  (28.11)

<a id="b5"></a>

which defines the matrix <em>X</em>, the inverse of <em>A</em>, as a set of <em>n</em> distinct equations of the form <em>Ax</em> = <em>b</em>. To be precise, let <em>X</em><sub><em>i</em></sub> denote the <em>i</em>th column of <em>X</em>, and recall that the unit vector <em>e</em><sub><em>i</em></sub> is the <em>i</em>th column of <em>I</em><sub><em>n</em></sub>. You can then solve equation (28.11) for <em>X</em> by using the LUP decomposition for <em>A</em> to solve each equation

<a id="b6"></a>

<em>AX</em><sub><em>i</em></sub> = <em>e</em><sub><em>i</em></sub>

<a id="b7"></a>

separately for <em>X</em><sub><em>i</em></sub>. Once you have the LUP decomposition, you can compute each of the <em>n</em> columns <em>X</em><sub><em>i</em></sub> in Θ(<em>n</em><sup>2</sup>) time, and so you can compute <em>X</em> from the LUP decomposition of <em>A</em> in Θ(<em>n</em><sup>3</sup>) time. Since you find the LUP decomposition of <em>A</em> in Θ(<em>n</em><sup>3</sup>) time, you can compute the inverse <em>A</em><sup>−1</sup> of a matrix <em>A</em> in Θ(<em>n</em><sup>3</sup>) time.

<a id="b8"></a>

### Matrix multiplication and matrix inversion

<a id="b9"></a>

Now let’s see how the theoretical speedups obtained for matrix multiplication translate to speedups for matrix inversion. In fact, we’ll prove something stronger: matrix inversion is equivalent to matrix multiplication, in the following sense. If <em>M</em>(<em>n</em>) denotes the time to multiply two <em>n</em> × <em>n</em> matrices, then a nonsingular <em>n</em> × <em>n</em> matrix can be inverted in <em>O</em>(<em>M</em>(<em>n</em>)) time. Moreover, if <em>I</em>(<em>n</em>) denotes the time to invert a nonsingular <em>n</em> × <em>n</em> matrix, then two <em>n</em> × <em>n</em> matrices can be multiplied in <em>O</em>(<em>I</em>(<em>n</em>)) time. We prove these results as two separate theorems.

<a id="b10"></a>

> <strong><em>Theorem 28.1 (Multiplication is no harder than inversion)</em></strong>

<a id="b11"></a>

If an <em>n</em> × <em>n</em> matrix can be inverted in <em>I</em>(<em>n</em>) time, where <em>I</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>) and <em>I</em>(<em>n</em>) satisfies the regularity condition <em>I</em>(3<em>n</em>) = <em>O</em>(<em>I</em>(<em>n</em>)), then two <em>n</em> × <em>n</em> matrices can be multiplied in <em>O</em>(<em>I</em>(<em>n</em>)) time.

<a id="b12"></a>

<strong><em>Proof</em></strong> Let <em>A</em> and <em>B</em> be <em>n</em> × <em>n</em> matrices. To compute their product <em>C</em> = <em>AB</em>, define the 3<em>n</em> × 3<em>n</em> matrix <em>D</em> by

<a id="b13"></a>

$$
D=\begin{pmatrix}I_n&A&0\\0&I_n&B\\0&0&I_n\end{pmatrix}.
$$

<a id="b14"></a>

The inverse of <em>D</em> is

<a id="b15"></a>

$$
D^{-1}=\begin{pmatrix}I_n&-A&AB\\0&I_n&-B\\0&0&I_n\end{pmatrix},
$$

<a id="b16"></a>

and thus to compute the product <em>AB</em>, just take the upper right <em>n</em> × <em>n</em> submatrix of <em>D</em><sup>−1</sup>.

<a id="b17"></a>

Constructing matrix <em>D</em> takes Θ(<em>n</em><sup>2</sup>) time, which is <em>O</em>(<em>I</em>(<em>n</em>)) from the assumption that <em>I</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>), and inverting <em>D</em> takes <em>O</em>(<em>I</em>(3<em>n</em>)) = <em>O</em>(<em>I</em>(<em>n</em>)) time, by the regularity condition on <em>I</em>(<em>n</em>). We thus have <em>M</em>(<em>n</em>) = <em>O</em>(<em>I</em>(<em>n</em>)). ▪

<a id="b18"></a>

Note that <em>I</em>(<em>n</em>) satisfies the regularity condition whenever <em>I</em>(<em>n</em>) = Θ(<em>n</em><sup><em>c</em></sup> lg<sup><em>d</em></sup><em>n</em>) for any constants <em>c</em> &gt; 0 and <em>d</em> ≥ 0.

<a id="b19"></a>

The proof that matrix inversion is no harder than matrix multiplication relies on some properties of symmetric positive-definite matrices proved in [Section 28.3](clrs-28-3.md).

<a id="b20"></a>

> <strong><em>Theorem 28.2 (Inversion is no harder than multiplication)</em></strong>

<a id="b21"></a>

Suppose that two <em>n</em> × <em>n</em> real matrices can be multiplied in <em>M</em>(<em>n</em>) time, where <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>) and <em>M</em>(<em>n</em>) satisfies the following two regularity conditions:

<a id="b22"></a>

1\. <em>M</em>(<em>n</em> + <em>k</em>) = <em>O</em>(<em>M</em>(<em>n</em>)) for any <em>k</em> in the range 0 ≤ <em>k</em> &lt; <em>n</em>, and

<a id="b23"></a>

2\. <em>M</em>(<em>n</em>/2) ≤ <em>cM</em>(<em>n</em>) for some constant <em>c</em> &lt; 1/2.

<a id="b24"></a>

Then the inverse of any real nonsingular <em>n</em>×<em>n</em> matrix can be computed in <em>O</em>(<em>M</em>(<em>n</em>)) time.

<a id="b25"></a>

<strong><em>Proof</em></strong> Let <em>A</em> be an <em>n</em> × <em>n</em> matrix with real-valued entries that is nonsingular. Assume that <em>n</em> is an exact power of 2 (i.e., <em>n</em> = 2<sup><em>l</em></sup> for some integer <em>l</em>); we’ll see at the end of the proof what to do if <em>n</em> is not an exact power of 2.

<a id="b26"></a>

For the moment, assume that the <em>n</em> × <em>n</em> matrix <em>A</em> is symmetric and positive-definite. Partition each of <em>A</em> and its inverse <em>A</em><sup>−1</sup> into four <em>n</em>/2 × <em>n</em>/2 submatrices:

<a id="b27"></a>

$$
A=\begin{pmatrix}B&C^{\mathrm T}\\C&D\end{pmatrix}\quad\text{and}\quad A^{-1}=\begin{pmatrix}R&T\\U&V\end{pmatrix}.\tag{28.12}
$$

<a id="b28"></a>

Then, if we let

<a id="b29"></a>

S = D − CB<sup>−1</sup>C<sup>T</sup>  (28.13)

<a id="b30"></a>

be the Schur complement of <em>A</em> with respect to <em>B</em> (we’ll see more about this form of Schur complement in [Section 28.3](clrs-28-3.md)), we have

<a id="b31"></a>

$$
A^{-1}=\begin{pmatrix}R&T\\U&V\end{pmatrix}=\begin{pmatrix}B^{-1}+B^{-1}C^{\mathrm T}S^{-1}CB^{-1}&-B^{-1}C^{\mathrm T}S^{-1}\\-S^{-1}CB^{-1}&S^{-1}\end{pmatrix},\tag{28.14}
$$

<a id="b32"></a>

since <em>AA</em><sup>−1</sup> = <em>I</em><sub><em>n</em></sub>, as you can verify by performing the matrix multiplication. Because <em>A</em> is symmetric and positive-definite, [Lemmas 28.4](clrs-28-3.md#b6) and [28.5](clrs-28-3.md#b17) in [Section 28.3](clrs-28-3.md) imply that <em>B</em> and <em>S</em> are both symmetric and positive-definite. By [Lemma 28.3](clrs-28-3.md#b2) in [Section 28.3](clrs-28-3.md), therefore, the inverses <em>B</em><sup>−1</sup> and <em>S</em><sup>−1</sup> exist, and by [Exercise D.2-6](clrs-d-2.md#b49) on page 1223, <em>B</em><sup>−1</sup> and <em>S</em><sup>−1</sup> are symmetric, so that (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup> and (<em>S</em><sup>−1</sup>)<sup>T</sup> = <em>S</em><sup>−1</sup>. Therefore, to compute the submatrices

<a id="b33"></a>

<em>R</em> = <em>B</em><sup>−1</sup> + <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>,<br><em>T</em> = −<em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup>,<br><em>U</em> = −<em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>, and<br><em>V</em> = <em>S</em><sup>−1</sup>

<a id="b34"></a>

of <em>A</em><sup>−1</sup>, do the following, where all matrices mentioned are <em>n</em>/2 × <em>n</em>/2:

<a id="b35"></a>

1\. Form the submatrices <em>B</em>, <em>C</em>, <em>C</em><sup>T</sup>, and <em>D</em> of <em>A</em>.

<a id="b36"></a>

2\. Recursively compute the inverse <em>B</em><sup>−1</sup> of <em>B</em>.

<a id="b37"></a>

3\. Compute the matrix product <em>W</em> = <em>CB</em><sup>−1</sup>, and then compute its transpose <em>W</em><sup>T</sup>, which equals <em>B</em><sup>−1</sup><em>C</em><sup>T</sup> (by [Exercise D.1-2](clrs-d-1.md#b65) on page 1219 and (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup>).

<a id="b38"></a>

4\. Compute the matrix product <em>X</em> = <em>WC</em><sup>T</sup>, which equals <em>CB</em><sup>−1</sup><em>C</em><sup>T</sup>, and then compute the matrix <em>S</em> = <em>D</em> − <em>X</em> = <em>D</em> − <em>CB</em><sup>−1</sup><em>C</em><sup>T</sup>.

<a id="b39"></a>

5\. Recursively compute the inverse <em>S</em><sup>−1</sup> of <em>S</em>.

<a id="b40"></a>

6\. Compute the matrix product <em>Y</em> = <em>S</em><sup>−1</sup><em>W</em>, which equals <em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>, and then compute its transpose <em>Y</em><sup>T</sup>, which equals <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup> (by Exercise D.1-2, (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup>, and (<em>S</em><sup>−1</sup>)<sup>T</sup> = <em>S</em><sup>−1</sup>).

<a id="b41"></a>

7\. Compute the matrix product <em>Z</em> = <em>W</em><sup>T</sup><em>Y</em>, which equals <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>.

<a id="b42"></a>

8\. Set <em>R</em> = <em>B</em><sup>−1</sup> + <em>Z</em>.

<a id="b43"></a>

9\. Set <em>T</em> = −<em>Y</em><sup>T</sup>.

<a id="b44"></a>

10\. Set <em>U</em> = −<em>Y</em>.

<a id="b45"></a>

11\. Set <em>V</em> = <em>S</em><sup>−1</sup>.

<a id="b46"></a>

Thus, to invert an <em>n</em>×<em>n</em> symmetric positive-definite matrix, invert two <em>n</em>/2×<em>n</em>/2 matrices in steps 2 and 5; perform four multiplications of <em>n</em>/2 × <em>n</em>/2 matrices in steps 3, 4, 6, and 7; plus incur an additional cost of <em>O</em>(<em>n</em><sup>2</sup>) for extracting submatrices from <em>A</em>, inserting submatrices into <em>A</em><sup>−1</sup>, and performing a constant number of additions, subtractions, and transposes on <em>n</em>/2 × <em>n</em>/2 matrices. The running time is given by the recurrence

<a id="b47"></a>

I(n) ≤ 2I(n/2) + 4M(n/2) + O(n<sup>2</sup>)<br>= 2I(n/2) + Θ(M(n))  (28.15)<br>= O(M(n)).

<a id="b48"></a>

The second line follows from the assumption that <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>) and from the second regularity condition in the statement of the theorem, which implies that 4<em>M</em>(<em>n</em>/2) &lt; 2<em>M</em>(<em>n</em>). Because <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>), case 3 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8)) applies to the recurrence (28.15), giving the <em>O</em>(<em>M</em>(<em>n</em>)) result.

<a id="b49"></a>

It remains to prove how to obtain the same asymptotic running time for matrix multiplication as for matrix inversion when <em>A</em> is invertible but not symmetric and positive-definite. The basic idea is that for any nonsingular matrix <em>A</em>, the matrix <em>A</em><sup>T</sup><em>A</em> is symmetric (by [Exercise D.1-2](clrs-d-1.md#b65)) and positive-definite (by [Theorem D.6](clrs-d-2.md#b37) on page 1222). The trick, then, is to reduce the problem of inverting <em>A</em> to the problem of inverting <em>A</em><sup>T</sup><em>A</em>.

<a id="b50"></a>

The reduction is based on the observation that when <em>A</em> is an <em>n</em> × <em>n</em> nonsingular matrix, we have

<a id="b51"></a>

<em>A</em><sup>−1</sup> = (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>,

<a id="b52"></a>

since ((<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>)<em>A</em> = (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup>(<em>A</em><sup>T</sup><em>A</em>) = <em>I</em><sub><em>n</em></sub> and a matrix inverse is unique. Therefore, to compute <em>A</em><sup>−1</sup>, first multiply <em>A</em><sup>T</sup> by <em>A</em> to obtain <em>A</em><sup>T</sup><em>A</em>, then invert the symmetric positive-definite matrix <em>A</em><sup>T</sup><em>A</em> using the above divide-and-conquer algorithm, and finally multiply the result by <em>A</em><sup>T</sup>. Each of these three steps takes <em>O</em>(<em>M</em>(<em>n</em>)) time, and thus any nonsingular matrix with real entries can be inverted in <em>O</em>(<em>M</em>(<em>n</em>)) time.

<a id="b53"></a>

The above proof assumed that <em>A</em> is an <em>n</em> × <em>n</em> matrix, where <em>n</em> is an exact power of 2. If <em>n</em> is not an exact power of 2, then let <em>k</em> &lt; <em>n</em> be such that <em>n</em> + <em>k</em> is an exact power of 2, and define the (<em>n</em> + <em>k</em>) × (<em>n</em> + <em>k</em>) matrix <em>A</em>′ as

<a id="b54"></a>

$$
A'=\begin{pmatrix}A&0\\0&I_k\end{pmatrix}.
$$

<a id="b55"></a>

Then the inverse of <em>A</em>′ is

<a id="b56"></a>

$$
\begin{pmatrix}A&0\\0&I_k\end{pmatrix}^{-1}=\begin{pmatrix}A^{-1}&0\\0&I_k\end{pmatrix},
$$

<a id="b57"></a>

Apply the method of the proof to <em>A</em>′ to compute the inverse of <em>A</em>′, and take the first <em>n</em> rows and <em>n</em> columns of the result as the desired answer <em>A</em><sup>−1</sup>. The first regularity condition on <em>M</em>(<em>n</em>) ensures that enlarging the matrix in this way increases the running time by at most a constant factor. ▪

<a id="b58"></a>

The proof of [Theorem 28.2](clrs-28-2.md#b20) suggests how to solve the equation <em>Ax</em> = <em>b</em> by using LU decomposition without pivoting, so long as <em>A</em> is nonsingular. Let <em>y</em> = <em>A</em><sup>T</sup><em>b</em>. Multiply both sides of the equation <em>Ax</em> = <em>b</em> by <em>A</em><sup>T</sup>, yielding (<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = <em>A</em><sup>T</sup><em>b</em> = <em>y</em>. This transformation doesn’t affect the solution <em>x</em>, since <em>A</em><sup>T</sup> is invertible. Because <em>A</em><sup>T</sup><em>A</em> is symmetric positive-definite, it can be factored by computing an LU decomposition. Then, use forward and back substitution to solve for <em>x</em> in the equation (<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = <em>y</em>. Although this method is theoretically correct, in practice the procedure LUP-DECOMPOSITION works much better. LUP decomposition requires fewer arithmetic operations by a constant factor, and it has somewhat better numerical properties.

<a id="b59"></a>

### Exercises

<a id="b60"></a>

<strong>28.2-1</strong> Let <em>M</em>(<em>n</em>) be the time to multiply two <em>n</em> × <em>n</em> matrices, and let <em>S</em>(<em>n</em>) denote the time required to square an <em>n</em> × <em>n</em> matrix. Show that multiplying and squaring matrices have essentially the same difficulty: an <em>M</em>(<em>n</em>)-time matrix-multiplication algorithm implies an <em>O</em>(<em>M</em>(<em>n</em>))-time squaring algorithm, and an <em>S</em>(<em>n</em>)-time squaring algorithm implies an <em>O</em>(<em>S</em>(<em>n</em>))-time matrix-multiplication algorithm.

<a id="b61"></a>

<strong>28.2-2</strong> Let <em>M</em>(<em>n</em>) be the time to multiply two <em>n</em> × <em>n</em> matrices. Show that an <em>M</em>(<em>n</em>)-time matrix-multiplication algorithm implies an <em>O</em>(<em>M</em>(<em>n</em>))-time LUP-decomposition algorithm. (The LUP decomposition your method produces need not be the same as the result produced by the LUP-DECOMPOSITION procedure.)

<a id="b62"></a>

<strong>28.2-3</strong> Let <em>M</em>(<em>n</em>) be the time to multiply two <em>n</em> × <em>n</em> boolean matrices, and let <em>T</em>(<em>n</em>) be the time to find the transitive closure of an <em>n</em> × <em>n</em> boolean matrix. (See [Section 23.2](clrs-23-2.md).) Show that an <em>M</em>(<em>n</em>)-time boolean matrix-multiplication algorithm implies an <em>O</em>(<em>M</em>(<em>n</em>) lg <em>n</em>)-time transitive-closure algorithm, and a <em>T</em>(<em>n</em>)-time transitive-closure algorithm implies an <em>O</em>(<em>T</em> (<em>n</em>))-time boolean matrix-multiplication algorithm.

<a id="b63"></a>

<strong>28.2-4</strong> Does the matrix-inversion algorithm based on [Theorem 28.2](clrs-28-2.md#b20) work when matrix elements are drawn from the field of integers modulo 2? Explain.

<a id="b64"></a>

<strong>★ 28.2-5</strong> Generalize the matrix-inversion algorithm of [Theorem 28.2](clrs-28-2.md#b20) to handle matrices of complex numbers, and prove that your generalization works correctly. (<em>Hint:</em> Instead of the transpose of <em>A</em>, use the <strong><em>conjugate transpose</em></strong> <em>A</em>\*, which you obtain from the transpose of <em>A</em> by replacing every entry with its complex conjugate. Instead of symmetric matrices, consider <strong><em>Hermitian</em></strong> matrices, which are matrices <em>A</em> such that <em>A</em> = <em>A</em>\*.)
