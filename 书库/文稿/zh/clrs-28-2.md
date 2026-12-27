# 28.2 矩阵求逆

原版第 1077–1084 页 · [English](../en/clrs-28-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 28.2 矩阵求逆](../../references/clrs.pdf#page=500)

<a id="b0"></a>

虽然可以利用式 (28.3)，通过计算逆矩阵来求解线性方程组，但实践中最好采用数值上更稳定的方法，如 LUP 分解。不过，有时确实需要计算逆矩阵。本节说明如何用 LUP 分解计算逆矩阵。我们还将证明，矩阵乘法和矩阵求逆这两个问题难度相当，意思是说，在满足某些技术条件的前提下，求解其中一个问题的算法可以在相同的渐近运行时间内求解另一个问题。因此，可以用 Strassen 的矩阵乘法算法（见[第 4.2 节](clrs-4-2.md)）求逆矩阵。事实上，Strassen 最初撰写那篇论文的动机，正是认为存在比常规方法更快的线性方程组求解方法。

<a id="b1"></a>

### 利用 LUP 分解求逆矩阵

<a id="b2"></a>

假设已有矩阵 <em>A</em> 的一个 LUP 分解，即有 3 个矩阵 <em>L</em>, <em>U</em> 和 <em>P</em> 满足 <em>PA</em> = <em>LU</em>。用 LUP-SOLVE 可以在 Θ(<em>n</em><sup>2</sup>) 时间内求解形如 <em>Ax</em> = <em>b</em> 的方程。由于 LUP 分解取决于 <em>A</em> 而与 <em>b</em> 无关，因此只需再花 Θ(<em>n</em><sup>2</sup>) 时间，就能运行 LUP-SOLVE 求解形如 <em>Ax</em> = <em>b</em>′ 的另一组方程。一般而言，一旦有了 <em>A</em> 的 LUP 分解，就可以在 Θ(<em>kn</em><sup>2</sup>) 时间内求解 <em>k</em> 组形如 <em>Ax</em> = <em>b</em>、仅向量 <em>b</em> 不同的方程。

<a id="b3"></a>

现在考虑方程

<a id="b4"></a>

AX = I<sub>n</sub>,  (28.11)

<a id="b5"></a>

这个方程定义了矩阵 <em>X</em>，也就是 <em>A</em> 的逆矩阵。可以把它看作 <em>n</em> 个形如 <em>Ax</em> = <em>b</em> 的不同方程。具体来说，用 <em>X</em><sub><em>i</em></sub> 表示 <em>X</em> 的第 <em>i</em> 列，并回忆单位向量 <em>e</em><sub><em>i</em></sub> 就是 <em>I</em><sub><em>n</em></sub> 的第 <em>i</em> 列。于是，要从式 (28.11) 求出 <em>X</em>，就可以利用 <em>A</em> 的 LUP 分解，分别求解下列各方程

<a id="b6"></a>

<em>AX</em><sub><em>i</em></sub> = <em>e</em><sub><em>i</em></sub>

<a id="b7"></a>

得到相应的 <em>X</em><sub><em>i</em></sub>。一旦有了 LUP 分解，<em>n</em> 列中的每一列 <em>X</em><sub><em>i</em></sub> 都能在 Θ(<em>n</em><sup>2</sup>) 时间内算出，因此可以在 Θ(<em>n</em><sup>3</sup>) 时间内由 <em>A</em> 的 LUP 分解计算出 <em>X</em>。由于求 <em>A</em> 的 LUP 分解需要 Θ(<em>n</em><sup>3</sup>) 时间，故可在 Θ(<em>n</em><sup>3</sup>) 时间内求出矩阵 <em>A</em> 的逆矩阵 <em>A</em><sup>−1</sup>。

<a id="b8"></a>

### 矩阵乘法与矩阵求逆

<a id="b9"></a>

现在来看看，矩阵乘法在理论上获得的加速如何转化为矩阵求逆的加速。实际上，我们将证明一个更强的结论：矩阵求逆与矩阵乘法在以下意义下等价。若 <em>M</em>(<em>n</em>) 表示两个 <em>n</em> × <em>n</em> 矩阵相乘所需的时间，则可在 <em>O</em>(<em>M</em>(<em>n</em>)) 时间内求出一个 <em>n</em> × <em>n</em> 非奇异矩阵的逆。反过来，若 <em>I</em>(<em>n</em>) 表示求一个 <em>n</em> × <em>n</em> 非奇异矩阵的逆所需的时间，则可在 <em>O</em>(<em>I</em>(<em>n</em>)) 时间内将两个 <em>n</em> × <em>n</em> 矩阵相乘。我们把这些结果分成两个定理来证明。

<a id="b10"></a>

> 定理 28.1（矩阵乘法不比矩阵求逆更难）

<a id="b11"></a>

若能在 <em>I</em>(<em>n</em>) 时间内对一个 <em>n</em> × <em>n</em> 矩阵求逆，其中 <em>I</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>)，且 <em>I</em>(<em>n</em>) 满足正则条件 <em>I</em>(3<em>n</em>) = <em>O</em>(<em>I</em>(<em>n</em>))，则可在 <em>O</em>(<em>I</em>(<em>n</em>)) 时间内将两个 <em>n</em> × <em>n</em> 矩阵相乘。

