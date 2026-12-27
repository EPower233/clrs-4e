# 28.1 求解线性方程组

原版第 1061–1077 页 · [English](../en/clrs-28-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.1 求解线性方程组](../../references/clrs.pdf#page=492)

<a id="b0"></a>

许多应用都需要求解线性方程组。线性方程组可以写成矩阵方程，其中矩阵或向量的每个元素都属于某个域，通常是实数域 ℝ。本节讨论如何用一种称为 LUP 分解的方法求解线性方程组。

<a id="b1"></a>

我们从一个含 <em>n</em> 个未知数 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 的线性方程组出发：

<a id="b2"></a>

$$
\begin{array}{rcrcrcrcl}a_{11}x_1&+&a_{12}x_2&+&\cdots&+&a_{1n}x_n&=&b_1,\\a_{21}x_1&+&a_{22}x_2&+&\cdots&+&a_{2n}x_n&=&b_2,\\&&&&&&&\vdots\\a_{n1}x_1&+&a_{n2}x_2&+&\cdots&+&a_{nn}x_n&=&b_n.\end{array}\tag{28.1}
$$

<a id="b3"></a>

方程组 (28.1) 的一个解是 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 的一组取值，使所有方程同时成立。本节只处理恰有 <em>n</em> 个方程、<em>n</em> 个未知数的情形。

<a id="b4"></a>

接下来，把方程组 (28.1) 改写成矩阵向量方程

<a id="b5"></a>

$$
\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{pmatrix}\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}=\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}
$$

<a id="b6"></a>

或者等价地，令 <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), <em>x</em> = (<em>x</em><sub><em>i</em></sub>) 和 <em>b</em> = (<em>b</em><sub><em>i</em></sub>)，将其写成

<a id="b7"></a>

Ax = b.  (28.2)

<a id="b8"></a>

如果 <em>A</em> 非奇异，它就有逆矩阵 <em>A</em><sup>−1</sup>，并且

<a id="b9"></a>

x = A<sup>−1</sup>b  (28.3)

<a id="b10"></a>

就是解向量。可以如下证明 <em>x</em> 是方程 (28.2) 的唯一解。如果有两个解 <em>x</em> 和 <em>x</em>′，则 <em>Ax</em> = <em>Ax</em>′ = <em>b</em>。令 <em>I</em> 表示单位矩阵，有

<a id="b11"></a>

<em>x</em> = <em>Ix</em> = (<em>A</em><sup>−1</sup><em>A</em>)<em>x</em> = <em>A</em><sup>−1</sup>(<em>Ax</em>) = <em>A</em><sup>−1</sup>(<em>Ax</em>′) = (<em>A</em><sup>−1</sup><em>A</em>)<em>x</em>′ = <em>Ix</em>′ = <em>x</em>′.

<a id="b12"></a>

