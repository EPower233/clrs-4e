# 4.2 Strassen 矩阵乘法算法

原版第 131–137 页 · [English](../en/clrs-4-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 4.2 矩阵乘法的Strassen算法](../../references/clrs.pdf#page=57)

<a id="b0"></a>

由于按照矩阵乘法的自然定义需要进行 <em>n</em><sup>3</sup> 次标量乘法，你也许很难想象竟会有矩阵乘法算法所需的时间少于 Θ(<em>n</em><sup>3</sup>)。事实上，许多数学家一直认为不可能在 <em>o</em>(<em>n</em><sup>3</sup>) 时间内完成矩阵相乘，直到 1969 年，V. Strassen [\[424\]](clrs-bibliography-401.md#b23) 发表了一种引人注目的递归算法，用于将 <em>n</em> × <em>n</em> 矩阵相乘。斯特拉森算法的运行时间为 Θ(<em>n</em><sup>lg 7</sup>)。由于 lg 7 = 2.8073549…，斯特拉森算法的运行时间为 <em>O</em>(<em>n</em><sup>2.81</sup>)，从渐近意义上看，优于运行时间均为 Θ(<em>n</em><sup>3</sup>) 的 MATRIX-MULTIPLY 和 MATRIX-MULTIPLY-RECURSIVE 过程。

<a id="b1"></a>

斯特拉森方法的关键在于沿用 MATRIX-MULTIPLY-RECURSIVE 过程的分治思想，同时减少递归树的分支数。实际上，我们会把每次分解和合并的工作量增加到原来的常数倍，但减少分支带来的好处足以抵偿这一代价。我们并不打算把递归式 (4.9) 中的 8 个分支一下子减少到递归式 (2.3) 中的 2 个分支，只需略作改进，就会有很大的效果。斯特拉森算法将 <em>n</em>/2 × <em>n</em>/2 矩阵的递归乘法次数从 8 次减少到 7 次。少做一次矩阵乘法的代价是多做几次 <em>n</em>/2 × <em>n</em>/2 矩阵的加法和减法，但次数仍是常量。由于减法和加法在计算结构上仅有符号之差，为免处处都写“加法和减法”，我们采用通行的术语，将二者统称为“加法”。

<a id="b2"></a>

为了初步了解怎样减少乘法次数，以及为什么在矩阵运算中减少乘法次数可能有好处，假设给定两个数 <em>x</em> 和 <em>y</em>，你想计算 <em>x</em><sup>2</sup> – <em>y</em><sup>2</sup>。直接计算需要先做两次乘法，分别求出 <em>x</em> 和 <em>y</em> 的平方，再做一次减法（可以看成一次“加负数”的运算）。不过，回想一下熟悉的代数技巧 <em>x</em><sup>2</sup> – <em>y</em><sup>2</sup> = <em>x</em><sup>2</sup> – <em>xy</em> + <em>xy</em> – <em>y</em><sup>2</sup> = <em>x</em>(<em>x</em> – <em>y</em>) + <em>y</em>(<em>x</em> – <em>y</em>) = (<em>x</em> + <em>y</em>)(<em>x</em> – <em>y</em>)。将待求的量写成这种形式，就可以先算出和 <em>x</em> + <em>y</em> 与差 <em>x</em> – <em>y</em>，再将两者相乘，只需一次乘法和两次加法。这样，只要多做一次加法，就能用一次乘法算出看起来需要两次乘法的表达式。如果 <em>x</em> 和 <em>y</em> 是标量，两种方法相差不大，都需要三次标量运算。然而，如果 <em>x</em> 和 <em>y</em> 是大矩阵，由于乘法的代价比加法大，第二种方法就优于第一种方法，尽管从渐近意义上看两者并无差别。

<a id="b3"></a>

Strassen 想到以增加矩阵加法次数为代价来减少矩阵乘法次数，这个策略可真不容易想到——这样说也许是全书中最轻描淡写的一笔！和 MATRIX-MULTIPLY-RECURSIVE 一样，Strassen 算法用分治法计算 <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>，其中 <em>A</em>, <em>B</em> 和 <em>C</em> 都是 <em>n</em> × <em>n</em> 矩阵，<em>n</em> 恰好是 2 的整数次幂。Strassen 算法分 4 步计算第 82 页式 (4.5)–(4.8) 中 <em>C</em> 的 4 个子矩阵 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub> 和 <em>C</em><sub>22</sub>。我们将边讲解边分析各步的代价，从而得到描述总运行时间的递归式 <em>T</em> (<em>n</em>)。下面看看它是如何工作的。

<a id="b4"></a>

1\. 如果 <em>n</em> = 1，那么每个矩阵都只含一个元素。像 MATRIX-MULTIPLY-RECURSIVE 的第 3 行那样做一次标量乘法和一次标量加法，耗时 Θ(1)，然后返回。否则，如式 (4.2) 所示，将输入矩阵 <em>A</em> 和 <em>B</em> 以及输出矩阵 <em>C</em> 划分为若干 <em>n</em>/2 × <em>n</em>/2 子矩阵。与 MATRIX-MULTIPLY-RECURSIVE 一样，利用下标计算，这一步只需 Θ(1) 时间。

<a id="b5"></a>

2\. 创建 <em>n</em>/2 × <em>n</em>/2 矩阵 <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>，…，<em>S</em><sub>10</sub>，每个矩阵都是第 1 步所得的两个子矩阵之和或之差。再创建 7 个 <em>n</em>/2 × <em>n</em>/2 矩阵 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub>7</sub>，并将其元素置零，用来存放 7 个 <em>n</em>/2 × <em>n</em>/2 矩阵乘积。创建全部 17 个矩阵并初始化各个 <em>P</em><sub><em>i</em></sub>，均可在 Θ(<em>n</em><sup>2</sup>) 时间内完成。

<a id="b6"></a>

3\. 利用第 1 步得到的子矩阵和第 2 步创建的矩阵 <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>，…，<em>S</em><sub>10</sub>，分别递归地计算 7 个矩阵乘积 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub>7</sub>，共需 7<em>T</em> (<em>n</em>/2) 时间。

<a id="b7"></a>

4\. 通过加上或减去不同的 <em>P</em><sub><em>i</em></sub> 矩阵，更新结果矩阵 <em>C</em> 的 4 个子矩阵 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub>，耗时 Θ(<em>n</em><sup>2</sup>)。

<a id="b8"></a>

稍后我们将看到第 2～4 步的细节，不过现在已经有足够的信息来建立描述 Strassen 方法运行时间的递归式了。和通常一样，第 1 步的基本情形耗时 Θ(1)，写递归式时将其省略。当 <em>n</em> &gt; 1 时，第 1、2 和 4 步共需 Θ(<em>n</em><sup>2</sup>) 时间，第 3 步需要做 7 次 <em>n</em>/2 × <em>n</em>/2 矩阵的乘法。因此，我们得到描述 Strassen 算法运行时间的如下递归式。

<a id="b9"></a>

T(n) = 7T(n/2) + Θ(n<sup>2</sup>).  (4.10)

<a id="b10"></a>

与 MATRIX-MULTIPLY-RECURSIVE 相比，我们用常数次子矩阵加法换来了少做一次递归的子矩阵乘法。理解了递归式及其解之后，你就能看出为什么这种取舍确实能缩短渐近运行时间。根据[第 4.5 节](clrs-4-5.md)的主方法，递归式 (4.10) 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>) = <em>O</em>(<em>n</em><sup>2.81</sup>)，优于运行时间为 Θ(<em>n</em><sup>3</sup>) 的算法。

<a id="b11"></a>

现在来深入考察各步的细节。第 2 步创建以下 10 个矩阵。

<a id="b12"></a>

$\begin{aligned}S_{1}&=B_{12}-B_{22}\,,\\S_{2}&=A_{11}+A_{12}\,,\\S_{3}&=A_{21}+A_{22}\,,\\S_{4}&=B_{21}-B_{11}\,,\\S_{5}&=A_{11}+A_{22}\,,\\S_{6}&=B_{11}+B_{22}\,,\\S_{7}&=A_{12}-A_{22}\,,\\S_{8}&=B_{21}+B_{22}\,,\\S_{9}&=A_{11}-A_{21}\,,\\S_{10}&=B_{11}+B_{12}\,.\end{aligned}$

<a id="b13"></a>

这一步对 <em>n</em>/2 × <em>n</em>/2 矩阵共做 10 次加法或减法，耗时 Θ(<em>n</em><sup>2</sup>)。

<a id="b14"></a>

第 3 步对 <em>n</em>/2 × <em>n</em>/2 矩阵递归地做 7 次乘法，计算出以下 <em>n</em>/2 × <em>n</em>/2 矩阵，每个矩阵都是 <em>A</em> 和 <em>B</em> 的子矩阵乘积之和或之差。

<a id="b15"></a>

$\begin{aligned}P_1&=A_{11}\cdot S_{1} &&(=A_{11}\cdot B_{12}-A_{11}\cdot B_{22})\,,\\P_2&=S_{2}\cdot B_{22} &&(=A_{11}\cdot B_{22}+A_{12}\cdot B_{22})\,,\\P_3&=S_{3}\cdot B_{11} &&(=A_{21}\cdot B_{11}+A_{22}\cdot B_{11})\,,\\P_4&=A_{22}\cdot S_{4} &&(=A_{22}\cdot B_{21}-A_{22}\cdot B_{11})\,,\\P_5&=S_{5}\cdot S_{6} &&(=A_{11}\cdot B_{11}+A_{11}\cdot B_{22}+A_{22}\cdot B_{11}+A_{22}\cdot B_{22})\,,\\P_6&=S_{7}\cdot S_{8} &&(=A_{12}\cdot B_{21}+A_{12}\cdot B_{22}-A_{22}\cdot B_{21}-A_{22}\cdot B_{22})\,,\\P_7&=S_{9}\cdot S_{10} &&(=A_{11}\cdot B_{11}+A_{11}\cdot B_{12}-A_{21}\cdot B_{11}-A_{21}\cdot B_{12})\,.\end{aligned}$

<a id="b16"></a>

算法执行的乘法只有这些等式中间一栏所列的乘法。右栏只是用第 1 步得到的原始子矩阵来表示这些乘积的值，算法从不显式计算右栏中的各项。

<a id="b17"></a>

第 4 步给乘积矩阵 <em>C</em> 的 4 个 <em>n</em>/2 × <em>n</em>/2 子矩阵分别加上或减去第 3 步创建的各个 <em>P</em><sub><em>i</em></sub> 矩阵。先令

<a id="b18"></a>

<em>C</em><sub>11</sub> = <em>C</em><sub>11</sub> + <em>P</em><sub>5</sub> + <em>P</em><sub>4</sub> – <em>P</em><sub>2</sub> + <em>P</em><sub>6</sub>.

<a id="b19"></a>

展开右边的算式，将每个 <em>P</em><sub><em>i</em></sub> 的展开式单独写成一行，并把相互抵消的项上下对齐，就可以看出，<em>C</em><sub>11</sub> 的更新结果等于

<a id="b20"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}\\&&-A_{22}\cdot B_{11}&&+A_{22}\cdot B_{21}\\&-A_{11}\cdot B_{22}&&&&-A_{12}\cdot B_{22}\\&&&-A_{22}\cdot B_{22}&-A_{22}\cdot B_{21}&+A_{12}\cdot B_{22}&+A_{12}\cdot B_{21}\\\hline A_{11}\cdot B_{11}&&&&&&+A_{12}\cdot B_{21}\,,\end{array}
$$

