# 多项式的表示

原版第 678–681 页 · [English](../en/clrs-sup-2-l-30-2.md) · [目录](../目录.md)

<a id="b0"></a>

每个用点值形式表示的多项式都有唯一对应的系数形式。我们将介绍这两种多项式表示法，以及如何将它们结合起来，在 Θ(n lg n) 时间内将两个次数界为 n 的多项式相乘。

<a id="b1"></a>

### 系数表示

<a id="b2"></a>

次数界为 n 的多项式 $A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}$ 的系数表示是系数向量 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>)。

<a id="b3"></a>

> ［本章的矩阵方程通常将向量视为列向量。］

<a id="b4"></a>

系数表示下的多项式运算：

<a id="b5"></a>

求多项式 A(x) 在给定点 x<sub>0</sub> 处的值，就是计算 A(x<sub>0</sub>) 的值。要在 Θ(n) 时间内对多项式求值，可使用霍纳法则：

<a id="b6"></a>

$$
A(x_0)=a_0+x_0\left(a_1+x_0\left(a_2+\cdots+x_0\left(a_{n-2}+x_0(a_{n-1})\right)\cdots\right)\right).
$$

<a id="b7"></a>

将系数向量分别为 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) 和 b = (b<sub>0</sub>, b<sub>1</sub>, …, b<sub>n−1</sub>) 的两个多项式相加需要 Θ(n) 时间：只需生成系数向量 c = (c<sub>0</sub>, c<sub>1</sub>, …, c<sub>n−1</sub>)，其中对 j = 0, 1, …, n − 1 有 c<sub>j</sub> = a<sub>j</sub> + b<sub>j</sub>。

<a id="b8"></a>

用本章概述中介绍的方法，将以系数形式表示、次数界为 n 的两个多项式 A(x) 和 B(x) 相乘得到 C(x)，需要 Θ(n<sup>2</sup>) 时间，因为它要将向量 a 中的每个系数与向量 b 中的每个系数相乘。

<a id="b9"></a>

所得的系数向量 c 也称为输入向量 a 和 b 的卷积，记作 c = a ⊗ b。

<a id="b10"></a>

### 点值表示

<a id="b11"></a>

次数界为 n 的多项式 A(x) 的一种点值表示是由 n 个点值对组成的集合 {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)}，其中所有 x<sub>k</sub> 互不相同，且对 k = 0, 1, …, n − 1 有 y<sub>k</sub> = A(x<sub>k</sub>)。

<a id="b12"></a>

- 一个多项式有许多种不同的点值表示，因为任意 n 个互异的点 x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub> 都可以作为表示的基础。

<a id="b13"></a>

- 为求得一种点值表示，选取 n 个互异的点 x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub>，然后对 k = 0, 1, …, n − 1 分别计算 A(x<sub>k</sub>)。采用霍纳法，在 n 个点处对多项式求值需要 Θ(n<sup>2</sup>) 时间。通过选取特定的 x<sub>k</sub> 值，可以在 Θ(n lg n) 时间内完成这一计算。

<a id="b14"></a>

- 从多项式的一种点值表示确定其系数形式，称为插值。

<a id="b15"></a>

- 当所求插值多项式的次数界等于给定点值对的个数时，插值是良定义的，正如下列定理所示。

<a id="b16"></a>

#### 定理（插值多项式的唯一性）

<a id="b17"></a>

对任意由 n 个点值对组成的集合 {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)}，若所有 x<sub>k</sub> 值互不相同，则存在唯一的次数界为 n 的多项式 A(x)，使得对 k = 0, 1, …, n − 1 有 y<sub>k</sub> = A(x<sub>k</sub>)。∎

<a id="b18"></a>

证明　对于 k = 0, 1, …, n − 1，方程组 y<sub>k</sub> = A(x<sub>k</sub>) 等价于如下矩阵方程：

<a id="b19"></a>

