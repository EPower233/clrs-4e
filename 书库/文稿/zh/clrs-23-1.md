# 23.1 最短路径与矩阵乘法

原版第 841–849 页 · [English](../en/clrs-23-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 25.1 最短路径和矩阵乘法 · 第 414 页

<a id="b0"></a>

本节介绍一种动态规划算法，求解有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中所有顶点对之间的最短路径问题。这个动态规划算法的每一轮主循环都调用一种类似矩阵乘法的操作，因此算法看上去像是反复做矩阵乘法。我们将先设计一个运行时间为 Θ(<em>V</em><sup>4</sup>) 的算法来求解所有顶点对之间的最短路径问题，再将其运行时间改进到 Θ(<em>V</em><sup>3</sup> lg <em>V</em>)。

<a id="b1"></a>

在继续讨论之前，先简要回顾[第 14 章](clrs-14.md)给出的设计动态规划算法的步骤。

<a id="b2"></a>

1\. 刻画最优解的结构。

<a id="b3"></a>

2\. 递归地定义最优解的值。

<a id="b4"></a>

3\. 自底向上地计算最优解的值。

<a id="b5"></a>

第四步，即根据计算所得的信息构造一个最优解，留作练习。

<a id="b6"></a>

### 最短路径的结构

<a id="b7"></a>

首先来刻画最优解的结构。[引理 22.1](clrs-22.md#b16) 告诉我们，最短路径的所有子路径都是最短路径。考虑从顶点 <em>i</em> 到顶点 <em>j</em> 的一条最短路径 <em>p</em>，假设 <em>p</em> 至多包含 <em>r</em> 条边。在没有负权环的假设下，<em>r</em> 是有限的。若 <em>i = j</em>，则 <em>p</em> 的权重为 0，且不含任何边。若顶点 <em>i</em> 和 <em>j</em> 不同，则将路径 <em>p</em> 分解为 $i\overset{p'}{\leadsto}k\to j$，其中路径 <em>p</em>′ 至多包含 <em>r</em> − 1 条边。根据[引理 22.1](clrs-22.md#b16)，<em>p</em>′ 是从 <em>i</em> 到 <em>k</em> 的一条最短路径，因而 δ(<em>i</em>, <em>j</em>) = δ(<em>i</em>, <em>k</em>) + <em>w</em><sub><em>kj</em></sub>。

<a id="b8"></a>

### 递归求解所有顶点对之间的最短路径问题

<a id="b9"></a>

现在，设 l<sub>ij</sub><sup>(r)</sup> 是从顶点 <em>i</em> 到顶点 <em>j</em> 且至多包含 <em>r</em> 条边的所有路径中的最小权重。当 <em>r</em> = 0 时，存在一条从 <em>i</em> 到 <em>j</em> 且不含任何边的最短路径，当且仅当 <em>i</em> = <em>j</em>，因此

<a id="b10"></a>

$$
l_{ij}^{(0)}=\begin{cases}0&\text{若 }i=j,\\\infty&\text{若 }i\ne j.\end{cases}\tag{23.2}
$$

<a id="b11"></a>

对于 <em>r</em> ≥ 1，要得到一条从 <em>i</em> 到 <em>j</em>、至多含 <em>r</em> 条边的最小权重路径，一种可能是直接取一条至多含 <em>r</em> − 1 条边的路径，此时 l<sub>ij</sub><sup>(r)</sup> = l<sub>ij</sub><sup>(r−1)</sup>。另一种可能是先从 <em>i</em> 沿一条至多含 <em>r</em> − 1 条边的路径到达某个顶点 <em>k</em>，再经过边 (<em>k</em>, <em>j</em>)，此时 l<sub>ij</sub><sup>(r)</sup> = l<sub>ik</sub><sup>(r−1)</sup> + w(k, j)。因此，要考察从 <em>i</em> 到 <em>j</em>、至多含 <em>r</em> 条边的路径，就尝试 <em>j</em> 的所有可能的前驱 <em>k</em>，从而得到递归定义

<a id="b12"></a>

$$
\begin{aligned}l_{ij}^{(r)}&=\min\left\{l_{ij}^{(r-1)},\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}\right\}\\&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}.\end{aligned}\tag{23.3}
$$