<a id="b21"></a>

这与式 (4.5) 对应。同样，令

<a id="b22"></a>

<em>C</em><sub>12</sub> = <em>C</em><sub>12</sub> + <em>P</em><sub>1</sub> + <em>P</em><sub>2</sub>

<a id="b23"></a>

就意味着 <em>C</em><sub>12</sub> 的更新结果等于

<a id="b24"></a>

$$
\begin{array}{rrr}A_{11}\cdot B_{12}&-A_{11}\cdot B_{22}\\&+A_{11}\cdot B_{22}&+A_{12}\cdot B_{22}\\\hline A_{11}\cdot B_{12}&&+A_{12}\cdot B_{22}\,,\end{array}
$$

<a id="b25"></a>

这与式 (4.6) 对应。令

<a id="b26"></a>

<em>C</em><sub>21</sub> = <em>C</em><sub>21</sub> + <em>P</em><sub>3</sub> + <em>P</em><sub>4</sub>

<a id="b27"></a>

就意味着 <em>C</em><sub>21</sub> 的更新结果等于

<a id="b28"></a>

$$
\begin{array}{rrr}A_{21}\cdot B_{11}&+A_{22}\cdot B_{11}\\&-A_{22}\cdot B_{11}&+A_{22}\cdot B_{21}\\\hline A_{21}\cdot B_{11}&&+A_{22}\cdot B_{21}\,,\end{array}
$$

