# 4.1 方阵相乘

原版第 125–131 页 · [English](../en/clrs-4-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-4-2.md#b0) · [手册](clrs-sup-2-l-4-2.md#b0)

<a id="b0"></a>

我们可以用分治法计算方阵的乘积。如果以前接触过矩阵，你大概已经知道如何计算矩阵乘积。（否则，请先阅读[第 D.1 节](clrs-d-1.md)。）设 <em>A</em> = (<em>a</em><sub><em>ik</em></sub>) 和 <em>B</em> = (<em>b</em><sub><em>jk</em></sub>) 是 <em>n</em> × <em>n</em> 方阵。矩阵乘积 <em>C</em> = <em>A</em> · <em>B</em> 也是一个 <em>n</em> × <em>n</em> 矩阵，其中对于 <em>i</em>, <em>j</em> = 1, 2，…，<em>n</em>，<em>C</em> 的第 (<em>i</em>, <em>j</em>) 个元素由下式给出。

<a id="b1"></a>

$$
c_{ij}=\sum_{k=1}^{n}a_{ik}\cdot b_{kj}\,.\tag{4.1}
$$

<a id="b2"></a>

我们通常假设矩阵是稠密的，即 <em>n</em><sup>2</sup> 个元素中大多数不为 0。与之相对的是稀疏矩阵，其中 <em>n</em><sup>2</sup> 个元素大多数为 0，非零元素可以用比 <em>n</em> × <em>n</em> 数组更紧凑的方式存储。

<a id="b3"></a>

计算矩阵 <em>C</em> 需要计算 <em>n</em><sup>2</sup> 个矩阵元素，其中每个元素都是从输入矩阵 <em>A</em> 和 <em>B</em> 中成对取出元素相乘所得的 <em>n</em> 个乘积之和。过程 MATRIX-MULTIPLY 直接实现了这一策略，并对问题做了小幅推广。它以三个 <em>n</em> × <em>n</em> 矩阵 <em>A</em>, <em>B</em> 和 <em>C</em> 为输入，将矩阵乘积 <em>A</em> · <em>B</em> 加到 <em>C</em> 上，把结果存入 <em>C</em>。因此，它计算的是 <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>，而不只是 <em>C</em> = <em>A</em> · <em>B</em>。若只需要乘积 <em>A</em> · <em>B</em>，只需在调用过程之前把 <em>C</em> 的全部 <em>n</em><sup>2</sup> 个元素初始化为 0，这会额外耗费 Θ(<em>n</em><sup>2</sup>) 时间。我们将看到，从渐近意义上讲，矩阵乘法的代价远大于这一初始化代价。

<a id="b4"></a>

```
MATRIX-MULTIPLY(A, B, C, n)
1  for i = 1 to n   // 计算 n 行中每一行的元素
2      for j = 1 to n   // 计算第 i 行中的 n 个元素
3          for k = 1 to n
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}   // 累加式 (4.1) 中的下一项
```

<a id="b5"></a>

MATRIX-MULTIPLY 的伪代码按如下方式运行。第 1–4 行的 <strong>for</strong> 循环计算各行 <em>i</em> 的元素。对于给定的第 <em>i</em> 行，第 2–4 行的 <strong>for</strong> 循环逐列计算每一列 <em>j</em> 对应的元素 <em>c</em><sub><em>ij</em></sub>。第 3–4 行的 <strong>for</strong> 循环每迭代一次，就把式 (4.1) 中的下一项累加进去。

<a id="b6"></a>

由于三重嵌套的 <strong>for</strong> 循环中每层循环都恰好迭代 <em>n</em> 次，而每次执行第 4 行都只需常量时间，因此过程 MATRIX-MULTIPLY 的运行时间为 Θ(<em>n</em><sup>3</sup>)。即使加上把 <em>C</em> 初始化为 0 所需的 Θ(<em>n</em><sup>2</sup>) 时间，运行时间仍为 Θ(<em>n</em><sup>3</sup>)。

<a id="b7"></a>

### 一种简单的分治算法

<a id="b8"></a>

下面看看如何用分治法计算矩阵乘积 <em>A</em> · <em>B</em>。当 <em>n</em> &gt; 1 时，分解步骤将每个 <em>n</em> × <em>n</em> 矩阵划分为四个 <em>n</em>/2 × <em>n</em>/2 子矩阵。我们假设 <em>n</em> 是 2 的整数次幂，以保证在算法递归过程中子矩阵的维数始终为整数。（[练习 4.1-1](clrs-4-1.md#b32) 要求你放宽这个假设。）与 MATRIX-MULTIPLY 一样，我们实际计算的是 <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>。不过，为了简化算法背后的数学推导，不妨假设 <em>C</em> 已初始化为零矩阵，这样我们计算的就确实是 <em>C</em> = <em>A</em> · <em>B</em>。

<a id="b9"></a>

在分解步骤中，将 <em>n</em> × <em>n</em> 矩阵 <em>A</em>, <em>B</em> 和 <em>C</em> 各自看作由四个 <em>n</em>/2 × <em>n</em>/2 子矩阵组成：

<a id="b10"></a>

$$
A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\,,\quad B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}\,,\quad C=\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}\,.\tag{4.2}
$$

