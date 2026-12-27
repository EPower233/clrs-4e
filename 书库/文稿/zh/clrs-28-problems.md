# 思考题

原版第 1094–1096 页 · [English](../en/clrs-28-problems.md) · [目录](../目录.md)

<a id="b0"></a>

28-1 三对角线性方程组

<a id="b1"></a>

考虑三对角矩阵

<a id="b2"></a>

$$
A=\begin{pmatrix}1&-1&0&0&0\\-1&2&-1&0&0\\0&-1&2&-1&0\\0&0&-1&2&-1\\0&0&0&-1&2\end{pmatrix}.
$$

<a id="b3"></a>

a. 求 <em>A</em> 的一个 LU 分解。

<a id="b4"></a>

b. 用前代和回代求解方程 <em>Ax</em> = ( 1 1 1 1 1 )<sup>T</sup>。

<a id="b5"></a>

c. 求 <em>A</em> 的逆矩阵。

<a id="b6"></a>

d. 对任意 <em>n</em> × <em>n</em> 对称正定三对角矩阵 <em>A</em> 和任意 <em>n</em> 维向量 <em>b</em>，说明如何通过 LU 分解在 <em>O</em>(<em>n</em>) 时间内求解方程 <em>Ax</em> = <em>b</em>。论证在最坏情况下，任何需要构造 <em>A</em><sup>−1</sup> 的方法的渐近代价都更高。

<a id="b7"></a>

e. 对任意 <em>n</em> × <em>n</em> 非奇异三对角矩阵 <em>A</em> 和任意 <em>n</em> 维向量 <em>b</em>，说明如何通过 LUP 分解在 <em>O</em>(<em>n</em>) 时间内求解方程 <em>Ax</em> = <em>b</em>。

<a id="b8"></a>

28-2 样条

<a id="b9"></a>

用曲线对一组点进行插值的一种实用方法是采用三次样条。给定由 <em>n</em> + 1 个点值对组成的集合 {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) : <em>i</em> = 0, 1, … , <em>n</em>}，其中 <em>x</em><sub>0</sub> &lt; <em>x</em><sub>1</sub> &lt; ⋯ &lt; <em>x</em><sub><em>n</em></sub>。目标是用一条分段三次曲线（样条）<em>f</em>(<em>x</em>) 拟合这些点。也就是说，曲线 <em>f</em>(<em>x</em>) 由 <em>n</em> 个三次多项式 <em>f</em><sub><em>i</em></sub>(<em>x</em>) = <em>a</em><sub><em>i</em></sub> + <em>b</em><sub><em>i</em></sub><em>x</em> + <em>c</em><sub><em>i</em></sub><em>x</em><sup>2</sup> + <em>d</em><sub><em>i</em></sub><em>x</em><sup>3</sup> 组成，其中 <em>i</em> = 0, 1，…，<em>n</em> − 1。若 <em>x</em> 落在范围 <em>x</em><sub><em>i</em></sub> ≤ <em>x</em> ≤ <em>x</em><sub><em>i</em>+1</sub> 内，则曲线的值由 <em>f</em>(<em>x</em>) = <em>f</em><sub><em>i</em></sub>(<em>x</em> − <em>x</em><sub><em>i</em></sub>) 给出。各个三次多项式相互“拼接”的点 <em>x</em><sub><em>i</em></sub> 称为样条结点。为简单起见，假设对 <em>i</em> = 0, 1，…，<em>n</em> 都有 <em>x</em><sub><em>i</em></sub> = <em>i</em>。

<a id="b10"></a>

为保证 <em>f</em>(<em>x</em>) 连续，要求

<a id="b11"></a>

<em>f</em>(<em>x</em><sub><em>i</em></sub>) = <em>f</em><sub><em>i</em></sub>(0) = <em>y</em><sub><em>i</em></sub>,<br><em>f</em>(<em>x</em><sub><em>i</em>+1</sub>) = <em>f</em><sub><em>i</em></sub>(1) = <em>y</em><sub><em>i</em>+1</sub>

