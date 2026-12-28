# Problems

Source pages 1094–1096 · [中文](../zh/clrs-28-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>28-1 Tridiagonal systems of linear equations</em></strong>

<a id="b1"></a>

Consider the tridiagonal matrix

<a id="b2"></a>

$$
A=\begin{pmatrix}1&-1&0&0&0\\-1&2&-1&0&0\\0&-1&2&-1&0\\0&0&-1&2&-1\\0&0&0&-1&2\end{pmatrix}.
$$

<a id="b3"></a>

<strong><em>a.</em></strong> Find an LU decomposition of <em>A</em>.

<a id="b4"></a>

<strong><em>b.</em></strong> Solve the equation <em>Ax</em> = ( 1 1 1 1 1 )<sup>T</sup> by using forward and back substitution.

<a id="b5"></a>

<strong><em>c.</em></strong> Find the inverse of <em>A</em>.

<a id="b6"></a>

<strong><em>d.</em></strong> Show how to solve the equation <em>Ax</em> = <em>b</em> for any <em>n</em> × <em>n</em> symmetric positive-definite, tridiagonal matrix <em>A</em> and any <em>n</em>-vector <em>b</em> in <em>O</em>(<em>n</em>) time by performing an LU decomposition. Argue that any method based on forming <em>A</em><sup>−1</sup> is asymptotically more expensive in the worst case.

<a id="b7"></a>

<strong><em>e.</em></strong> Show how to solve the equation <em>Ax</em> = <em>b</em> for any <em>n</em> × <em>n</em> nonsingular, tridiagonal matrix <em>A</em> and any <em>n</em>-vector <em>b</em> in <em>O</em>(<em>n</em>) time by performing an LUP decomposition.

<a id="b8"></a>

<strong><em>28-2 Splines</em></strong>

<a id="b9"></a>

A practical method for interpolating a set of points with a curve is to use <strong><em>cubic splines</em></strong>. You are given a set {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) : <em>i</em> = 0, 1, … , <em>n</em>} of <em>n</em> + 1 point-value pairs, where <em>x</em><sub>0</sub> &lt; <em>x</em><sub>1</sub> &lt; ⋯ &lt; <em>x</em><sub><em>n</em></sub>. Your goal is to fit a piecewise-cubic curve (spline) <em>f</em>(<em>x</em>) to the points. That is, the curve <em>f</em>(<em>x</em>) is made up of <em>n</em> cubic polynomials <em>f</em><sub><em>i</em></sub>(<em>x</em>) = <em>a</em><sub><em>i</em></sub> + <em>b</em><sub><em>i</em></sub><em>x</em> + <em>c</em><sub><em>i</em></sub><em>x</em><sup>2</sup> + <em>d</em><sub><em>i</em></sub><em>x</em><sup>3</sup> for <em>i</em> = 0, 1, … , <em>n</em> − 1, where if <em>x</em> falls in the range <em>x</em><sub><em>i</em></sub> ≤ <em>x</em> ≤ <em>x</em><sub><em>i</em>+1</sub>, then the value of the curve is given by <em>f</em>(<em>x</em>) = <em>f</em><sub><em>i</em></sub>(<em>x</em> − <em>x</em><sub><em>i</em></sub>). The points <em>x</em><sub><em>i</em></sub> at which the cubic polynomials are “pasted” together are called <strong><em>knots</em></strong>. For simplicity, assume that <em>x</em><sub><em>i</em></sub> = <em>i</em> for <em>i</em> = 0, 1, … , <em>n</em>.

<a id="b10"></a>

To ensure continuity of <em>f</em>(<em>x</em>), require that

<a id="b11"></a>

<em>f</em>(<em>x</em><sub><em>i</em></sub>) = <em>f</em><sub><em>i</em></sub>(0) = <em>y</em><sub><em>i</em></sub>,<br><em>f</em>(<em>x</em><sub><em>i</em>+1</sub>) = <em>f</em><sub><em>i</em></sub>(1) = <em>y</em><sub><em>i</em>+1</sub>