<a id="b11"></a>

于是，矩阵乘积可以写成

<a id="b12"></a>

$$
\begin{aligned}\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}&=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}&\qquad&(4.3)\\&=\begin{bmatrix}A_{11}\cdot B_{11}+A_{12}\cdot B_{21}&A_{11}\cdot B_{12}+A_{12}\cdot B_{22}\\A_{21}\cdot B_{11}+A_{22}\cdot B_{21}&A_{21}\cdot B_{12}+A_{22}\cdot B_{22}\end{bmatrix}\,,&&(4.4)\end{aligned}
$$

<a id="b13"></a>

对应于以下各式

<a id="b14"></a>

$$
\begin{aligned}C_{11}&=A_{11}\cdot B_{11}+A_{12}\cdot B_{21}\,,&\qquad&(4.5)\\C_{12}&=A_{11}\cdot B_{12}+A_{12}\cdot B_{22}\,,&&(4.6)\\C_{21}&=A_{21}\cdot B_{11}+A_{22}\cdot B_{21}\,,&&(4.7)\\C_{22}&=A_{21}\cdot B_{12}+A_{22}\cdot B_{22}\,.&&(4.8)\end{aligned}
$$

<a id="b15"></a>

式 (4.5)–(4.8) 涉及 8 次 <em>n</em>/2 × <em>n</em>/2 矩阵乘法和 4 次 <em>n</em>/2 × <em>n</em>/2 子矩阵加法。

<a id="b16"></a>

要把这些等式转化为可以用伪代码描述、甚至可以实际实现的算法，有两种常见的矩阵分块实现方法。

<a id="b17"></a>

一种策略是分配临时存储空间，以存放 <em>A</em> 的四个子矩阵 <em>A</em><sub>11</sub>, <em>A</em><sub>12</sub>, <em>A</em><sub>21</sub> 和 <em>A</em><sub>22</sub>，以及 <em>B</em> 的四个子矩阵 <em>B</em><sub>11</sub>, <em>B</em><sub>12</sub>, <em>B</em><sub>21</sub> 和 <em>B</em><sub>22</sub>。然后，把 <em>A</em> 和 <em>B</em> 中的每个元素复制到相应子矩阵的对应位置。递归求解步骤完成后，把 <em>C</em> 的四个子矩阵 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub> 和 <em>C</em><sub>22</sub> 中的元素复制到 <em>C</em> 中的对应位置。由于要复制 3<em>n</em><sup>2</sup> 个元素，这种方法需要 Θ(<em>n</em><sup>2</sup>) 时间。

<a id="b18"></a>

第二种方法利用下标计算，速度更快，也更实用。只需指明子矩阵在矩阵中的位置，就能指定一个子矩阵，无须访问任何矩阵元素。对矩阵分块（或递归地对子矩阵分块）只涉及对这些位置信息的算术运算，而位置信息所占的空间为常量，与矩阵规模无关。由于子矩阵中的元素与原矩阵中的相应元素占用同一块存储空间，修改子矩阵元素就会更新原矩阵。

<a id="b19"></a>