<a id="b29"></a>

这与式 (4.7) 对应。最后，令

<a id="b30"></a>

<em>C</em><sub>22</sub> = <em>C</em><sub>22</sub> + <em>P</em><sub>5</sub> + <em>P</em><sub>1</sub> – <em>P</em><sub>3</sub> – <em>P</em><sub>7</sub>

<a id="b31"></a>

就意味着 <em>C</em><sub>22</sub> 的更新结果等于

<a id="b32"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}\\&-A_{11}\cdot B_{22}&&&+A_{11}\cdot B_{12}\\&&-A_{22}\cdot B_{11}&&&-A_{21}\cdot B_{11}\\-A_{11}\cdot B_{11}&&&&-A_{11}\cdot B_{12}&+A_{21}\cdot B_{11}&+A_{21}\cdot B_{12}\\\hline &&&A_{22}\cdot B_{22}&&&+A_{21}\cdot B_{12}\,,\end{array}
$$

<a id="b33"></a>

这与式 (4.8) 对应。第 4 步对 <em>n</em>/2×<em>n</em>/2 矩阵总共做了 12 次加法或减法，因此这一步确实需要 Θ(<em>n</em><sup>2</sup>) 时间。

<a id="b34"></a>

可以看出，由第 1～4 步组成的巧妙的 Strassen 算法用 7 次子矩阵乘法和 18 次子矩阵加法算出了正确的矩阵乘积。还可以看出，递归式 (4.10) 刻画了它的运行时间。[第 4.5 节](clrs-4-5.md)将说明这个递归式的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>) = <em>o</em>(<em>n</em><sup>3</sup>)，因此 Strassen 方法在渐近性能上优于运行时间为 Θ(<em>n</em><sup>3</sup>) 的 MATRIX-MULTIPLY 和 MATRIX-MULTIPLY-RECURSIVE 过程。