<a id="b13"></a>

最后一个等式成立是因为对于所有 <em>j</em> 都有 <em>w</em><sub><em>jj</em></sub> = 0。

<a id="b14"></a>

真正的最短路径权重 δ(<em>i</em>, <em>j</em>) 是多少呢？如果图不含负权环，那么只要 δ(<em>i</em>, <em>j</em>) &lt; ∞，就存在一条从顶点 <em>i</em> 到顶点 <em>j</em> 的最短路径，它同时也是简单路径。（若从 <em>i</em> 到 <em>j</em> 的路径 <em>p</em> 不是简单路径，它就含有环。由于每个环的权重都非负，去掉路径中所有的环后，就得到一条权重不大于 <em>p</em> 的简单路径。）因为任意简单路径至多含 <em>n</em> − 1 条边，所以从顶点 <em>i</em> 到顶点 <em>j</em> 且含有超过 <em>n</em> − 1 条边的路径，其权重不可能小于从 <em>i</em> 到 <em>j</em> 的最短路径的权重。因此，真正的最短路径权重由下式给出

<a id="b15"></a>

<math displaystyle="true"><mi>δ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo lspace="0" rspace="0">⋯</mo><mo lspace="0" rspace="0">.</mo></math>(23.4)

<a id="b16"></a>

### 自底向上计算最短路径权重

<a id="b17"></a>

以矩阵 <em>W</em> = (<em>w</em><sub><em>ij</em></sub>) 为输入，下面来看如何计算一系列矩阵 <em>L</em><sup>(0)</sup>, <em>L</em><sup>(1)</sup>，…，<em>L</em><sup>(<em>n</em>−1)</sup>，其中对 <em>r</em> = 0, 1，…，<em>n</em> − 1，有 L<sup>(r)</sup> = (l<sub>ij</sub><sup>(r)</sup>)。

<a id="b18"></a>

初始矩阵为式 (23.2) 给出的 <em>L</em><sup>(0)</sup>。最终矩阵 <em>L</em><sup>(<em>n</em>−1)</sup> 包含真正的最短路径权重。

<a id="b19"></a>

算法的核心是过程 EXTEND-SHORTEST-PATHS，它对所有 <em>i</em> 和 <em>j</em> 实现式 (23.3)。该过程有四个输入，分别为目前已计算出的矩阵 <em>L</em><sup>(<em>r</em>−1)</sup>、边权重矩阵 <em>W</em>、用于存放计算结果且在调用过程前所有元素均已初始化为 ∞ 的输出矩阵 <em>L</em><sup>(<em>r</em>)</sup>，以及顶点数 <em>n</em>。上标 <em>r</em> 和 <em>r</em> − 1 便于看清伪代码与式 (23.3) 的对应关系，在伪代码中并不起实际作用。该过程将目前求得的最短路径再延长一条边，从目前已算出的矩阵 <em>L</em><sup>(<em>r</em>−1)</sup> 得到最短路径权重矩阵 <em>L</em><sup>(<em>r</em>)</sup>。由于有三层嵌套的 <strong>for</strong> 循环，其运行时间为 Θ(<em>n</em><sup>3</sup>)。

