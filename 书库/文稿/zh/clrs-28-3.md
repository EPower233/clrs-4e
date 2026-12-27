# 28.3 对称正定矩阵与最小二乘逼近

原版第 1084–1094 页 · [English](../en/clrs-28-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.3 对称正定矩阵和最小二乘逼近](../../references/clrs.pdf#page=503)

<a id="b0"></a>

对称正定矩阵具有许多有趣而有用的性质。如果一个 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 满足 <em>A</em> = <em>A</em><sup>T</sup>（<em>A</em> 对称），并且对所有 <em>n</em> 维向量 <em>x</em> ≠ 0 都有 <em>x</em><sup>T</sup><em>Ax</em> &gt; 0（<em>A</em> 正定），那么就称它为对称正定矩阵。对称正定矩阵是非奇异的，对它们进行 LU 分解不会发生除以 0 的情况。本节将证明对称正定矩阵的这些性质以及其他一些重要性质。我们还将看到一个有趣的应用，即通过最小二乘逼近来拟合曲线。

<a id="b1"></a>

首先证明的性质也许是最基本的一条。

<a id="b2"></a>

> 引理 28.3

<a id="b3"></a>

任意正定矩阵都是非奇异的。

<a id="b4"></a>

证明　假设矩阵 <em>A</em> 是奇异的。那么，根据第 1221 页的[推论 D.3](clrs-d-2.md#b17)，存在非零向量 <em>x</em> 使得 <em>Ax</em> = 0。因此，<em>x</em><sup>T</sup><em>Ax</em> = 0，<em>A</em> 不可能是正定的。▪

<a id="b5"></a>

要证明对对称正定矩阵 <em>A</em> 进行 LU 分解不会发生除以 0 的情况，就要复杂一些。我们先证明 <em>A</em> 的某些子矩阵所具有的性质。将 <em>A</em> 的 <em>k</em> 阶顺序主子矩阵定义为由 <em>A</em> 的前 <em>k</em> 行与前 <em>k</em> 列交叉处的元素组成的矩阵 <em>A</em><sub><em>k</em></sub>。

<a id="b6"></a>

> 引理 28.4

<a id="b7"></a>

如果 <em>A</em> 是对称正定矩阵，那么 <em>A</em> 的每个顺序主子矩阵都是对称正定的。

<a id="b8"></a>

证明　由于 <em>A</em> 是对称的，每个顺序主子矩阵 <em>A</em><sub><em>k</em></sub> 也都是对称的。下面用反证法证明 <em>A</em><sub><em>k</em></sub> 是正定的。若 <em>A</em><sub><em>k</em></sub> 不是正定的，则存在一个 <em>k</em> 维向量 <em>x</em><sub><em>k</em></sub> ≠ 0，使得 x<sub>k</sub><sup>T</sup>A<sub>k</sub>x<sub>k</sub> ≤ 0。设 <em>A</em> 的大小为 <em>n</em> × <em>n</em>，且

<a id="b9"></a>

$$
A=\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\tag{28.16}
$$

<a id="b10"></a>

其中子矩阵 <em>B</em> 的大小为 (<em>n</em>−<em>k</em>)×<em>k</em>，子矩阵 <em>C</em> 的大小为 (<em>n</em>−<em>k</em>)×(<em>n</em>−<em>k</em>)。定义 <em>n</em> 维向量 x = ( x<sub>k</sub><sup>T</sup> 0 )<sup>T</sup>，即在 <em>x</em><sub><em>k</em></sub> 后面补上 <em>n</em> − <em>k</em> 个 0。于是有

<a id="b11"></a>

$$
\begin{aligned}x^{\mathrm T}Ax&=\begin{pmatrix}x_k^{\mathrm T}&0\end{pmatrix}\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\begin{pmatrix}x_k\\0\end{pmatrix}\\&=\begin{pmatrix}x_k^{\mathrm T}&0\end{pmatrix}\begin{pmatrix}A_k x_k\\Bx_k\end{pmatrix}\\&=x_k^{\mathrm T}A_k x_k\\&\le0,\end{aligned}
$$

<a id="b12"></a>

这与 <em>A</em> 是正定矩阵相矛盾。▪

<a id="b13"></a>

现在转向舒尔补的一些基本性质。设 <em>A</em> 是对称正定矩阵，<em>A</em><sub><em>k</em></sub> 是 <em>A</em> 的一个 <em>k</em> × <em>k</em> 顺序主子矩阵。再次按式 (28.16) 将 <em>A</em> 分块。推广式 (28.10)，将 <em>A</em> 关于 <em>A</em><sub><em>k</em></sub> 的舒尔补 <em>S</em> 定义为

<a id="b14"></a>

S = C − BA<sub>k</sub><sup>−1</sup>B<sup>T</sup>.  (28.17)

<a id="b15"></a>

（由[引理 28.4](clrs-28-3.md#b6) 可知 <em>A</em><sub><em>k</em></sub> 是对称正定矩阵，因而由[引理 28.3](clrs-28-3.md#b2) 可知 A<sub>k</sub><sup>−1</sup> 存在，<em>S</em> 有明确定义。）取 <em>k</em> = 1 时，前面式 (28.10) 中舒尔补的定义与式 (28.17) 一致。

<a id="b16"></a>

下面的引理表明，对称正定矩阵的舒尔补矩阵本身也是对称正定的。我们在[定理 28.2](clrs-28-2.md#b20) 中用过这个结果，而它的推论将有助于证明 LU 分解适用于对称正定矩阵。

<a id="b17"></a>

> 引理 28.5（舒尔补引理）

<a id="b18"></a>

如果 <em>A</em> 是对称正定矩阵，且 <em>A</em><sub><em>k</em></sub> 是 <em>A</em> 的一个 <em>k</em> × <em>k</em> 顺序主子矩阵，那么 <em>A</em> 关于 <em>A</em><sub><em>k</em></sub> 的舒尔补 <em>S</em> 是对称正定的。

<a id="b19"></a>

证明　由于 <em>A</em> 对称，子矩阵 <em>C</em> 也对称。由第 1223 页的[练习 D.2-6](clrs-d-2.md#b49)，乘积 BA<sub>k</sub><sup>−1</sup>B<sup>T</sup> 对称。由于 <em>C</em> 和 BA<sub>k</sub><sup>−1</sup>B<sup>T</sup> 都对称，根据第 1219 页的[练习 D.1-1](clrs-d-1.md#b64)，<em>S</em> 也对称。

<a id="b20"></a>

还需证明 <em>S</em> 正定。考虑式 (28.16) 给出的 <em>A</em> 的分块。由 <em>A</em> 正定的假设可知，对任意非零向量 <em>x</em> 都有 <em>x</em><sup>T</sup><em>Ax</em> &gt; 0。设子向量 <em>y</em> 和 <em>z</em> 分别由 <em>x</em> 中的前 <em>k</em> 个和后 <em>n</em> − <em>k</em> 个元素组成，从而它们的维数分别与 <em>A</em><sub><em>k</em></sub> 和 <em>C</em> 相容。由于 A<sub>k</sub><sup>−1</sup> 存在，有

<a id="b21"></a>

$$
\begin{aligned}x^{\mathrm T}Ax&=\begin{pmatrix}y^{\mathrm T}&z^{\mathrm T}\end{pmatrix}\begin{pmatrix}A_k&B^{\mathrm T}\\B&C\end{pmatrix}\begin{pmatrix}y\\z\end{pmatrix}\\&=\begin{pmatrix}y^{\mathrm T}&z^{\mathrm T}\end{pmatrix}\begin{pmatrix}A_k y+B^{\mathrm T}z\\By+Cz\end{pmatrix}\\&=y^{\mathrm T}A_k y+y^{\mathrm T}B^{\mathrm T}z+z^{\mathrm T}By+z^{\mathrm T}Cz\\&=(y+A_k^{-1}B^{\mathrm T}z)^{\mathrm T}A_k(y+A_k^{-1}B^{\mathrm T}z)+z^{\mathrm T}(C-BA_k^{-1}B^{\mathrm T})z,\end{aligned}\tag{28.18}
$$

<a id="b22"></a>

最后这个等式实质上是对二次型“配方”，你可以将各项乘开展开验证。（见[练习 28.3-2](clrs-28-3.md#b83)。）

<a id="b23"></a>

由于对任意非零 <em>x</em> 都有 <em>x</em><sup>T</sup><em>Ax</em> &gt; 0，因此任取非零 <em>z</em>，再取 y = −A<sub>k</sub><sup>−1</sup>B<sup>T</sup>z，便可使式 (28.18) 中的第一项消去，只剩下

<a id="b24"></a>

$$
z^{\mathrm T}(C-BA_k^{-1}B^{\mathrm T})z=z^{\mathrm T}Sz
$$

<a id="b25"></a>

作为该表达式的值。因此，对于任意 <em>z</em> ≠ 0，都有 <em>z</em><sup>T</sup><em>Sz</em> = <em>x</em><sup>T</sup><em>Ax</em> &gt; 0，故 <em>S</em> 是正定的。▪

<a id="b26"></a>

> 推论 28.6

<a id="b27"></a>

对对称正定矩阵进行 LU 分解绝不会发生除以 0 的情况。

<a id="b28"></a>

证明　设 <em>A</em> 是一个 <em>n</em> × <em>n</em> 对称正定矩阵。实际上，我们要证明一个比推论的陈述更强的结论，即每个主元都严格为正。第一个主元是 <em>a</em><sub>11</sub>。设 <em>e</em><sub>1</sub> 是长度为 <em>n</em> 的单位向量 ( 1 0 0 ⋯ 0 )<sup>T</sup>，则 a<sub>11</sub> = e<sub>1</sub><sup>T</sup>Ae<sub>1</sub>。由于 <em>e</em><sub>1</sub> 非零且 <em>A</em> 正定，该值为正。LU 分解的第一步产生了 <em>A</em> 关于 <em>A</em><sub>1</sub> = (<em>a</em><sub>11</sub>) 的舒尔补，因此由[引理 28.5](clrs-28-3.md#b17) 用归纳法可知所有主元均为正。▪

<a id="b29"></a>

### 最小二乘逼近

<a id="b30"></a>

对称正定矩阵的一项重要应用是为给定的数据点集拟合曲线。假设给定 <em>m</em> 个数据点

<a id="b31"></a>

(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>), … , (<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>),

<a id="b32"></a>

并且已知各个 <em>y</em><sub><em>i</em></sub> 都存在测量误差。你希望确定一个函数 <em>F</em>(<em>x</em>)，使得逼近误差

<a id="b33"></a>

η<sub>i</sub> = F(x<sub>i</sub>) − y<sub>i</sub>  (28.19)

<a id="b34"></a>

对于 <em>i</em> = 1, 2，…，<em>m</em> 都很小。函数 <em>F</em> 的形式取决于具体问题。假设它具有线性加权和的形式

<a id="b35"></a>

$$
F(x)=\sum_{j=1}^n c_j f_j(x),
$$

<a id="b36"></a>

其中，求和项数 <em>n</em> 和具体的基函数 <em>f</em><sub><em>j</em></sub> 根据对当前问题的了解来选择。一种常见的选择是 <em>f</em><sub><em>j</em></sub>(<em>x</em>) = <em>x</em><sup><em>j</em>−1</sup>，这意味着

<a id="b37"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup> + ⋯ + <em>c</em><sub><em>n</em></sub><em>x</em><sup><em>n</em>−1</sup>

<a id="b38"></a>

是关于 <em>x</em> 的 <em>n</em> − 1 次多项式。因此，给定 <em>m</em> 个数据点 (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>)，…，(<em>x</em><sub><em>m</em></sub>, <em>y</em><sub><em>m</em></sub>)，就要计算 <em>n</em> 个系数 <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>，…，<em>c</em><sub><em>n</em></sub>，使逼近误差 <em>η</em><sub>1</sub>, <em>η</em><sub>2</sub>，…，<em>η</em><sub><em>m</em></sub> 最小。

<a id="b39"></a>

选择 <em>n</em> = <em>m</em>，就可以用式 (28.19) 精确地算出每个 <em>y</em><sub><em>i</em></sub>。然而，这样的高次多项式 <em>F</em> 在拟合数据的同时也“拟合了噪声”，用于预测以前未见过的 <em>x</em> 值所对应的 <em>y</em> 时，效果通常很差。一般来说，更好的做法是将 <em>n</em> 选得远小于 <em>m</em>，希望通过恰当选择系数 <em>c</em><sub><em>j</em></sub>，得到一个能捕捉数据点中的主要规律、又不过分关注噪声的函数 <em>F</em>。选择 <em>n</em> 有一些理论原则可循，但超出了本书的讨论范围。无论如何，一旦选择了小于 <em>m</em> 的 <em>n</em> 值，就会得到一个超定方程组，需要求出它的近似解。下面来看如何求解。

<a id="b40"></a>

令

<a id="b41"></a>

$$
A=\begin{pmatrix}f_1(x_1)&f_2(x_1)&\ldots&f_n(x_1)\\f_1(x_2)&f_2(x_2)&\ldots&f_n(x_2)\\\vdots&\vdots&\ddots&\vdots\\f_1(x_m)&f_2(x_m)&\ldots&f_n(x_m)\end{pmatrix}
$$

<a id="b42"></a>

表示各基函数在给定点处的函数值组成的矩阵，即 <em>a</em><sub><em>ij</em></sub> = <em>f</em><sub><em>j</em></sub>(<em>x</em><sub><em>i</em></sub>)。令 <em>c</em> = (<em>c</em><sub><em>k</em></sub>) 表示待求的 <em>n</em> 维系数向量。那么，

<a id="b43"></a>

$$
\begin{aligned}Ac&=\begin{pmatrix}f_1(x_1)&f_2(x_1)&\ldots&f_n(x_1)\\f_1(x_2)&f_2(x_2)&\ldots&f_n(x_2)\\\vdots&\vdots&\ddots&\vdots\\f_1(x_m)&f_2(x_m)&\ldots&f_n(x_m)\end{pmatrix}\begin{pmatrix}c_1\\c_2\\\vdots\\c_n\end{pmatrix}\\&=\begin{pmatrix}F(x_1)\\F(x_2)\\\vdots\\F(x_m)\end{pmatrix}\end{aligned}
$$

<a id="b44"></a>

是由 <em>y</em> 的“预测值”组成的 <em>m</em> 维向量。因此，

<a id="b45"></a>

<em>η</em> = <em>Ac</em> − <em>y</em>

<a id="b46"></a>

是由逼近误差组成的 <em>m</em> 维向量。

<a id="b47"></a>

为了使逼近误差最小，我们将误差向量 <em>η</em> 的范数最小化。这样就能得到最小二乘解，因为

<a id="b48"></a>

$$
\lVert\eta\rVert=\left(\sum_{i=1}^m\eta_i^2\right)^{1/2}.
$$

<a id="b49"></a>

因为

<a id="b50"></a>

$$
\lVert\eta\rVert^2=\lVert Ac-y\rVert^2=\sum_{i=1}^m\left(\sum_{j=1}^n a_{ij}c_j-y_i\right)^2,
$$

<a id="b51"></a>

为了最小化 ∥<em>η</em>∥，将 ∥<em>η</em>∥<sup>2</sup> 对每个 <em>c</em><sub><em>k</em></sub> 求偏导数，再令结果为 0，即

<a id="b52"></a>

$$
\frac{d\,\lVert\eta\rVert^2}{dc_k}=\sum_{i=1}^m2\left(\sum_{j=1}^n a_{ij}c_j-y_i\right)a_{ik}=0.\tag{28.20}
$$

<a id="b53"></a>

对于 <em>k</em> = 1, 2，…，<em>n</em>，式 (28.20) 给出的 <em>n</em> 个方程等价于下面这一个矩阵方程

<a id="b54"></a>

(<em>Ac</em> − <em>y</em>)<sup>T</sup> <em>A</em> = 0

<a id="b55"></a>

或者等价地（利用第 1219 页的[练习 D.1-2](clrs-d-1.md#b65)），可写为

<a id="b56"></a>

<em>A</em><sup>T</sup>(<em>Ac</em> − <em>y</em>) = 0,

<a id="b57"></a>

由此可得

<a id="b58"></a>

A<sup>T</sup>Ac = A<sup>T</sup>y.  (28.21)

<a id="b59"></a>

在统计学中，方程 (28.21) 称为正规方程。由[练习 D.1-2](clrs-d-1.md#b65) 可知，矩阵 <em>A</em><sup>T</sup><em>A</em> 是对称矩阵。若 <em>A</em> 列满秩，则由第 1222 页的[定理 D.6](clrs-d-2.md#b37) 可知，<em>A</em><sup>T</sup><em>A</em> 还具有正定性。因此 (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup> 存在，方程 (28.21) 的解为

<a id="b60"></a>

c = ((A<sup>T</sup>A)<sup>−1</sup>A<sup>T</sup>) y<br>= A<sup>+</sup>y,  (28.22)

<a id="b61"></a>

其中矩阵 <em>A</em><sup>+</sup> = ((<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>) 是矩阵 <em>A</em> 的伪逆。伪逆将矩阵的逆这一概念自然地推广到了 <em>A</em> 不是方阵的情形。（比较 <em>Ac</em> = <em>y</em> 的近似解，即式 (28.22)，与 <em>Ax</em> = <em>b</em> 的精确解 <em>A</em><sup>−1</sup><em>b</em>。）

<a id="b62"></a>

作为最小二乘拟合的一个例子，假设给定五个数据点

<a id="b63"></a>

(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>) = (−1, 2),<br>(<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>) = (1, 1),<br>(<em>x</em><sub>3</sub>, <em>y</em><sub>3</sub>) = (2, 1),<br>(<em>x</em><sub>4</sub>, <em>y</em><sub>4</sub>) = (3, 0),<br>(<em>x</em><sub>5</sub>, <em>y</em><sub>5</sub>) = (5, 3),

<a id="b64"></a>

如[图 28.3](clrs-28-3.md#b69) 中的橙色点所示，你希望用一个二次多项式来拟合这些点

<a id="b65"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup>.

<a id="b66"></a>

从基函数的函数值矩阵出发

<a id="b67"></a>

$$
A=\begin{pmatrix}1&x_1&x_1^2\\1&x_2&x_2^2\\1&x_3&x_3^2\\1&x_4&x_4^2\\1&x_5&x_5^2\end{pmatrix}=\begin{pmatrix}1&-1&1\\1&1&1\\1&2&4\\1&3&9\\1&5&25\end{pmatrix},
$$

<a id="b68"></a>

它的伪逆为

<a id="b69"></a>

![Figure 28.3 The least-squares fit of a quadratic polynomial to the set of five data poi…](../../assets/clrs/i15966.jpg)

<a id="b70"></a>

<strong>[图 28.3](clrs-28-3.md#b69)</strong> 用二次多项式对五个数据点组成的集合 {(−1, 2), (1, 1), (2, 1), (3, 0), (5, 3)} 进行最小二乘拟合。橙色点是数据点，蓝色点是多项式 <em>F</em>(<em>x</em>) = 1.2 − 0.757<em>x</em> + 0.214<em>x</em><sup>2</sup> 对这些数据点预测的估计值。该多项式是使误差平方和最小的二次多项式，图中用蓝色曲线表示。每条橙色线段表示一个数据点的误差。

<a id="b71"></a>

$$
A^+=\begin{pmatrix}0.500&0.300&0.200&0.100&-0.100\\-0.388&0.093&0.190&0.193&-0.088\\0.060&-0.036&-0.048&-0.036&0.060\end{pmatrix}.
$$

<a id="b72"></a>

用 <em>A</em><sup>+</sup> 左乘 <em>y</em>，得到系数向量

<a id="b73"></a>

$$
c=\begin{pmatrix}1.200\\-0.757\\0.214\end{pmatrix},
$$

<a id="b74"></a>

它所对应的二次多项式为

<a id="b75"></a>

<em>F</em>(<em>x</em>) = 1.200 − 0.757<em>x</em> + 0.214<em>x</em><sup>2</sup>

<a id="b76"></a>

在最小二乘意义下，这是与给定数据拟合得最好的二次多项式。

<a id="b77"></a>

在实际应用中，求解正规方程 (28.21) 时，通常先用 <em>A</em><sup>T</sup> 左乘 <em>y</em>，再对 <em>A</em><sup>T</sup><em>A</em> 作 LU 分解。如果 <em>A</em> 满秩，则矩阵 <em>A</em><sup>T</sup><em>A</em> 一定是非奇异的，因为它是对称正定的。（见[练习 D.1-2](clrs-d-1.md#b65) 和[定理 D.6](clrs-d-2.md#b37)。）

<a id="b78"></a>

![Figure 28.4 A least-squares fit of a curve of the form](../../assets/clrs/i15971.jpg)

<a id="b79"></a>

<strong>[图 28.4](clrs-28-3.md#b78)</strong> 用形如 <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> + <em>c</em><sub>3</sub><em>x</em><sup>2</sup> + <em>c</em><sub>4</sub> sin(2<em>πx</em>) + <em>c</em><sub>5</sub> cos(2<em>πx</em>) 的曲线，对 1990 年[<sup>1</sup>](../../original/0.pdf#page=1097)至 2019 年在夏威夷冒纳罗亚山测得的二氧化碳浓度进行最小二乘拟合，其中 <em>x</em> 表示从 1990 年起经过的年数。这条曲线就是著名的“基林曲线”，展示了如何使用非多项式公式进行曲线拟合。正弦项和余弦项可以模拟 CO<sub>2</sub> 浓度的季节性变化。红色曲线表示实测的 CO<sub>2</sub> 浓度。用黑色表示的最佳拟合曲线的表达式为 352.83 + 1.39<em>x</em> + 0.02<em>x</em><sup>2</sup> + 2.83 sin(2<em>πx</em>) − 0.94 cos(2<em>πx</em>)。

<a id="b80"></a>

本节最后用[图 28.4](clrs-28-3.md#b78) 的例子说明，曲线拟合也可以采用非多项式函数。这条曲线证实了气候变化的一个方面，即二氧化碳（CO<sub>2</sub>）浓度在 29 年间持续上升。线性项和二次项模拟逐年的增长，正弦项和余弦项模拟季节性变化。

<a id="b81"></a>

### 练习

<a id="b82"></a>

<strong>28.3-1</strong> 证明，对称正定矩阵的每个对角元素都是正数。

<a id="b83"></a>

<strong>28.3-2</strong> 设 $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ 是一个 2 × 2 的对称正定矩阵。仿照[引理 28.5](clrs-28-3.md#b17) 证明中所用的方法，通过“配方”证明它的行列式 <em>ac</em> − <em>b</em><sup>2</sup> 为正。

<a id="b84"></a>

<strong>28.3-3</strong> 证明，对称正定矩阵中的最大元素位于对角线上。

<a id="b85"></a>

<strong>28.3-4</strong> 证明，对称正定矩阵的每个顺序主子矩阵的行列式都为正。

<a id="b86"></a>

<strong>28.3-5</strong> 设 <em>A</em><sub><em>k</em></sub> 表示对称正定矩阵 <em>A</em> 的 <em>k</em> 阶顺序主子矩阵。证明 det(<em>A</em><sub><em>k</em></sub>) /det(<em>A</em><sub><em>k</em>−1</sub>) 是 LU 分解过程中的第 <em>k</em> 个主元，其中按照惯例，det(<em>A</em><sub>0</sub>) = 1。

<a id="b87"></a>

<strong>28.3-6</strong> 求下列形式的函数

<a id="b88"></a>

<em>F</em>(<em>x</em>) = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em> lg <em>x</em> + <em>c</em><sub>3</sub><em>e</em><sup><em>x</em></sup>

<a id="b89"></a>

使其在最小二乘意义下最佳拟合下列数据点

<a id="b90"></a>

(1, 1), (2, 1), (3, 3), (4, 8).

<a id="b91"></a>

<strong>28.3-7</strong> 证明伪逆矩阵 <em>A</em><sup>+</sup> 满足以下四个等式：

<a id="b92"></a>

<em>AA</em><sup>+</sup><em>A</em> = <em>A</em>,<br><em>A</em><sup>+</sup><em>AA</em><sup>+</sup> = <em>A</em><sup>+</sup>,<br>(<em>AA</em><sup>+</sup>)<sup>T</sup> = <em>AA</em><sup>+</sup>,<br>(<em>A</em><sup>+</sup><em>A</em>)<sup>T</sup> = <em>A</em><sup>+</sup><em>A</em>.