<a id="b35"></a>

### 练习

<a id="b36"></a>

提示：在尝试其中某些练习之前，不妨先阅读[第 4.5 节](clrs-4-5.md)。

<a id="b37"></a>

<strong>4.2-1</strong> 用 Strassen 算法计算下列矩阵乘积。

[答案](clrs-sup-3-s-4-2-1.md#b0) · [手册](clrs-sup-2-s-4-2-1.md#b0)

<a id="b38"></a>

$$
\begin{pmatrix}1&3\\7&5\end{pmatrix}\begin{pmatrix}6&8\\4&2\end{pmatrix}\,.
$$

<a id="b39"></a>

写出计算过程。

<a id="b40"></a>

<strong>4.2-2</strong> 写出 Strassen 算法的伪代码。

[答案](clrs-sup-3-s-4-2-2.md#b0) · [手册](clrs-sup-2-s-4-2-2.md#b0)

<a id="b41"></a>

<strong>4.2-3</strong> 要使下述命题成立，<em>k</em> 最大能取多少？如果能够用 <em>k</em> 次乘法（不假定乘法满足交换律）计算两个 3 × 3 矩阵的乘积，就能在 <em>o</em>(<em>n</em><sup>lg 7</sup>) 时间内计算两个 <em>n</em> × <em>n</em> 矩阵的乘积。这个算法的运行时间是多少？

[答案](clrs-sup-3-s-4-2-3.md#b0) · [手册](clrs-sup-2-s-4-2-3.md#b0)

<a id="b42"></a>

<strong>4.2-4</strong> V. Pan 发现，可以分别用 132,464 次、143,640 次和 155,424 次乘法来计算 68 × 68 矩阵、70 × 70 矩阵和 72 × 72 矩阵的乘积。将这些方法用于矩阵乘法分治算法时，哪一种能得到最好的渐近运行时间？与 Strassen 算法相比又如何？

[答案](clrs-sup-3-s-4-2-4.md#b0) · [手册](clrs-sup-2-s-4-2-4.md#b0)

<a id="b43"></a>

<strong>4.2-5</strong> 说明如何只用 3 次实数乘法计算复数 <em>a</em> + <em>bi</em> 和 <em>c</em> + <em>d i</em> 的乘积。算法应以 <em>a</em>, <em>b</em>, <em>c</em> 和 <em>d</em> 为输入，分别输出实部 <em>ac</em> – <em>bd</em> 和虚部 <em>ad</em> + <em>bc</em>。

[答案](clrs-sup-3-s-4-2-5.md#b0) · [手册](clrs-sup-2-s-4-2-5.md#b0)

<a id="b44"></a>

<strong>4.2-6</strong> 假设你有一个计算 <em>n</em> × <em>n</em> 矩阵平方的算法，运行时间为 Θ(<em>n</em><sup><em>α</em></sup>)，其中 <em>α</em> ≥ 2。说明如何利用这个算法在 Θ(<em>n</em><sup><em>α</em></sup>) 时间内计算两个不同的 <em>n</em> × <em>n</em> 矩阵的乘积。

[答案](clrs-sup-3-s-4-2-6.md#b0) · [手册](clrs-sup-2-s-4-2-6.md#b0)
