# D.2 矩阵的基本性质

原版第 1563–1568 页 · [English](../en/clrs-d-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · D.2 矩阵的基本性质](../../references/clrs.pdf#page=726)

<a id="b0"></a>

现在来定义与矩阵有关的一些基本概念，包括逆矩阵、线性相关与线性无关、秩以及行列式。我们还将定义正定矩阵这一类矩阵。

<a id="b1"></a>

### 矩阵的逆、秩与行列式

<a id="b2"></a>

<em>n</em> × <em>n</em> 矩阵 <em>A</em> 的逆矩阵是满足 <em>AA</em><sup>−1</sup> = <em>I</em><sub><em>n</em></sub> = <em>A</em><sup>−1</sup><em>A</em> 的 <em>n</em> × <em>n</em> 矩阵，记作 <em>A</em><sup>−1</sup>（如果存在的话）。例如，

<a id="b3"></a>

$$
\begin{pmatrix}1&1\\1&0\end{pmatrix}^{-1}=\begin{pmatrix}0&1\\1&-1\end{pmatrix}.
$$

<a id="b4"></a>

许多非零的 <em>n</em> × <em>n</em> 矩阵都没有逆矩阵。没有逆矩阵的矩阵称为不可逆矩阵或奇异矩阵。下面是一个非零奇异矩阵的例子

<a id="b5"></a>

$$
\begin{pmatrix}1&0\\1&0\end{pmatrix}.
$$

<a id="b6"></a>

有逆矩阵的矩阵称为可逆矩阵或非奇异矩阵。矩阵的逆若存在，就是唯一的。（见[练习 D.2-1](clrs-d-2.md#b44)。）若 <em>A</em> 和 <em>B</em> 是非奇异的 <em>n</em> × <em>n</em> 矩阵，则

<a id="b7"></a>

(<em>BA</em>)<sup>−1</sup> = <em>A</em><sup>−1</sup><em>B</em><sup>−1</sup>.

<a id="b8"></a>

求逆运算与转置运算的次序可以交换，即

<a id="b9"></a>

(<em>A</em><sup>−1</sup>)<sup>T</sup> = (<em>A</em><sup>T</sup>)<sup>−1</sup>.

<a id="b10"></a>

如果存在不全为 0 的系数 <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>，…，<em>c</em><sub><em>n</em></sub>，使得 <em>c</em><sub>1</sub><em>x</em><sub>1</sub> + <em>c</em><sub>2</sub><em>x</em><sub>2</sub> + ⋯ + <em>c</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub> = 0，就称向量 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 线性相关。例如，行向量 <em>x</em><sub>1</sub> = ( 1 2 3 ), <em>x</em><sub>2</sub> = ( 2 6 4 ) 和 <em>x</em><sub>3</sub> = (4 11 9 ) 线性相关，因为 2<em>x</em><sub>1</sub>+3<em>x</em><sub>2</sub>−2<em>x</em><sub>3</sub> = 0。若一组向量不线性相关，就称它们线性无关。例如，单位矩阵的各列线性无关。

<a id="b11"></a>

非零 <em>m</em> × <em>n</em> 矩阵 <em>A</em> 的列秩是 <em>A</em> 中线性无关的列所能组成的最大集合的大小。类似地，<em>A</em> 的行秩是 <em>A</em> 中线性无关的行所能组成的最大集合的大小。任意矩阵 <em>A</em> 都有一个基本性质，即行秩总是等于列秩，因此我们可以直接称之为 <em>A</em> 的秩。<em>m</em> × <em>n</em> 矩阵的秩是 0 与 min {<em>m</em>, <em>n</em>} 之间的整数，含两端点。（零矩阵的秩为 0，<em>n</em> × <em>n</em> 单位矩阵的秩为 <em>n</em>。）另一个等价且往往更有用的定义是，非零 <em>m</em>×<em>n</em> 矩阵 <em>A</em> 的秩是满足下述条件的最小数 <em>r</em>，即存在大小分别为 <em>m</em> × <em>r</em> 和 <em>r</em> × <em>n</em> 的矩阵 <em>B</em> 和 <em>C</em>，使得 <em>A</em> = <em>BC</em>。如果 <em>n</em> × <em>n</em> 方阵的秩为 <em>n</em>，就称其满秩。如果 <em>m</em> × <em>n</em> 矩阵的秩为 <em>n</em>，就称其列满秩。以下定理给出了秩的一个基本性质。

<a id="b12"></a>

> 定理 D.1

<a id="b13"></a>

方阵满秩当且仅当它非奇异。▪

<a id="b14"></a>

矩阵 <em>A</em> 的零化向量是满足 <em>Ax</em> = 0 的非零向量 <em>x</em>。下述定理（证明留作[练习 D.2-7](clrs-d-2.md#b50)）及其推论把列秩和奇异性这两个概念与零化向量联系起来。

<a id="b15"></a>

> 定理 D.2

<a id="b16"></a>

矩阵列满秩当且仅当它没有零化向量。▪

<a id="b17"></a>

> 推论 D.3

<a id="b18"></a>

方阵奇异当且仅当它有零化向量。▪

<a id="b19"></a>

当 <em>n</em> &gt; 1 时，<em>n</em>×<em>n</em> 矩阵 <em>A</em> 的第 <em>ij</em> 个余子矩阵是从 <em>A</em> 中删去第 <em>i</em> 行和第 <em>j</em> 列后得到的 (<em>n</em>−1)×(<em>n</em>−1) 矩阵 <em>A</em><sub>\[<em>ij</em>\]</sub>。<em>n</em>×<em>n</em> 矩阵 <em>A</em> 的行列式用其余子矩阵递归定义如下

<a id="b20"></a>

$$
\det(A)=\begin{cases}a_{11}&\text{若 }n=1,\\\displaystyle\sum_{j=1}^n(-1)^{1+j}a_{1j}\det(A_{[1j]})&\text{若 }n>1.\end{cases}
$$

<a id="b21"></a>

项 (−1)<sup><em>i</em>+<em>j</em></sup> det(<em>A</em><sub>\[<em>ij</em>\]</sub>) 称为元素 <em>a</em><sub><em>ij</em></sub> 的代数余子式。

<a id="b22"></a>

以下定理给出了行列式的基本性质，证明从略。

<a id="b23"></a>

> 定理 D.4（行列式的性质）

<a id="b24"></a>

方阵 <em>A</em> 的行列式具有下列性质。

<a id="b25"></a>

- 若 <em>A</em> 有任一行或任一列全为零，则 det(<em>A</em>) = 0。

<a id="b26"></a>

- 若将 <em>A</em> 的任一行（或任一列）的所有元素都乘以 <em>λ</em>，则 <em>A</em> 的行列式也乘以 <em>λ</em>。

<a id="b27"></a>

- 若把一行（列）的各元素分别加到另一行（列）的对应元素上，则 <em>A</em> 的行列式不变。

<a id="b28"></a>

- <em>A</em> 的行列式等于 <em>A</em><sup>T</sup> 的行列式。

<a id="b29"></a>

- 若交换任意两行（或任意两列），则 <em>A</em> 的行列式乘以 −1。

<a id="b30"></a>

此外，对任意方阵 <em>A</em> 和 <em>B</em>，均有 det(<em>AB</em>) = det(<em>A</em>) det(<em>B</em>)。▪

<a id="b31"></a>

> 定理 D.5

<a id="b32"></a>

<em>n</em> × <em>n</em> 矩阵 <em>A</em> 奇异当且仅当 det(<em>A</em>) = 0。▪

<a id="b33"></a>

### 正定矩阵

<a id="b34"></a>

正定矩阵在许多应用中起着重要作用。若对所有 <em>n</em> 维向量 <em>x</em> ≠ 0 都有 <em>x</em><sup>T</sup><em>Ax</em> &gt; 0，就称 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 是正定的。例如，单位矩阵是正定矩阵，因为若 <em>x</em> = ( <em>x</em><sub>1</sub> <em>x</em><sub>2</sub> ⋯ <em>x</em><sub><em>n</em></sub>)<sup>T</sup> 是非零向量，则

<a id="b35"></a>

$$
\begin{aligned}x^{\mathrm T}I_n x&=x^{\mathrm T}x\\&=\sum_{i=1}^n x_i^2\\&>0.\end{aligned}
$$

<a id="b36"></a>

由于以下定理，应用中出现的矩阵往往是正定的。

<a id="b37"></a>

> 定理 D.6

<a id="b38"></a>

对于任意列满秩矩阵 <em>A</em>，矩阵 <em>A</em><sup>T</sup><em>A</em> 都是正定的。

<a id="b39"></a>

证明　必须证明对任意非零向量 <em>x</em> 都有 <em>x</em><sup>T</sup>(<em>A</em><sup>T</sup><em>A</em>)<em>x</em> &gt; 0。对任意向量 <em>x</em>，有

<a id="b40"></a>

<em>x</em><sup>T</sup>(<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = (<em>Ax</em>)<sup>T</sup>(<em>Ax</em>)（由[练习 D.1-2](clrs-d-1.md#b65)）<br> = ∥<em>Ax</em>∥<sup>2</sup>。

<a id="b41"></a>

∥<em>Ax</em>∥<sup>2</sup> 的值正是向量 <em>Ax</em> 中各元素的平方和。因此，∥<em>Ax</em>∥<sup>2</sup> ≥ 0。下面用反证法证明 ∥<em>Ax</em>∥<sup>2</sup> &gt; 0。假设 ∥<em>Ax</em>∥<sup>2</sup> = 0，那么 <em>Ax</em> 中的每个元素均为 0，即 <em>Ax</em> = 0。由于 <em>A</em> 列满秩，根据[定理 D.2](clrs-d-2.md#b15) 可知 <em>x</em> = 0，这与 <em>x</em> 非零的要求矛盾。故 <em>A</em><sup>T</sup><em>A</em> 是正定的。▪

<a id="b42"></a>

[第 28.3 节](clrs-28-3.md)探讨了正定矩阵的其他性质。[第 33.3 节](clrs-33-3.md)使用了一个类似的条件，称为半正定性。若对所有 <em>n</em> 维向量 <em>x</em> ≠ 0 都有 <em>x</em><sup>T</sup><em>Ax</em> ≥ 0，就称 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 是半正定的。

<a id="b43"></a>

### 练习

<a id="b44"></a>

<strong>D.2-1</strong> 证明矩阵的逆是唯一的，即若 <em>B</em> 和 <em>C</em> 都是 <em>A</em> 的逆矩阵，则 <em>B</em> = <em>C</em>。

<a id="b45"></a>

<strong>D.2-2</strong> 证明下三角矩阵或上三角矩阵的行列式等于其对角元素的乘积。证明下三角矩阵的逆矩阵若存在，也一定是下三角矩阵。

<a id="b46"></a>

<strong>D.2-3</strong> 证明，若 <em>P</em> 是置换矩阵，则 <em>P</em> 可逆，其逆矩阵为 <em>P</em><sup>T</sup>，且 <em>P</em><sup>T</sup> 也是置换矩阵。

<a id="b47"></a>

<strong>D.2-4</strong> 设 <em>A</em> 和 <em>B</em> 是满足 <em>AB</em> = <em>I</em> 的 <em>n</em> × <em>n</em> 矩阵。证明，若 <em>A</em>′ 是将 <em>A</em> 的第 <em>j</em> 行加到第 <em>i</em> 行得到的，其中 <em>i</em> ≠ <em>j</em>，则从 <em>B</em> 的第 <em>j</em> 列减去第 <em>i</em> 列，就得到 <em>A</em>′ 的逆矩阵 <em>B</em>′。

<a id="b48"></a>

<strong>D.2-5</strong> 设 <em>A</em> 是元素为复数的非奇异 <em>n</em> × <em>n</em> 矩阵。证明 <em>A</em><sup>−1</sup> 的每个元素都是实数当且仅当 <em>A</em> 的每个元素都是实数。

<a id="b49"></a>

<strong>D.2-6</strong> 证明，若 <em>A</em> 是非奇异的 <em>n</em> × <em>n</em> 对称矩阵，则 <em>A</em><sup>−1</sup> 是对称矩阵。证明，若 <em>B</em> 是任意 <em>m</em> × <em>n</em> 矩阵，则乘积 BAB<sup>T</sup> 给出的 <em>m</em> × <em>m</em> 矩阵是对称矩阵。

<a id="b50"></a>

<strong>D.2-7</strong> 证明[定理 D.2](clrs-d-2.md#b15)。也就是说，证明矩阵 <em>A</em> 列满秩当且仅当 <em>Ax</em> = 0 蕴含 <em>x</em> = 0。（提示　用一个矩阵向量方程表示某一列对其他列的线性依赖关系。）

<a id="b51"></a>

<strong>D.2-8</strong> 证明，对任意两个可相乘的矩阵 <em>A</em> 和 <em>B</em>，均有

<a id="b52"></a>

rank(<em>AB</em>) ≤ min {rank(<em>A</em>), rank(<em>B</em>)},

<a id="b53"></a>

其中，若 <em>A</em> 或 <em>B</em> 为非奇异方阵，则等号成立。（提示　使用矩阵的秩的另一个定义。）
