# D.1 矩阵与矩阵运算

原版第 1557–1563 页 · [English](../en/clrs-d-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · D.1 矩阵与矩阵运算 · 第 723 页

<a id="b0"></a>

本节回顾矩阵理论的一些基本概念和矩阵的一些基本性质。

<a id="b1"></a>

### 矩阵与向量

<a id="b2"></a>

矩阵是由数排成的矩形阵列。例如，

<a id="b3"></a>

$$
\begin{aligned}A&=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{pmatrix}\\&=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\end{aligned}\tag{D.1}
$$

<a id="b4"></a>

是一个 2 × 3 矩阵 <em>A</em> = (<em>a</em><sub><em>ij</em></sub>)，其中对 <em>i</em> = 1, 2 和 <em>j</em> = 1, 2, 3，矩阵中第 <em>i</em> 行第 <em>j</em> 列的元素记作 <em>a</em><sub><em>ij</em></sub>。按惯例，用大写字母表示矩阵，用相应的小写字母加上下标表示矩阵中的元素。所有元素取实数值的 <em>m</em> × <em>n</em> 矩阵组成的集合记作 ℝ<sup><em>m</em>×<em>n</em></sup>。一般地，元素取自集合 <em>S</em> 的所有 <em>m</em> × <em>n</em> 矩阵组成的集合记作 <em>S</em><sup><em>m</em>×<em>n</em></sup>。

<a id="b5"></a>

矩阵 <em>A</em> 的转置是将 <em>A</em> 的行与列互换得到的矩阵 <em>A</em><sup>T</sup>。对于式 (D.1) 中的矩阵 <em>A</em>，有

<a id="b6"></a>

$$
A^{\mathrm T}=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}.
$$

<a id="b7"></a>

向量是由数排成的一维数组。例如，

<a id="b8"></a>

$$
x=\begin{pmatrix}2\\3\\5\end{pmatrix}
$$

<a id="b9"></a>

是一个大小为 3 的向量。我们有时把长度为 <em>n</em> 的向量称为 n 维向量。按惯例，用小写字母表示向量，大小为 <em>n</em> 的向量 <em>x</em> 的第 <em>i</em> 个元素记作 <em>x</em><sub><em>i</em></sub>，其中 <em>i</em> = 1, 2，…，<em>n</em>。我们把列向量作为向量的标准形式，它等价于一个 <em>n</em> × 1 矩阵，而相应的行向量可通过转置得到：

<a id="b10"></a>

<em>x</em><sup>T</sup> = ( 2 3 5 ).

<a id="b11"></a>

单位向量 <em>e</em><sub><em>i</em></sub> 的第 <em>i</em> 个元素为 1，其余元素均为 0。单位向量的大小通常可由上下文确定。

<a id="b12"></a>

零矩阵是所有元素都为 0 的矩阵。零矩阵常记作 0，因为根据上下文通常可以区分数 0 和所有元素都为 0 的矩阵。如果指的是零矩阵，矩阵的大小也需要根据上下文推断。

<a id="b13"></a>

### 方阵

<a id="b14"></a>

经常会遇到 <em>n</em> × <em>n</em> 方阵。以下几种特殊的方阵尤其值得关注。

<a id="b15"></a>

1\. 在对角矩阵中，只要 <em>i</em> ≠ <em>j</em>，就有 <em>a</em><sub><em>ij</em></sub> = 0。由于对角线以外的元素全为 0，只列出对角线上的元素就可简洁地表示该矩阵：

<a id="b16"></a>

$$
\operatorname{diag}(a_{11},a_{22},\ldots,a_{nn})=\begin{pmatrix}a_{11}&0&\ldots&0\\0&a_{22}&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&a_{nn}\end{pmatrix}.
$$

<a id="b17"></a>

2\. <em>n</em> × <em>n</em> 单位矩阵 <em>I</em><sub><em>n</em></sub> 是对角线上各元素全为 1 的对角矩阵：

<a id="b18"></a>

$$
\begin{aligned}I_n&=\operatorname{diag}(1,1,\ldots,1)\\&=\begin{pmatrix}1&0&\ldots&0\\0&1&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&1\end{pmatrix}.\end{aligned}
$$

<a id="b19"></a>

当 <em>I</em> 不带下标时，其大小由上下文确定。单位矩阵的第 <em>i</em> 列是单位向量 <em>e</em><sub><em>i</em></sub>。