<a id="b20"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r−1)}, W, L^{(r)}, n)
1  // Assume that the elements of L^{(r)} are initialized to ∞.
2  for i = 1 to n
3      for j = 1 to n
4          for k = 1 to n
5              l_{ij}^{(r)} = min {l_{ij}^{(r)}, l_{ik}^{(r−1)} + w_{kj}}
```

<a id="b21"></a>

现在来理解这一计算与矩阵乘法的关系。考虑如何计算两个 <em>n</em> × <em>n</em> 矩阵 <em>A</em> 和 <em>B</em> 的乘积 <em>C</em> = <em>A</em> · <em>B</em>。[MATRIX-MULTIPLY](clrs-4-1.md#b4) 采用的直接方法是用三层嵌套循环实现式 (4.1)。为方便起见，在此重列该式

<a id="b22"></a>

$$
c_{ij}=\sum_{k=1}^n a_{ik}\cdot b_{kj},\tag{23.5}
$$

<a id="b23"></a>

其中 <em>i</em>, <em>j</em> = 1, 2，…，<em>n</em>。现在作如下替换

> 校注　英文原页最后一行的箭头后只有一个低点。对照式 (23.3) 与 (23.5)，此处是把加法替换为乘法，即 + → ·。

<a id="b24"></a>

$\begin{aligned}l^{(r-1)}&\to a,\\w&\to b,\\l^{(r)}&\to c,\\\min&\to +,\\+&\to\cdot\end{aligned}$

<a id="b25"></a>

将这些替换用于式 (23.3)，就得到式 (23.5)! 对 EXTEND-SHORTEST-PATHS 做上述修改，再将 ∞（min 运算的单位元）换成 0（+ 运算的单位元），就得到了过程 MATRIX-MULTIPLY。由此可见，过程 EXTEND-SHORTEST-PATHS(<em>L</em><sup>(<em>r</em>−1)</sup>, <em>W</em>, <em>L</em><sup>(<em>r</em>)</sup>, <em>n</em>) 使用这种不同寻常的矩阵乘法定义，计算矩阵“乘积”<em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>r</em>−1)</sup> · <em>W</em>。[<sup>2</sup>](clrs-23-notes.md#b8)

<a id="b26"></a>

因此，可以通过反复进行矩阵乘法来解决所有顶点对之间的最短路径问题。每一步都用 EXTEND-SHORTEST-PATHS(<em>L</em><sup>(<em>r</em>−1)</sup>, <em>W</em>, <em>L</em><sup>(<em>r</em>)</sup>, <em>n</em>) 执行矩阵乘法，在此前算出的最短路径权重的基础上再扩展一条边。从矩阵 <em>L</em><sup>(0)</sup> 出发，得到以下由 <em>n</em> − 1 个矩阵组成的序列，它们对应于 <em>W</em> 的各次幂。

<a id="b27"></a>

<em>L</em><sup>(1)</sup> = <em>L</em><sup>(0)</sup> · <em>W</em> = <em>W</em><sup>1</sup>,

<a id="b28"></a>

<em>L</em><sup>(2)</sup> = <em>L</em><sup>(1)</sup> · <em>W</em> = <em>W</em><sup>2</sup>,

<a id="b29"></a>

<em>L</em><sup>(3)</sup> = <em>L</em><sup>(2)</sup> · <em>W</em> = <em>W</em><sup>3</sup>,

<a id="b30"></a>

⋮

<a id="b31"></a>

<em>L</em><sup>(<em>n</em>−1)</sup> = <em>L</em><sup>(<em>n</em>−2)</sup> · <em>W</em> = <em>W</em><sup><em>n</em>−1</sup>.

<a id="b32"></a>

最终，矩阵 <em>L</em><sup>(<em>n</em>−1)</sup> = <em>W</em><sup><em>n</em>−1</sup> 包含了各条最短路径的权重。

<a id="b33"></a>

过程 [SLOW-APSP](clrs-23-1.md#b36) 在 Θ(<em>n</em><sup>4</sup>) 时间内计算出这个序列。它以两个 <em>n</em> × <em>n</em> 矩阵 <em>W</em> 和 <em>L</em><sup>(0)</sup> 以及 <em>n</em> 为输入。[图 23.1](clrs-23-1.md#b34) 展示了它的执行过程。伪代码使用两个 <em>n</em> × <em>n</em> 矩阵 <em>L</em> 和 <em>M</em> 来存储 <em>W</em> 的幂，每次迭代都计算 <em>M</em> = <em>L</em> · <em>W</em>。第 2 行初始化 <em>L</em> = <em>L</em><sup>(0)</sup>。对于第 <em>r</em> 次迭代，第 4 行初始化 <em>M</em> = ∞，这里 ∞ 表示一个所有元素都是标量 ∞ 的矩阵。第 <em>r</em> 次迭代开始时，不变式 <em>L</em> = <em>L</em><sup>(<em>r</em>−1)</sup> = <em>W</em><sup><em>r</em>−1</sup> 成立。第 6 行计算 <em>M</em> = <em>L</em> · <em>W</em> = <em>L</em><sup>(<em>r</em>−1)</sup> · <em>W</em> = <em>W</em><sup><em>r</em>−1</sup> · <em>W</em> = <em>W</em><sup><em>r</em></sup> = <em>L</em><sup>(<em>r</em>)</sup>，这样第 7 行就能通过令 <em>L</em> = <em>M</em> 为下一次迭代恢复不变式。最后，返回最短路径权重矩阵 <em>L</em> = <em>L</em><sup>(<em>n</em>−1)</sup> = <em>W</em><sup><em>n</em>−1</sup>。第 2、4 和 7 行对 <em>n</em> × <em>n</em> 矩阵的赋值隐含着两层嵌套循环，每次赋值需要 Θ(<em>n</em><sup>2</sup>) 时间。计算时间主要花在对 EXTEND-SHORTEST-PATHS 的 <em>n</em> − 1 次调用上，每次调用需要 Θ(<em>n</em><sup>3</sup>) 时间，因而总运行时间为 Θ(<em>n</em><sup>4</sup>)。

<a id="b34"></a>

![带权有向图，顶点 1 至 5](../../assets/cfig/graph-116.png)$L^{(1)}=\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{pmatrix}$$L^{(2)}=\begin{pmatrix}0&3&8&2&-4\\3&0&-4&1&7\\\infty&4&0&5&11\\2&-1&-5&0&-2\\8&\infty&1&6&0\end{pmatrix}$$L^{(3)}=\begin{pmatrix}0&3&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&11\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$$L^{(4)}=\begin{pmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$

<a id="b35"></a>

<strong>[图 23.1](clrs-23-1.md#b34)</strong> 一个有向图以及 SLOW-APSP 计算得到的矩阵序列 <em>L</em><sup>(<em>r</em>)</sup>。你不妨验证一下，按 <em>L</em><sup>(4)</sup> · <em>W</em> 定义的 <em>L</em><sup>(5)</sup> 等于 <em>L</em><sup>(4)</sup>，因此对所有 <em>r</em> ≥ 4 都有 <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(4)</sup>。

<a id="b36"></a>

```
SLOW-APSP(W, L^{(0)}, n)
1  let L = (l_{ij}) and M = (m_{ij}) be new n × n matrices
2  L = L^{(0)}
3  for r = 1 to n − 1
4      M = ∞   // initialize M
5      // Compute the matrix “product” M = L · W.
6      EXTEND-SHORTEST-PATHS(L, W, M, n)
7      L = M
8  return L
```

<a id="b37"></a>

### 缩短运行时间

<a id="b38"></a>

请记住，目标并非算出所有矩阵 <em>L</em><sup>(<em>r</em>)</sup>，只有矩阵 <em>L</em><sup>(<em>n</em>−1)</sup> 才是我们所关心的。回忆一下，在不存在负权环的情况下，由式 (23.4) 可知，对所有整数 <em>r</em> ≥ <em>n</em> − 1 都有 <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>n</em>−1)</sup>。和传统的矩阵乘法一样，过程 EXTEND-SHORTEST-PATHS 所定义的矩阵乘法也满足结合律（见[练习 23.1-4](clrs-23-1.md#b52)）。事实上，利用反复平方法，只需进行 ⌈lg(<em>n</em> – 1)⌉ 次矩阵乘法就能算出 <em>L</em><sup>(<em>n</em>−1)</sup>，即

<a id="b39"></a>

$$
\begin{array}{rcccl}L^{(1)}&=&W,\\L^{(2)}&=&W^2&=&W\cdot W,\\L^{(4)}&=&W^4&=&W^2\cdot W^2,\\L^{(8)}&=&W^8&=&W^4\cdot W^4,\\&&\vdots\\L^{(2^{\lceil\lg(n-1)\rceil})}&=&W^{2^{\lceil\lg(n-1)\rceil}}&=&W^{2^{\lceil\lg(n-1)\rceil-1}}\cdot W^{2^{\lceil\lg(n-1)\rceil-1}}.\end{array}
$$

<a id="b40"></a>

由于 2<sup>⌈lg(<em>n</em> – 1)⌉</sup> ≥ <em>n</em> – 1，最终的乘积为 L<sup>(2<sup>⌈lg(n−1)⌉</sup>)</sup> = L<sup>(n−1)</sup>。

<a id="b41"></a>

过程 FASTER-APSP 实现了这一思想。它只以 <em>n</em> × <em>n</em> 矩阵 <em>W</em> 和规模 <em>n</em> 为输入。第 4–8 行的 <strong>while</strong> 循环每次迭代开始时，不变式 <em>L</em> = <em>W</em><sup><em>r</em></sup> 都成立。循环用 EXTEND-SHORTEST-PATHS 对该矩阵求平方，得到矩阵 <em>M</em> = <em>L</em><sup>2</sup> = (<em>W</em><sup><em>r</em></sup>)<sup>2</sup> = <em>W</em><sup>2<em>r</em></sup>。每次迭代结束时，<em>r</em> 的值翻倍，下一次迭代所用的 <em>L</em> 变为 <em>M</em>，从而恢复不变式。当 <em>r</em> ≥ <em>n</em> − 1 时退出循环，根据式 (23.4)，过程返回 <em>L</em> = <em>W</em><sup>r</sup> = <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>n</em>−1)</sup>。与 SLOW-APSP 一样，第 2、5 和 8 行对 <em>n</em> × <em>n</em> 矩阵的赋值隐含着两层嵌套循环，每次赋值需要 Θ(<em>n</em><sup>2</sup>) 时间。

<a id="b42"></a>

```
FASTER-APSP(W, n)
1  let L and M be new n × n matrices
2  L = W
3  r = 1
4  while r < n − 1
5      M = ∞   // initialize M
6      EXTEND-SHORTEST-PATHS(L, L, M, n)   // compute M = L²
7      r = 2r
8      L = M   // ready for the next iteration
9  return L
```

<a id="b43"></a>

由于 ⌈lg(<em>n</em> – 1)⌉ 次矩阵乘法中的每一次都需要 Θ(<em>n</em><sup>3</sup>) 时间，FASTER-APSP 的运行时间为 Θ(<em>n</em><sup>3</sup> lg <em>n</em>)。代码紧凑，没有复杂的数据结构，因此 Θ 记号中隐藏的常数很小。

<a id="b44"></a>

### 练习

<a id="b45"></a>

<strong>23.1-1</strong> 在[图 23.2](clrs-23-1.md#b46) 所示的带权有向图上运行 SLOW-APSP，给出循环每次迭代得到的矩阵。然后对 FASTER-APSP 做同样的工作。

<a id="b46"></a>

![Figure 23.2 A weighted, directed graph for use in Exercises 23.1-1, 23.2-1, and 23.3-1.](../../assets/credC2/fig-23-2.svg)

<a id="b47"></a>

<strong>[图 23.2](clrs-23-1.md#b46)</strong> [练习 23.1-1](clrs-23-1.md#b45)、23.2-1 和 23.3-1 所用的带权有向图。

<a id="b48"></a>

<strong>23.1-2</strong> 对于 <em>i</em> = 1, 2，…，<em>n</em>，都有 <em>w</em><sub><em>ii</em></sub> = 0，为什么这对 SLOW-APSP 和 FASTER-APSP 来说都很方便？

[答案](clrs-sup-3-s-23-1-2.md#b0) · [手册](clrs-sup-2-s-23-1-2.md#b0)

<a id="b49"></a>

<strong>23.1-3</strong> 最短路径算法中使用的矩阵

[答案](clrs-sup-3-s-23-1-3.md#b0) · [手册](clrs-sup-2-s-23-1-3.md#b0)

<a id="b50"></a>

$$
L^{(0)}=\begin{pmatrix}0&\infty&\infty&\cdots&\infty\\\infty&0&\infty&\cdots&\infty\\\infty&\infty&0&\cdots&\infty\\\vdots&\vdots&\vdots&\ddots&\vdots\\\infty&\infty&\infty&\cdots&0\end{pmatrix}
$$

<a id="b51"></a>

在普通矩阵乘法中对应于什么？

<a id="b52"></a>

<strong>23.1-4</strong> 证明 EXTEND-SHORTEST-PATHS 所定义的矩阵乘法满足结合律。

[答案](clrs-sup-3-s-23-1-4.md#b0) · [手册](clrs-sup-2-s-23-1-4.md#b0)

<a id="b53"></a>

<strong>23.1-5</strong> 说明如何将单源最短路径问题表示为若干矩阵与一个向量的乘积。描述计算这个乘积的过程如何对应于一个类似 Bellman-Ford 的算法（见[第 22.1 节](clrs-22-1.md)）。

[答案](clrs-sup-3-s-23-1-5.md#b0) · [手册](clrs-sup-2-s-23-1-5.md#b0)

<a id="b54"></a>

<strong>23.1-6</strong> 论证 SLOW-APSP 不需要矩阵 <em>M</em>，因为把 <em>M</em> 换成 <em>L</em> 并省去 <em>M</em> 的初始化后，代码仍能正确工作。（提示　将 EXTEND-SHORTEST-PATHS 的第 5 行与 [RELAX](clrs-22.md#b46) 联系起来。）FASTER-APSP 中需要矩阵 <em>M</em> 吗？

<a id="b55"></a>

<strong>23.1-7</strong> 假设还想在本节的算法中计算出最短路径上的各个顶点。说明如何根据已经算出的最短路径权重矩阵 <em>L</em>，在 <em>O</em>(<em>n</em><sup>3</sup>) 时间内计算出前驱矩阵 Π。

[答案](clrs-sup-3-s-23-1-7.md#b0) · [手册](clrs-sup-2-s-23-1-7.md#b0)

<a id="b56"></a>

<strong>23.1-8</strong> 在计算最短路径权重的同时，也可以计算最短路径上的顶点。考虑从顶点 <em>i</em> 到顶点 <em>j</em>、至多包含 <em>r</em> 条边的任意一条最小权重路径，定义 π<sub>ij</sub><sup>(r)</sup> 为该路径上顶点 <em>j</em> 的前驱。修改过程 EXTEND-SHORTEST-PATHS 和 SLOW-APSP，使其在计算矩阵 <em>L</em><sup>(1)</sup>, <em>L</em><sup>(2)</sup>，…，<em>L</em><sup>(<em>n</em>−1)</sup> 的同时，计算出矩阵 Π<sup>(1)</sup>, Π<sup>(2)</sup>，…，Π<sup>(<em>n</em>−1)</sup>。

[答案](clrs-sup-3-s-23-1-8.md#b0) · [手册](clrs-sup-2-s-23-1-8.md#b0)

<a id="b57"></a>

<strong>23.1-9</strong> 修改 FASTER-APSP，使它能够判断图中是否包含负权环。

[答案](clrs-sup-3-s-23-1-9.md#b0) · [手册](clrs-sup-2-s-23-1-9.md#b0)

<a id="b58"></a>

<strong>23.1-10</strong> 给出一个高效算法，求出图中长度最小的负权环的长度（边数）。

[答案](clrs-sup-3-s-23-1-10.md#b0) · [手册](clrs-sup-2-s-23-1-10.md#b0)