本节重点讨论 <em>A</em> 非奇异的情形，或者等价地说（由第 1220 页的[定理 D.1](clrs-d-2.md#b12)），<em>A</em> 的秩等于未知数个数 <em>n</em> 的情形。不过，其他几种可能的情形也值得简要讨论。如果方程个数少于未知数个数 <em>n</em>，或者更一般地，如果 <em>A</em> 的秩小于 <em>n</em>，就称该方程组是欠定的。欠定方程组通常有无穷多个解，但若各方程不相容，也可能根本无解。如果方程个数超过未知数个数 <em>n</em>，就称该方程组是超定的，它可能不存在任何解。[第 28.3 节](clrs-28-3.md)将讨论一个重要问题，即如何求出超定线性方程组的良好近似解。

<a id="b13"></a>

现在回到求解含 <em>n</em> 个方程、<em>n</em> 个未知数的方程组 <em>Ax</em> = <em>b</em> 这一问题。一种方案是先算出 <em>A</em><sup>−1</sup>，再根据式 (28.3)，用 <em>A</em><sup>−1</sup> 左乘 <em>b</em>，得到 <em>x</em> = <em>A</em><sup>−1</sup><em>b</em>。这种方法在实际应用中存在数值不稳定的问题。幸运的是，另一种方法 LUP 分解具有数值稳定性，而且在实际应用中速度也更快。

<a id="b14"></a>

### LUP 分解概述

<a id="b15"></a>

LUP 分解的思路是找出三个 <em>n</em> × <em>n</em> 矩阵 <em>L</em>, <em>U</em> 和 <em>P</em>，使得

<a id="b16"></a>

PA = LU,  (28.4)

<a id="b17"></a>

其中

<a id="b18"></a>

- <em>L</em> 是单位下三角矩阵，

<a id="b19"></a>

- <em>U</em> 是上三角矩阵，并且

<a id="b20"></a>

- <em>P</em> 是置换矩阵。

<a id="b21"></a>

我们把满足式 (28.4) 的矩阵 <em>L</em>, <em>U</em> 和 <em>P</em> 称为矩阵 <em>A</em> 的一个 LUP 分解。我们将证明，每个非奇异矩阵 <em>A</em> 都有这样的分解。

<a id="b22"></a>

计算矩阵 <em>A</em> 的 LUP 分解的好处在于，三角线性方程组可以高效求解，而矩阵 <em>L</em> 和 <em>U</em> 都是三角矩阵。若已有 <em>A</em> 的一个 LUP 分解，只需求解三角线性方程组，就能按以下方法解出方程 (28.2), <em>Ax</em> = <em>b</em>。用 <em>P</em> 左乘 <em>Ax</em> = <em>b</em> 的两边，得到等价方程 PAx = <em>Pb</em>。根据第 1219 页的[练习 D.1-4](clrs-d-1.md#b67)，用置换矩阵左乘两边，相当于对方程组 (28.1) 中的方程重新排序。根据分解式 (28.4)，用 <em>LU</em> 替换 <em>PA</em> 得到

<a id="b23"></a>

LUx = <em>Pb</em>。

<a id="b24"></a>

现在，只需求解两个三角线性方程组，就能解出这个方程。定义 <em>y</em> = <em>Ux</em>，其中 <em>x</em> 是所求的解向量。首先，求解下三角方程组

<a id="b25"></a>

Ly = Pb  (28.5)

<a id="b26"></a>

用一种称为“前代”的方法求出未知向量 <em>y</em>。求出 <em>y</em> 后，再求解上三角方程组

<a id="b27"></a>

Ux = y  (28.6)

<a id="b28"></a>

用一种称为“回代”的方法求出未知向量 <em>x</em>。为什么这个过程能解出 <em>Ax</em> = <em>b</em>？因为置换矩阵 <em>P</em> 可逆（见第 1223 页的[练习 D.2-3](clrs-d-2.md#b46)），用 <em>P</em> <sup>−1</sup> 左乘式 (28.4) 的两边得到 <em>P</em><sup>−1</sup><em>PA</em> = <em>P</em><sup>−1</sup><em>LU</em>，从而

<a id="b29"></a>

A = P<sup>−1</sup>LU.  (28.7)

<a id="b30"></a>

因此，满足 <em>Ux</em> = <em>y</em> 的向量 <em>x</em> 就是 <em>Ax</em> = <em>b</em> 的解：

<a id="b31"></a>

<em>Ax</em> = <em>P</em><sup>−1</sup> LUx（由式 (28.7) 得）

<a id="b32"></a>

> = <em>P</em><sup>−1</sup><em>Ly</em>（由式 (28.6) 得）<br> = <em>P</em><sup>−1</sup><em>Pb</em>（由式 (28.5) 得）<br> = <em>b</em>。

<a id="b33"></a>

接下来，我们先说明前代和回代的工作原理，然后再着手解决计算 LUP 分解本身的问题。

<a id="b34"></a>

### 前代与回代

<a id="b35"></a>

给定 <em>L</em>, <em>P</em> 和 <em>b</em>，通过前代可在 Θ(<em>n</em><sup>2</sup>) 时间内求解下三角方程组 (28.5)。与大多数元素为 0 的 <em>n</em> × <em>n</em> 矩阵相比，数组 <em>π</em>\[1 : <em>n</em>\] 能更紧凑地表示置换 <em>P</em>。对于 <em>i</em> = 1, 2，…，<em>n</em>，表项 <em>π</em>\[<em>i</em>\] 表示 <em>P</em><sub><em>i,π</em>\[<em>i</em>\]</sub> = 1，且当 <em>j</em> ≠ <em>π</em>\[<em>i</em>\] 时有 <em>P</em><sub><em>ij</em></sub> = 0。因此，<em>PA</em> 的第 <em>i</em> 行第 <em>j</em> 列的元素为 <em>a</em><sub><em>π</em>\[<em>i</em>\],<em>j</em></sub>，<em>Pb</em> 的第 <em>i</em> 个元素为 <em>b</em><sub><em>π</em>\[<em>i</em>\]</sub>。由于 <em>L</em> 是单位下三角矩阵，矩阵方程 <em>Ly</em> = <em>Pb</em> 等价于以下 <em>n</em> 个方程：

<a id="b36"></a>

$\begin{aligned}y_1&=b_{\pi[1]},\\l_{21}y_1+y_2&=b_{\pi[2]},\\l_{31}y_1+l_{32}y_2+y_3&=b_{\pi[3]},\end{aligned}$

<a id="b37"></a>

⋮

<a id="b38"></a>

$l_{n1}y_1+l_{n2}y_2+l_{n3}y_3+\cdots+y_n=b_{\pi[n]}\,.$

<a id="b39"></a>

从第一个方程直接得到 <em>y</em><sub>1</sub> = <em>b</em><sub><em>π</em>\[1\]</sub>。知道 <em>y</em><sub>1</sub> 的值后，将它代入第二个方程，得到

<a id="b40"></a>

<em>y</em><sub>2</sub> = <em>b</em><sub><em>π</em>\[2\]</sub> − <em>l</em><sub>21</sub><em>y</em><sub>1</sub>.

<a id="b41"></a>

接着，将 <em>y</em><sub>1</sub> 和 <em>y</em><sub>2</sub> 一起代入第三个方程，得到

<a id="b42"></a>

<em>y</em><sub>3</sub> = <em>b</em><sub><em>π</em>\[3\]</sub> − (<em>l</em><sub>31</sub><em>y</em><sub>1</sub> + <em>l</em><sub>32</sub><em>y</em><sub>2</sub>).

<a id="b43"></a>

一般来说，将 <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>，…，<em>y</em><sub><em>i</em>−1</sub> 依次“向前”代入第 <em>i</em> 个方程，就能解出 <em>y</em><sub><em>i</em></sub>：

<a id="b44"></a>

$$
y_i=b_{\pi[i]}-\sum_{j=1}^{i-1}l_{ij}y_j.
$$

<a id="b45"></a>

求出 <em>y</em> 后，就可以用与前代类似的回代法求出式 (28.6) 中的 <em>x</em>。这一次，先求解第 <em>n</em> 个方程，再倒推至第一个方程。与前代一样，这个过程的运行时间为 Θ(<em>n</em><sup>2</sup>)。由于 <em>U</em> 是上三角矩阵，矩阵方程 <em>Ux</em> = <em>y</em> 等价于以下 <em>n</em> 个方程：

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

因此，可以按如下方式依次求出 <em>x</em><sub><em>n</em></sub>, <em>x</em><sub><em>n</em>−1</sub>，…，<em>x</em><sub>1</sub>

<a id="b52"></a>

$\begin{aligned}x_n&=y_n/u_{n,n},\\x_{n-1}&=(y_{n-1}-u_{n-1,n}x_n)/u_{n-1,n-1},\\x_{n-2}&=(y_{n-2}-(u_{n-2,n-1}x_{n-1}+u_{n-2,n}x_n))/u_{n-2,n-2},\end{aligned}$

<a id="b53"></a>

⋮

<a id="b54"></a>

或者，更一般地写成

<a id="b55"></a>

$$
x_i=\left(y_i-\sum_{j=i+1}^n u_{ij}x_j\right)/u_{ii}.
$$

<a id="b56"></a>

给定 <em>P</em>, <em>L</em>, <em>U</em> 和 <em>b</em>，下一页的过程 LUP-SOLVE 结合前代与回代求出 <em>x</em>。置换矩阵 <em>P</em> 用数组 <em>π</em> 表示。过程先在第 2～3 行用前代求出 <em>y</em>，再在第 4～5 行用回代求出 <em>x</em>。由于每个 <strong>for</strong> 循环中的求和都隐含着一个循环，因此运行时间为 Θ(<em>n</em><sup>2</sup>)。

<a id="b57"></a>

为了举例说明这些方法，考虑由 <em>Ax</em> = <em>b</em> 定义的线性方程组，其中

<a id="b58"></a>

$$
A=\begin{pmatrix}1&2&0\\3&4&4\\5&6&3\end{pmatrix}\quad\text{和}\quad b=\begin{pmatrix}3\\7\\8\end{pmatrix},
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

我们要求出未知量 <em>x</em>。LUP 分解为

<a id="b61"></a>

$$
L=\begin{pmatrix}1&0&0\\0.2&1&0\\0.6&0.5&1\end{pmatrix},\quad U=\begin{pmatrix}5&6&3\\0&0.8&-0.6\\0&0&2.5\end{pmatrix},\quad\text{以及}\quad P=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}.
$$

<a id="b62"></a>

（不妨验证一下 <em>PA</em> = <em>LU</em>。）利用前代，从 <em>Ly</em> = <em>Pb</em> 中解出 <em>y</em>

<a id="b63"></a>

$$
\begin{pmatrix}1&0&0\\0.2&1&0\\0.6&0.5&1\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix}=\begin{pmatrix}8\\3\\7\end{pmatrix},
$$

<a id="b64"></a>

得到

<a id="b65"></a>

$$
y=\begin{pmatrix}8\\1.4\\1.5\end{pmatrix}
$$

<a id="b66"></a>

计算时先求 <em>y</em><sub>1</sub>，再求 <em>y</em><sub>2</sub>，最后求 <em>y</em><sub>3</sub>。然后，利用回代，从 <em>Ux</em> = <em>y</em> 中解出 <em>x</em>

<a id="b67"></a>

$$
\begin{pmatrix}5&6&3\\0&0.8&-0.6\\0&0&2.5\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}8\\1.4\\1.5\end{pmatrix},
$$

