# 26.2 并行矩阵乘法

原版第 998–1004 页 · [English](../en/clrs-26-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 27.2 多线程矩阵乘法 · 第 479 页

<a id="b0"></a>

本节将探讨如何将[第 4.1 节](clrs-4-1.md)和[第 4.2 节](clrs-4-2.md)中的三种矩阵乘法算法并行化。我们将看到，使用并行循环或递归派生，可以很直接地将每种算法并行化。我们将分析它们的工作量和跨度，并看到每种并行算法在单个处理器上的性能都与相应的串行算法相同，同时还能扩展到大量处理器上运行。

<a id="b1"></a>

### 用并行循环实现矩阵乘法的并行算法

<a id="b2"></a>

首先研究的算法是 P-MATRIX-MULTIPLY，它只是将过程 [MATRIX-MULTIPLY](clrs-4-1.md#b4) 最外面的两层循环并行化。

<a id="b3"></a>

```
P-MATRIX-MULTIPLY (A, B, C, n)
1  parallel for i = 1 to n   // 计算 n 行中每一行的元素
2      parallel for j = 1 to n   // 计算第 i 行中的 n 个元素
3          for k = 1 to n
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}   // 累加式 (4.1) 中的下一项
```

<a id="b4"></a>

下面分析 P-MATRIX-MULTIPLY。由于该算法的串行投影就是 MATRIX-MULTIPLY，其工作量与 MATRIX-MULTIPLY 的运行时间相同，即 <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em><sup>3</sup>)。跨度为 <em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em>)，因为要先沿第 1 行开始的 parallel for 循环的递归树中的一条路径向下走，再沿第 2 行开始的 parallel for 循环的递归树中的一条路径向下走，最后执行第 3 行开始的普通 <strong>for</strong> 循环的全部 <em>n</em> 次迭代，因而总跨度为 Θ(lg <em>n</em>) + Θ(lg <em>n</em>) + Θ(<em>n</em>) = Θ(<em>n</em>)。于是并行度为 Θ(<em>n</em><sup>3</sup>)/Θ(<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。（[练习 26.2-3](clrs-26-2.md#b27) 要求将内层循环并行化，以达到 Θ(<em>n</em><sup>3</sup>/lg <em>n</em>) 的并行度。不能直接使用 parallel for 来实现这一点，因为那样会引入竞争。）

<a id="b5"></a>

### 矩阵乘法的并行分治算法

<a id="b6"></a>

[第 4.1 节](clrs-4-1.md)说明了如何使用分治策略在 Θ(<em>n</em><sup>3</sup>) 时间内串行地将两个 <em>n</em> × <em>n</em> 矩阵相乘。下面来看如何用递归派生代替递归调用，将该算法并行化。

<a id="b7"></a>

串行过程 [MATRIX-MULTIPLY-RECURSIVE](clrs-4-1.md#b21) 以三个 <em>n</em> × <em>n</em> 矩阵 <em>A</em>, <em>B</em> 和 <em>C</em> 为输入，递归地对 <em>A</em> 和 <em>B</em> 的 <em>n</em>/2 × <em>n</em>/2 子矩阵执行八次乘法，完成矩阵运算 <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>。过程 [P-MATRIX-MULTIPLY-RECURSIVE](clrs-26-2.md#b9) 实现了相同的分治策略，但利用派生来并行执行这八次乘法。为了避免在更新 <em>C</em> 的元素时发生确定性竞争，该过程创建临时矩阵 <em>D</em>，存储其中四个子矩阵乘积。最后将 <em>C</em> 和 <em>D</em> 相加得到最终结果。（[思考题 26-2](clrs-26-problems.md#b9) 要求你以牺牲部分并行度为代价，省去临时矩阵 <em>D</em>。）

<a id="b8"></a>

P-MATRIX-MULTIPLY-RECURSIVE 的第 2～3 行处理 1 × 1 矩阵相乘的基本情形。过程的其余部分处理递归情形。第 4 行分配临时矩阵 <em>D</em>，第 5～7 行将其清零。第 8 行将 <em>A</em>, <em>B</em>, <em>C</em> 和 <em>D</em> 这四个矩阵各自划分为 <em>n</em>/2 × <em>n</em>/2 子矩阵。（与 [MATRIX-MULTIPLY-RECURSIVE](clrs-4-1.md#b21) 一样，这里略去了如何用下标计算表示矩阵中各子矩阵区域这一细节。）第 9 行派生的递归调用令 <em>C</em><sub>11</sub> = <em>C</em><sub>11</sub> + <em>A</em><sub>11</sub> · <em>B</em><sub>11</sub>，从而使 <em>C</em><sub>11</sub> 累加第 82 页式 (4.5) 中两项的第一项。类似地，第 10～12 行让 <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub> 和 <em>C</em><sub>22</sub> 并行地分别累加式 (4.6)–(4.8) 中两项的第一项。第 13 行将子矩阵 <em>D</em><sub>11</sub> 设为子矩阵乘积 <em>A</em><sub>12</sub> · <em>B</em><sub>21</sub>，使 <em>D</em><sub>11</sub> 等于式 (4.5) 中两项的第二项。第 14～16 行并行地将 <em>D</em><sub>12</sub>, <em>D</em><sub>21</sub> 和 <em>D</em><sub>22</sub> 分别设为式 (4.6)–(4.8) 中两项的第二项。第 17 行的 sync 语句确保第 9～16 行派生的所有子矩阵乘积都已计算完毕，随后第 18～20 行嵌套的两层 parallel for 循环将 <em>D</em> 的各个元素加到 <em>C</em> 的对应元素上。

<a id="b9"></a>

```
P-MATRIX-MULTIPLY-RECURSIVE (A, B, C, n)
 1  if n == 1   // 每个矩阵都只有一个元素吗？
 2      c₁₁ = c₁₁ + a₁₁ · b₁₁
 3      return
 4  let D be a new n × n matrix   // 临时矩阵
 5  parallel for i = 1 to n   // 令 D = 0
 6      parallel for j = 1 to n
 7          d_{ij} = 0
 8  partition A, B, C, and D into n/2 × n/2 submatrices A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂; C₁₁, C₁₂, C₂₁, C₂₂; and D₁₁, D₁₂, D₂₁, D₂₂; respectively
 9  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₁, B₁₁, C₁₁, n/2)
10  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₁, B₁₂, C₁₂, n/2)
11  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₁, B₁₁, C₂₁, n/2)
12  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₁, B₁₂, C₂₂, n/2)
13  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₂, B₂₁, D₁₁, n/2)
14  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₂, B₂₂, D₁₂, n/2)
15  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₂, B₂₁, D₂₁, n/2)
16  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₂, B₂₂, D₂₂, n/2)
17  sync   // 等待派生的子矩阵乘法完成
18  parallel for i = 1 to n   // 更新 C = C + D
19      parallel for j = 1 to n
20          c_{ij} = c_{ij} + d_{ij}
```

<a id="b10"></a>

下面分析过程 P-MATRIX-MULTIPLY-RECURSIVE。首先分析工作量 <em>M</em><sub>1</sub>(<em>n</em>)，方法与分析其原型 MATRIX-MULTIPLY-RECURSIVE 的串行运行时间相仿。在递归情形中，先用 Θ(<em>n</em><sup>2</sup>) 时间分配临时矩阵 <em>D</em> 并将其清零，再用 Θ(1) 时间进行划分，递归地执行八次 <em>n</em>/2 × <em>n</em>/2 矩阵乘法，最后将两个 <em>n</em>×<em>n</em> 矩阵相加，完成 Θ(<em>n</em><sup>2</sup>) 的工作量。因此，派生的递归调用以外的工作量为 Θ(<em>n</em><sup>2</sup>)，工作量 <em>M</em><sub>1</sub>(<em>n</em>) 的递归式为

<a id="b11"></a>

$$
\begin{aligned}M_{1}(n) &= 8M_{1}\left(\frac{n}{2}\right) + \Theta (n^{2})\\&= \Theta (n^{3})\end{aligned}
$$

<a id="b12"></a>

这是由主定理（[定理 4.1](clrs-4-5.md#b8)）的情形 1 得出的。不出所料，这个并行算法的工作量在渐近意义下与采用三重嵌套循环的 [MATRIX-MULTIPLY](clrs-4-1.md#b4) 过程的运行时间相同。

<a id="b13"></a>

下面来确定 P-MATRIX-MULTIPLY-RECURSIVE 的跨度 <em>M</em><sub>∞</sub>(<em>n</em>)。由于并行派生的八次递归计算所处理的矩阵大小都相同，因而这些递归计算的最大跨度就是其中任意一次的跨度，即 <em>M</em><sub>∞</sub>(<em>n</em>/2)。第 5～7 行两重嵌套的 parallel for 循环的跨度为 Θ(lg <em>n</em>)，因为每一层的循环控制都在第 7 行的常数跨度基础上增加了 Θ(lg <em>n</em>) 的跨度。同样，第 18～20 行两重嵌套的 parallel for 循环又增加了 Θ(lg <em>n</em>) 的跨度。通过下标计算来划分矩阵的跨度为 Θ(1)，与嵌套循环的 Θ(lg <em>n</em>) 跨度相比可以忽略。于是得到递归式

<a id="b14"></a>

$$
M_{\infty }(n) = M_{\infty }\left(\frac{n}{2}\right) + \Theta (\lg n).\tag{26.6}
$$

<a id="b15"></a>

由于该递归式属于主定理中 <em>k</em> = 1 时的情形 2，因此其解为 <em>M</em><sub>∞</sub>(<em>n</em>) = Θ(lg<sup>2</sup> <em>n</em>)。

<a id="b16"></a>

P-MATRIX-MULTIPLY-RECURSIVE 的并行度为 <em>M</em><sub>1</sub>(<em>n</em>)/<em>M</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em><sup>3</sup>/lg<sup>2</sup><em>n</em>)，非常高。（[思考题 26-2](clrs-26-problems.md#b9) 要求你以略微降低并行度为代价，简化这个并行算法。）

<a id="b17"></a>

### Strassen 方法的并行化

<a id="b18"></a>

要将 Strassen 算法并行化，可以沿用第 86～87 页的大致步骤，但要采用派生方式。将下面每一步与那里的对应步骤加以对照，或许有助于理解。我们将逐步分析代价，分别为总工作量和总跨度建立递归式 <em>T</em><sub>1</sub>(<em>n</em>) 和 <em>T</em><sub>∞</sub>(<em>n</em>)。

<a id="b19"></a>

1\. 若 <em>n</em> = 1，则每个矩阵都只含一个元素。执行一次标量乘法和一次标量加法，然后返回。否则，如第 82 页式 (4.2) 所示，将输入矩阵 <em>A</em>、<em>B</em> 和输出矩阵 <em>C</em> 分别划分为若干 <em>n</em>/2 × <em>n</em>/2 的子矩阵。通过下标计算完成这一步，工作量为 Θ(1)，跨度为 Θ(1)。

<a id="b20"></a>

2\. 创建 <em>n</em>/2 × <em>n</em>/2 矩阵 <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>，…，<em>S</em><sub>10</sub>，每个矩阵都是步骤 1 中两个子矩阵的和或差。创建七个 <em>n</em>/2×<em>n</em>/2 矩阵 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub>7</sub>，并将各个元素置零，以便存放七个 <em>n</em>/2×<em>n</em>/2 矩阵乘积。用两重嵌套的 parallel for 循环就能创建全部 17 个矩阵并初始化各个 <em>P</em><sub><em>i</em></sub>，工作量为 Θ(<em>n</em><sup>2</sup>)，跨度为 Θ(lg <em>n</em>)。

<a id="b21"></a>

3\. 利用步骤 1 中的子矩阵和步骤 2 创建的矩阵 <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>，…，<em>S</em><sub>10</sub>，递归地派生计算七个 <em>n</em>/2 × <em>n</em>/2 矩阵乘积 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub>7</sub> 的任务，工作量为 7<em>T</em><sub>1</sub>(<em>n</em>/2)，跨度为 <em>T</em><sub>∞</sub>(<em>n</em>/2)。

<a id="b22"></a>

4\. 通过加上或减去不同的 <em>P</em><sub><em>i</em></sub> 矩阵，更新结果矩阵 <em>C</em> 的四个子矩阵 <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub>。用两重嵌套的 parallel for 循环计算这四个子矩阵，工作量为 Θ(<em>n</em><sup>2</sup>)，跨度为 Θ(lg <em>n</em>)。

<a id="b23"></a>

下面分析这个算法。由于它的串行投影与原先的串行算法相同，工作量就是串行投影的运行时间，即 Θ(<em>n</em><sup>lg 7</sup>)。与分析 P-MATRIX-MULTIPLY-RECURSIVE 时一样，可以为跨度建立递归式。这里有七次递归调用并行执行，但由于它们处理的矩阵大小相同，所得的递归式 (26.6) 与分析 P-MATRIX-MULTIPLY-RECURSIVE 时相同，解为 Θ(lg<sup>2</sup> <em>n</em>)。因此，Strassen 方法的并行版本有很高的并行度 Θ(<em>n</em><sup>lg 7</sup>/lg<sup>2</sup> <em>n</em>)。虽然其并行度略低于 P-MATRIX-MULTIPLY-RECURSIVE，但这仅仅是因为它的工作量也较小。

<a id="b24"></a>

### 练习

<a id="b25"></a>

<strong>26.2-1</strong> 画出对 2 × 2 矩阵执行 P-MATRIX-MULTIPLY 的执行轨迹，标明图中的各个顶点对应于算法执行过程中的哪些指令链。假设每条指令链都在单位时间内执行完毕，分析这一计算的工作量、跨度和并行度。

<a id="b26"></a>

<strong>26.2-2</strong> 针对 P-MATRIX-MULTIPLY-RECURSIVE，重做[练习 26.2-1](clrs-26-2.md#b25)。

<a id="b27"></a>

<strong>26.2-3</strong> 给出一个计算两个 <em>n</em> × <em>n</em> 矩阵之积的并行算法的伪代码，要求工作量为 Θ(<em>n</em><sup>3</sup>)，跨度仅为 Θ(lg <em>n</em>)。分析你的算法。

[答案](clrs-sup-3-s-26-2-3.md#b0) · [手册](clrs-sup-2-s-26-2-3.md#b0)

<a id="b28"></a>

<strong>26.2-4</strong> 给出一个将 <em>p</em> × <em>q</em> 矩阵与 <em>q</em> × <em>r</em> 矩阵相乘的高效并行算法的伪代码。即使 <em>p</em>, <em>q</em> 和 <em>r</em> 中的任意一个等于 1，算法仍应具有很高的并行度。分析你的算法。

[答案](clrs-sup-3-s-26-2-4.md#b0) · [手册](clrs-sup-2-s-26-2-4.md#b0)

<a id="b29"></a>

<strong>26.2-5</strong> Floyd-Warshall 算法（见[第 23.2 节](clrs-23-2.md)）计算边带权的图中所有顶点对之间的最短路径。给出该算法的一个高效并行版本的伪代码，并分析你的算法。

[答案](clrs-sup-3-s-26-2-5.md#b0) · [手册](clrs-sup-2-s-26-2-5.md#b0)