$$
\begin{bmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\\vdots\\a_{n-1}\end{bmatrix}=\begin{bmatrix}y_0\\y_1\\\vdots\\y_{n-1}\end{bmatrix}.
$$

<a id="b20"></a>

左边的矩阵是范德蒙德矩阵，记为 V(x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub>)，其行列式有明确定义。［教材中给出了行列式的公式。我们无须用到这个公式，只需知道该行列式存在。］由于范德蒙德矩阵有行列式，因此它可逆。于是，给定向量 y = (y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n−1</sub>)，系数 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) 可由 a = V(x<sub>0</sub>, x<sub>1</sub>, …, x<sub>n−1</sub>)<sup>−1</sup>y 求出。∎

> 校注　方阵可逆的条件是行列式非零。这里各插值点互异，范德蒙德行列式是各对插值点之差的乘积，因而非零。原页只说明行列式存在，理由不充分。

<a id="b21"></a>

使用拉格朗日公式可以在 Θ(n<sup>2</sup>) 时间内计算出 A 的各个系数：

<a id="b22"></a>

> ［见[第 30.1 节](clrs-30-1.md)。］因此，n 点求值与插值是两个定义明确、互为逆运算的操作，可在多项式的系数表示和点值表示之间进行转换，所需时间为 Θ(n<sup>2</sup>)。

<a id="b23"></a>

### 点值表示上的运算

<a id="b24"></a>

