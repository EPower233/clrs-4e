# 30.1 多项式的表示

原版第 1134–1142 页 · [English](../en/clrs-30-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-30-2.md#b0) · [手册](clrs-sup-2-l-30-2.md#b0)

参校 · 中文第 3 版 · 30.1 多项式的表示 · 第 542 页

<a id="b0"></a>

从某种意义上说，多项式的系数表示与点值表示是等价的，采用点值表示的多项式有唯一对应的系数表示。本节将介绍这两种表示，并说明如何结合使用它们，在 Θ(<em>n</em> lg <em>n</em>) 时间内将两个次数界为 <em>n</em> 的多项式相乘。

<a id="b1"></a>

### 系数表示

<a id="b2"></a>

次数界为 <em>n</em> 的多项式 A(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>x<sup>j</sup> 的系数表示是一个系数向量 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>)。在本章的矩阵方程中，通常将向量视为列向量。

<a id="b3"></a>

对多项式进行某些运算时，系数表示很方便。例如，对多项式 <em>A</em>(<em>x</em>) 在给定点 <em>x</em><sub>0</sub> 处求值，就是计算 <em>A</em>(<em>x</em><sub>0</sub>) 的值。要在 Θ(<em>n</em>) 时间内求出多项式的值，可使用霍纳法则

<a id="b4"></a>

$$
A(x_0)=a_0+x_0\Bigl(a_1+x_0\bigl(a_2+\cdots+x_0(a_{n-2}+x_0(a_{n-1}))\cdots\bigr)\Bigr).
$$

<a id="b5"></a>

类似地，将系数向量为 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) 和 <em>b</em> = (<em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>, … , <em>b</em><sub><em>n</em>−1</sub>) 的两个多项式相加需要 Θ(<em>n</em>) 时间，只需生成系数向量 <em>c</em> = (<em>c</em><sub>0</sub>, <em>c</em><sub>1</sub>, … , <em>c</em><sub><em>n</em>−1</sub>)，其中对 <em>j</em> = 0, 1，…，<em>n</em>− 1，都有 <em>c</em><sub><em>j</em></sub> = <em>a</em><sub><em>j</em></sub> + <em>b</em><sub><em>j</em></sub>。

<a id="b6"></a>

现在考虑将两个用系数表示的、次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 相乘。式 (30.1) 和式 (30.2) 所描述的方法需要 Θ(<em>n</em><sup>2</sup>) 时间，因为它将向量 <em>a</em> 中的每个系数分别与向量 <em>b</em> 中的每个系数相乘。用系数表示进行多项式乘法，似乎比对多项式求值或将两个多项式相加困难得多。式 (30.2) 给出的结果系数向量 <em>c</em> 也称为输入向量 <em>a</em> 和 <em>b</em> 的卷积，记为 <em>c</em> = <em>a</em> ⊗ <em>b</em>。多项式乘法和卷积计算都是具有重要实用价值的基本计算问题，因此本章重点研究求解这两个问题的高效算法。

<a id="b7"></a>

### 点值表示

<a id="b8"></a>

次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>) 的点值表示是由 <em>n</em> 个点值对组成的集合 {(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)}

<a id="b9"></a>

其中所有 <em>x</em><sub><em>k</em></sub> 互不相同，且

<a id="b10"></a>

$$
y_{k} = A(x_{k})\tag{30.3}
$$

<a id="b11"></a>

对 <em>k</em> = 0, 1，…，<em>n</em> − 1 成立。一个多项式有许多不同的点值表示，因为任意选取 <em>n</em> 个互不相同的点 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>n</em>−1</sub>，都可以作为这种表示的基础。

<a id="b12"></a>

给定一个多项式的系数表示，求其点值表示原则上很简单，只需选取 <em>n</em> 个互不相同的点 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>n</em>−1</sub>，然后对 <em>k</em> = 0, 1，…，<em>n</em> − 1 分别计算 <em>A</em>(<em>x</em><sub><em>k</em></sub>) 即可。使用霍纳法则，在 <em>n</em> 个点上对一个多项式求值需要 Θ(<em>n</em><sup>2</sup>) 时间。稍后我们将看到，如果巧妙地选取这些点 <em>x</em><sub><em>k</em></sub>，就可以将这一计算加速到只需 Θ(<em>n</em> lg <em>n</em>) 时间。

