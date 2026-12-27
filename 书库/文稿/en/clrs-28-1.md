# 28.1 Solving systems of linear equations

原版第 1061–1077 页 · [中文](../zh/clrs-28-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.1 求解线性方程组](../../references/clrs.pdf#page=492)

<a id="b0"></a>

Numerous applications need to solve sets of simultaneous linear equations. A linear system can be cast as a matrix equation in which each matrix or vector element belongs to a field, typically the real numbers ℝ. This section discusses how to solve a system of linear equations using a method called LUP decomposition.

<a id="b1"></a>

The process starts with a set of linear equations in <em>n</em> unknowns <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>:

<a id="b2"></a>

$$
\begin{array}{rcrcrcrcl}a_{11}x_1&+&a_{12}x_2&+&\cdots&+&a_{1n}x_n&=&b_1,\\a_{21}x_1&+&a_{22}x_2&+&\cdots&+&a_{2n}x_n&=&b_2,\\&&&&&&&\vdots\\a_{n1}x_1&+&a_{n2}x_2&+&\cdots&+&a_{nn}x_n&=&b_n.\end{array}\tag{28.1}
$$

<a id="b3"></a>

A <strong><em>solution</em></strong> to the equations (28.1) is a set of values for <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> that satisfy all of the equations simultaneously. In this section, we treat only the case in which there are exactly <em>n</em> equations in <em>n</em> unknowns.

<a id="b4"></a>

Next, rewrite equations (28.1) as the matrix-vector equation

<a id="b5"></a>

$$
\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{pmatrix}\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}=\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}
$$

<a id="b6"></a>

or, equivalently, letting <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), <em>x</em> = (<em>x</em><sub><em>i</em></sub>), and <em>b</em> = (<em>b</em><sub><em>i</em></sub>), as

<a id="b7"></a>

Ax = b.  (28.2)

<a id="b8"></a>

If <em>A</em> is nonsingular, it possesses an inverse <em>A</em><sup>−1</sup>, and

<a id="b9"></a>

x = A<sup>−1</sup>b  (28.3)

<a id="b10"></a>

is the solution vector. We can prove that <em>x</em> is the unique solution to equation (28.2) as follows. If there are two solutions, <em>x</em> and <em>x</em>′, then <em>Ax</em> = <em>Ax</em>′ = <em>b</em> and, letting <em>I</em> denote an identity matrix,

<a id="b11"></a>

<em>x</em> = <em>Ix</em> = (<em>A</em><sup>−1</sup><em>A</em>)<em>x</em> = <em>A</em><sup>−1</sup>(<em>Ax</em>) = <em>A</em><sup>−1</sup>(<em>Ax</em>′) = (<em>A</em><sup>−1</sup><em>A</em>)<em>x</em>′ = <em>Ix</em>′ = <em>x</em>′.

<a id="b12"></a>