<a id="b12"></a>

for <em>i</em> = 0, 1, … , <em>n</em> − 1. To ensure that <em>f</em>(<em>x</em>) is sufficiently smooth, also require the first derivative to be continuous at each knot:

<a id="b13"></a>

f′(x<sub>i+1</sub>) = f′<sub>i</sub>(1) = f′<sub>i+1</sub>(0)

<a id="b14"></a>

$\text{for }i=0,1,\ldots,n-2\,.$

<a id="b15"></a>

<strong><em>a.</em></strong> Suppose that for <em>i</em> = 0, 1, … , <em>n</em>, in addition to the point-value pairs {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)}, you are also given the first derivative <em>D</em><sub><em>i</em></sub> = <em>f</em>′(<em>x</em><sub><em>i</em></sub>) at each knot. Express each coefficient <em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>, <em>c</em><sub><em>i</em></sub>, and <em>d</em><sub><em>i</em></sub> in terms of the values <em>y</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em>+1</sub>, <em>D</em><sub><em>i</em></sub>, and <em>D</em><sub><em>i</em>+1</sub>. (Remember that <em>x</em><sub><em>i</em></sub> = <em>i</em>.) How quickly can you compute the 4<em>n</em> coefficients from the point-value pairs and first derivatives?

<a id="b16"></a>

The question remains of how to choose the first derivatives of <em>f</em>(<em>x</em>) at the knots. One method is to require the second derivatives to be continuous at the knots:

<a id="b17"></a>

f″(x<sub>i+1</sub>) = f″<sub>i</sub>(1) = f″<sub>i+1</sub>(0)

<a id="b18"></a>

for <em>i</em> = 0, 1, … , <em>n</em>−2. At the first and last knots, assume that f″(x<sub>0</sub>) = f<sub>0</sub>″(0) = 0 and f″(x<sub>n</sub>) = f<sub>n−1</sub>″(1) = 0. These assumptions make <em>f</em>(<em>x</em>) a <strong><em>natural</em></strong> cubic spline.

<a id="b19"></a>

<strong><em>b.</em></strong> Use the continuity constraints on the second derivative to show that for <em>i</em> = 1, 2, … , <em>n</em> − 1,

<a id="b20"></a>

D<sub>i−1</sub> + 4D<sub>i</sub> + D<sub>i+1</sub> = 3(y<sub>i+1</sub> − y<sub>i−1</sub>).  (28.23)

<a id="b21"></a>

<strong><em>c.</em></strong> Show that

<a id="b22"></a>

2D<sub>0</sub> + D<sub>1</sub> = 3(y<sub>1</sub> − y<sub>0</sub>),  (28.24)<br>D<sub>n−1</sub> + 2D<sub>n</sub> = 3(y<sub>n</sub> − y<sub>n−1</sub>).  (28.25)

<a id="b23"></a>

<strong><em>d.</em></strong> Rewrite equations (28.23)–(28.25) as a matrix equation involving the vector <em>D</em> = (<em>D</em><sub>0</sub> <em>D</em><sub>1</sub> <em>D</em><sub>2</sub> ⋯ <em>D</em><sub><em>n</em></sub>)<sup>T</sup> of unknowns. What attributes does the matrix in your equation have?

<a id="b24"></a>

<strong><em>e.</em></strong> Argue that a natural cubic spline can interpolate a set of <em>n</em> + 1 point-value pairs in <em>O</em>(<em>n</em>) time (see [Problem 28-1](clrs-28-problems.md#b0)).

<a id="b25"></a>

<strong><em>f.</em></strong> Show how to determine a natural cubic spline that interpolates a set of <em>n</em> + 1 points (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) satisfying <em>x</em><sub>0</sub> &lt; <em>x</em><sub>1</sub> &lt; ⋯ &lt; <em>x</em><sub><em>n</em></sub>, even when <em>x</em><sub><em>i</em></sub> is not necessarily equal to <em>i</em>. What matrix equation must your method solve, and how quickly does your algorithm run?