下文假设采用下标计算，因此可在 Θ(1) 时间内完成矩阵分块。不过，[练习 4.1-3](clrs-4-1.md#b34) 要求你证明，无论采用第一种复制方法还是第二种下标计算方法来实现矩阵分块，矩阵乘法总的渐近运行时间都一样。但对于其他使用分治法的矩阵运算，如矩阵加法，两种分块方法可能会造成差别，[练习 4.1-4](clrs-4-1.md#b35) 要求你证明这一点。

<a id="b20"></a>

过程 MATRIX-MULTIPLY-RECURSIVE 利用式 (4.5)–(4.8) 实现方阵相乘的分治策略。与 MATRIX-MULTIPLY 一样，过程 MATRIX-MULTIPLY-RECURSIVE 计算的是 <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>，因为如果只需计算 <em>C</em> = <em>A</em> · <em>B</em>，可以在调用过程之前把 <em>C</em> 初始化为 0。

<a id="b21"></a>

```
MATRIX-MULTIPLY-RECURSIVE(A, B, C, n)
 1  if n == 1
 2  // 基本情形
 3      c₁₁ = c₁₁ + a₁₁ · b₁₁
 4      return
 5  // 分解。
 6  partition A, B, and C into n/2 × n/2 submatrices A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂; and C₁₁, C₁₂, C₂₁, C₂₂; respectively
 7  // 解决。
 8  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₁, C₁₁, n/2)
 9  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₂, C₁₂, n/2)
10  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₁, C₂₁, n/2)
11  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₂, C₂₂, n/2)
12  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₁, C₁₁, n/2)
13  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₂, C₁₂, n/2)
14  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₁, C₂₁, n/2)
15  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₂, C₂₂, n/2)
```

<a id="b22"></a>

在逐步讲解伪代码的同时，我们将推导一个递归式来刻画它的运行时间。设 <em>T</em> (<em>n</em>) 为用该过程将两个 <em>n</em> × <em>n</em> 矩阵相乘所需的最坏情况时间。

<a id="b23"></a>

基本情形是 <em>n</em> = 1，此时第 3 行只执行一次标量乘法和一次加法，因此 <em>T</em> (1) = Θ(1)。按照我们对常量时间基本情形的约定，写递归式时可以省略这一基本情形。

<a id="b24"></a>

当 <em>n</em> &gt; 1 时，进入递归情形。如前所述，第 6 行用下标计算对矩阵分块，耗时 Θ(1)。第 8–15 行共递归调用 MATRIX-MULTIPLY-RECURSIVE 八次。前四次递归调用计算式 (4.5)–(4.8) 的第一项，后四次递归调用计算并累加第二项。借助下标计算，每次递归调用都将 <em>A</em> 的一个子矩阵与 <em>B</em> 的一个子矩阵的乘积，原地累加到 <em>C</em> 的相应子矩阵中。由于每次递归调用都将两个 <em>n</em>/2 × <em>n</em>/2 矩阵相乘，在总运行时间中占 <em>T</em> (<em>n</em>/2)，因此八次递归调用共耗时 8<em>T</em> (<em>n</em>/2)。由于矩阵 <em>C</em> 是原地更新的，因而无须合并步骤。所以，递归情形的总耗时等于分块时间加上所有递归调用的时间，即 Θ(1) + 8<em>T</em> (<em>n</em>/2)。

<a id="b25"></a>

因此，省略基本情形后，MATRIX-MULTIPLY-RECURSIVE 的运行时间递归式为

<a id="b26"></a>

$$
T(n) = 8T\left(\frac{n}{2}\right) + \Theta (1).\tag{4.9}
$$

<a id="b27"></a>

从[第 4.5 节](clrs-4-5.md)的主方法可以看出，递归式 (4.9) 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>3</sup>)，这意味着该过程与直接实现的 MATRIX-MULTIPLY 过程有着相同的渐近运行时间。

<a id="b28"></a>

为什么这个递归式的解 Θ(<em>n</em><sup>3</sup>) 比第 41 页归并排序递归式 (2.3) 的解 Θ(<em>n</em> lg <em>n</em>) 大那么多？毕竟，归并排序的递归式中包含一个 Θ(<em>n</em>) 项，而递归矩阵乘法的递归式中只有一个 Θ(1) 项。