<a id="b20"></a>

3\. 在三对角矩阵 <em>T</em> 中，若 |<em>i</em> − <em>j</em> | &gt; 1，则 <em>t</em><sub><em>ij</em></sub> = 0。非零元素只能出现在主对角线上，或紧邻主对角线的上方（<em>t</em><sub><em>i,i</em>+1</sub>，其中 <em>i</em> = 1, 2，…，<em>n</em> − 1）或下方（<em>t</em><sub><em>i</em>+1,<em>i</em></sub>，其中 <em>i</em> = 1, 2，…，<em>n</em> − 1）：

<a id="b21"></a>

$$
T=\begin{pmatrix}t_{11}&t_{12}&0&0&\ldots&0&0&0\\t_{21}&t_{22}&t_{23}&0&\ldots&0&0&0\\0&t_{32}&t_{33}&t_{34}&\ldots&0&0&0\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\0&0&0&0&\ldots&t_{n-2,n-2}&t_{n-2,n-1}&0\\0&0&0&0&\ldots&t_{n-1,n-2}&t_{n-1,n-1}&t_{n-1,n}\\0&0&0&0&\ldots&0&t_{n,n-1}&t_{nn}\end{pmatrix}.
$$

<a id="b22"></a>

4\. 在上三角矩阵 <em>U</em> 中，若 <em>i</em> &gt; <em>j</em>，则 <em>u</em><sub><em>ij</em></sub> = 0。对角线下方的所有元素均为 0：

<a id="b23"></a>

$$
U=\begin{pmatrix}u_{11}&u_{12}&\ldots&u_{1n}\\0&u_{22}&\ldots&u_{2n}\\\vdots&\vdots&\ddots&\vdots\\0&0&\ldots&u_{nn}\end{pmatrix}.
$$

<a id="b24"></a>

如果上三角矩阵对角线上的元素全为 1，就称它为单位上三角矩阵。

<a id="b25"></a>

5\. 在下三角矩阵 <em>L</em> 中，若 <em>i</em> &lt; <em>j</em>，则 <em>l</em><sub><em>ij</em></sub> = 0。对角线上方的所有元素均为 0：

<a id="b26"></a>

$$
L=\begin{pmatrix}l_{11}&0&\ldots&0\\l_{21}&l_{22}&\ldots&0\\\vdots&\vdots&\ddots&\vdots\\l_{n1}&l_{n2}&\ldots&l_{nn}\end{pmatrix}.
$$

<a id="b27"></a>

如果下三角矩阵对角线上的元素全为 1，就称它为单位下三角矩阵。

<a id="b28"></a>

6\. 置换矩阵 <em>P</em> 的每行和每列都恰好有一个 1，其余元素全为 0。下面是一个置换矩阵的例子

<a id="b29"></a>

$$
P=\begin{pmatrix}0&1&0&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&0&0&0&1\\0&0&1&0&0\end{pmatrix}.
$$

<a id="b30"></a>

这类矩阵之所以称为置换矩阵，是因为用置换矩阵乘向量 <em>x</em> 的效果是对 <em>x</em> 的元素做置换（重新排列）。[练习 D.1-4](clrs-d-1.md#b67) 将探讨置换矩阵的其他性质。

<a id="b31"></a>

7\. 对称矩阵 <em>A</em> 满足条件 <em>A</em> = <em>A</em><sup>T</sup>。例如，

<a id="b32"></a>

$$
\begin{pmatrix}1&2&3\\2&6&4\\3&4&5\end{pmatrix}
$$

<a id="b33"></a>

就是一个对称矩阵。

<a id="b34"></a>

### 矩阵的基本运算

<a id="b35"></a>

矩阵或向量的元素是取自某个数系的标量，例如实数、复数或模某个素数的整数。数系定义了标量的加法和乘法。这些定义可以推广到矩阵的加法和乘法。

<a id="b36"></a>

矩阵加法定义如下。若 <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) 和 <em>B</em> = (<em>b</em><sub><em>ij</em></sub>) 均为 <em>m</em> × <em>n</em> 矩阵，则它们的矩阵和 <em>C</em> = (<em>c</em><sub><em>ij</em></sub>) = <em>A</em> + <em>B</em> 是由下式定义的 <em>m</em> × <em>n</em> 矩阵

<a id="b37"></a>

<em>c</em><sub><em>ij</em></sub> = <em>a</em><sub><em>ij</em></sub> + <em>b</em><sub><em>ij</em></sub>

