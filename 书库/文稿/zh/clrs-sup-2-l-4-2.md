# 方阵相乘

原版第 67–71 页 · [English](../en/clrs-sup-2-l-4-2.md) · [目录](../目录.md)

[教材](clrs-4-1.md#b0)

<a id="b0"></a>

<strong>输入：</strong> 三个 n × n 矩阵（方阵）A = (a<sub>ij</sub>)、B = (b<sub>ij</sub>) 和 C = (c<sub>ij</sub>)。

<a id="b1"></a>

结果：将矩阵乘积 A ⋅ B 加到 C 上，使得

<a id="b2"></a>

$$
\begin{aligned}&c_{ij}=c_{ij}+\sum_{k=1}^{n}a_{ik}\cdot b_{kj}\\&\text{其中 }i,j=1,2,\ldots,n.\end{aligned}
$$

<a id="b3"></a>

如果只需要乘积 A ⋅ B，就事先将 C 的所有元素置零。

<a id="b4"></a>

### 直接法

<a id="b5"></a>

```
MATRIX-MULTIPLY(A, B, C, n)
  for i = 1 to n  // 计算 n 行中每一行的元素
    for j = 1 to n  // 计算第 i 行中的 n 个元素
      for k = 1 to n
        c_{ij} = c_{ij} + a_{ik} ⋅ b_{kj} // 再加上一项
```

<a id="b6"></a>

时间：由于有三重嵌套循环，所需时间为 Θ(n<sup>3</sup>)。

<a id="b7"></a>

### 简单的分治算法

<a id="b8"></a>

为简单起见，假设 C 已初始化为 0，因此计算的是 C = A ⋅ B。

<a id="b9"></a>

若 n &gt; 1，则把 A, B, C 中的每个矩阵都划分为 4 个 n/2 × n/2 矩阵：

<a id="b10"></a>

$$
A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix},\quad B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix},\quad C=\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}.
$$

<a id="b11"></a>

将 C = A ⋅ B 改写为

<a id="b12"></a>

$$
\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\cdot\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix},
$$

<a id="b13"></a>

得到以下 4 个等式

<a id="b14"></a>

$$
\begin{aligned}C_{11}&=A_{11}\cdot B_{11}+A_{12}\cdot B_{21},\\C_{12}&=A_{11}\cdot B_{12}+A_{12}\cdot B_{22},\\C_{21}&=A_{21}\cdot B_{11}+A_{22}\cdot B_{21},\\C_{22}&=A_{21}\cdot B_{12}+A_{22}\cdot B_{22}.\end{aligned}
$$

<a id="b15"></a>

在每个等式中，先将两个 n/2 × n/2 矩阵相乘，再将得到的 n/2 × n/2 乘积矩阵相加。假设 n 恰好是 2 的整数次幂，这样子矩阵的维数始终是整数。

<a id="b16"></a>

利用这些等式得到一个分治算法：

<a id="b17"></a>

```
MATRIX-MULTIPLY-RECURSIVE(A, B, C, n)
  if n == 1
    // 基本情形
    c₁₁ = c₁₁ + a₁₁ ⋅ b₁₁
    return
  // 分解。
  partition A, B, and C into n/2 × n/2 submatrices
    A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂;
    and C₁₁, C₁₂, C₂₁, C₂₂; respectively
  // 解决。
  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₁, C₁₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₂, C₁₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₁, C₂₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₂, C₂₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₁, C₁₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₂, C₁₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₁, C₂₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₂, C₂₂, n/2)
```

<a id="b18"></a>

> \[教材简要讨论了如何在划分矩阵时避免复制元素。通过计算下标，就能在不复制元素的情况下划分矩阵。用原矩阵中行下标和列下标的范围来标识一个子矩阵。这样一来，子矩阵和原矩阵的表示方式就有所不同。避免复制的好处是，划分只需要常数时间，无须花费 Θ(n<sup>2</sup>) 时间。虽然渐近分析的结果不会改变，但通过计算下标来避免复制可以减小常数因子。\]

<a id="b19"></a>

#### 分析

<a id="b20"></a>

令 T(n) 为两个 n × n 矩阵相乘所需的时间。

<a id="b21"></a>

基本情形：n = 1。执行一次标量乘法：Θ(1)。

<a id="b22"></a>

递归情形：n &gt; 1。

<a id="b23"></a>

- 用下标计算进行分解需要 Θ(1) 时间。\[否则需要 Θ(n<sup>2</sup>) 时间。\]

<a id="b24"></a>

- 解决步骤进行 8 次递归调用，每次将两个 n/2 × n/2 矩阵相乘 ⇒

<a id="b25"></a>

$$
8T\left(\frac{n}{2}\right) .
$$

<a id="b26"></a>

- 由于原址更新 C，无须合并步骤。

<a id="b27"></a>

