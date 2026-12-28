# 思考题

原版第 1015–1023 页 · [English](../en/clrs-26-problems.md) · [目录](../目录.md)

<a id="b0"></a>

26-1 用递归派生实现并行循环

[答案](clrs-sup-3-s-26-1.md#b0) · [手册](clrs-sup-2-s-26-1.md#b0)

<a id="b1"></a>

考虑并行过程 SUM-ARRAYS，它将各含 <em>n</em> 个元素的数组 <em>A</em>\[1 : <em>n</em>\] 和 <em>B</em>\[1 : <em>n</em>\] 中的对应元素相加，将和存入 <em>C</em> \[1 : <em>n</em>\]。

<a id="b2"></a>

```
SUM-ARRAYS (A, B, C, n)
1  parallel for i = 1 to n
2      C [i] = A[i] + B[i]
```

<a id="b3"></a>

a. 仿照 P-MAT-VEC-RECURSIVE 的做法，用递归派生改写 SUM-ARRAYS 中的并行循环。分析其并行度。

<a id="b4"></a>

考虑 SUM-ARRAYS 中并行循环的另一种实现，它由过程 SUM-ARRAYS′ 给出，其中必须指定 grain-<em>size</em> 的值。

<a id="b5"></a>

```
SUM-ARRAYS′(A, B, C, n)
1  grain-size = ?   // 待定
2  r = ⌈n/grain-size⌉
3  for k = 0 to r − 1
4      spawn ADD-SUBARRAY (A, B, C, k · grain-size + 1, min {(k + 1) · grain-size, n})
5  sync
```

<a id="b6"></a>

```
ADD-SUBARRAY (A, B, C, i, j)
1  for k = i to j
2      C [k] = A[k] + B[k]
```

<a id="b7"></a>

b. 假设设置 grain-<em>size</em> = 1。所得的并行度是多少？

<a id="b8"></a>

c. 给出用 <em>n</em> 和 grain-<em>size</em> 表示 SUM-ARRAYS′ 的跨度的公式。推导使并行度最大的 grain-<em>size</em> 的最优值。

<a id="b9"></a>

26-2 在递归矩阵乘法中避免使用临时矩阵

[答案](clrs-sup-3-s-26-2.md#b0) · [手册](clrs-sup-2-s-26-2.md#b0)

<a id="b10"></a>

[P-MATRIX-MULTIPLY-RECURSIVE](clrs-26-2.md#b9) 过程必须分配一个大小为 <em>n</em> × <em>n</em> 的临时矩阵 <em>D</em>，这可能对 Θ 记号中隐藏的常数产生不利影响。不过，该过程具有很高的并行度，达到 Θ(<em>n</em><sup>3</sup>/log<sup>2</sup> <em>n</em>)。例如，忽略 Θ 记号中的常数，由于 lg 1000 ≈ 10，将两个 1000 × 1000 矩阵相乘时，并行度约为 1000<sup>3</sup>/10<sup>2</sup> = 10<sup>7</sup>。大多数并行计算机的处理器数都远少于 1000 万。

<a id="b11"></a>

a. 在不使用临时矩阵的情况下将 MATRIX-MULTIPLY-RECURSIVE 并行化，同时保持 Θ(<em>n</em><sup>3</sup>) 的工作量。（提示：派生各个递归调用，但要在合适的位置插入一条 sync 语句，以避免竞争。）

<a id="b12"></a>

b. 给出你的实现的工作量和跨度的递归式，并求解。

<a id="b13"></a>

c. 分析你的实现的并行度。忽略 Θ 记号中的常数，估算处理 1000 × 1000 矩阵时的并行度。将其与 P-MATRIX-MULTIPLY-RECURSIVE 的并行度做比较，并讨论这样的权衡是否值得。

<a id="b14"></a>

26-3 并行矩阵算法

<a id="b15"></a>

在尝试解答本题之前，先阅读[第 28 章](clrs-28.md)可能会有所帮助。

<a id="b16"></a>

a. 写出过程 [LU-DECOMPOSITION](clrs-28-1.md#b94) 的并行版本的伪代码，实现该算法的并行化。尽量提高实现的并行度，并分析它的工作量、跨度和并行度。

<a id="b17"></a>

b. 对 [LUP-DECOMPOSITION](clrs-28-1.md#b113) 做同样的工作。

<a id="b18"></a>

c. 对 [LUP-SOLVE](clrs-28-1.md#b59) 做同样的工作。

<a id="b19"></a>

d. 利用第 835 页的式 (28.14)，写出一个求对称正定矩阵的逆的并行算法的伪代码。尽量提高实现的并行度，并分析它的工作量、跨度和并行度。

<a id="b20"></a>

26-4 并行归约和扫描（前缀）计算

[答案](clrs-sup-3-s-26-4.md#b0) · [手册](clrs-sup-2-s-26-4.md#b0)

<a id="b21"></a>

设 ⊗ 是一个满足结合律的运算符，数组 <em>x</em>\[1 : <em>n</em>\] 的 ⊗-归约是指值 <em>y</em> = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ ⋯ ⊗ <em>x</em>\[<em>n</em>\]。过程 REDUCE 串行计算子数组 <em>x</em>\[<em>i</em> : <em>j</em>\] 的 ⊗-归约。

<a id="b22"></a>

```
REDUCE (x, i, j)
1  y = x[i]
2  for k = i + 1 to j
3      y = y ⊗ x[k]
4  return y
```

<a id="b23"></a>

a. 设计并分析一个并行算法 P-REDUCE，利用递归派生实现相同的功能，要求工作量为 Θ(<em>n</em>)，跨度为 Θ(lg <em>n</em>)。

<a id="b24"></a>

一个相关的问题是对数组 <em>x</em>\[1 : <em>n</em>\] 计算 ⊗-扫描，有时也称为 ⊗-前缀计算，这里 ⊗ 仍是满足结合律的运算符。串行过程 SCAN 实现的 ⊗-扫描产生数组 <em>y</em>\[1 : <em>n</em>\]，定义如下

<a id="b25"></a>

<em>y</em>\[1\] = <em>x</em>\[1\],<br><em>y</em>\[2\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\],<br><em>y</em>\[3\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ <em>x</em>\[3\],

<a id="b26"></a>

⋮ <em>y</em>\[<em>n</em>\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ <em>x</em>\[3\] ⊗ ⋯ ⊗ <em>x</em>\[<em>n</em>\],

<a id="b27"></a>

也就是说，用运算符 ⊗ 分别对数组 <em>x</em> 的所有前缀“求和”。

<a id="b28"></a>

```
SCAN (x, n)
1  let y[1 : n] be a new array
2  y[1] = x[1]
3  for i = 2 to n
4      y[i] = y[i − 1] ⊗ 1 ⊗ x[i]
5  return y
```

<a id="b29"></a>

将 SCAN 并行化并不容易。例如，若只是把 <strong>for</strong> 循环改为 parallel for 循环，就会引发竞争，因为循环体的每次迭代都依赖于前一次迭代。过程 P-SCAN-1 和 P-SCAN-1-AUX 可以并行执行 ⊗-扫描，但效率不高。

<a id="b30"></a>

```
P-SCAN-1(x, n)
1  let y[1] : n be a new array
2  P-SCAN-1-AUX (x, y, 1, n)
3  return y
```

<a id="b31"></a>

```
P-SCAN-1-AUX (x, y, i, j)
1  parallel for l = i to j
2      y[l] = P-REDUCE (x, 1, l)
```

<a id="b32"></a>

b. 分析 P-SCAN-1 的工作量、跨度和并行度。

<a id="b33"></a>

过程 P-SCAN-2 和 P-SCAN-2-AUX 利用递归派生来更高效地执行 ⊗-扫描。

<a id="b34"></a>

```
P-SCAN-2(x, n)
1  let y[1] : n be a new array
2  P-SCAN-2-AUX (x, y, 1, n)
3  return y
```

<a id="b35"></a>

```
P-SCAN-2-AUX (x, y, i, j)
1  if i == j
2      y[i] = x[i]
3  else k = ⌊(i + j)/2⌋
4      spawn P-SCAN-2-AUX (x, y, i, k)
5      P-SCAN-2-AUX (x, y, k + 1, j)
6      sync
7      parallel for l = k + 1 to j
8          y[l] = y[k] ⊗ y[l]
```

<a id="b36"></a>

c. 论证 P-SCAN-2 的正确性，并分析其工作量、跨度和并行度。

<a id="b37"></a>

为了得到一个比 P-SCAN-1 和 P-SCAN-2 都更好的算法，可以分两趟遍历数据来完成 ⊗-扫描。第一趟把 <em>x</em> 的各个连续子数组对应的项收集到临时数组 <em>t</em> 中，第二趟利用 <em>t</em> 中的项计算出最终结果 <em>y</em>。过程 [P-SCAN-3](clrs-26-problems.md#b43)、[P-SCAN-UP](clrs-26-problems.md#b44) 和 [P-SCAN-DOWN](clrs-26-problems.md#b45) 的伪代码实现了这一策略，但省略了某些表达式。

<a id="b38"></a>

d. 补上 P-SCAN-UP 第 8 行和 P-SCAN-DOWN 第 5、6 行中缺少的三个表达式。论证填入你给出的表达式后，P-SCAN-3 是正确的。（提示　证明传给 P-SCAN-DOWN(<em>v</em>, <em>x</em>, <em>t</em>, <em>y</em>, <em>i</em>, <em>j</em>) 的值 <em>v</em> 满足 <em>v</em> = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ ⋯ ⊗ <em>x</em>\[<em>i</em> − 1\]。）

<a id="b39"></a>

e. 分析 P-SCAN-3 的工作量、跨度和并行度。

<a id="b40"></a>

f. 说明如何改写 P-SCAN-3，使它无须使用临时数组 <em>t</em>。

<a id="b41"></a>

★ g. 给出一个执行原址扫描的算法 P-SCAN-4(<em>x</em>, <em>n</em>)。它应将输出放在 <em>x</em> 中，且只需常量的辅助存储空间。

<a id="b42"></a>

h. 描述一个高效的并行算法，利用 +-扫描判断一个括号串是否符合括号匹配规则。例如，串 ( ( ) ( ) ) ( ) 符合规则，但串 ( ( ) ) ) ( ( ) 不符合规则。（提示　将 ( 解释为 1，将 ) 解释为 −1，然后执行 +-扫描。）

<a id="b43"></a>

```
P-SCAN-3(x, n)
1  let y[1] : n and t[1 : n] be new arrays
2  y[1] = x[1]
3  if n > 1
4      P-SCAN-UP (x, t, 2, n)
5      P-SCAN-DOWN (x[1], x, t, y, 2, n)
6  return y
```

<a id="b44"></a>

```
P-SCAN-UP (x, t, i, j)
1  if i == j
2      return x[i]
3  else
4      k = ⌊(i + j)/2⌋
5      t[k] = spawn P-SCAN-UP (x, t, i, k)
6      right = P-SCAN-UP (x, t, k + 1, j)
7      sync
8      return ____   // 填空
```

<a id="b45"></a>

```
P-SCAN-DOWN (v, x, t, y, i, j)
1  if i == j
2      y[i] = v ⊗ x[i]
3  else
4      k = ⌊(i + j)/2⌋
5      spawn P-SCAN-DOWN (____, x, t, y, i, k)   // 填空
6      P-SCAN-DOWN (____, x, t, y, k + 1, j)   // 填空
7      sync
```

<a id="b46"></a>

26-5 简单模板计算的并行化

[答案](clrs-sup-3-s-26-5.md#b0) · [手册](clrs-sup-2-s-26-5.md#b0)

<a id="b47"></a>

在计算科学中，有许多算法都需要为数组中的各项填入值，每一项的值取决于某些已经算出的相邻项的值，以及在计算过程中保持不变的其他信息。这些相邻项的相对位置模式在计算过程中不变，称为模板。例如，[第 14.4 节](clrs-14-4.md)介绍了一种计算最长公共子序列的模板算法，其中表项 <em>c</em>\[<em>i</em>, <em>j</em>\] 的值只依赖于 <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\] 和 <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\] 的值，以及作为输入给出的两个序列中的元素 <em>x</em><sub><em>i</em></sub> 和 <em>y</em><sub><em>j</em></sub>。输入序列是固定的，而算法在填充二维数组 <em>c</em> 时，要等 <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\] 和 <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\] 这三个表项全部计算完毕后，才会计算表项 <em>c</em>\[<em>i</em>, <em>j</em>\]。

<a id="b48"></a>

本题考察如何利用递归派生，将一个 <em>n</em> × <em>n</em> 数组 <em>A</em> 上的简单模板计算并行化。其中，填入表项 <em>A</em>\[<em>i</em>, <em>j</em>\] 的值只依赖于 <em>A</em>\[<em>i</em>′, <em>j</em>′\] 中的值，这里 <em>i</em>′ ≤ <em>i</em> 且 <em>j</em>′ ≤ <em>j</em>（当然，还有 <em>i</em>′ ≠ <em>i</em> 或 <em>j</em>′ ≠ <em>j</em>）。换言之，一个表项的值只依赖于其上方、左方或左上方的表项的值，以及数组之外的静态信息。此外，在本题中始终假设，一旦 <em>A</em>\[<em>i</em>, <em>j</em>\] 所依赖的表项都已填好，就可以在 Θ(1) 时间内计算出表项 <em>A</em>\[<em>i</em>, <em>j</em>\] 的值（就像[第 14.4 节](clrs-14-4.md)的过程 LCS-LENGTH 那样）。

<a id="b49"></a>

将 <em>n</em> × <em>n</em> 数组 <em>A</em> 划分成四个 <em>n</em>/2 × <em>n</em>/2 子数组，如下所示

<a id="b50"></a>

$$
A=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}.\tag{26.9}
$$

<a id="b51"></a>

由于子数组 <em>A</em><sub>11</sub> 不依赖于另外三个子数组中的表项，因此可以立即递归地填充它。一旦 <em>A</em><sub>11</sub> 计算完毕，就可以并行地递归填充 <em>A</em><sub>12</sub> 和 <em>A</em><sub>21</sub>，因为这两个子数组虽然都依赖于 <em>A</em><sub>11</sub>，但彼此并不依赖。最后，再递归地填充 <em>A</em><sub>22</sub>。

<a id="b52"></a>

a. 根据分解式 (26.9) 和上述讨论，给出用分治算法 SIMPLE-STENCIL 执行这一简单模板计算的并行伪代码。（无须考虑基本情形的细节，因为它取决于具体模板。）用 <em>n</em> 表示该算法的工作量和跨度，分别给出递归式并求解。并行度是多少？

<a id="b53"></a>

b. 修改 (a) 中的解法，将一个 <em>n</em> × <em>n</em> 数组划分成九个 <em>n</em>/3 × <em>n</em>/3 子数组，仍然以尽可能高的并行度递归求解。分析这个算法。与 (a) 中的算法相比，这个算法的并行度增加或减少了多少？

<a id="b54"></a>

c. 按以下方式推广 (a) 和 (b) 的解法。选取整数 <em>b</em> ≥ 2，将一个 <em>n</em> × <em>n</em> 数组划分成 <em>b</em><sup>2</sup> 个大小均为 <em>n</em>/<em>b</em> × <em>n</em>/<em>b</em> 的子数组，以尽可能高的并行度递归求解。用 <em>n</em> 和 <em>b</em> 表示你的算法的工作量、跨度和并行度。论证采用这种方法时，无论如何选取 <em>b</em> ≥ 2，并行度都必定为 <em>o</em>(<em>n</em>)。（提示　为此，证明无论如何选取 <em>b</em> ≥ 2，并行度表达式中 <em>n</em> 的指数都严格小于 1。）

<a id="b55"></a>

d. 给出一个执行这种简单模板计算的并行算法的伪代码，使其并行度达到 Θ(<em>n</em>/lg <em>n</em>)。利用工作量和跨度的概念，论证该问题的内在并行度为 Θ(<em>n</em>)。遗憾的是，简单的分叉–汇合并行无法达到这个最大并行度。

<a id="b56"></a>

26-6 随机化并行算法

<a id="b57"></a>

与串行算法一样，并行算法也可以使用随机数生成器。本题探讨如何调整工作量、跨度和并行度这几个度量，以分析随机化任务并行算法的期望性能。还要求你设计并分析一个随机化快速排序的并行算法。

<a id="b58"></a>

a. 当 <em>T</em><sub><em>P</em></sub>, <em>T</em><sub>1</sub> 和 <em>T</em><sub>∞</sub> 都是随机变量时，说明如何修改工作量定律 (26.2)、跨度定律 (26.3) 和贪心调度器的界 (26.4)，使它们适用于期望值。

<a id="b59"></a>

b. 考虑一个随机化并行算法，它有 1% 的概率满足 <em>T</em><sub>1</sub> = 10<sup>4</sup> 且 <em>T</em><sub>10,000</sub> = 1，而在其余 99% 的情况下有 <em>T</em><sub>1</sub> = <em>T</em><sub>10,000</sub> = 10<sup>9</sup>。论证为什么应将随机化并行算法的加速比定义为 <em>E</em>\[<em>T</em><sub>1</sub>\]/<em>E</em>\[<em>T</em><sub><em>P</em></sub>\] 而非 <em>E</em>\[<em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub>\]。

<a id="b60"></a>

c. 论证随机化任务并行算法的并行度应定义为比值 <em>E</em>\[<em>T</em><sub>1</sub>\]/<em>E</em>\[<em>T</em><sub>∞</sub>\]。

<a id="b61"></a>

d. 利用递归派生将算法 [RANDOMIZED-QUICKSORT](clrs-7-3.md#b4) 并行化，得到 P-RANDOMIZED-QUICKSORT。（不要将 RANDOMIZED-PARTITION 并行化。）

<a id="b62"></a>

e. 分析你设计的随机化快速排序并行算法。（提示　回顾[对 RANDOMIZED-SELECT 的分析](clrs-9-2.md#b6)。）

<a id="b63"></a>

f. 将 [RANDOMIZED-SELECT](clrs-9-2.md#b2) 并行化，尽量提高实现的并行度。分析你的算法。（提示　使用[练习 26.3-3](clrs-26-3.md#b53) 中的划分算法。）