加法：若 C(x) = A(x) + B(x)，则对任意点 x<sub>k</sub> 都有 C(x<sub>k</sub>) = A(x<sub>k</sub>) + B(x<sub>k</sub>)。给定 A 的点值表示 {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n−1</sub>, y<sub>n−1</sub>)} 和 B 的点值表示 {(x<sub>0</sub>, y′<sub>0</sub>), (x<sub>1</sub>, y′<sub>1</sub>), …, (x<sub>n−1</sub>, y′<sub>n−1</sub>)}，其中 A 和 B 在相同的 n 个点处求值，则 C 的一种点值表示为 {(x<sub>0</sub>, y<sub>0</sub> + y′<sub>0</sub>),

<a id="b25"></a>

$$
(x_{1},\allowbreak  y_{1} + y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{n-1},\allowbreak  y_{n-1} + y'_{n-1})\} .
$$

<a id="b26"></a>

⇒ 以点值形式表示的两个次数界为 n 的多项式可以在 Θ(n) 时间内相加。

<a id="b27"></a>

乘法：若 C(x) = A(x)B(x)，则对任意点 x<sub>k</sub> 都有 C(x<sub>k</sub>) = A(x<sub>k</sub>)B(x<sub>k</sub>)。

<a id="b28"></a>

- 将 A 的点值表示和 B 的点值表示逐点相乘，即可得到 C 的点值表示。

<a id="b29"></a>

- 回顾：在多项式乘法中，degree(C) = degree(A) + degree(B)。

<a id="b30"></a>

- 因此，如果 A 和 B 的次数界都是 n，那么 C 的次数界为 2n。

<a id="b31"></a>

- 在 A 和 B 的标准点值表示中，每个多项式各有 n 个点值对。将它们逐点相乘得到 n 个点值对，但要通过插值唯一确定一个次数界为 2n 的多项式 C，需要 2n 个点值对。

<a id="b32"></a>

- 因此，一开始就要对 A 和 B 采用“扩展的”点值表示，每个多项式各有 2n 个点值对。

<a id="b33"></a>

给定 A 的扩展点值表示 {(x<sub>0</sub>, y<sub>0</sub>), (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>2n−1</sub>, y<sub>2n−1</sub>)} 和 B 的相应扩展点值表示 {(x<sub>0</sub>, y′<sub>0</sub>), (x<sub>1</sub>, y′<sub>1</sub>), …, (x<sub>2n−1</sub>, y′<sub>2n−1</sub>)}，则 C 的一种点值表示为

<a id="b34"></a>

$$
\{ (x_{0},\allowbreak  y_{0}y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1}y'_{2n-1})\} .
$$

<a id="b35"></a>

⇒ 将以点值形式表示的多项式相乘只需 Θ(n) 时间。

<a id="b36"></a>

在新点处求值：最简单的方法是先将多项式从点值形式转换为系数形式，再求它在新点处的值。

<a id="b37"></a>

### 系数表示下的多项式快速乘法

<a id="b38"></a>

思路：

<a id="b39"></a>

- 希望借助点值形式下的线性时间多项式乘法，加速系数形式下的多项式乘法。

<a id="b40"></a>

- 需要能够快速求值和插值。

<a id="b41"></a>

- 任何点都可以作为求值点，但选取某些特定的求值点，可以在 Θ(n lg n) 时间内实现两种表示之间的转换。

<a id="b42"></a>

- 我们将看到如何用“复数单位根”作为求值点，实现快速转换。

<a id="b43"></a>

> ［下图展示了这一策略。上方采用系数表示，下方采用点值表示。从左向右的箭头表示乘法运算。由于必须将次数界加倍到 2n，各 ω<sub>2n</sub> 项为 (2n) 次复数单位根。］

<a id="b44"></a>

| $\begin{gathered}a_0,a_1,\ldots,a_{n-1}\\b_0,b_1,\ldots,b_{n-1}\end{gathered}$ | 普通乘法<br>$\longrightarrow$<br>时间 $\Theta(n^2)$ | $c_0,c_1,\ldots,c_{2n-2}$ | 系数表示 |
| --- | --- | --- | --- |
| 求值<br>$\big\downarrow$<br>时间 $\Theta(n\lg n)$ |   | 插值<br>$\big\uparrow$<br>时间 $\Theta(n\lg n)$ |   |
| $\begin{gathered}A(\omega_{2n}^{0}),\,B(\omega_{2n}^{0})\\A(\omega_{2n}^{1}),\,B(\omega_{2n}^{1})\\\vdots\\A(\omega_{2n}^{2n-1}),\,B(\omega_{2n}^{2n-1})\end{gathered}$ | 逐点乘法<br>$\longrightarrow$<br>时间 $\Theta(n)$ | $\begin{gathered}C(\omega_{2n}^{0})\\C(\omega_{2n}^{1})\\\vdots\\C(\omega_{2n}^{2n-1})\end{gathered}$ | 点值表示 |

<a id="b45"></a>

要在输入和输出都采用系数表示的情况下，用 Θ(n lg n) 时间将次数界为 n 的两个多项式 A(x) 和 B(x) 相乘，可使用 FFT 进行求值和插值：

<a id="b46"></a>

1\. 将次数界加倍：分别给 A(x) 和 B(x) 补上 n 个为零的高次项系数，得到它们作为次数界为 2n 的多项式的系数表示。时间为 Θ(n)。

<a id="b47"></a>

2\. 求值：分别对两个多项式执行 2n 阶 FFT，计算 A(x) 和 B(x) 长度为 2n 的点值表示。这些表示包含两个多项式在各个 (2n) 次单位根处的值。时间为 Θ(n lg n)。

<a id="b48"></a>

3\. 逐点相乘：将所得的值逐点相乘，计算多项式 C(x) = A(x)B(x) 的点值表示。这一表示包含 C(x) 在每个 (2n) 次单位根处的值。时间为 Θ(n)。

<a id="b49"></a>

4\. 插值：对 2n 个点值对应用 FFT 来计算逆 DFT，得到多项式 C(x) 的系数表示。时间为 Θ(n lg n)。

<a id="b50"></a>

总时间为 Θ(n lg n)。

<a id="b51"></a>

FFT 的运行时间为 Θ(n lg n)，由此可证以下定理：

<a id="b52"></a>

#### 定理

<a id="b53"></a>

当输入和输出都采用系数表示时，可以在 Θ(n lg n) 时间内将两个次数界为 n 的多项式相乘。∎