<a id="b68"></a>

从而得到所求的答案

<a id="b69"></a>

$$
x=\begin{pmatrix}-1.4\\2.2\\0.6\end{pmatrix}
$$

<a id="b70"></a>

计算时先求 <em>x</em><sub>3</sub>，再求 <em>x</em><sub>2</sub>，最后求 <em>x</em><sub>1</sub>。

<a id="b71"></a>

### 计算 LU 分解

<a id="b72"></a>

给定非奇异矩阵 <em>A</em> 的一个 LUP 分解，就可以用前代和回代求解线性方程组 <em>Ax</em> = <em>b</em>。现在来看看如何高效地计算 <em>A</em> 的 LUP 分解。先从较简单的情形开始，设 <em>A</em> 为 <em>n</em> × <em>n</em> 非奇异矩阵，不含置换矩阵 <em>P</em>（或等价地，<em>P</em> = <em>I</em><sub><em>n</em></sub>，即 <em>n</em> × <em>n</em> 单位矩阵），因此 <em>A</em> = <em>LU</em>。我们称矩阵 <em>L</em> 和 <em>U</em> 构成 <em>A</em> 的一个 LU 分解。

<a id="b73"></a>

为了求出 LU 分解，我们将使用一种称为高斯消元法的过程。先从其他各个方程中减去第一个方程的适当倍数，以消去这些方程中的第一个变量。然后，从第三个及后续各个方程中减去第二个方程的适当倍数，这样就从这些方程中消去了前两个变量。继续这一过程，直到剩下的方程组呈上三角形式，此时得到的系数矩阵就是 <em>U</em>。矩阵 <em>L</em> 则由消去各变量所用的行乘数组成。

