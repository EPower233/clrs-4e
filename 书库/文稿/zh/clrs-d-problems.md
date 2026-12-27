# 思考题

原版第 1568–1572 页 · [English](../en/clrs-d-problems.md) · [目录](../目录.md)

<a id="b0"></a>

D-1 范德蒙德矩阵

<a id="b1"></a>

给定数 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>n</em>−1</sub>，证明下列矩阵的行列式

<a id="b2"></a>

### 范德蒙德矩阵

<a id="b3"></a>

$$
V(x_0,x_1,\ldots,x_{n-1})=\begin{pmatrix}1&x_0&x_0^2&\cdots&x_0^{n-1}\\1&x_1&x_1^2&\cdots&x_1^{n-1}\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&x_{n-1}&x_{n-1}^2&\cdots&x_{n-1}^{n-1}\end{pmatrix}
$$

<a id="b4"></a>

等于

<a id="b5"></a>

$$
\det(V(x_0,x_1,\ldots,x_{n-1}))=\prod_{0\le j<k\le n-1}(x_k-x_j).
$$

<a id="b6"></a>

（提示　对 <em>i</em> = <em>n</em> − 1, <em>n</em> − 2，…，1，依次将第 <em>i</em> 列乘以 −<em>x</em><sub>0</sub> 后加到第 <em>i</em> + 1 列，再用归纳法。）

<a id="b7"></a>

D-2 由 GF<strong>(<em>2</em>)</strong> 上的矩阵向量乘法定义的置换

<a id="b8"></a>

集合 <em>S</em><sub><em>n</em></sub> = {0, 1, 2, … , 2<sup><em>n</em></sup> − 1} 中整数的一类置换可以用二元伽罗瓦域 <em>GF</em>(2) 上的矩阵乘法来定义。对每个整数 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub>，把它的二进制表示看作一个 <em>n</em> 位向量

<a id="b9"></a>

$$
\begin{pmatrix}x_0\\x_1\\x_2\\\vdots\\x_{n-1}\end{pmatrix},
$$

<a id="b10"></a>

其中 x = ∑<sub>i=0</sub><sup>n−1</sup> x<sub>i</sub>2<sup>i</sup>。若 <em>A</em> 是每个元素均为 0 或 1 的 <em>n</em> × <em>n</em> 矩阵，就可以定义一个置换，将每个值 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> 映射为这样一个数，其二进制表示是矩阵与向量的乘积 <em>Ax</em>。这里的所有运算都在 GF<strong>(2)</strong> 上进行，即所有值均为 0 或 1，除了一个例外，都遵循通常的加法和乘法规则。这个例外是 1 + 1 = 0。可以把 <em>GF</em>(2) 上的运算看作只保留最低有效位的普通整数运算。

<a id="b11"></a>

例如，对 <em>S</em><sub>2</sub> = {0, 1, 2, 3}，矩阵

<a id="b12"></a>

$$
A=\begin{pmatrix}1&0\\1&1\end{pmatrix}
$$

<a id="b13"></a>

定义了如下置换 <em>π</em><sub><em>A</em></sub>: <em>π</em><sub><em>A</em></sub>(0) = 0, <em>π</em><sub><em>A</em></sub>(1) = 3, <em>π</em><sub><em>A</em></sub>(2) = 2, <em>π</em><sub><em>A</em></sub>(3) = 1。要理解为什么 <em>π</em><sub><em>A</em></sub>(3) = 1，只需注意到在 <em>GF</em>(2) 中有

<a id="b14"></a>

$$
\begin{aligned}\pi_A(3)&=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}\\&=\begin{pmatrix}1\cdot1+0\cdot1\\1\cdot1+1\cdot1\end{pmatrix}\\&=\begin{pmatrix}1\\0\end{pmatrix},\end{aligned}
$$

<a id="b15"></a>

这正是 1 的二进制表示。

<a id="b16"></a>

在本题余下的部分中，运算都在 <em>GF</em>(2) 上进行，矩阵和向量的所有元素都是 0 或 1。0-1 矩阵（每个元素均为 0 或 1 的矩阵）在 <em>GF</em>(2) 上的秩与普通矩阵的秩定义相同，只是判定线性无关性所用的运算都在 <em>GF</em>(2) 上进行。将 <em>n</em> × <em>n</em> 0-1 矩阵 <em>A</em> 的值域定义为

<a id="b17"></a>

<em>R</em>(<em>A</em>) = {<em>y</em> : <em>y</em> = <em>Ax</em>，其中 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> 为某个元素}，

<a id="b18"></a>

也就是说，<em>R</em>(<em>A</em>) 是把每个值 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> 左乘 <em>A</em> 后得到的 <em>S</em><sub><em>n</em></sub> 中的数所组成的集合。

<a id="b19"></a>

a. 若 <em>r</em> 是矩阵 <em>A</em> 的秩，证明 |<em>R</em>(<em>A</em>)| = 2<sup><em>r</em></sup>。由此得出，只有当 <em>A</em> 满秩时，<em>A</em> 才能在 <em>S</em><sub><em>n</em></sub> 上定义一个置换。