递归式（省略基本情形）为 T(n) = 8T(n/2) + Θ(1)。用主方法可以证明其解为 T(n) = Θ(n<sup>3</sup>)。从渐近意义上看，它并不优于直观的方法。

<a id="b28"></a>

递归树的分枝繁密程度：将这个递归式与归并排序的递归式 T(n) = 2T(n/2) + Θ(n) 比较。画出递归树可以看到，归并排序递归式中的因子 2 表示每个非叶结点有 2 个孩子。而 `MATRIX-MULTIPLY-RECURSIVE` 的递归式中的因子 8 则表示每个非叶结点有 8 个孩子。尽管内部结点的代价较小，这棵树的分枝却更加繁密，叶结点也多得多。

<a id="b29"></a>

### Strassen 算法

[教材](clrs-4-2.md#b0)

<a id="b30"></a>

思路：减少递归树的分枝。对 n/2 × n/2 矩阵只递归执行 7 次乘法，把原来的 8 次乘法减去一次。代价是要对 n/2 × n/2 矩阵做若干次加法和减法。

<a id="b31"></a>

由于减法就是“加上负数”，下面把加法和减法统称为加法。

<a id="b32"></a>

减少乘法次数的例子：给定 x 和 y，计算 x<sup>2</sup> − y<sup>2</sup>。直观的方法需要做 2 次乘法和一次减法。但注意到：

<a id="b33"></a>

$$
\begin{aligned}x^{2}-y^{2}&=x^{2}-xy+xy-y^{2}\\&=x(x-y)+y(x-y)\\&=(x+y)(x-y),\end{aligned}
$$

<a id="b34"></a>

因此，以多做一次加法为代价，只需做 1 次乘法就够了。如果 x, y 是标量，这并无大碍，但如果它们是矩阵，差别就可能很大。

<a id="b35"></a>

算法如下：

<a id="b36"></a>

1\. 基本情形与之前相同，即 n = 1。

<a id="b37"></a>

2\. 当 n &gt; 1 时，与前面的递归方法一样，将每个矩阵划分为 4 个 n/2 × n/2 子矩阵。使用下标计算，所需时间为 Θ(1)。

<a id="b38"></a>

3\. 创建 10 个矩阵 S<sub>1</sub>, S<sub>2</sub>, …, S<sub>10</sub>。每个都是 n/2 × n/2 矩阵，是上一步得到的两个矩阵之和或之差。创建全部 10 个矩阵需 Θ(n<sup>2</sup>) 时间。

<a id="b39"></a>

4\. 创建 7 个矩阵 P<sub>1</sub>, P<sub>2</sub>, …, P<sub>7</sub>，并将其元素置零，每个矩阵的大小均为 n/2 × n/2。所需时间为

<a id="b40"></a>

$$
\Theta (n^{2}) .
$$

<a id="b41"></a>

5\. 利用 A 和 B 的子矩阵以及矩阵 S<sub>1</sub>, S<sub>2</sub>, …, S<sub>10</sub>，递归地计算 P<sub>1</sub>, P<sub>2</sub>, …, P<sub>7</sub>。所需时间为 7T(n/2)。

<a id="b42"></a>

6\. 对各个 P<sub>i</sub> 作不同组合的加减运算，更新 C 的 4 个 n/2 × n/2 子矩阵 C<sub>11</sub>, C<sub>12</sub>, C<sub>21</sub>, C<sub>22</sub>。所需时间为 Θ(n<sup>2</sup>)。

<a id="b43"></a>

#### 分析

<a id="b44"></a>

递归式为 T(n) = 7T(n/2) + Θ(n<sup>2</sup>)。由主方法得解 T(n) = Θ(n<sup>lg7</sup>)。由于 lg 7 &lt; 2.81，运行时间为 O(n<sup>2.81</sup>)，优于那些运行时间为 Θ(n<sup>3</sup>) 的方法。

<a id="b45"></a>

#### 细节

<a id="b46"></a>

步骤 2：创建 10 个矩阵

<a id="b47"></a>

$$
\begin{aligned}S_{1}&=B_{12}-B_{22},\\S_{2}&=A_{11}+A_{12},\\S_{3}&=A_{21}+A_{22},\\S_{4}&=B_{21}-B_{11},\\S_{5}&=A_{11}+A_{22},\\S_{6}&=B_{11}+B_{22},\\S_{7}&=A_{12}-A_{22},\\S_{8}&=B_{21}+B_{22},\\S_{9}&=A_{11}-A_{21},\\S_{10}&=B_{11}+B_{12}.\end{aligned}
$$

<a id="b48"></a>

对 n/2 × n/2 矩阵做 10 次加法或减法 ⇒ 所需时间为 Θ(n<sup>2</sup>)。

<a id="b49"></a>

步骤 4：计算 7 个矩阵

<a id="b50"></a>

$$
\begin{aligned}P_{1}&=A_{11}\cdot S_{1}&&=A_{11}\cdot B_{12}-A_{11}\cdot B_{22},\\P_{2}&=S_{2}\cdot B_{22}&&=A_{11}\cdot B_{22}+A_{12}\cdot B_{22},\\P_{3}&=S_{3}\cdot B_{11}&&=A_{21}\cdot B_{11}+A_{22}\cdot B_{11},\\P_{4}&=A_{22}\cdot S_{4}&&=A_{22}\cdot B_{21}-A_{22}\cdot B_{11},\\P_{5}&=S_{5}\cdot S_{6}&&=A_{11}\cdot B_{11}+A_{11}\cdot B_{22}+A_{22}\cdot B_{11}+A_{22}\cdot B_{22},\\P_{6}&=S_{7}\cdot S_{8}&&=A_{12}\cdot B_{21}+A_{12}\cdot B_{22}-A_{22}\cdot B_{21}-A_{22}\cdot B_{22},\\P_{7}&=S_{9}\cdot S_{10}&&=A_{11}\cdot B_{11}+A_{11}\cdot B_{12}-A_{21}\cdot B_{11}-A_{21}\cdot B_{12}.\end{aligned}
$$

<a id="b51"></a>

唯一需要执行的乘法列在中间一栏，最右一栏只是用 A 和 B 的原始子矩阵来表示这些乘积。

<a id="b52"></a>

步骤 5：对各个 P<sub>i</sub> 做加减运算，构造 C 的子矩阵：

<a id="b53"></a>

$$
\begin{aligned}C_{11}&=P_5+P_4-P_2+P_6,\\C_{12}&=P_1+P_2,\\C_{21}&=P_3+P_4,\\C_{22}&=P_5+P_1-P_3-P_7.\end{aligned}
$$

<a id="b54"></a>

要弄清这些计算的原理，可展开每个等式的右边，用构成各个 P<sub>i</sub> 的 A 和 B 的子矩阵替换它们，再消去相抵的项：\[这里展开了全部 4 个等式的右边。您也可以只展开其中一两个，让学生确信这种做法可行。\]

<a id="b55"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}&&&\\&&-A_{22}\cdot B_{11}&&+A_{22}\cdot B_{21}&&\\&-A_{11}\cdot B_{22}&&&&-A_{12}\cdot B_{22}&\\&&&-A_{22}\cdot B_{22}&-A_{22}\cdot B_{21}&+A_{12}\cdot B_{22}&+A_{12}\cdot B_{21}\\\hline A_{11}\cdot B_{11}&&&&&&+A_{12}\cdot B_{21}\end{array}
$$