<a id="b74"></a>

为了实现这一策略，我们先给出递归形式。输入是一个 <em>n</em> × <em>n</em> 非奇异矩阵 <em>A</em>。若 <em>n</em> = 1，就无须做任何计算，只需取 <em>L</em> = <em>I</em><sub>1</sub> 和 <em>U</em> = <em>A</em>。当 <em>n</em> &gt; 1 时，将 <em>A</em> 分成四块

<a id="b75"></a>

$$
\begin{aligned}A&=\left(\begin{array}{c|ccc}a_{11}&a_{12}&\cdots&a_{1n}\\\hline a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{array}\right)\\&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&A'\end{pmatrix},\end{aligned}\tag{28.8}
$$

<a id="b76"></a>

其中，<em>v</em> = (<em>a</em><sub>21</sub>, <em>a</em><sub>31</sub>, … , <em>a</em><sub><em>n</em>1</sub>) 是一个 (<em>n</em>−1) 维列向量，<em>w</em><sup>T</sup> = (<em>a</em><sub>12</sub>, <em>a</em><sub>13</sub>, … , <em>a</em><sub>1<em>n</em></sub>)<sup>T</sup> 是一个 (<em>n</em> − 1) 维行向量，<em>A</em>′ 是一个 (<em>n</em> − 1) × (<em>n</em> − 1) 矩阵。然后，利用矩阵代数将 <em>A</em> 分解如下（直接做乘法即可验证这些等式）

<a id="b77"></a>

$$
\begin{aligned}A&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&A'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}.\end{aligned}\tag{28.9}
$$

<a id="b78"></a>

式 (28.9) 中第一个和第二个矩阵中的 0 分别为 (<em>n</em> − 1) 维的零行向量和零列向量。<em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> 是一个 (<em>n</em> − 1) × (<em>n</em> − 1) 矩阵，由 <em>v</em> 和 <em>w</em> 的外积的每个元素除以 <em>a</em><sub>11</sub> 得到。因此，它的大小与要从中减去它的矩阵 <em>A</em>′ 相同。相减所得的 (<em>n</em> − 1) × (<em>n</em> − 1) 矩阵

<a id="b79"></a>

A′ − vw<sup>T</sup>/a<sub>11</sub>  (28.10)

<a id="b80"></a>

称为 <em>A</em> 关于 <em>a</em><sub>11</sub> 的舒尔补。

<a id="b81"></a>

我们断言，如果 <em>A</em> 非奇异，那么舒尔补也非奇异。为什么呢？假设这个 (<em>n</em> − 1) × (<em>n</em> − 1) 的舒尔补是奇异的。由[定理 D.1](clrs-d-2.md#b12) 可知，它的行秩严格小于 <em>n</em> − 1。再考虑如下矩阵第一列最下面的 <em>n</em> − 1 个元素

<a id="b82"></a>

$$
\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}
$$

<a id="b83"></a>