<a id="b13"></a>

求值的逆运算是插值，即从多项式的点值表示确定其系数表示。下面的定理说明，当要求插值多项式的次数界等于给定点值对的个数时，插值是良定义的。

<a id="b14"></a>

> 定理 30.1（插值多项式的唯一性）

<a id="b15"></a>

对于由 <em>n</em> 个点值对组成的任意集合 {(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)}，只要所有 <em>x</em><sub><em>k</em></sub> 的值互不相同，就存在唯一一个次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>)，使得对 <em>k</em> = 0, 1，…，<em>n</em> − 1 都有 <em>y</em><sub><em>k</em></sub> = <em>A</em>(<em>x</em><sub><em>k</em></sub>)。

<a id="b16"></a>

证明　证明依赖于某个矩阵的逆矩阵的存在性。式 (30.3) 等价于矩阵方程

<a id="b17"></a>

$$
\begin{bmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\\vdots\\a_{n-1}\end{bmatrix}=\begin{bmatrix}y_0\\y_1\\\vdots\\y_{n-1}\end{bmatrix}.\tag{30.4}
$$

<a id="b18"></a>

左边的矩阵记为 <em>V</em>(<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>n</em>−1</sub>)，称为范德蒙德矩阵。由第 1223 页的[思考题 D-1](clrs-d-problems.md#b0) 可知，这个矩阵的行列式为

<a id="b19"></a>

$$
\prod_{0\le j<k\le n-1}(x_k-x_j),
$$

<a id="b20"></a>

因此，根据第 1221 页的[定理 D.5](clrs-d-2.md#b31)，若各 <em>x</em><sub><em>k</em></sub> 互不相同，该矩阵就可逆（即非奇异）。给定点值表示后，用范德蒙德矩阵的逆矩阵就能唯一地求出各个系数 <em>a</em><sub><em>j</em></sub>

<a id="b21"></a>

$$
a = V(x_{0},\allowbreak  x_{1},\allowbreak  \ldots  ,\allowbreak  x_{n-1})^{-1}y. \blacksquare
$$

<a id="b22"></a>

[定理 30.1](clrs-30-1.md#b14) 的证明描述了一种通过求解线性方程组 (30.4) 进行插值的算法。[第 28.1 节](clrs-28-1.md)说明了如何在 <em>O</em>(<em>n</em><sup>3</sup>) 时间内求解这些方程。

<a id="b23"></a>

一种更快的 <em>n</em> 点插值算法基于拉格朗日公式

<a id="b24"></a>

$$
A(x)=\sum_{k=0}^{n-1}y_k\frac{\displaystyle\prod_{j\ne k}(x-x_j)}{\displaystyle\prod_{j\ne k}(x_k-x_j)}.\tag{30.5}
$$

<a id="b25"></a>

不妨验证一下，式 (30.5) 的右边是一个次数界为 <em>n</em> 的多项式，且对所有 <em>k</em> 都满足 <em>A</em>(<em>x</em><sub><em>k</em></sub>) = <em>y</em><sub><em>k</em></sub>。[练习 30.1-5](clrs-30-1.md#b62) 要求你说明如何用拉格朗日公式在 Θ(<em>n</em><sup>2</sup>) 时间内计算出 <em>A</em> 的各个系数。

<a id="b26"></a>

因此，<em>n</em> 点求值和插值是定义良好且互为逆运算的两个操作，可以实现多项式的系数表示与点值表示之间的转换。[<sup>1</sup>](clrs-30-notes.md#b5) 上面描述的求解这些问题的算法需要 Θ(<em>n</em><sup>2</sup>) 时间。

<a id="b27"></a>

对多项式进行许多运算时，点值表示都很方便。对于加法，若 <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>) + <em>B</em>(<em>x</em>)，则对任意点 <em>x</em><sub><em>k</em></sub> 都有 <em>C</em>(<em>x</em><sub><em>k</em></sub>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>) + <em>B</em>(<em>x</em><sub><em>k</em></sub>)。更确切地说，给定 <em>A</em> 的点值表示

<a id="b28"></a>

{(<em>x</em><sub>0</sub>, <em>y</em><sub>0</sub>), (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), … , (<em>x</em><sub><em>n</em>−1</sub>, <em>y</em><sub><em>n</em>−1</sub>)}，以及 <em>B</em> 的点值表示

<a id="b29"></a>

$$
\{ (x_{0},\allowbreak  y'_{0}),\allowbreak  (x_{1},\allowbreak  y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{n-1},\allowbreak  y'_{n-1})\} ,\allowbreak
$$

<a id="b30"></a>

其中 <em>A</em> 和 <em>B</em> 在相同的 n 个点上求值，则 <em>C</em> 的一个点值表示为

<a id="b31"></a>

$$
\{ (x_{0},\allowbreak  y_{0} + y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1} + y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{n-1},\allowbreak  y_{n-1} + y'_{n-1})\} .
$$

<a id="b32"></a>

因此，将两个次数界为 <em>n</em>、采用点值表示的多项式相加所需的时间为 Θ(<em>n</em>)。

<a id="b33"></a>

类似地，点值表示也便于做多项式乘法。如果 <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>)，那么对于任意点 <em>x</em><sub><em>k</em></sub> 都有 <em>C</em>(<em>x</em><sub><em>k</em></sub>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>)<em>B</em>(<em>x</em><sub><em>k</em></sub>)。要得到 <em>C</em> 的点值表示，只需将 <em>A</em> 和 <em>B</em> 的点值表示逐点相乘即可。不过，多项式乘法与多项式加法有一个关键区别，即 degree(<em>C</em>) = degree(<em>A</em>) + degree(<em>B</em>)，所以若 <em>A</em> 和 <em>B</em> 的次数界为 <em>n</em>，则 <em>C</em> 的次数界为 2<em>n</em>。<em>A</em> 和 <em>B</em> 的标准点值表示各含 <em>n</em> 个点值对。将它们逐点相乘得到 <em>n</em> 个点值对，但要通过插值唯一地确定一个次数界为 2<em>n</em> 的多项式 <em>C</em>，需要 2<em>n</em> 个点值对。（见[练习 30.1-4](clrs-30-1.md#b61)。）因此，改从 <em>A</em> 和 <em>B</em> 的“扩展”点值表示出发，每个表示各含 2<em>n</em> 个点值对。给定 <em>A</em> 的扩展点值表示

<a id="b34"></a>

$$
\{ (x_{0},\allowbreak  y_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}),\allowbreak  \ldots  ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1})\} ,
$$

<a id="b35"></a>

以及 <em>B</em> 的相应扩展点值表示

<a id="b36"></a>

$$
\{ (x_{0},\allowbreak  y'_{0}),\allowbreak  (x_{1},\allowbreak  y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y'_{2n-1})\} ,\allowbreak
$$

<a id="b37"></a>

则 <em>C</em> 的一个点值表示为

<a id="b38"></a>

$$
\{ (x_{0},\allowbreak  y_{0}y'_{0}),\allowbreak  (x_{1},\allowbreak  y_{1}y'_{1}),\allowbreak  \ldots ,\allowbreak  (x_{2n-1},\allowbreak  y_{2n-1}y'_{2n-1})\} .
$$

<a id="b39"></a>

给定两个采用扩展点值表示的输入多项式，将它们相乘并得到结果的点值表示只需 Θ(<em>n</em>) 时间，远少于将采用系数表示的多项式相乘所需的 Θ(<em>n</em><sup>2</sup>) 时间。

<a id="b40"></a>

最后，考虑如何在一个新点上对采用点值表示的多项式求值。对于这个问题，已知最简单的方法是先将多项式转换为系数表示，再在新点上求值。

<a id="b41"></a>

### 系数表示下的多项式快速乘法

<a id="b42"></a>

对采用点值表示的多项式，存在一种线性时间乘法。能否利用它加速采用系数表示的多项式乘法呢？答案取决于能否快速地将多项式从系数表示转换为点值表示（求值），以及进行反向转换（插值）。

<a id="b43"></a>

| $\begin{array}{l}a_0,a_1,\ldots,a_{n-1}\\ b_0,b_1,\ldots,b_{n-1}\end{array}$ | 普通乘法<br>⟶<br>时间 $\Theta(n^2)$ | $c_0,c_1,\ldots,c_{2n-2}$ | } 系数表示 |
| --- | --- | --- | --- |
| ↓ 求值<br>时间 $\Theta(n\lg n)$<br>↓ |   | ↑<br>插值<br>时间 $\Theta(n\lg n)$ ↑ |   |
| $\begin{array}{c}A(\omega_{2n}^{0}),B(\omega_{2n}^{0})\\A(\omega_{2n}^{1}),B(\omega_{2n}^{1})\\\vdots\\A(\omega_{2n}^{2n-1}),B(\omega_{2n}^{2n-1})\end{array}$ | 逐点乘法<br>⟶<br>时间 $\Theta(n)$ | $\begin{array}{c}C(\omega_{2n}^{0})\\C(\omega_{2n}^{1})\\\vdots\\C(\omega_{2n}^{2n-1})\end{array}$ | } 点值表示 |

<a id="b44"></a>

<strong>[图 30.1](clrs-30-1.md#b43)</strong> 高效多项式乘法过程的示意图。上方采用系数表示，下方采用点值表示。从左向右的箭头对应乘法运算。各个 <em>ω</em><sub>2<em>n</em></sub> 项是 (2<em>n</em>) 次复单位根。

<a id="b45"></a>

任何点都可以用作求值点，但选取某些特定的求值点，可以只用 Θ(<em>n</em> lg <em>n</em>) 时间就完成两种表示之间的转换。我们将在[第 30.2 节](clrs-30-2.md)看到，如果选取“复单位根”作为求值点，那么离散傅里叶变换（DFT）就能完成求值，而逆 DFT 则能完成插值。[第 30.2 节](clrs-30-2.md)将说明如何用 FFT 在 Θ(<em>n</em> lg <em>n</em>) 时间内完成 DFT 和逆 DFT 运算。

<a id="b46"></a>

[图 30.1](clrs-30-1.md#b43) 直观地展示了这一策略。有一个小细节与次数界有关。两个次数界为 <em>n</em> 的多项式的乘积是次数界为 2<em>n</em> 的多项式。因此，在对输入多项式 <em>A</em> 和 <em>B</em> 求值之前，先为它们各补上 <em>n</em> 个值为 0 的高次项系数，使次数界加倍至 2<em>n</em>。由于向量有 2<em>n</em> 个元素，故使用“(2<em>n</em>) 次复单位根”，[图 30.1](clrs-30-1.md#b43) 中用含 <em>ω</em><sub>2<em>n</em></sub> 的各项表示这些根。

<a id="b47"></a>

下面的过程利用 FFT 在 Θ(<em>n</em> lg <em>n</em>) 时间内将两个次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 相乘，输入和输出均采用系数表示。该过程假定 <em>n</em> 恰为 2 的整数次幂，若不满足这一条件，只需补上一些为零的高次项系数即可。

<a id="b48"></a>

1\. 将次数界加倍：给 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 各补上 <em>n</em> 个为零的高次项系数，得到它们作为次数界为 2<em>n</em> 的多项式的系数表示。

<a id="b49"></a>

2\. 求值：分别对两个多项式应用 2<em>n</em> 阶 FFT，计算 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 的长度为 2<em>n</em> 的点值表示。这些表示包含两个多项式在各个 (2<em>n</em>) 次单位根处的值。

<a id="b50"></a>

3\. 逐点相乘：将这些值逐点相乘，计算多项式 <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>) 的点值表示。该表示包含 <em>C</em>(<em>x</em>) 在每个 (2<em>n</em>) 次单位根处的值。

<a id="b51"></a>

4\. 插值：在 2<em>n</em> 个点值对上应用 FFT 计算逆 DFT，得到多项式 <em>C</em>(<em>x</em>) 的系数表示。

<a id="b52"></a>

步骤 (1) 和 (3) 需要 Θ(<em>n</em>) 时间，步骤 (2) 和 (4) 需要 Θ(<em>n</em> lg <em>n</em>) 时间。因此，只要说明如何使用 FFT，就证明了以下结论。

<a id="b53"></a>

> 定理 30.2

<a id="b54"></a>

若输入和输出均采用系数表示，则可在 Θ(<em>n</em> lg <em>n</em>) 时间内将两个次数界为 <em>n</em> 的多项式相乘。▪

<a id="b55"></a>

### 练习

<a id="b56"></a>

<strong>30.1-1</strong> 用式 (30.1) 和式 (30.2) 将多项式 <em>A</em>(<em>x</em>) = 7<em>x</em><sup>3</sup> − <em>x</em><sup>2</sup> + <em>x</em> − 10 与 <em>B</em>(<em>x</em>) = 8<em>x</em><sup>3</sup> − 6<em>x</em> + 3 相乘。

[答案](clrs-sup-3-s-30-1-1.md#b0) · [手册](clrs-sup-2-s-30-1-1.md#b0)

<a id="b57"></a>

<strong>30.1-2</strong> 求次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>) 在给定点 <em>x</em><sub>0</sub> 处的值，另一种方法是用 <em>A</em>(<em>x</em>) 除以多项式 (<em>x</em> − <em>x</em><sub>0</sub>)，得到次数界为 <em>n</em> − 1 的商多项式 <em>q</em>(<em>x</em>) 和余数 <em>r</em>，使得

<a id="b58"></a>

$$
A(x) = q(x)(x - x_{0}) + r.
$$

<a id="b59"></a>

于是有 <em>A</em>(<em>x</em><sub>0</sub>) = <em>r</em>。说明如何根据 <em>x</em><sub>0</sub> 和 <em>A</em> 的各个系数，在 Θ(<em>n</em>) 时间内算出余数 <em>r</em> 和 <em>q</em>(<em>x</em>) 的各个系数。

<a id="b60"></a>

<strong>30.1-3</strong> 给定多项式 A(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>x<sup>j</sup>，定义 A<sup>rev</sup>(x) = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>n−1−j</sub>x<sup>j</sup>。假设所有的点都不为 0，说明如何由 <em>A</em>(<em>x</em>) 的点值表示导出 <em>A</em><sup>rev</sup>(<em>x</em>) 的点值表示。

<a id="b61"></a>

<strong>30.1-4</strong> 证明，唯一确定一个次数界为 <em>n</em> 的多项式需要 <em>n</em> 个不同的点值对。也就是说，若给出的不同点值对少于 <em>n</em> 个，就无法唯一确定一个次数界为 <em>n</em> 的多项式。（提示：给一组 <em>n</em> − 1 个点值对再加上一个任意选取的点值对，根据[定理 30.1](clrs-30-1.md#b14) 可以得出什么结论？）

[答案](clrs-sup-3-s-30-1-4.md#b0) · [手册](clrs-sup-2-s-30-1-4.md#b0)

<a id="b62"></a>

<strong>30.1-5</strong> 说明如何利用式 (30.5) 在 Θ(<em>n</em><sup>2</sup>) 时间内完成插值。（提示：先计算多项式 ∏<sub><em>j</em></sub>(<em>x</em> − <em>x</em><sub><em>j</em></sub>) 的系数表示，再根据各项分子的需要除以 (<em>x</em> − <em>x</em><sub><em>k</em></sub>)，见[练习 30.1-2](clrs-30-1.md#b57)。对于 <em>n</em> 个分母，每个都可以在 <em>O</em>(<em>n</em>) 时间内算出。）

<a id="b63"></a>

<strong>30.1-6</strong> 用点值表示做多项式除法，有一个“显而易见”的办法，即将对应的 <em>y</em> 值相除。解释这种方法错在哪里。请分别讨论能整除和不能整除两种情况。

<a id="b64"></a>

<strong>30.1-7</strong> 考虑两个集合 <em>A</em> 和 <em>B</em>，每个集合都含有 <em>n</em> 个介于 0 与 10<em>n</em> 之间的整数。<em>A</em> 和 <em>B</em> 的笛卡儿和定义为

[答案](clrs-sup-3-s-30-1-7.md#b0) · [手册](clrs-sup-2-s-30-1-7.md#b0)

<a id="b65"></a>

$$
C=\{x+y:x\in A\ \text{且}\ y\in B\}\,.
$$

<a id="b66"></a>

<em>C</em> 中的整数介于 0 与 20<em>n</em> 之间。说明如何在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内找出 <em>C</em> 中的所有元素，并确定 <em>C</em> 中的每个元素有多少种方式可以表示成 <em>A</em> 中一个元素与 <em>B</em> 中一个元素之和。（提示：把 <em>A</em> 和 <em>B</em> 表示为次数至多为 10<em>n</em> 的多项式。）
