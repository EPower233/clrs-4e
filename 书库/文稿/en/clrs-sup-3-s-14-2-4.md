# Solution to Exercise 14.2-4

Source page 184 · [中文](../zh/clrs-sup-3-s-14-2-4.md) · [目录](../目录.md)

[Question](clrs-14-2.md#b54)

<a id="b0"></a>

The vertices of the subproblem graph are the ordered pairs v<sub>ij</sub>, where i ≤ j. If i = j, then there are no edges out of v<sub>ij</sub>. If i &lt; j, then for every k such that i ≤ k &lt; j, the subproblem graph contains edges (v<sub>ij</sub>, v<sub>ik</sub>) and (v<sub>ij</sub>, v<sub>k +1, j</sub>). These edges indicate that to solve the subproblem of optimally parenthesizing the product A<sub>i</sub> ⋯ A<sub>j</sub>, we need to solve subproblems of optimally parenthesizing the products A<sub>i</sub> ⋯ A<sub>k</sub> and A<sub>k +1</sub> ⋯ A<sub>j</sub>. The number of vertices is

<a id="b1"></a>

$$
\sum_{i=1}^n\sum_{j=i}^n1=\frac{n(n+1)}2,
$$

<a id="b2"></a>

and the number of edges is

<a id="b3"></a>

$$
\sum^{n}_{i=1}\sum^{n}_{j=i}(j-i)=\sum^{n}_{i=1}\sum^{n-i}_{t=0}t
$$

(substituting t = j − i)

<a id="b4"></a>

$$
=\sum_{i=1}^n\frac{(n-i)(n-i+1)}2.
$$

<a id="b5"></a>

Substituting r = n − i and reversing the order of summation, we obtain

<a id="b6"></a>

$$
\begin{aligned}&\sum_{i=1}^{n}\frac{(n-i)(n-i+1)}{2}\\&\;=\frac{1}{2}\sum_{r=0}^{n-1}(r^2+r)\end{aligned}
$$

<a id="b7"></a>

$$
\begin{aligned}&=\frac{1}{2}\left(\frac{(n-1)n(2n-1)}{6}+\frac{(n-1)n}{2}\right)\\&\quad \text{(by equations (A.4) and (A.1))}\end{aligned}
$$

<a id="b8"></a>

$$
=\frac{(n-1)n(n+1)}6.
$$

<a id="b9"></a>

Thus, the subproblem graph has Θ(n<sup>2</sup>) vertices and Θ(n<sup>3</sup>) edges.