<a id="b12"></a>

对 <em>i</em> = 0, 1，…，<em>n</em> − 1 成立。为保证 <em>f</em>(<em>x</em>) 足够光滑，还要求一阶导数在每个样条结点处连续，即

<a id="b13"></a>

f′(x<sub>i+1</sub>) = f′<sub>i</sub>(1) = f′<sub>i+1</sub>(0)

<a id="b14"></a>

$\text{对 }i=0,1,\ldots,n-2\text{ 成立。}$

<a id="b15"></a>

a. 假设对 <em>i</em> = 0, 1，…，<em>n</em>，除了点值对 {(<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)} 外，还给出了每个样条结点处的一阶导数 <em>D</em><sub><em>i</em></sub> = <em>f</em>′(<em>x</em><sub><em>i</em></sub>)。用 <em>y</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em>+1</sub>, <em>D</em><sub><em>i</em></sub> 和 <em>D</em><sub><em>i</em>+1</sub> 表示各个系数 <em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>, <em>c</em><sub><em>i</em></sub> 和 <em>d</em><sub><em>i</em></sub>。（记住 <em>x</em><sub><em>i</em></sub> = <em>i</em>。）根据这些点值对和一阶导数，计算出 4<em>n</em> 个系数需要多长时间？

<a id="b16"></a>

剩下的问题是如何选取 <em>f</em>(<em>x</em>) 在各个样条结点处的一阶导数。一种方法是要求二阶导数在各个样条结点处连续，即

<a id="b17"></a>

f″(x<sub>i+1</sub>) = f″<sub>i</sub>(1) = f″<sub>i+1</sub>(0)

<a id="b18"></a>

其中 <em>i</em> = 0, 1，…，<em>n</em>−2。对于首尾两个节点，假设 f″(x<sub>0</sub>) = f<sub>0</sub>″(0) = 0 且 f″(x<sub>n</sub>) = f<sub>n−1</sub>″(1) = 0。这些假设使 <em>f</em>(<em>x</em>) 成为自然三次样条。

<a id="b19"></a>

b. 利用二阶导数的连续性约束证明，对 <em>i</em> = 1, 2，…，<em>n</em> − 1，有

<a id="b20"></a>

D<sub>i−1</sub> + 4D<sub>i</sub> + D<sub>i+1</sub> = 3(y<sub>i+1</sub> − y<sub>i−1</sub>).  (28.23)

<a id="b21"></a>

c. 证明

<a id="b22"></a>

2D<sub>0</sub> + D<sub>1</sub> = 3(y<sub>1</sub> − y<sub>0</sub>),  (28.24)<br>D<sub>n−1</sub> + 2D<sub>n</sub> = 3(y<sub>n</sub> − y<sub>n−1</sub>).  (28.25)

<a id="b23"></a>

d. 将方程组 (28.23)–(28.25) 改写成包含未知向量 <em>D</em> = (<em>D</em><sub>0</sub> <em>D</em><sub>1</sub> <em>D</em><sub>2</sub> ⋯ <em>D</em><sub><em>n</em></sub>)<sup>T</sup> 的矩阵方程。你的方程中的矩阵具有什么性质？

<a id="b24"></a>

e. 说明对于一组 <em>n</em> + 1 个点值对，可以在 <em>O</em>(<em>n</em>) 时间内用自然三次样条进行插值（见[思考题 28-1](clrs-28-problems.md#b0)）。

<a id="b25"></a>

f. 对于满足 <em>x</em><sub>0</sub> &lt; <em>x</em><sub>1</sub> &lt; ⋯ &lt; <em>x</em><sub><em>n</em></sub> 的 <em>n</em> + 1 个点 (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)，即使 <em>x</em><sub><em>i</em></sub> 未必等于 <em>i</em>，也要说明如何确定一条对这些点进行插值的自然三次样条。你的方法必须求解什么矩阵方程？算法的运行时间是多少？
