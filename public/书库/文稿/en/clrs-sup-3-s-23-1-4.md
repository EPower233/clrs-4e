# Solution to Exercise 23.1-4

Source pages 337–338 · [中文](../zh/clrs-sup-3-s-23-1-4.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b52)

<a id="b0"></a>

To show that matrix multiplication, as used in `EXTEND-SHORTEST-PATHS`, is associative, we first establish two properties of the operations:

<a id="b1"></a>

- min {x, y} + z = min {x + z, y + z} (addition distributes over min).

<a id="b2"></a>

- min {min {x, y}, z} = min {x, min {y, z}} (associativity of min).

<a id="b3"></a>

We need to show that using the operations + and min in place of ⋅ and +, we have that (AB)C = A(BC), where A, B, and C are conforming matrices. In this application, and to keep things simple, we assume that each matrix is n × n.

<a id="b4"></a>

Let Y = (y<sub>ij</sub>) = (AB)C and X = (x<sub>ik</sub>) = AB, so that Y = XC = (AB)C. We have

<a id="b5"></a>

$$
\begin{aligned}x_{ik}&=\min_{1\le p\le n}\{a_{ip}+b_{pk}\}\\ y_{ij}&=\min_{1\le k\le n}\{x_{ik}+c_{kj}\}\\ &=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+b_{pk}\}+c_{kj}\right\}\end{aligned}
$$

<a id="b6"></a>

$$
=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

 (+ distributes over min).

<a id="b7"></a>

Now, let T = (t<sub>ij</sub>) = A(BC) and S = (s<sub>pj</sub>) = BC, so that T = AS = A(BC). We have

<a id="b8"></a>

$$
\begin{aligned}s_{pj}&=\min_{1\le k\le n}\{b_{pk}+c_{kj}\}\\ t_{ij}&=\min_{1\le p\le n}\{a_{ip}+s_{pj}\}\\ &=\min_{1\le p\le n}\left\{a_{ip}+\min_{1\le k\le n}\{b_{pk}+c_{kj}\}\right\}\end{aligned}
$$

<a id="b9"></a>

$$
=\min_{1\le p\le n}\left\{\min_{1\le k\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

 (+ distributes over min)

<a id="b10"></a>

$$
=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

 (associativity of min)

<a id="b11"></a>

$$
= y_{ij}.
$$

<a id="b12"></a>

Since y<sub>ij</sub> = t<sub>ij</sub>, we conclude that (AB)C = A(BC), and so this version of matrix multiplication is associative.<br>Editorial note. The three expansions above reproduce a misprint in the solution. For fixed p,k, the expression being minimized is the single sum $a_{ip}+b_{pk}+c_{kj}$. Interchanging the two minima gives the stated result.