<a id="b38"></a>

其中 <em>i</em> = 1, 2，…，<em>m</em>，<em>j</em> = 1, 2，…，<em>n</em>。也就是说，矩阵加法是按分量进行的。零矩阵是矩阵加法的单位元：

<a id="b39"></a>

<em>A</em> + 0 = <em>A</em> = 0 + <em>A</em>.

<a id="b40"></a>

若 <em>λ</em> 为标量，<em>A</em> = (<em>a</em><sub><em>ij</em></sub>) 为矩阵，则 <em>λA</em> = (<em>λa</em><sub><em>ij</em></sub>) 是矩阵 <em>A</em> 的标量倍，即把矩阵中的每个元素都乘以 <em>λ</em> 得到的矩阵。特别地，定义矩阵 <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) 的负矩阵为 −1 · <em>A</em> = −<em>A</em>，于是 −<em>A</em> 的第 <em>ij</em> 个元素为 −<em>a</em><sub><em>ij</em></sub>。因此，

<a id="b41"></a>

<em>A</em> + (−<em>A</em>) = 0 = (−<em>A</em>) + <em>A</em>.

<a id="b42"></a>

利用矩阵的负矩阵，可以定义矩阵减法，即 <em>A</em> − <em>B</em> = <em>A</em> + (−<em>B</em>)。

<a id="b43"></a>

矩阵乘法定义如下。首先取两个相容的矩阵 <em>A</em> 和 <em>B</em>，这里的相容是指 <em>A</em> 的列数等于 <em>B</em> 的行数。（一般来说，凡是含有矩阵乘积 <em>AB</em> 的表达式，均默认矩阵 <em>A</em> 和 <em>B</em> 相容。）如果 <em>A</em> = (<em>a</em><sub><em>ik</em></sub>) 是一个 <em>p</em> × <em>q</em> 矩阵，<em>B</em> = (<em>b</em><sub><em>kj</em></sub>) 是一个 <em>q</em> × <em>r</em> 矩阵，则它们的矩阵乘积 <em>C</em> = <em>AB</em> 是一个 <em>p</em> × <em>r</em> 矩阵 <em>C</em> = (<em>c</em><sub><em>ij</em></sub>)，其中

<a id="b44"></a>

$$
c_{ij}=\sum_{k=1}^q a_{ik}\,b_{kj}\tag{D.2}
$$

<a id="b45"></a>

这里 <em>i</em> = 1, 2，…，<em>m</em>，<em>j</em> = 1, 2，…，<em>p</em>。过程 [RECTANGULAR-MATRIX-MULTIPLY](clrs-14-2.md#b6) 根据式 (D.2) 以直接的方式实现矩阵乘法。假设 <em>C</em> 初始时为零矩阵，该过程使用 pqr 次乘法和 <em>p</em>(<em>q</em> − 1)<em>r</em> 次加法，运行时间为 Θ(pqr)。如果各矩阵都是 <em>n</em>×<em>n</em> 方阵，即 <em>n</em> = <em>p</em> = <em>q</em> = <em>r</em>，那么伪代码就简化为 [MATRIX-MULTIPLY](clrs-4-1.md#b4)，运行时间为 Θ(<em>n</em><sup>3</sup>)。（[4.2 节](clrs-4-2.md)介绍了 V. Strassen 提出的一种渐近更快的算法，运行时间为 Θ(<em>n</em><sup>lg7</sup>)。）

<a id="b46"></a>

矩阵具有数的许多典型代数性质，但并不具备全部这些性质。单位矩阵是矩阵乘法的单位元：

<a id="b47"></a>

<em>I</em><sub><em>m</em></sub><em>A</em> = <em>AI</em><sub><em>n</em></sub> = <em>A</em>

<a id="b48"></a>

对任意 <em>m</em> × <em>n</em> 矩阵 <em>A</em> 均成立。乘以零矩阵得到零矩阵：

<a id="b49"></a>

<em>A</em> · 0 = 0.

<a id="b50"></a>

矩阵乘法满足结合律：

<a id="b51"></a>

<em>A</em>(<em>BC</em>) = (<em>AB</em>)<em>C</em>

<a id="b52"></a>

对相容的矩阵 <em>A</em>, <em>B</em> 和 <em>C</em> 均成立。矩阵乘法对加法满足分配律：

<a id="b53"></a>

<em>A</em>(<em>B</em> + <em>C</em>) = <em>AB</em> + <em>AC</em>,<br>(<em>B</em> + <em>C</em>)<em>D</em> = <em>BD</em> + <em>CD</em>.

<a id="b54"></a>

当 <em>n</em> &gt; 1 时，<em>n</em> × <em>n</em> 矩阵的乘法不满足交换律。例如，若 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 且 $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，则 $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，而 $BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}$。