This section focuses on the case in which <em>A</em> is nonsingular or, equivalently (by [Theorem D.1](clrs-d-2.md#b12) on page 1220), the rank of <em>A</em> equals the number <em>n</em> of unknowns. There are other possibilities, however, which merit a brief discussion. If the number of equations is less than the number <em>n</em> of unknowns—or, more generally, if the rank of <em>A</em> is less than <em>n</em>—then the system is <strong><em>underdetermined</em></strong>. An underdetermined system typically has infinitely many solutions, although it may have no solutions at all if the equations are inconsistent. If the number of equations exceeds the number <em>n</em> of unknowns, the system is <strong><em>overdetermined</em></strong>, and there may not exist any solutions. [Section 28.3](clrs-28-3.md) addresses the important problem of finding good approximate solutions to overdetermined systems of linear equations.

<a id="b13"></a>

Let’s return to the problem of solving the system <em>Ax</em> = <em>b</em> of <em>n</em> equations in <em>n</em> unknowns. One option is to compute <em>A</em><sup>−1</sup> and then, using equation (28.3), multiply <em>b</em> by <em>A</em><sup>−1</sup>, yielding <em>x</em> = <em>A</em><sup>−1</sup><em>b</em>. This approach suffers in practice from numerical instability. Fortunately, another approach—LUP decomposition—is numerically stable and has the further advantage of being faster in practice.

<a id="b14"></a>

### Overview of LUP decomposition

<a id="b15"></a>

The idea behind LUP decomposition is to find three <em>n</em> × <em>n</em> matrices <em>L</em>, <em>U</em>, and <em>P</em> such that

<a id="b16"></a>

PA = LU,  (28.4)

<a id="b17"></a>

where

<a id="b18"></a>

- <em>L</em> is a unit lower-triangular matrix,

<a id="b19"></a>

- <em>U</em> is an upper-triangular matrix, and

<a id="b20"></a>

- <em>P</em> is a permutation matrix.

<a id="b21"></a>

We call matrices <em>L</em>, <em>U</em>, and <em>P</em> satisfying equation (28.4) an <strong><em>LUP decomposition</em></strong> of the matrix <em>A</em>. We’ll show that every nonsingular matrix <em>A</em> possesses such a decomposition.

<a id="b22"></a>

Computing an LUP decomposition for the matrix <em>A</em> has the advantage that linear systems can be efficiently solved when they are triangular, as is the case for both matrices <em>L</em> and <em>U</em>. If you have an LUP decomposition for <em>A</em>, you can solve equation (28.2), <em>Ax</em> = <em>b</em>, by solving only triangular linear systems, as follows. Multiply both sides of <em>Ax</em> = <em>b</em> by <em>P</em>, yielding the equivalent equation <em>PAx</em> = <em>Pb</em>. By [Exercise D.1-4](clrs-d-1.md#b67) on page 1219, multiplying both sides by a permutation matrix amounts to permuting the equations (28.1). By the decomposition (28.4), substituting <em>LU</em> for <em>PA</em> gives

<a id="b23"></a>

<em>LUx</em> = <em>Pb</em>.

<a id="b24"></a>

You can now solve this equation by solving two triangular linear systems. Define <em>y</em> = <em>Ux</em>, where <em>x</em> is the desired solution vector. First, solve the lower-triangular system

<a id="b25"></a>

Ly = Pb  (28.5)

<a id="b26"></a>

for the unknown vector <em>y</em> by a method called “forward substitution.” Having solved for <em>y</em>, solve the upper-triangular system

<a id="b27"></a>

Ux = y  (28.6)

<a id="b28"></a>

for the unknown <em>x</em> by a method called “back substitution.” Why does this process solve <em>Ax</em> = <em>b</em>? Because the permutation matrix <em>P</em> is invertible (see [Exercise D.2-3](clrs-d-2.md#b46) on page 1223), multiplying both sides of equation (28.4) by <em>P</em> <sup>−1</sup> gives <em>P</em><sup>−1</sup><em>PA</em> = <em>P</em><sup>−1</sup><em>LU</em>, so that

<a id="b29"></a>

A = P<sup>−1</sup>LU.  (28.7)

<a id="b30"></a>

Hence, the vector <em>x</em> that satisfies <em>Ux</em> = <em>y</em> is the solution to <em>Ax</em> = <em>b</em>:

<a id="b31"></a>

<em>Ax</em> = <em>P</em><sup>−1</sup><em>LUx</em> (by equation (28.7))

<a id="b32"></a>

> = <em>P</em><sup>−1</sup><em>Ly</em> (by equation (28.6))<br>= <em>P</em><sup>−1</sup><em>Pb</em> (by equation (28.5))<br>= <em>b</em>.

<a id="b33"></a>

The next step is to show how forward and back substitution work and then attack the problem of computing the LUP decomposition itself.

<a id="b34"></a>

### Forward and back substitution

<a id="b35"></a>

<strong><em>Forward substitution</em></strong> can solve the lower-triangular system (28.5) in Θ(<em>n</em><sup>2</sup>) time, given <em>L</em>, <em>P</em>, and <em>b</em>. An array <em>π</em>\[1 : <em>n</em>\] provides a more compact format to represent the permutation <em>P</em> than an <em>n</em> × <em>n</em> matrix that is mostly 0s. For <em>i</em> = 1, 2, … , <em>n</em>, the entry <em>π</em>\[<em>i</em>\] indicates that <em>P</em><sub><em>i,π</em>\[<em>i</em>\]</sub> = 1 and <em>P</em><sub><em>ij</em></sub> = 0 for <em>j</em> ≠ <em>π</em>\[<em>i</em>\]. Thus, <em>PA</em> has <em>a</em><sub><em>π</em>\[<em>i</em>\],<em>j</em></sub> in row <em>i</em> and column <em>j</em>, and <em>Pb</em> has <em>b</em><sub><em>π</em>\[<em>i</em>\]</sub> as its <em>i</em>th element. Since <em>L</em> is unit lower-triangular, the matrix equation <em>Ly</em> = <em>Pb</em> is equivalent to the <em>n</em> equations

<a id="b36"></a>

$\begin{aligned}y_1&=b_{\pi[1]},\\l_{21}y_1+y_2&=b_{\pi[2]},\\l_{31}y_1+l_{32}y_2+y_3&=b_{\pi[3]},\end{aligned}$

<a id="b37"></a>

⋮

<a id="b38"></a>

$l_{n1}y_1+l_{n2}y_2+l_{n3}y_3+\cdots+y_n=b_{\pi[n]}\,.$

<a id="b39"></a>

The first equation gives <em>y</em><sub>1</sub> = <em>b</em><sub><em>π</em>\[1\]</sub> directly. Knowing the value of <em>y</em><sub>1</sub>, you can substitute it into the second equation, yielding

<a id="b40"></a>

<em>y</em><sub>2</sub> = <em>b</em><sub><em>π</em>\[2\]</sub> − <em>l</em><sub>21</sub><em>y</em><sub>1</sub>.

<a id="b41"></a>

Next, you can substitute both <em>y</em><sub>1</sub> and <em>y</em><sub>2</sub> into the third equation, obtaining

<a id="b42"></a>

<em>y</em><sub>3</sub> = <em>b</em><sub><em>π</em>\[3\]</sub> − (<em>l</em><sub>31</sub><em>y</em><sub>1</sub> + <em>l</em><sub>32</sub><em>y</em><sub>2</sub>).

<a id="b43"></a>

In general, you substitute <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, … , <em>y</em><sub><em>i</em>−1</sub> “forward” into the <em>i</em>th equation to solve for <em>y</em><sub><em>i</em></sub>:

<a id="b44"></a>

$$
y_i=b_{\pi[i]}-\sum_{j=1}^{i-1}l_{ij}y_j.
$$

<a id="b45"></a>

Once you’ve solved for <em>y</em>, you can solve for <em>x</em> in equation (28.6) using <strong><em>back substitution</em></strong>, which is similar to forward substitution. This time, you solve the <em>n</em>th equation first and work backward to the first equation. Like forward substitution, this process runs in Θ(<em>n</em><sup>2</sup>) time. Since <em>U</em> is upper-triangular, the matrix equation <em>Ux</em> = <em>y</em> is equivalent to the <em>n</em> equations

<a id="b46"></a>

<em>u</em><sub>11</sub><em>x</em><sub>1</sub> + <em>u</em><sub>12</sub><em>x</em><sub>2</sub> + ⋯ + <em>u</em><sub>1,<em>n</em>−2</sub><em>x</em><sub><em>n</em>−2</sub> + <em>u</em><sub>1,<em>n</em>−1</sub><em>x</em><sub><em>n</em>−1</sub> + <em>u</em><sub>1<em>n</em></sub><em>x</em><sub><em>n</em></sub> = <em>y</em><sub>1</sub>,

<a id="b47"></a>

<em>u</em><sub>22</sub><em>x</em><sub>2</sub> + ⋯ + <em>u</em><sub>2,<em>n</em>−2</sub><em>x</em><sub><em>n</em>−2</sub> + <em>u</em><sub>2,<em>n</em>−1</sub><em>x</em><sub><em>n</em>−1</sub> + <em>u</em><sub>2<em>n</em></sub><em>x</em><sub><em>n</em></sub> = <em>y</em><sub>2</sub>,

<a id="b48"></a>

$\begin{aligned}&\vdots\\&u_{n-2,n-2}x_{n-2}+u_{n-2,n-1}x_{n-1}+u_{n-2,n}x_n=y_{n-2},\end{aligned}$

<a id="b49"></a>

<em>u</em><sub><em>n</em>−1,<em>n</em>−1</sub><em>x</em><sub><em>n</em>−1</sub> + <em>u</em><sub><em>n</em>−1,<em>n</em></sub><em>x</em><sub><em>n</em></sub> = <em>y</em><sub><em>n</em>−1</sub>,

<a id="b50"></a>

<em>u</em><sub><em>n,n</em></sub><em>x</em><sub><em>n</em></sub> = <em>y</em><sub><em>n</em></sub>.

<a id="b51"></a>

Thus, you can solve for <em>x</em><sub><em>n</em></sub>, <em>x</em><sub><em>n</em>−1</sub>, … , <em>x</em><sub>1</sub> successively as follows:

<a id="b52"></a>

$\begin{aligned}x_n&=y_n/u_{n,n},\\x_{n-1}&=(y_{n-1}-u_{n-1,n}x_n)/u_{n-1,n-1},\\x_{n-2}&=(y_{n-2}-(u_{n-2,n-1}x_{n-1}+u_{n-2,n}x_n))/u_{n-2,n-2},\end{aligned}$

<a id="b53"></a>

⋮

<a id="b54"></a>

or, in general,

<a id="b55"></a>

$$
x_i=\left(y_i-\sum_{j=i+1}^n u_{ij}x_j\right)/u_{ii}.
$$

<a id="b56"></a>

Given <em>P</em>, <em>L</em>, <em>U</em>, and <em>b</em>, the procedure LUP-SOLVE on the next page solves for <em>x</em> by combining forward and back substitution. The permutation matrix <em>P</em> is represented by the array <em>π</em>. The procedure first solves for <em>y</em> using forward substitution in lines 2–3, and then it solves for <em>x</em> using backward substitution in lines 4–5. Since the summation within each of the <strong>for</strong> loops includes an implicit loop, the running time is Θ(<em>n</em><sup>2</sup>).

<a id="b57"></a>

As an example of these methods, consider the system of linear equations defined by <em>Ax</em> = <em>b</em>, where

<a id="b58"></a>

$$
A=\begin{pmatrix}1&2&0\\3&4&4\\5&6&3\end{pmatrix}\quad\text{and}\quad b=\begin{pmatrix}3\\7\\8\end{pmatrix},
$$

<a id="b59"></a>

```
LUP-SOLVE(L, U, π, b, n)
1  let x and y be new vectors of length n
2  for i = 1 to n
3      y_{i} = b_{π[i]} − ∑_{j=1}^{i−1} l_{ij}y_{j}
4  for i = n downto 1
5      x_{i} = (y_{i} − ∑_{j=i+1}^{n} u_{ij}x_{j})/u_{ii}
6  return x
```

<a id="b60"></a>

and we want to solve for the unknown <em>x</em>. The LUP decomposition is

<a id="b61"></a>

$$
L=\begin{pmatrix}1&0&0\\0.2&1&0\\0.6&0.5&1\end{pmatrix},\quad U=\begin{pmatrix}5&6&3\\0&0.8&-0.6\\0&0&2.5\end{pmatrix},\quad\text{and}\quad P=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}.
$$

<a id="b62"></a>

(You might want to verify that <em>PA</em> = <em>LU</em>.) Using forward substitution, solve <em>Ly</em> = <em>Pb</em> for <em>y</em>:

<a id="b63"></a>

$$
\begin{pmatrix}1&0&0\\0.2&1&0\\0.6&0.5&1\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix}=\begin{pmatrix}8\\3\\7\end{pmatrix},
$$

<a id="b64"></a>

obtaining

<a id="b65"></a>

$$
y=\begin{pmatrix}8\\1.4\\1.5\end{pmatrix}
$$

<a id="b66"></a>

by computing first <em>y</em><sub>1</sub>, then <em>y</em><sub>2</sub>, and finally <em>y</em><sub>3</sub>. Then, using back substitution, solve <em>Ux</em> = <em>y</em> for <em>x</em>:

<a id="b67"></a>

$$
\begin{pmatrix}5&6&3\\0&0.8&-0.6\\0&0&2.5\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}8\\1.4\\1.5\end{pmatrix},
$$

<a id="b68"></a>

thereby obtaining the desired answer

<a id="b69"></a>

$$
x=\begin{pmatrix}-1.4\\2.2\\0.6\end{pmatrix}
$$

<a id="b70"></a>

by computing first <em>x</em><sub>3</sub>, then <em>x</em><sub>2</sub>, and finally <em>x</em><sub>1</sub>.

<a id="b71"></a>

### Computing an LU decomposition

<a id="b72"></a>

Given an LUP decomposition for a nonsingular matrix <em>A</em>, you can use forward and back substitution to solve the system <em>Ax</em> = <em>b</em> of linear equations. Now let’s see how to efficiently compute an LUP decomposition for <em>A</em>. We start with the simpler case in which <em>A</em> is an <em>n</em> × <em>n</em> nonsingular matrix and <em>P</em> is absent (or, equivalently, <em>P</em> = <em>I</em><sub><em>n</em></sub>, the <em>n</em> × <em>n</em> identity matrix), so that <em>A</em> = <em>LU</em>. We call the two matrices <em>L</em> and <em>U</em> an <strong><em>LU decomposition</em></strong> of <em>A</em>.

<a id="b73"></a>

To create an LU decomposition, we’ll use a process known as <strong><em>Gaussian elimination</em></strong>. Start by subtracting multiples of the first equation from the other equations in order to remove the first variable from those equations. Then subtract multiples of the second equation from the third and subsequent equations so that now the first and second variables are removed from them. Continue this process until the system that remains has an upper-triangular form—this is the matrix <em>U</em>. The matrix <em>L</em> comprises the row multipliers that cause variables to be eliminated.

<a id="b74"></a>

To implement this strategy, let’s start with a recursive formulation. The input is an <em>n</em> × <em>n</em> nonsingular matrix <em>A</em>. If <em>n</em> = 1, then nothing needs to be done: just choose <em>L</em> = <em>I</em><sub>1</sub> and <em>U</em> = <em>A</em>. For <em>n</em> &gt; 1, break <em>A</em> into four parts:

<a id="b75"></a>

$$
\begin{aligned}A&=\left(\begin{array}{c|ccc}a_{11}&a_{12}&\cdots&a_{1n}\\\hline a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{array}\right)\\&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&A'\end{pmatrix},\end{aligned}\tag{28.8}
$$

<a id="b76"></a>

where <em>v</em> = (<em>a</em><sub>21</sub>, <em>a</em><sub>31</sub>, … , <em>a</em><sub><em>n</em>1</sub>) is a column (<em>n</em>−1)-vector, <em>w</em><sup>T</sup> = (<em>a</em><sub>12</sub>, <em>a</em><sub>13</sub>, … , <em>a</em><sub>1<em>n</em></sub>)<sup>T</sup> is a row (<em>n</em> − 1)-vector, and <em>A</em>′ is an (<em>n</em> − 1) × (<em>n</em> − 1) matrix. Then, using matrix algebra (verify the equations by simply multiplying through), factor <em>A</em> as

<a id="b77"></a>

$$
\begin{aligned}A&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&A'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}.\end{aligned}\tag{28.9}
$$

<a id="b78"></a>

The 0s in the first and second matrices of equation (28.9) are row and column (<em>n</em> − 1)-vectors, respectively. The term <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> is an (<em>n</em> − 1) × (<em>n</em> − 1) matrix formed by taking the outer product of <em>v</em> and <em>w</em> and dividing each element of the result by <em>a</em><sub>11</sub>. Thus it conforms in size to the matrix <em>A</em>′ from which it is subtracted. The resulting (<em>n</em> − 1) × (<em>n</em> − 1) matrix

<a id="b79"></a>

A′ − vw<sup>T</sup>/a<sub>11</sub>  (28.10)

<a id="b80"></a>

is called the <strong><em>Schur complement</em></strong> of <em>A</em> with respect to <em>a</em><sub>11</sub>.

<a id="b81"></a>

We claim that if <em>A</em> is nonsingular, then the Schur complement is nonsingular, too. Why? Suppose that the Schur complement, which is (<em>n</em> − 1) × (<em>n</em> − 1), is singular. Then by [Theorem D.1](clrs-d-2.md#b12), it has row rank strictly less than <em>n</em> − 1. Because the bottom <em>n</em> − 1 entries in the first column of the matrix

<a id="b82"></a>

$$
\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}
$$

<a id="b83"></a>

are all 0, the bottom <em>n</em> − 1 rows of this matrix must have row rank strictly less than <em>n</em> − 1. The row rank of the entire matrix, therefore, is strictly less than <em>n</em>. Applying [Exercise D.2-8](clrs-d-2.md#b51) on page 1223 to equation (28.9), <em>A</em> has rank strictly less than <em>n</em>, and from [Theorem D.1](clrs-d-2.md#b12), we derive the contradiction that <em>A</em> is singular.

<a id="b84"></a>

Because the Schur complement is nonsingular, it, too, has an LU decomposition, which we can find recursively. Let’s say that

<a id="b85"></a>

<em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> = <em>L</em>′<em>U</em>′, where <em>L</em>′ is unit lower-triangular and <em>U</em>′ is upper-triangular. The LU decomposition of <em>A</em> is then <em>A</em> = <em>LU</em>, with

<a id="b86"></a>

$$
L=\begin{pmatrix}1&0\\v/a_{11}&L'\end{pmatrix}\quad\text{and}\quad U=\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&U'\end{pmatrix},
$$

<a id="b87"></a>

as shown by

<a id="b88"></a>

$$
\begin{aligned}A&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}\quad\text{(by equation (28.9))}\\&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&L'U'\end{pmatrix}\\&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&vw^{\mathrm T}/a_{11}+L'U'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{11}&L'\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&U'\end{pmatrix}\\&=LU.\end{aligned}
$$

<a id="b89"></a>

Because <em>L</em>′ is unit lower-triangular, so is <em>L</em>, and because <em>U</em>′ is upper-triangular, so is <em>U</em>.

<a id="b90"></a>

Of course, if <em>a</em><sub>11</sub> = 0, this method doesn’t work, because it divides by 0.

<a id="b91"></a>

It also doesn’t work if the upper leftmost entry of the Schur complement <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> is 0, since the next step of the recursion will divide by it. The denominators in each step of LU decomposition are called <strong><em>pivots</em></strong>, and they occupy the diagonal elements of the matrix <em>U</em>. The permutation matrix <em>P</em> included in LUP decomposition provides a way to avoid dividing by 0, as we’ll see below. Using permutations to avoid division by 0 (or by small numbers, which can contribute to numerical instability), is called <strong><em>pivoting</em></strong>.

<a id="b92"></a>

An important class of matrices for which LU decomposition always works correctly is the class of symmetric positive-definite matrices. Such matrices require no pivoting to avoid dividing by 0 in the recursive strategy outlined above. We will prove this result, as well as several others, in [Section 28.3](clrs-28-3.md).

<a id="b93"></a>

The pseudocode in the procedure LU-DECOMPOSITION follows the recursive strategy, except that an iteration loop replaces the recursion. (This transformation is a standard optimization for a “tail-recursive” procedure—one whose last operation is a recursive call to itself. See [Problem 7-5](clrs-7-problems.md#b38) on page 202.) The procedure initializes the matrix <em>U</em> with 0s below the diagonal and matrix <em>L</em> with 1s on its diagonal and 0s above the diagonal. Each iteration works on a square submatrix, using its upper leftmost element as the pivot to compute the <em>v</em> and <em>w</em> vectors and the Schur complement, which becomes the square submatrix worked on by the next iteration.

<a id="b94"></a>

```
LU-DECOMPOSITION(A, n)
 1  let L and U be new n × n matrices
 2  initialize U with 0s below the diagonal
 3  initialize L with 1s on the diagonal and 0s above the diagonal
 4  for k = 1 to n
 5      u_{kk} = a_{kk}
 6      for i = k + 1 to n
 7          l_{ik} = a_{ik}/a_{kk}   // a_{ik} holds v_{i}
 8          u_{ki} = a_{ki}   // a_{ki} holds w_{i}
 9      for i = k + 1 to n   // compute the Schur complement …
10          for j = k + 1 to n
11              a_{ij} = a_{ij} − l_{ik}u_{kj}   // … and store it back into A
12  return L and U
```

<a id="b95"></a>

Each recursive step in the description above takes place in one iteration of the outer <strong>for</strong> loop of lines 4–11. Within this loop, line 5 determines the pivot to be <em>u</em><sub><em>kk</em></sub> = <em>a</em><sub><em>kk</em></sub>. The <strong>for</strong> loop in lines 6–8 (which does not execute when <em>k</em> = <em>n</em>) uses the <em>v</em> and <em>w</em> vectors to update <em>L</em> and <em>U</em>. Line 7 determines the below-diagonal elements of <em>L</em>, storing <em>v</em><sub><em>i</em></sub>/<em>a</em><sub><em>kk</em></sub> in <em>l</em><sub><em>ik</em></sub>, and line 8 computes the above-diagonal elements of <em>U</em>, storing <em>w</em><sub><em>i</em></sub> in <em>u</em><sub><em>ki</em></sub>. Finally, lines 9–11 compute the elements of the Schur complement and store them back into the matrix <em>A</em>. (There is no need to divide by <em>a</em><sub><em>kk</em></sub> in line 11 because that already happened when line 7 computed <em>l</em><sub><em>ik</em></sub>.) Because line 11 is triply nested, LU-DECOMPOSITION runs in Θ(<em>n</em><sup>3</sup>) time.

<a id="b96"></a>

[Figure 28.1](clrs-28-1.md#b97) illustrates the operation of LU-DECOMPOSITION. It shows a standard optimization of the procedure that stores the significant elements of <em>L</em> and <em>U</em> in place in the matrix <em>A</em>. Each element <em>a</em><sub><em>ij</em></sub> corresponds to either <em>l</em><sub><em>ij</em></sub> (if <em>i</em> &gt; <em>j</em>) or <em>u</em><sub><em>ij</em></sub> (if <em>i</em> ≤ <em>j</em>), so that the matrix <em>A</em> holds both <em>L</em> and <em>U</em> when the procedure terminates. To obtain the pseudocode for this optimization from the pseudocode for the LU-DECOMPOSITION procedure, just replace each reference to <em>l</em> or <em>u</em> by <em>a</em>. You can verify that this transformation preserves correctness.

<a id="b97"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 1 | 5 |
| 6 | 13 | 5 | 19 |
| 2 | 19 | 10 | 23 |
| 4 | 10 | 11 | 31 |

(a)

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 1 | 5 |
| 3 | 4 | 2 | 4 |
| 1 | 16 | 9 | 18 |
| 2 | 4 | 9 | 21 |

(b)

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 1 | 5 |
| 3 | 4 | 2 | 4 |
| 1 | 4 | 1 | 2 |
| 2 | 1 | 7 | 17 |

(c)

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 1 | 5 |
| 3 | 4 | 2 | 4 |
| 1 | 4 | 1 | 2 |
| 2 | 1 | 7 | 3 |

(d)$\underset{A}{\begin{pmatrix}2&3&1&5\\6&13&5&19\\2&19&10&23\\4&10&11&31\end{pmatrix}}=\underset{L}{\begin{pmatrix}1&0&0&0\\3&1&0&0\\1&4&1&0\\2&1&7&1\end{pmatrix}}\,\underset{U}{\begin{pmatrix}2&3&1&5\\0&4&2&4\\0&0&1&2\\0&0&0&3\end{pmatrix}}$(e)

<a id="b98"></a>

<strong>[Figure 28.1](clrs-28-1.md#b97)</strong> The operation of LU-DECOMPOSITION. <strong>(a)</strong> The matrix <em>A</em>. <strong>(b)</strong> The result of the first iteration of the outer <strong>for</strong> loop of lines 4–11. The element <em>a</em><sub>11</sub> = 2 highlighted in blue is the pivot, the tan column is <em>v</em>/<em>a</em><sub>11</sub>, and the tan row is <em>w</em><sup>T</sup>. The elements of <em>U</em> computed thus far are above the horizontal line, and the elements of <em>L</em> are to the left of the vertical line. The Schur complement matrix <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> occupies the lower right. <strong>(c)</strong> The result of the next iteration of the outer <strong>for</strong> loop, on the Schur complement matrix from part (b). The element <em>a</em><sub>22</sub> = 4 highlighted in blue is the pivot, and the tan column and row are <em>v</em>/<em>a</em><sub>22</sub> and <em>w</em><sup>T</sup> (in the partitioning of the Schur complement), respectively. Lines divide the matrix into the elements of <em>U</em> computed so far (above), the elements of <em>L</em> computed so far (left), and the new Schur complement (lower right). <strong>(d)</strong> After the next iteration, the matrix <em>A</em> is factored. The element 3 in the new Schur complement becomes part of <em>U</em> when the recursion terminates.) <strong>(e)</strong> The factorization <em>A</em> = <em>LU</em>.

<a id="b99"></a>

### Computing an LUP decomposition

<a id="b100"></a>

If the diagonal of the matrix given to LU-DECOMPOSITION contains any 0s, then the procedure will attempt to divide by 0, which would cause disaster. Even if the diagonal contains no 0s, but does have numbers with small absolute values, dividing by such numbers can cause numerical instabilities. Therefore, LUP decomposition pivots on entries with the largest absolute values that it can find.

<a id="b101"></a>

In LUP decomposition, the input is an <em>n</em> × <em>n</em> nonsingular matrix <em>A</em>, with a goal of finding a permutation matrix <em>P</em>, a unit lower-triangular matrix <em>L</em>, and an upper-triangular matrix <em>U</em> such that <em>PA</em> = <em>LU</em>. Before partitioning the matrix <em>A</em>, as LU decomposition does, LUP decomposition moves a nonzero element, say <em>a</em><sub><em>k</em>1</sub>, from somewhere in the first column to the (1, 1) position of the matrix. For the greatest numerical stability, LUP decomposition chooses the element in the first column with the greatest absolute value as <em>a</em><sub><em>k</em>1</sub>. (The first column cannot contain only 0s, for then <em>A</em> would be singular, because its determinant would be 0, by [Theorems D.4](clrs-d-2.md#b23) and [D.5](clrs-d-2.md#b31) on page 1221.) In order to preserve the set of equations, LUP decomposition exchanges row 1 with row <em>k</em>, which is equivalent to multiplying <em>A</em> by a permutation matrix <em>Q</em> on the left ([Exercise D.1-4](clrs-d-1.md#b67) on page 1219). Thus, the analog to equation (28.8) expresses <em>QA</em> as

<a id="b102"></a>

$$
QA=\begin{pmatrix}a_{k1}&w^{\mathrm T}\\v&A'\end{pmatrix},
$$

<a id="b103"></a>

where <em>v</em> = (<em>a</em><sub>21</sub>, <em>a</em><sub>31</sub>, … , <em>a</em><sub><em>n</em>1</sub>), except that <em>a</em><sub>11</sub> replaces <em>a</em><sub><em>k</em>1</sub>; <em>w</em><sup>T</sup> = (<em>a</em><sub><em>k</em>2</sub>, <em>a</em><sub><em>k</em>3</sub>, … , <em>a</em><sub><em>kn</em></sub>)<sup>T</sup>; and <em>A</em>′ is an (<em>n</em> − 1) × (<em>n</em> − 1) matrix. Since <em>a</em><sub><em>k</em>1</sub> ≠ 0, the analog to equation (28.9) guarantees no division by 0:

<a id="b104"></a>

$$
\begin{aligned}QA&=\begin{pmatrix}a_{k1}&w^{\mathrm T}\\v&A'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}.\end{aligned}
$$

<a id="b105"></a>

Just as in LU decomposition, if <em>A</em> is nonsingular, then the Schur complement <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> is nonsingular, too. Therefore, you can recursively find an LUP decomposition for it, with unit lower-triangular matrix <em>L</em>′, upper-triangular matrix <em>U</em>′, and permutation matrix <em>P</em>′, such that

<a id="b106"></a>

<em>P</em>′(<em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub>) = <em>L</em>′<em>U</em>′.

<a id="b107"></a>

Define

<a id="b108"></a>

$$
P=\begin{pmatrix}1&0\\0&P'\end{pmatrix}Q,
$$

<a id="b109"></a>

which is a permutation matrix, since it is the product of two permutation matrices ([Exercise D.1-4](clrs-d-1.md#b67) on page 1219). This definition of <em>P</em> gives

<a id="b110"></a>

$$
\begin{aligned}PA&=\begin{pmatrix}1&0\\0&P'\end{pmatrix}QA\\&=\begin{pmatrix}1&0\\0&P'\end{pmatrix}\begin{pmatrix}1&0\\v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&P'\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&P'(A'-vw^{\mathrm T}/a_{k1})\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&L'U'\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&L'\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&U'\end{pmatrix}\\&=LU,\end{aligned}
$$

<a id="b111"></a>

which yields the LUP decomposition. Because <em>L</em>′ is unit lower-triangular, so is <em>L</em>, and because <em>U</em>′ is upper-triangular, so is <em>U</em>.

<a id="b112"></a>

Notice that in this derivation, unlike the one for LU decomposition, both the column vector <em>v</em>/<em>a</em><sub><em>k</em>1</sub> and the Schur complement <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> are multiplied by the permutation matrix <em>P</em>′. The procedure LUP-DECOMPOSITION gives the pseudocode for LUP decomposition.

<a id="b113"></a>

```
LUP-DECOMPOSITION(A, n)
 1  let π[1 : n] be a new array
 2  for i = 1 to n
 3      π[i] = i   // initialize π to the identity permutation
 4  for k = 1 to n
 5      p = 0
 6      for i = k to n   // find largest absolute value in column k
 7          if |a_{ik}| > p
 8              p = |a_{ik}|
 9              k′ = i   // row number of the largest found so far
10      if p == 0
11          error “singular matrix”
12      exchange π[k] with π[k′]
13      for i = 1 to n
14          exchange  a_{ki} with a_{k′i}   // exchange rows k and k′
15      for i = k + 1 to n
16          a_{ik} = a_{ik}/a_{kk}
17          for j = k + 1 to n
18              a_{ij} = a_{ij} − a_{ik}a_{kj}   // compute L and U in place in A
```

<a id="b114"></a>

Like LU-DECOMPOSITION, the LUP-DECOMPOSITION procedure replaces the recursion with an iteration loop. As an improvement over a direct implementation of the recursion, the procedure dynamically maintains the permutation matrix <em>P</em> as an array <em>π</em>, where <em>π</em>\[<em>i</em>\] = <em>j</em> means that the <em>i</em>th row of <em>P</em> contains a 1 in column <em>j</em>. The LUP-DECOMPOSITION procedure also implements the improvement mentioned earlier, computing <em>L</em> and <em>U</em> in place in the matrix <em>A</em>. Thus, when the procedure terminates,

<a id="b115"></a>

$$
a_{ij}=\begin{cases}l_{ij}&\text{if }i>j,\\u_{ij}&\text{if }i\le j.\end{cases}
$$

<a id="b116"></a>

[Figure 28.2](clrs-28-1.md#b117) illustrates how LUP-DECOMPOSITION factors a matrix. Lines 2–3 initialize the array <em>π</em> to represent the identity permutation. The outer <strong>for</strong> loop of lines 4–18 implements the recursion, finding an LUP decomposition of the (<em>n</em> − <em>k</em> + 1) × (<em>n</em> − <em>k</em> + 1) submatrix whose upper left is in row <em>k</em> and column <em>k</em>. Each time through the outer loop, lines 5–9 determine the element <em>a</em><sub><em>k′k</em></sub> with the largest absolute value of those in the current first column (column <em>k</em>) of the (<em>n</em> − <em>k</em> + 1) × (<em>n</em> − <em>k</em> + 1) submatrix that the procedure is currently working on. If all elements in the current first column are 0, lines 10–11 report that the matrix is singular. To pivot, line 12 exchanges <em>π</em>\[<em>k</em>′\] with <em>π</em>\[<em>k</em>\], and lines 13–14 exchange the <em>k</em>th and <em>k</em>′th rows of <em>A</em>, thereby making the pivot element <em>a</em><sub><em>kk</em></sub>. (The entire rows are swapped because in the derivation of the method above, not only is <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> multiplied by <em>P</em>′, but so is <em>v</em>/<em>a</em><sub><em>k</em>1</sub>.) Finally, the Schur complement is computed by lines 15–18 in much the same way as it is computed by lines 6–11 of LU-DECOMPOSITION, except that here the operation is written to work in place.

<a id="b117"></a>

<table><tbody><tr><td rowspan="3"><span>↕</span></td><th scope="row">1</th><td></td><td>2</td><td>0</td><td>2</td><td>0.6</td></tr><tr><th scope="row">2</th><td></td><td>3</td><td>3</td><td>4</td><td>−2</td></tr><tr><th scope="row">3</th><td></td><td>5</td><td>5</td><td>4</td><td>2</td></tr><tr><td></td><th scope="row">4</th><td></td><td>−1</td><td>−2</td><td>3.4</td><td>−1</td></tr></tbody></table>

(a)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 2 |   | 3 | 3 | 4 | −2 |
|   | 1 |   | 2 | 0 | 2 | 0.6 |
|   | 4 |   | −1 | −2 | 3.4 | −1 |

(b)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 2 |   | 0.6 | 0 | 1.6 | −3.2 |
|   | 1 |   | 0.4 | −2 | 0.4 | −0.2 |
|   | 4 |   | −0.2 | −1 | 4.2 | −0.6 |

(c)

<table><tbody><tr><td></td><th scope="row">3</th><td></td><td>5</td><td>5</td><td>4</td><td>2</td></tr><tr><td rowspan="2"><span>↕</span></td><th scope="row">2</th><td></td><td>0.6</td><td>0</td><td>1.6</td><td>−3.2</td></tr><tr><th scope="row">1</th><td></td><td>0.4</td><td>−2</td><td>0.4</td><td>−0.2</td></tr><tr><td></td><th scope="row">4</th><td></td><td>−0.2</td><td>−1</td><td>4.2</td><td>−0.6</td></tr></tbody></table>

(d)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 1 |   | 0.4 | −2 | 0.4 | −0.2 |
|   | 2 |   | 0.6 | 0 | 1.6 | −3.2 |
|   | 4 |   | −0.2 | −1 | 4.2 | −0.6 |

(e)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 1 |   | 0.4 | −2 | 0.4 | −0.2 |
|   | 2 |   | 0.6 | 0 | 1.6 | −3.2 |
|   | 4 |   | −0.2 | 0.5 | 4 | −0.5 |

(f)

<table><tbody><tr><td></td><th scope="row">3</th><td></td><td>5</td><td>5</td><td>4</td><td>2</td></tr><tr><td></td><th scope="row">1</th><td></td><td>0.4</td><td>−2</td><td>0.4</td><td>−0.2</td></tr><tr><td rowspan="2"><span>↕</span></td><th scope="row">2</th><td></td><td>0.6</td><td>0</td><td>1.6</td><td>−3.2</td></tr><tr><th scope="row">4</th><td></td><td>−0.2</td><td>0.5</td><td>4</td><td>−0.5</td></tr></tbody></table>

(g)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 1 |   | 0.4 | −2 | 0.4 | −0.2 |
|   | 4 |   | −0.2 | 0.5 | 4 | −0.5 |
|   | 2 |   | 0.6 | 0 | 1.6 | −3.2 |

(h)

|   | 3 |   | 5 | 5 | 4 | 2 |
| --- | --- | --- | --- | --- | --- | --- |
|   | 1 |   | 0.4 | −2 | 0.4 | −0.2 |
|   | 4 |   | −0.2 | 0.5 | 4 | −0.5 |
|   | 2 |   | 0.6 | 0 | 0.4 | −3 |

(i)$\underset{P}{\begin{pmatrix}0&0&1&0\\1&0&0&0\\0&0&0&1\\0&1&0&0\end{pmatrix}}\,\underset{A}{\begin{pmatrix}2&0&2&0.6\\3&3&4&-2\\5&5&4&2\\-1&-2&3.4&-1\end{pmatrix}}=\underset{L}{\begin{pmatrix}1&0&0&0\\0.4&1&0&0\\-0.2&0.5&1&0\\0.6&0&0.4&1\end{pmatrix}}\,\underset{U}{\begin{pmatrix}5&5&4&2\\0&-2&0.4&-0.2\\0&0&4&-0.5\\0&0&0&-3\end{pmatrix}}$(j)

<a id="b118"></a>

<strong>[Figure 28.2](clrs-28-1.md#b117)</strong> The operation of LUP-DECOMPOSITION. <strong>(a)</strong> The input matrix <em>A</em> with the identity permutation of the rows in yellow on the left. The first step of the algorithm determines that the element 5 highlighted in blue in the third row is the pivot for the first column. <strong>(b)</strong> Rows 1 and 3 are swapped and the permutation is updated. The tan column and row represent <em>v</em> and <em>w</em><sup>T</sup>. <strong>(c)</strong> The vector <em>v</em> is replaced by <em>v</em>/5, and the lower right of the matrix is updated with the Schur complement. Lines divide the matrix into three regions: elements of <em>U</em> (above), elements of <em>L</em> (left), and elements of the Schur complement (lower right). <strong>(d)–(f)</strong> The second step. <strong>(g)–(i)</strong> The third step. No further changes occur on the fourth (final) step. <strong>(j)</strong> The LUP decomposition <em>PA</em> = <em>LU</em>.

<a id="b119"></a>

Because of its triply nested loop structure, LUP-DECOMPOSITION has a running time of Θ(<em>n</em><sup>3</sup>), which is the same as that of LU-DECOMPOSITION. Thus, pivoting costs at most a constant factor in time.

<a id="b120"></a>

### Exercises

<a id="b121"></a>

<strong>28.1-1</strong> Solve the equation

<a id="b122"></a>

$$
\begin{pmatrix}1&0&0\\4&1&0\\-6&5&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}3\\14\\-7\end{pmatrix}
$$

<a id="b123"></a>

by using forward substitution.

<a id="b124"></a>

<strong>28.1-2</strong> Find an LU decomposition of the matrix

<a id="b125"></a>

$$
\begin{pmatrix}4&-5&6\\8&-6&7\\12&-7&12\end{pmatrix}.
$$

<a id="b126"></a>

<strong>28.1-3</strong> Solve the equation

<a id="b127"></a>

$$
\begin{pmatrix}1&5&4\\2&0&3\\5&8&2\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}12\\9\\5\end{pmatrix}
$$

<a id="b128"></a>

by using an LUP decomposition.

<a id="b129"></a>

<strong>28.1-4</strong> Describe the LUP decomposition of a diagonal matrix.

<a id="b130"></a>

<strong>28.1-5</strong> Describe the LUP decomposition of a permutation matrix, and prove that it is unique.

<a id="b131"></a>

<strong>28.1-6</strong> Show that for all <em>n</em> ≥ 1, there exists a singular <em>n</em> × <em>n</em> matrix that has an LU decomposition.

<a id="b132"></a>

<strong>28.1-7</strong> In LU-DECOMPOSITION, is it necessary to perform the outermost <strong>for</strong> loop iteration when <em>k</em> = <em>n</em>? How about in LUP-DECOMPOSITION?