<a id="b29"></a>

不妨想想，与第 43 页[图 2.5](clrs-2-3.md#b49) 中的归并排序递归树相比，递归式 (4.9) 的递归树会是什么样子。归并排序递归式中的因子 2 决定了树中每个结点有几个孩子，进而决定了树中每层有多少项参与求和。相比之下，对于 MATRIX-MULTIPLY-RECURSIVE 的递归式 (4.9)，递归树中的每个内部结点都有 8 个孩子，而非 2 个。这样得到的递归树更加“枝繁叶茂”，尽管每个内部结点的规模都小得多，叶结点却多得多。因此，递归式 (4.9) 的解比递归式 (2.3) 的解增长得快得多，两个递归式的实际解 Θ(<em>n</em><sup>3</sup>) 和 Θ(<em>n</em> lg <em>n</em>) 也印证了这一点。

<a id="b30"></a>

### 练习

<a id="b31"></a>

提示：在尝试其中某些练习之前，不妨先阅读[第 4.5 节](clrs-4-5.md)。

<a id="b32"></a>

<strong>4.1-1</strong> 推广 MATRIX-MULTIPLY-RECURSIVE，使其能将 <em>n</em> × <em>n</em> 矩阵相乘，其中 <em>n</em> 不一定是 2 的整数次幂。给出描述其运行时间的递归式。论证该算法在最坏情况下的运行时间为 Θ(<em>n</em><sup>3</sup>)。

[答案](clrs-sup-3-s-4-1-1.md#b0) · [手册](clrs-sup-2-s-4-1-1.md#b0)

<a id="b33"></a>

<strong>4.1-2</strong> 以 MATRIX-MULTIPLY-RECURSIVE 为子程序，把一个 <em>k n</em> × <em>n</em> 矩阵（<em>k n</em> 行 <em>n</em> 列）与一个 <em>n</em> × <em>k n</em> 矩阵相乘，其中 <em>k</em> ≥ 1，最快能用多少时间？如果把一个 <em>n</em> × <em>k n</em> 矩阵与一个 <em>k n</em> × <em>n</em> 矩阵相乘，答案又如何？从渐近意义上看，哪一种更快？快多少？

[答案](clrs-sup-3-s-4-1-2.md#b0) · [手册](clrs-sup-2-s-4-1-2.md#b0)

<a id="b34"></a>

<strong>4.1-3</strong> 假设在 MATRIX-MULTIPLY-RECURSIVE 中，分块时不再通过下标计算来划分矩阵，而是把 <em>A</em>, <em>B</em> 和 <em>C</em> 中的相应元素分别复制到独立的 <em>n</em>/2 × <em>n</em>/2 子矩阵 <em>A</em><sub>11</sub>, <em>A</em><sub>12</sub>, <em>A</em><sub>21</sub>, <em>A</em><sub>22</sub>、<em>B</em><sub>11</sub>, <em>B</em><sub>12</sub>, <em>B</em><sub>21</sub>, <em>B</em><sub>22</sub> 和 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub> 中。递归调用结束后，再把 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub> 和 <em>C</em><sub>22</sub> 中的结果复制回 <em>C</em> 中的相应位置。递归式 (4.9) 将如何变化？其解是什么？

[答案](clrs-sup-3-s-4-1-3.md#b0) · [手册](clrs-sup-2-s-4-1-3.md#b0)

<a id="b35"></a>

<strong>4.1-4</strong> 写出分治算法 MATRIX-ADD-RECURSIVE 的伪代码。该算法计算两个 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 和 <em>B</em> 之和，做法是把每个矩阵分成四个 <em>n</em>/2 × <em>n</em>/2 子矩阵，然后递归地将对应的子矩阵两两相加。假设用耗时 Θ(1) 的下标计算来实现矩阵分块。写出 MATRIX-ADD-RECURSIVE 的最坏情况运行时间的递归式并求解。如果改用耗时 Θ(<em>n</em><sup>2</sup>) 的复制操作来实现分块，而不用下标计算，结果会怎样？