<a id="b56"></a>

$$
\begin{array}{lll}A_{11}\cdot B_{12}&{}-A_{11}\cdot B_{22}&\\&{}+A_{11}\cdot B_{22}&{}+A_{12}\cdot B_{22}\\\hline A_{11}\cdot B_{12}&&{}+A_{12}\cdot B_{22}\end{array}
$$

<a id="b57"></a>

$$
\begin{array}{lll}A_{21}\cdot B_{11}&{}+A_{22}\cdot B_{11}&\\&{}-A_{22}\cdot B_{11}&{}+A_{22}\cdot B_{21}\\\hline A_{21}\cdot B_{11}&&{}+A_{22}\cdot B_{21}\end{array}
$$

<a id="b58"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}&&&\\&-A_{11}\cdot B_{22}&&&+A_{11}\cdot B_{12}&&\\&&-A_{22}\cdot B_{11}&&&-A_{21}\cdot B_{11}&\\-A_{11}\cdot B_{11}&&&&-A_{11}\cdot B_{12}&+A_{21}\cdot B_{11}&+A_{21}\cdot B_{12}\\\hline &&&A_{22}\cdot B_{22}&&&+A_{21}\cdot B_{12}\end{array}
$$

<a id="b59"></a>

### 理论与实践方面的说明

<a id="b60"></a>

Strassen 算法是第一个突破 Θ(n<sup>3</sup>) 时间的算法，但还不是已知渐近速度最快的算法。Coppersmith 和 Winograd 提出的一种方法的运行时间为 O(n<sup>2.376</sup>)。目前最好的渐近界（不实用）为 O(n<sup>2.37286</sup>)。

<a id="b61"></a>

Strassen 算法在实际应用中的不利因素：

<a id="b62"></a>

- 常数因子大于直观的 Θ(n<sup>3</sup>) 时间方法。

<a id="b63"></a>

- 不适合稀疏矩阵。

<a id="b64"></a>

- 数值稳定性差：累积误差大于直观方法的累积误差。

<a id="b65"></a>

- 子矩阵占用空间，尤其是在需要复制时。

<a id="b66"></a>

数值稳定性问题没有先前想象的那么严重。而且可以利用下标计算来减少空间需求。

<a id="b67"></a>

许多研究人员都试图找出 Strassen 算法开始快于直观的 Θ(n<sup>3</sup>) 时间方法的临界点，但所得答案各不相同。