<a id="b12"></a>

证明　设 <em>A</em> 和 <em>B</em> 是两个 <em>n</em> × <em>n</em> 矩阵。为了计算它们的乘积 <em>C</em> = <em>AB</em>，定义 3<em>n</em> × 3<em>n</em> 矩阵 <em>D</em> 如下：

<a id="b13"></a>

$$
D=\begin{pmatrix}I_n&A&0\\0&I_n&B\\0&0&I_n\end{pmatrix}.
$$

<a id="b14"></a>

<em>D</em> 的逆矩阵为

<a id="b15"></a>

$$
D^{-1}=\begin{pmatrix}I_n&-A&AB\\0&I_n&-B\\0&0&I_n\end{pmatrix},
$$

<a id="b16"></a>

因此，要计算乘积 <em>AB</em>，只需取出 <em>D</em><sup>−1</sup> 右上角的 <em>n</em> × <em>n</em> 子矩阵即可。

<a id="b17"></a>

构造矩阵 <em>D</em> 需要 Θ(<em>n</em><sup>2</sup>) 时间，由假设 <em>I</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>) 可知，这一时间为 <em>O</em>(<em>I</em>(<em>n</em>))；由 <em>I</em>(<em>n</em>) 的正则条件可知，对 <em>D</em> 求逆需要 <em>O</em>(<em>I</em>(3<em>n</em>)) = <em>O</em>(<em>I</em>(<em>n</em>)) 时间。于是有 <em>M</em>(<em>n</em>) = <em>O</em>(<em>I</em>(<em>n</em>))。▪

<a id="b18"></a>

注意，对任意常数 <em>c</em> &gt; 0 和 <em>d</em> ≥ 0，只要 <em>I</em>(<em>n</em>) = Θ(<em>n</em><sup><em>c</em></sup> lg<sup><em>d</em></sup><em>n</em>)，<em>I</em>(<em>n</em>) 就满足正则条件。

<a id="b19"></a>

要证明矩阵求逆不比矩阵乘法更难，需要用到[第 28.3 节](clrs-28-3.md)证明的对称正定矩阵的若干性质。

<a id="b20"></a>

> 定理 28.2（矩阵求逆不比矩阵乘法更难）

<a id="b21"></a>

假设可以在 <em>M</em>(<em>n</em>) 时间内将两个 <em>n</em> × <em>n</em> 实矩阵相乘，其中 <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>)，且 <em>M</em>(<em>n</em>) 满足以下两个正则条件：

<a id="b22"></a>

1\. 对 0 ≤ <em>k</em> &lt; <em>n</em> 范围内的任意 <em>k</em>，都有 <em>M</em>(<em>n</em> + <em>k</em>) = <em>O</em>(<em>M</em>(<em>n</em>))；

<a id="b23"></a>

2\. 存在某个常数 <em>c</em> &lt; 1/2，使得 <em>M</em>(<em>n</em>/2) ≤ <em>cM</em>(<em>n</em>)。

<a id="b24"></a>

那么，任意一个 <em>n</em>×<em>n</em> 非奇异实矩阵的逆都可以在 <em>O</em>(<em>M</em>(<em>n</em>)) 时间内求出。

<a id="b25"></a>

证明　设 <em>A</em> 是一个元素取实数值的 <em>n</em> × <em>n</em> 非奇异矩阵。假设 <em>n</em> 恰为 2 的幂（即对某个整数 <em>l</em> 有 <em>n</em> = 2<sup><em>l</em></sup>）。证明的最后将说明，若 <em>n</em> 不是 2 的幂，该如何处理。

<a id="b26"></a>

暂且假设 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 对称且正定。将 <em>A</em> 和它的逆矩阵 <em>A</em><sup>−1</sup> 各分成 4 个 <em>n</em>/2 × <em>n</em>/2 子矩阵：

<a id="b27"></a>