<a id="b20"></a>

对给定的 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 和给定的值 <em>y</em> ∈ <em>R</em>(<em>A</em>)，定义 <em>y</em> 的原像为

<a id="b21"></a>

<em>P</em> (<em>A</em>, <em>y</em>) = {<em>x</em> : <em>Ax</em> = <em>y</em>},

<a id="b22"></a>

因此，<em>P</em>(<em>A</em>, <em>y</em>) 是 <em>S</em><sub><em>n</em></sub> 中所有左乘 <em>A</em> 后映射到 <em>y</em> 的值组成的集合。

<a id="b23"></a>

b. 若 <em>r</em> 是 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 的秩且 <em>y</em> ∈ <em>R</em>(<em>A</em>)，证明 |<em>P</em>(<em>A</em>, <em>y</em>)| = 2<sup><em>n</em>−<em>r</em></sup>。

<a id="b24"></a>

设 0 ≤ <em>m</em> ≤ <em>n</em>，把集合 <em>S</em><sub><em>n</em></sub> 划分为由连续整数组成的块，其中第 <em>i</em> 块由 2<sup><em>m</em></sup> 个数 <em>i</em>2<sup><em>m</em></sup>, <em>i</em>2<sup><em>m</em></sup> + 1, <em>i</em>2<sup><em>m</em></sup> +2，…，(<em>i</em> +1)2<sup><em>m</em></sup> −1 组成。对任意子集 <em>S</em> ⊆ <em>S</em><sub><em>n</em></sub>，定义 <em>B</em>(<em>S</em>, <em>m</em>) 为 <em>S</em><sub><em>n</em></sub> 中大小为 2<sup><em>m</em></sup> 且包含 <em>S</em> 中某个元素的所有块所组成的集合。例如，若 <em>n</em> = 3, <em>m</em> = 1，<em>S</em> = {1, 4, 5}，则 <em>B</em>(<em>S</em>, <em>m</em>) 包含第 0 块（因为 1 在第 0 块中）和第 2 块（因为 4 和 5 都属于第 2 块）。

<a id="b25"></a>

c. 设 <em>r</em> 为 <em>A</em> 左下角 (<em>n</em> − <em>m</em>) × <em>m</em> 子矩阵的秩，即 <em>A</em> 的最下面 <em>n</em> − <em>m</em> 行与最左边 <em>m</em> 列相交而成的矩阵的秩。设 <em>S</em> 是 <em>S</em><sub><em>n</em></sub> 中任意一个大小为 2<sup><em>m</em></sup> 的块，令 <em>S</em>′ = {<em>y</em> : <em>y</em> = <em>Ax</em>，其中 <em>x</em> ∈ <em>S</em> 为某个元素}。证明 |<em>B</em>(<em>S</em>′, <em>m</em>)| = 2<sup><em>r</em></sup>，且对 <em>B</em>(<em>S</em>′, <em>m</em>) 中的每个块，<em>S</em> 中恰有 2<sup><em>m</em>−<em>r</em></sup> 个数映射到该块。

<a id="b26"></a>

由于任何矩阵乘以零向量都得到零向量，在 <em>GF</em>(2) 上通过左乘满秩 <em>n</em> × <em>n</em> 0-1 矩阵定义的 <em>S</em><sub><em>n</em></sub> 的置换，不可能包括 <em>S</em><sub><em>n</em></sub> 的所有置换。现在把由矩阵向量乘法定义的这类置换推广一下，增加一个加法项，使 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> 映射到 <em>Ax</em> + <em>c</em>，其中 <em>c</em> 是一个 <em>n</em> 位向量，加法在 <em>GF</em>(2) 上进行。例如，当

<a id="b27"></a>

$$
A=\begin{pmatrix}1&0\\1&1\end{pmatrix}
$$

<a id="b28"></a>

以及

<a id="b29"></a>

$$
c=\begin{pmatrix}0\\1\end{pmatrix},
$$

<a id="b30"></a>

就得到如下置换 <em>π</em><sub><em>A,c</em></sub>: <em>π</em><sub><em>A,c</em></sub>(0) = 2, <em>π</em><sub><em>A,c</em></sub>(1) = 1, <em>π</em><sub><em>A,c</em></sub>(2) = 0, <em>π</em><sub><em>A,c</em></sub>(3) = 3。若对某个满秩 <em>n</em> × <em>n</em> 0-1 矩阵 <em>A</em> 和某个 <em>n</em> 位向量 <em>c</em>，一个置换把 <em>x</em> ∈ <em>S</em><sub><em>n</em></sub> 映射到 <em>Ax</em> + <em>c</em>，就称它为线性置换。

<a id="b31"></a>

d. 用计数论证说明，<em>S</em><sub><em>n</em></sub> 的线性置换数远小于 <em>S</em><sub><em>n</em></sub> 的置换总数。

<a id="b32"></a>

e. 举出一个 <em>n</em> 的值和 <em>S</em><sub><em>n</em></sub> 中的一个排列，使得任何线性排列都无法实现这个排列。（提示：对于给定的排列，想一想用矩阵乘以单位向量与该矩阵的各列有什么关系。）
