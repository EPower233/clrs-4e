# 练习 14.2-4 解答

原版第 184 页 · [English](../en/clrs-sup-3-s-14-2-4.md) · [目录](../目录.md)

[原题](clrs-14-2.md#b54)

<a id="b0"></a>

子问题图的顶点为有序对 v<sub>ij</sub>，其中 i ≤ j。若 i = j，则 v<sub>ij</sub> 没有出边。若 i &lt; j，则对每个满足 i ≤ k &lt; j 的 k，子问题图都包含边 (v<sub>ij</sub>, v<sub>ik</sub>) 和 (v<sub>ij</sub>, v<sub>k +1, j</sub>)。这些边表示，要解决对乘积 A<sub>i</sub> ⋯ A<sub>j</sub> 最优加括号的子问题，就需要解决对乘积 A<sub>i</sub> ⋯ A<sub>k</sub> 和 A<sub>k +1</sub> ⋯ A<sub>j</sub> 分别最优加括号的子问题。顶点数为

<a id="b1"></a>

$$
\sum_{i=1}^n\sum_{j=i}^n1=\frac{n(n+1)}2,
$$

<a id="b2"></a>

边数为

<a id="b3"></a>

$$
\sum^{n}_{i=1}\sum^{n}_{j=i}(j-i)=\sum^{n}_{i=1}\sum^{n-i}_{t=0}t
$$

（代入 t = j − i）

<a id="b4"></a>

$$
=\sum_{i=1}^n\frac{(n-i)(n-i+1)}2.
$$

<a id="b5"></a>

代入 r = n − i 并颠倒求和顺序，得到

<a id="b6"></a>

$$
\begin{aligned}&\sum_{i=1}^{n}\frac{(n-i)(n-i+1)}{2}\\&\;=\frac{1}{2}\sum_{r=0}^{n-1}(r^2+r)\end{aligned}
$$

<a id="b7"></a>

$$
\begin{aligned}&=\frac{1}{2}\left(\frac{(n-1)n(2n-1)}{6}+\frac{(n-1)n}{2}\right)\\&\quad \text{（由式（A.4）和式（A.1））}\end{aligned}
$$

<a id="b8"></a>

$$
=\frac{(n-1)n(n+1)}6.
$$

<a id="b9"></a>

因此，子问题图有 Θ(n<sup>2</sup>) 个顶点、Θ(n<sup>3</sup>) 条边。