<a id="b55"></a>

定义矩阵与向量的乘积或向量与向量的乘积时，把向量看成与之等价的 <em>n</em> × 1 矩阵（若为行向量，则看成 1 × <em>n</em> 矩阵）。因此，若 <em>A</em> 为 <em>m</em> × <em>n</em> 矩阵，<em>x</em> 为 <em>n</em> 维向量，则 <em>Ax</em> 是 <em>m</em> 维向量。若 <em>x</em> 和 <em>y</em> 均为 <em>n</em> 维向量，则

<a id="b56"></a>

$$
x^{\mathrm T}y=\sum_{i=1}^n x_i\,y_i
$$

<a id="b57"></a>

是一个标量（实际上是一个 1 × 1 矩阵），称为 <em>x</em> 和 <em>y</em> 的内积。我们也用记号 〈<em>x</em>, <em>y</em>〉 表示 <em>x</em><sup>T</sup><em>y</em>。内积运算满足交换律，即 〈<em>x</em>, <em>y</em>〉 = 〈<em>y</em>, <em>x</em>〉。矩阵 <em>xy</em><sup>T</sup> 是一个 <em>n</em> × <em>n</em> 矩阵 <em>Z</em>，称为 <em>x</em> 和 <em>y</em> 的外积，其中 <em>z</em><sub><em>ij</em></sub> = <em>x</em><sub><em>i</em></sub><em>y</em><sub><em>j</em></sub>。<em>n</em> 维向量 <em>x</em> 的（欧几里得）范数 ∥<em>x</em>∥ 定义为

<a id="b58"></a>

‖x‖ = (x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + ⋯ + x<sub>n</sub><sup>2</sup>)<sup>1/2</sup><br>= (x<sup>T</sup>x)<sup>1/2</sup>.

<a id="b59"></a>

因此，<em>x</em> 的范数就是它在 <em>n</em> 维欧几里得空间中的长度。由等式

<a id="b60"></a>

<math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mn>1</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mn>2</mn></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><mo>+</mo><mo lspace="0" rspace="0">⋯</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>a</mi><msub><mi>x</mi><mi>n</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mn>1</mn><mo lspace="0" rspace="0">/</mo><mn>2</mn></mrow></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>a</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo>+</mo><mo lspace="0" rspace="0">⋯</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><msup><mrow><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mn>1</mn><mo lspace="0" rspace="0">/</mo><mn>2</mn></mrow></msup></math>

<a id="b61"></a>

可以得到一个有用的事实，即对任意实数 <em>a</em> 和 <em>n</em> 维向量 <em>x</em>，均有

<a id="b62"></a>

‖ax‖ = |a| ‖x‖.  (D.3)

<a id="b63"></a>

### 练习

<a id="b64"></a>

<strong>D.1-1</strong> 证明，若 <em>A</em> 和 <em>B</em> 是 <em>n</em> × <em>n</em> 对称矩阵，则 <em>A</em> + <em>B</em> 和 <em>A</em> − <em>B</em> 也都是这样的矩阵。

<a id="b65"></a>

<strong>D.1-2</strong> 证明 (<em>AB</em>)<sup>T</sup> = <em>B</em><sup>T</sup><em>A</em><sup>T</sup>，并证明 <em>A</em><sup>T</sup><em>A</em> 总是对称矩阵。

<a id="b66"></a>

<strong>D.1-3</strong> 证明两个下三角矩阵的乘积是下三角矩阵。

<a id="b67"></a>

<strong>D.1-4</strong> 证明，若 <em>P</em> 是 <em>n</em> × <em>n</em> 置换矩阵，<em>A</em> 是 <em>n</em> × <em>n</em> 矩阵，则矩阵乘积 <em>PA</em> 是对 <em>A</em> 的行进行置换的结果，矩阵乘积 <em>AP</em> 是对 <em>A</em> 的列进行置换的结果。证明两个置换矩阵的乘积是置换矩阵。