$$
A=\begin{pmatrix}B&C^{\mathrm T}\\C&D\end{pmatrix}\quad\text{和}\quad A^{-1}=\begin{pmatrix}R&T\\U&V\end{pmatrix}.\tag{28.12}
$$

<a id="b28"></a>

那么，若令

<a id="b29"></a>

S = D − CB<sup>−1</sup>C<sup>T</sup>  (28.13)

<a id="b30"></a>

为 <em>A</em> 关于 <em>B</em> 的舒尔补（[第 28.3 节](clrs-28-3.md)将进一步讨论这种形式的舒尔补），则有

<a id="b31"></a>

$$
A^{-1}=\begin{pmatrix}R&T\\U&V\end{pmatrix}=\begin{pmatrix}B^{-1}+B^{-1}C^{\mathrm T}S^{-1}CB^{-1}&-B^{-1}C^{\mathrm T}S^{-1}\\-S^{-1}CB^{-1}&S^{-1}\end{pmatrix},\tag{28.14}
$$

<a id="b32"></a>

因为 <em>AA</em><sup>−1</sup> = <em>I</em><sub><em>n</em></sub>，这可以通过矩阵乘法验证。由于 <em>A</em> 是对称正定矩阵，由[第 28.3 节](clrs-28-3.md)的[引理 28.4](clrs-28-3.md#b6) 和[引理 28.5](clrs-28-3.md#b17) 可知，<em>B</em> 和 <em>S</em> 都是对称正定矩阵。因此，由[第 28.3 节](clrs-28-3.md)的[引理 28.3](clrs-28-3.md#b2) 可知，逆矩阵 <em>B</em><sup>−1</sup> 和 <em>S</em><sup>−1</sup> 存在。又由第 1223 页的[练习 D.2-6](clrs-d-2.md#b49) 可知，<em>B</em><sup>−1</sup> 和 <em>S</em><sup>−1</sup> 都是对称矩阵，故 (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup> 且 (<em>S</em><sup>−1</sup>)<sup>T</sup> = <em>S</em><sup>−1</sup>。因此，为了计算子矩阵

<a id="b33"></a>

<em>R</em> = <em>B</em><sup>−1</sup> + <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>，<br> <em>T</em> = −<em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup>，<br> <em>U</em> = −<em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>，以及 <br> <em>V</em> = <em>S</em><sup>−1</sup>

<a id="b34"></a>

即 <em>A</em><sup>−1</sup> 的各个分块，可执行以下步骤，其中所涉及的矩阵均为 <em>n</em>/2 × <em>n</em>/2 矩阵。

<a id="b35"></a>

1\. 构造 <em>A</em> 的各个子矩阵 <em>B</em>, <em>C</em>, <em>C</em><sup>T</sup> 和 <em>D</em>。

<a id="b36"></a>

2\. 递归计算 <em>B</em> 的逆矩阵 <em>B</em><sup>−1</sup>。

<a id="b37"></a>

3\. 计算矩阵乘积 <em>W</em> = <em>CB</em><sup>−1</sup>，再计算其转置 <em>W</em><sup>T</sup>，后者等于 <em>B</em><sup>−1</sup><em>C</em><sup>T</sup>（由第 1219 页的[练习 D.1-2](clrs-d-1.md#b65) 以及 (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup> 可知）。

<a id="b38"></a>

4\. 计算矩阵乘积 <em>X</em> = <em>WC</em><sup>T</sup>，其值等于 <em>CB</em><sup>−1</sup><em>C</em><sup>T</sup>，然后计算矩阵 <em>S</em> = <em>D</em> − <em>X</em> = <em>D</em> − <em>CB</em><sup>−1</sup><em>C</em><sup>T</sup>。

<a id="b39"></a>

5\. 递归计算 <em>S</em> 的逆矩阵 <em>S</em><sup>−1</sup>。

<a id="b40"></a>

6\. 计算矩阵乘积 <em>Y</em> = <em>S</em><sup>−1</sup><em>W</em>，其值等于 <em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>，然后计算其转置 <em>Y</em><sup>T</sup>，后者等于 <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup>（由练习 D.1-2, (<em>B</em><sup>−1</sup>)<sup>T</sup> = <em>B</em><sup>−1</sup> 以及 (<em>S</em><sup>−1</sup>)<sup>T</sup> = <em>S</em><sup>−1</sup> 可知）。

<a id="b41"></a>

7\. 计算矩阵乘积 <em>Z</em> = <em>W</em><sup>T</sup><em>Y</em>，其值等于 <em>B</em><sup>−1</sup><em>C</em><sup>T</sup><em>S</em><sup>−1</sup><em>CB</em><sup>−1</sup>。

<a id="b42"></a>

8\. 令 <em>R</em> = <em>B</em><sup>−1</sup> + <em>Z</em>。

<a id="b43"></a>

9\. 令 <em>T</em> = −<em>Y</em><sup>T</sup>。

<a id="b44"></a>

10\. 令 <em>U</em> = −<em>Y</em>。

<a id="b45"></a>

11\. 令 <em>V</em> = <em>S</em><sup>−1</sup>。

<a id="b46"></a>

因此，对一个 <em>n</em>×<em>n</em> 对称正定矩阵求逆，需要在第 2 步和第 5 步对两个 <em>n</em>/2×<em>n</em>/2 矩阵求逆，在第 3、4、6 和 7 步执行 4 次 <em>n</em>/2 × <em>n</em>/2 矩阵乘法，此外还要花费 <em>O</em>(<em>n</em><sup>2</sup>) 的代价从 <em>A</em> 中取出子矩阵、将子矩阵插入 <em>A</em><sup>−1</sup>，并对 <em>n</em>/2 × <em>n</em>/2 矩阵做常数次加法、减法和转置运算。运行时间由如下递归式给出：

<a id="b47"></a>

I(n) ≤ 2I(n/2) + 4M(n/2) + O(n<sup>2</sup>)<br>= 2I(n/2) + Θ(M(n))  (28.15)<br>= O(M(n)).

<a id="b48"></a>

第二行由假设 <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>) 和定理中的第二个正则条件得出，后一条件意味着 4<em>M</em>(<em>n</em>/2) &lt; 2<em>M</em>(<em>n</em>)。由于 <em>M</em>(<em>n</em>) = Ω(<em>n</em><sup>2</sup>)，主定理（[定理 4.1](clrs-4-5.md#b8)）的情况 3 适用于递归式 (28.15)，从而得到 <em>O</em>(<em>M</em>(<em>n</em>)) 的结果。

<a id="b49"></a>

还需证明，当 <em>A</em> 可逆却不满足对称正定条件时，如何使矩阵乘法和矩阵求逆具有相同的渐近运行时间。基本思想是，对任意非奇异矩阵 <em>A</em>，矩阵 <em>A</em><sup>T</sup><em>A</em> 都是对称的（由[练习 D.1-2](clrs-d-1.md#b65)）且正定的（由第 1222 页的[定理 D.6](clrs-d-2.md#b37)）。于是，诀窍就在于将对 <em>A</em> 求逆的问题归约为对 <em>A</em><sup>T</sup><em>A</em> 求逆的问题。

<a id="b50"></a>

这一归约的依据是如下观察：当 <em>A</em> 为 <em>n</em> × <em>n</em> 非奇异矩阵时，有

<a id="b51"></a>

<em>A</em><sup>−1</sup> = (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>,

<a id="b52"></a>

这是因为 ((<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup><em>A</em><sup>T</sup>)<em>A</em> = (<em>A</em><sup>T</sup><em>A</em>)<sup>−1</sup>(<em>A</em><sup>T</sup><em>A</em>) = <em>I</em><sub><em>n</em></sub>，且逆矩阵是唯一的。因此，要计算 <em>A</em><sup>−1</sup>，先将 <em>A</em><sup>T</sup> 乘以 <em>A</em> 得到 <em>A</em><sup>T</sup><em>A</em>，再用上述分治算法求对称正定矩阵 <em>A</em><sup>T</sup><em>A</em> 的逆，最后将结果乘以 <em>A</em><sup>T</sup>。这 3 步每一步都需要 <em>O</em>(<em>M</em>(<em>n</em>)) 时间，因此可以在 <em>O</em>(<em>M</em>(<em>n</em>)) 时间内对任意非奇异实矩阵求逆。

<a id="b53"></a>

上述证明假设 <em>A</em> 是一个 <em>n</em> × <em>n</em> 矩阵，且 <em>n</em> 恰为 2 的幂。若 <em>n</em> 不是 2 的幂，就选取 <em>k</em> &lt; <em>n</em> 使得 <em>n</em> + <em>k</em> 恰为 2 的幂，并将 (<em>n</em> + <em>k</em>) × (<em>n</em> + <em>k</em>) 矩阵 <em>A</em>′ 定义为

<a id="b54"></a>

$$
A'=\begin{pmatrix}A&0\\0&I_k\end{pmatrix}.
$$

<a id="b55"></a>

则 <em>A</em>′ 的逆矩阵为

<a id="b56"></a>

$$
\begin{pmatrix}A&0\\0&I_k\end{pmatrix}^{-1}=\begin{pmatrix}A^{-1}&0\\0&I_k\end{pmatrix},
$$

<a id="b57"></a>

将证明中的方法应用于 <em>A</em>′，求出 <em>A</em>′ 的逆矩阵，再取结果的前 <em>n</em> 行与前 <em>n</em> 列相交的部分，就得到了所求的 <em>A</em><sup>−1</sup>。<em>M</em>(<em>n</em>) 的第一个正则条件保证，如此扩大矩阵至多使运行时间增加一个常数因子。▪

<a id="b58"></a>

[定理 28.2](clrs-28-2.md#b20) 的证明提示我们，只要 <em>A</em> 非奇异，就可以使用不选主元的 LU 分解来求解方程 <em>Ax</em> = <em>b</em>。令 <em>y</em> = <em>A</em><sup>T</sup><em>b</em>。将方程 <em>Ax</em> = <em>b</em> 的两边同时左乘 <em>A</em><sup>T</sup>，得到 (<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = <em>A</em><sup>T</sup><em>b</em> = <em>y</em>。因为 <em>A</em><sup>T</sup> 可逆，这一变换不影响解 <em>x</em>。由于 <em>A</em><sup>T</sup><em>A</em> 对称正定，可以对其进行 LU 分解。随后，利用前代和回代从方程 (<em>A</em><sup>T</sup><em>A</em>)<em>x</em> = <em>y</em> 中求出 <em>x</em>。尽管这一方法在理论上是正确的，但实践中 LUP-DECOMPOSITION 过程的效果要好得多。LUP 分解所需的算术运算次数少一个常数因子，数值性质也更好一些。

<a id="b59"></a>

### 练习

<a id="b60"></a>

<strong>28.2-1</strong> 设 <em>M</em>(<em>n</em>) 是两个 <em>n</em> × <em>n</em> 矩阵相乘所需的时间，<em>S</em>(<em>n</em>) 是计算一个 <em>n</em> × <em>n</em> 矩阵的平方所需的时间。证明矩阵乘法与矩阵求平方的难度基本相同，即有了运行时间为 <em>M</em>(<em>n</em>) 的矩阵乘法算法，就能得到运行时间为 <em>O</em>(<em>M</em>(<em>n</em>)) 的矩阵求平方算法，而有了运行时间为 <em>S</em>(<em>n</em>) 的矩阵求平方算法，也就能得到运行时间为 <em>O</em>(<em>S</em>(<em>n</em>)) 的矩阵乘法算法。

<a id="b61"></a>

<strong>28.2-2</strong> 设 <em>M</em>(<em>n</em>) 是两个 <em>n</em> × <em>n</em> 矩阵相乘所需的时间。证明有了运行时间为 <em>M</em>(<em>n</em>) 的矩阵乘法算法，就能得到运行时间为 <em>O</em>(<em>M</em>(<em>n</em>)) 的 LUP 分解算法。（你的方法产生的 LUP 分解无须与过程 LUP-DECOMPOSITION 产生的结果相同。）

<a id="b62"></a>

<strong>28.2-3</strong> 设 <em>M</em>(<em>n</em>) 是两个 <em>n</em> × <em>n</em> 布尔矩阵相乘所需的时间，<em>T</em>(<em>n</em>) 是求一个 <em>n</em> × <em>n</em> 布尔矩阵的传递闭包所需的时间。（见[第 23.2 节](clrs-23-2.md)。）证明有了运行时间为 <em>M</em>(<em>n</em>) 的布尔矩阵乘法算法，就能得到运行时间为 <em>O</em>(<em>M</em>(<em>n</em>) lg <em>n</em>) 的传递闭包算法，而有了运行时间为 <em>T</em>(<em>n</em>) 的传递闭包算法，就能得到运行时间为 <em>O</em>(<em>T</em> (<em>n</em>)) 的布尔矩阵乘法算法。

<a id="b63"></a>

<strong>28.2-4</strong> 当矩阵元素取自模 2 的整数域时，基于[定理 28.2](clrs-28-2.md#b20) 的矩阵求逆算法是否仍然有效？请解释。

<a id="b64"></a>

★ 28.2-5 推广[定理 28.2](clrs-28-2.md#b20) 的矩阵求逆算法，使之能够处理复数矩阵，并证明推广后的算法是正确的。（提示　用共轭转置 <em>A</em>\* 代替 <em>A</em> 的转置。将 <em>A</em> 的转置中的每个元素替换为它的共轭复数，就得到共轭转置。将对称矩阵换成厄米矩阵，即满足 <em>A</em> = <em>A</em>\* 的矩阵 <em>A</em>。）