它们都为 0，因此这个矩阵最下面的 <em>n</em> − 1 行的行秩必定严格小于 <em>n</em> − 1。于是，整个矩阵的行秩严格小于 <em>n</em>。将第 1223 页的[练习 D.2-8](clrs-d-2.md#b51) 应用于式 (28.9), <em>A</em> 的秩就严格小于 <em>n</em>。由[定理 D.1](clrs-d-2.md#b12) 可推出 <em>A</em> 是奇异的，产生矛盾。

<a id="b84"></a>

由于舒尔补非奇异，它也有 LU 分解，可以递归地求出。设

<a id="b85"></a>

<em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> = <em>L</em>′<em>U</em>′，其中 <em>L</em>′ 是单位下三角矩阵，<em>U</em>′ 是上三角矩阵。于是，<em>A</em> 的 LU 分解为 <em>A</em> = <em>LU</em>，其中

<a id="b86"></a>

$$
L=\begin{pmatrix}1&0\\v/a_{11}&L'\end{pmatrix}\quad\text{和}\quad U=\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&U'\end{pmatrix},
$$

<a id="b87"></a>

这一点可由下式看出

<a id="b88"></a>

$$
\begin{aligned}A&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{11}\end{pmatrix}\quad\text{(由式 (28.9))}\\&=\begin{pmatrix}1&0\\v/a_{11}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&L'U'\end{pmatrix}\\&=\begin{pmatrix}a_{11}&w^{\mathrm T}\\v&vw^{\mathrm T}/a_{11}+L'U'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{11}&L'\end{pmatrix}\begin{pmatrix}a_{11}&w^{\mathrm T}\\0&U'\end{pmatrix}\\&=LU.\end{aligned}
$$

<a id="b89"></a>

由于 <em>L</em>′ 是单位下三角矩阵，<em>L</em> 也是单位下三角矩阵。由于 <em>U</em>′ 是上三角矩阵，<em>U</em> 也是上三角矩阵。

<a id="b90"></a>

当然，如果 <em>a</em><sub>11</sub> = 0，这种方法就行不通，因为它会除以 0。

<a id="b91"></a>

如果舒尔补 <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub> 最左上角的元素为 0，这种方法也行不通，因为下一步递归将以该元素为除数。LU 分解中每一步的分母称为主元，它们位于矩阵 <em>U</em> 的主对角线上。我们将在下文看到，LUP 分解中引入的置换矩阵 <em>P</em> 提供了避免除以 0 的方法。利用置换避免除以 0（或除以可能导致数值不稳定的小数值），称为选主元。

<a id="b92"></a>

对称正定矩阵是一类重要的矩阵，对这类矩阵做 LU 分解总能得到正确结果。在上述递归策略中，对这类矩阵无须通过选主元来避免除以 0。[第 28.3 节](clrs-28-3.md)将证明这个结论和其他几个结论。

<a id="b93"></a>

过程 LU-DECOMPOSITION 的伪代码遵循上述递归策略，只是用迭代循环代替了递归。（这种变换是“尾递归”过程的一种标准优化方法。尾递归过程的最后一个操作是递归调用自身。见第 202 页的[思考题 7-5](clrs-7-problems.md#b38)。）该过程将矩阵 <em>U</em> 对角线下方的元素初始化为 0，将矩阵 <em>L</em> 对角线上的元素初始化为 1、对角线上方的元素初始化为 0。每次迭代处理一个方形子矩阵，以它最左上角的元素为主元，计算向量 <em>v</em> 和 <em>w</em> 以及舒尔补。这个舒尔补就是下一次迭代要处理的方形子矩阵。

<a id="b94"></a>

```
LU-DECOMPOSITION(A, n)
 1  let L and U be new n × n matrices
 2  initialize U with 0s below the diagonal
 3  initialize L with 1s on the diagonal and 0s above the diagonal
 4  for k = 1 to n
 5      u_{kk} = a_{kk}
 6      for i = k + 1 to n
 7          l_{ik} = a_{ik}/a_{kk}   // a_{ik} 存放 v_{i}
 8          u_{ki} = a_{ki}   // a_{ki} 存放 w_{i}
 9      for i = k + 1 to n   // 计算舒尔补……
10          for j = k + 1 to n
11              a_{ij} = a_{ij} − l_{ik}u_{kj}   // ……并将其存回 A
12  return L and U
```

<a id="b95"></a>

上述描述的每一步递归都在第 4～11 行外层 <strong>for</strong> 循环的一次迭代中完成。在此循环内，第 5 行确定主元为 <em>u</em><sub><em>kk</em></sub> = <em>a</em><sub><em>kk</em></sub>。第 6～8 行的 <strong>for</strong> 循环（当 <em>k</em> = <em>n</em> 时不执行）利用向量 <em>v</em> 和 <em>w</em> 更新 <em>L</em> 和 <em>U</em>。第 7 行确定 <em>L</em> 对角线下方的元素，将 <em>v</em><sub><em>i</em></sub>/<em>a</em><sub><em>kk</em></sub> 存入 <em>l</em><sub><em>ik</em></sub>。第 8 行计算 <em>U</em> 对角线上方的元素，将 <em>w</em><sub><em>i</em></sub> 存入 <em>u</em><sub><em>ki</em></sub>。最后，第 9～11 行计算舒尔补的各个元素，并将它们存回矩阵 <em>A</em>。（第 11 行无须再除以 <em>a</em><sub><em>kk</em></sub>，因为第 7 行计算 <em>l</em><sub><em>ik</em></sub> 时已经除过了。）由于第 11 行位于三层嵌套循环中，LU-DECOMPOSITION 的运行时间为 Θ(<em>n</em><sup>3</sup>)。

<a id="b96"></a>

[图 28.1](clrs-28-1.md#b97) 展示了 LU-DECOMPOSITION 的执行过程。图中采用了该过程的一种标准优化方法，将 <em>L</em> 和 <em>U</em> 的有效元素原地存储在矩阵 <em>A</em> 中。每个元素 <em>a</em><sub><em>ij</em></sub> 或者对应于 <em>l</em><sub><em>ij</em></sub>（若 <em>i</em> &gt; <em>j</em>），或者对应于 <em>u</em><sub><em>ij</em></sub>（若 <em>i</em> ≤ <em>j</em>），因此过程终止时，矩阵 <em>A</em> 同时存放了 <em>L</em> 和 <em>U</em>。要从 LU-DECOMPOSITION 过程的伪代码得到这一优化方法的伪代码，只需把对 <em>l</em> 或 <em>u</em> 的每一处引用都换成对 <em>a</em> 的引用。你可以验证，这一变换保持了算法的正确性。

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

<strong>[图 28.1](clrs-28-1.md#b97)</strong> LU-DECOMPOSITION 的执行过程。(a) 矩阵 <em>A</em>。(b) 第 4～11 行的外层 <strong>for</strong> 循环第一次迭代的结果。用蓝色突出显示的元素 <em>a</em><sub>11</sub> = 2 是主元，浅褐色的列为 <em>v</em>/<em>a</em><sub>11</sub>，浅褐色的行为 <em>w</em><sup>T</sup>。水平线上方是目前已算出的 <em>U</em> 的元素，竖线左边是已算出的 <em>L</em> 的元素。右下方是舒尔补矩阵 <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub>11</sub>。(c) 外层 <strong>for</strong> 循环对图 (b) 中的舒尔补矩阵进行下一次迭代的结果。用蓝色突出显示的元素 <em>a</em><sub>22</sub> = 4 是主元，浅褐色的列和行分别为 <em>v</em>/<em>a</em><sub>22</sub> 和 <em>w</em><sup>T</sup>（按舒尔补的分块方式）。图中的线将矩阵划分为目前已算出的 <em>U</em> 的元素（上方）、目前已算出的 <em>L</em> 的元素（左侧）以及新的舒尔补（右下方）。(d) 再进行一次迭代后，矩阵 <em>A</em> 分解完毕。（递归终止时，新舒尔补中的元素 3 成为 <em>U</em> 的一部分。）(e) 分解结果 <em>A</em> = <em>LU</em>。

<a id="b99"></a>

### 计算 LUP 分解

<a id="b100"></a>

如果传给 LU-DECOMPOSITION 的矩阵的对角线上有 0，那么该过程就会试图除以 0，造成灾难性的后果。即使对角线上没有 0，但若含有绝对值很小的数，除以这样的数也可能引起数值不稳定。因此，LUP 分解会选择能找到的绝对值最大的元素作为主元。

<a id="b101"></a>

在 LUP 分解中，输入是一个 <em>n</em> × <em>n</em> 非奇异矩阵 <em>A</em>，目标是求出置换矩阵 <em>P</em>、单位下三角矩阵 <em>L</em> 和上三角矩阵 <em>U</em>，使得 <em>PA</em> = <em>LU</em>。在像 LU 分解那样对矩阵 <em>A</em> 分块之前，LUP 分解先将第一列中的某个非零元素（记为 <em>a</em><sub><em>k</em>1</sub>）移到矩阵的 (1, 1) 位置。为了获得最高的数值稳定性，LUP 分解选取第一列中绝对值最大的元素作为 <em>a</em><sub><em>k</em>1</sub>。（第一列不可能全为 0，否则由第 1221 页的[定理 D.4](clrs-d-2.md#b23) 和[定理 D.5](clrs-d-2.md#b31) 可知，<em>A</em> 的行列式为 0，因而它将是奇异矩阵。）为了保持方程组不变，LUP 分解将第 1 行与第 <em>k</em> 行交换，这等价于在 <em>A</em> 左边乘以一个置换矩阵 <em>Q</em>（第 1219 页的[练习 D.1-4](clrs-d-1.md#b67)）。于是，仿照式 (28.8)，可将 <em>QA</em> 表示为

<a id="b102"></a>

$$
QA=\begin{pmatrix}a_{k1}&w^{\mathrm T}\\v&A'\end{pmatrix},
$$

<a id="b103"></a>

其中，<em>v</em> = (<em>a</em><sub>21</sub>, <em>a</em><sub>31</sub>, … , <em>a</em><sub><em>n</em>1</sub>)，只是用 <em>a</em><sub>11</sub> 替换了 <em>a</em><sub><em>k</em>1</sub>，另有 <em>w</em><sup>T</sup> = (<em>a</em><sub><em>k</em>2</sub>, <em>a</em><sub><em>k</em>3</sub>, … , <em>a</em><sub><em>kn</em></sub>)<sup>T</sup>，且 <em>A</em>′ 为 (<em>n</em> − 1) × (<em>n</em> − 1) 矩阵。由于 <em>a</em><sub><em>k</em>1</sub> ≠ 0，与式 (28.9) 类似的下式保证不会出现除以 0 的情形

<a id="b104"></a>

$$
\begin{aligned}QA&=\begin{pmatrix}a_{k1}&w^{\mathrm T}\\v&A'\end{pmatrix}\\&=\begin{pmatrix}1&0\\v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}.\end{aligned}
$$

<a id="b105"></a>

与 LU 分解一样，若 <em>A</em> 非奇异，那么舒尔补 <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> 也非奇异。因此，可以递归地求出它的一个 LUP 分解，得到单位下三角矩阵 <em>L</em>′、上三角矩阵 <em>U</em>′ 和置换矩阵 <em>P</em>′，使得

<a id="b106"></a>

<em>P</em>′(<em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub>) = <em>L</em>′<em>U</em>′.

<a id="b107"></a>

定义

<a id="b108"></a>

$$
P=\begin{pmatrix}1&0\\0&P'\end{pmatrix}Q,
$$

<a id="b109"></a>

它是一个置换矩阵，因为它是两个置换矩阵的乘积（第 1219 页的[练习 D.1-4](clrs-d-1.md#b67)）。根据 <em>P</em> 的这一定义，得到

<a id="b110"></a>

$$
\begin{aligned}PA&=\begin{pmatrix}1&0\\0&P'\end{pmatrix}QA\\&=\begin{pmatrix}1&0\\0&P'\end{pmatrix}\begin{pmatrix}1&0\\v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&P'\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&A'-vw^{\mathrm T}/a_{k1}\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&P'(A'-vw^{\mathrm T}/a_{k1})\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&I_{n-1}\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&L'U'\end{pmatrix}\\&=\begin{pmatrix}1&0\\P'v/a_{k1}&L'\end{pmatrix}\begin{pmatrix}a_{k1}&w^{\mathrm T}\\0&U'\end{pmatrix}\\&=LU,\end{aligned}
$$

<a id="b111"></a>

这就得到了 LUP 分解。由于 <em>L</em>′ 是单位下三角矩阵，<em>L</em> 也是单位下三角矩阵。由于 <em>U</em>′ 是上三角矩阵，<em>U</em> 也是上三角矩阵。

<a id="b112"></a>

注意，这一推导与 LU 分解的推导有所不同，列向量 <em>v</em>/<em>a</em><sub><em>k</em>1</sub> 和舒尔补 <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> 都要左乘置换矩阵 <em>P</em>′。过程 LUP-DECOMPOSITION 给出了 LUP 分解的伪代码。

<a id="b113"></a>

```
LUP-DECOMPOSITION(A, n)
 1  let π[1 : n] be a new array
 2  for i = 1 to n
 3      π[i] = i   // 将 π 初始化为恒等置换
 4  for k = 1 to n
 5      p = 0
 6      for i = k to n   // 在第 k 列中寻找最大的绝对值
 7          if |a_{ik}| > p
 8              p = |a_{ik}|
 9              k′ = i   // 目前找到的绝对值最大的元素所在的行号
10      if p == 0
11          error “singular matrix”
12      exchange π[k] with π[k′]
13      for i = 1 to n
14          exchange  a_{ki} with a_{k′i}   // 交换第 k 行和第 k′ 行
15      for i = k + 1 to n
16          a_{ik} = a_{ik}/a_{kk}
17          for j = k + 1 to n
18              a_{ij} = a_{ij} − a_{ik}a_{kj}   // 在 A 中原地计算 L 和 U
```

<a id="b114"></a>

与 LU-DECOMPOSITION 一样，过程 LUP-DECOMPOSITION 用迭代循环代替递归。相比直接实现递归的做法，该过程的一项改进是用数组 <em>π</em> 动态维护置换矩阵 <em>P</em>，其中 <em>π</em>\[<em>i</em>\] = <em>j</em> 表示 <em>P</em> 的第 <em>i</em> 行在第 <em>j</em> 列含有一个 1。过程 LUP-DECOMPOSITION 还实现了先前提到的改进，即在矩阵 <em>A</em> 中原地计算 <em>L</em> 和 <em>U</em>。因此，当过程终止时，

<a id="b115"></a>

$$
a_{ij}=\begin{cases}l_{ij}&\text{若 }i>j,\\u_{ij}&\text{若 }i\le j.\end{cases}
$$

<a id="b116"></a>

[图 28.2](clrs-28-1.md#b117) 展示了 LUP-DECOMPOSITION 如何分解矩阵。第 2～3 行初始化数组 <em>π</em>，使它表示恒等置换。第 4～18 行的外层 <strong>for</strong> 循环实现递归，求出左上角位于第 <em>k</em> 行、第 <em>k</em> 列的 (<em>n</em> − <em>k</em> + 1) × (<em>n</em> − <em>k</em> + 1) 子矩阵的一个 LUP 分解。外层循环每次迭代时，第 5～9 行在过程当前处理的 (<em>n</em> − <em>k</em> + 1) × (<em>n</em> − <em>k</em> + 1) 子矩阵的首列（第 <em>k</em> 列）中，找出绝对值最大的元素 <em>a</em><sub><em>k′k</em></sub>。如果当前首列中的所有元素都为 0，第 10～11 行就报告矩阵是奇异的。为了选主元，第 12 行交换 <em>π</em>\[<em>k</em>′\] 与 <em>π</em>\[<em>k</em>\]，第 13～14 行交换 <em>A</em> 的第 <em>k</em> 行与第 <em>k</em>′ 行，从而使选出的主元位于 <em>a</em><sub><em>kk</em></sub> 处。（要交换整行，是因为在前面推导该方法时，除了 <em>A</em>′ − <em>vw</em><sup>T</sup>/<em>a</em><sub><em>k</em>1</sub> 要左乘 <em>P</em>′，<em>v</em>/<em>a</em><sub><em>k</em>1</sub> 也要左乘该矩阵。）最后，第 15～18 行计算舒尔补，方法与 LU-DECOMPOSITION 第 6～11 行基本相同，只是这里的写法实现了原址操作。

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

<strong>[图 28.2](clrs-28-1.md#b117)</strong> LUP-DECOMPOSITION 的执行过程。（a）输入矩阵 <em>A</em>，左侧用黄色标出行的恒等置换。算法的第一步确定第 3 行中用蓝色突出显示的元素 5 为第 1 列的主元。（b）交换第 1 行和第 3 行，并更新置换。浅棕色的列和行分别表示 <em>v</em> 和 <em>w</em><sup>T</sup>。（c）用 <em>v</em>/5 替换向量 <em>v</em>，并用舒尔补更新矩阵的右下部分。图中的线将矩阵划分为 3 个区域，分别是 <em>U</em> 的元素（上方）、<em>L</em> 的元素（左侧）以及舒尔补的元素（右下方）。（d）～（f）第 2 步。（g）～（i）第 3 步。第 4 步（最后一步）不再发生变化。（j）LUP 分解 <em>PA</em> = <em>LU</em>。

<a id="b119"></a>

由于采用了三重嵌套的循环结构，LUP-DECOMPOSITION 的运行时间为 Θ(<em>n</em><sup>3</sup>)，与 LU-DECOMPOSITION 相同。因此，选主元至多使运行时间增加一个常数因子。

<a id="b120"></a>

### 练习

<a id="b121"></a>

<strong>28.1-1</strong> 求解方程

<a id="b122"></a>

$$
\begin{pmatrix}1&0&0\\4&1&0\\-6&5&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}3\\14\\-7\end{pmatrix}
$$

<a id="b123"></a>

要求使用前代法。

<a id="b124"></a>

<strong>28.1-2</strong> 求下列矩阵的一个 LU 分解

<a id="b125"></a>

$$
\begin{pmatrix}4&-5&6\\8&-6&7\\12&-7&12\end{pmatrix}.
$$

<a id="b126"></a>

<strong>28.1-3</strong> 求解方程

<a id="b127"></a>

$$
\begin{pmatrix}1&5&4\\2&0&3\\5&8&2\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}12\\9\\5\end{pmatrix}
$$

<a id="b128"></a>

要求利用 LUP 分解。

<a id="b129"></a>

<strong>28.1-4</strong> 描述对角矩阵的 LUP 分解。

<a id="b130"></a>

<strong>28.1-5</strong> 描述置换矩阵的 LUP 分解，并证明其唯一性。

<a id="b131"></a>

<strong>28.1-6</strong> 证明对所有 <em>n</em> ≥ 1，都存在一个具有 LU 分解的 <em>n</em> × <em>n</em> 奇异矩阵。

<a id="b132"></a>

<strong>28.1-7</strong> 在 LU-DECOMPOSITION 中，是否有必要执行最外层 <strong>for</strong> 循环在 <em>k</em> = <em>n</em> 时的那次迭代？在 LUP-DECOMPOSITION 中又如何？
