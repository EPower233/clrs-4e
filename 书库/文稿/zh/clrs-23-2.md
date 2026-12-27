# 23.2 Floyd–Warshall 算法

原版第 849–858 页 · [English](../en/clrs-23-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 25.2 Floyd-Warshall算法](../../references/clrs.pdf#page=418)

<a id="b0"></a>

前面已经介绍了一种求解所有顶点对之间的最短路径问题的动态规划方法，本节再介绍另一种，即运行时间为 Θ(<em>V</em><sup>3</sup>) 的 Floyd-Warshall 算法。和前面一样，允许存在负权边，但不允许存在负权环。与[第 23.1 节](clrs-23-1.md)一样，我们按照动态规划的步骤来设计算法。研究完所得的算法后，再介绍一种求有向图传递闭包的类似方法。

<a id="b1"></a>

### 最短路径的结构

<a id="b2"></a>

Floyd-Warshall 算法刻画最短路径结构的方式与[第 23.1 节](clrs-23-1.md)不同。Floyd-Warshall 算法考虑的是最短路径的中间顶点。简单路径 <em>p</em> = 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>l</em></sub>〉 的中间顶点是 <em>p</em> 中除 <em>v</em><sub>1</sub> 和 <em>v</em><sub><em>l</em></sub> 以外的任意顶点，即集合 {<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>, … , <em>v</em><sub><em>l</em>−1</sub>} 中的任意顶点。

<a id="b3"></a>

Floyd-Warshall 算法基于以下观察。将 <em>G</em> 的顶点编号为 <em>V</em> = {1, 2, … , <em>n</em>}，对于某个满足 1 ≤ <em>k</em> ≤ <em>n</em> 的整数，取顶点子集 {1, 2, …, <em>k</em>}。对于任意一对顶点 <em>i</em>, <em>j</em> ∈ <em>V</em>，考虑从 <em>i</em> 到 <em>j</em> 且所有中间顶点都取自 {1, 2, … , <em>k</em>} 的全部路径，令 <em>p</em> 为其中一条权重最小的路径。（路径 <em>p</em> 是简单路径。）Floyd-Warshall 算法利用了路径 <em>p</em> 与从 <em>i</em> 到 <em>j</em> 且所有中间顶点都在集合 {1, 2, … , <em>k</em> − 1} 中的最短路径之间的关系。这种关系的具体形式取决于 <em>k</em> 是否为路径 <em>p</em> 的中间顶点。

<a id="b4"></a>

![Figure 23.3 Optimal substructure used by the Floyd-Warshall algorithm. Path p is a shor…](../../assets/clrs/i12942.jpg)

<a id="b5"></a>

<strong>[图 23.3](clrs-23-2.md#b4)</strong> Floyd-Warshall 算法所利用的最优子结构。路径 <em>p</em> 是从顶点 <em>i</em> 到顶点 <em>j</em> 的一条最短路径，<em>k</em> 是 <em>p</em> 上编号最大的中间顶点。路径 <em>p</em><sub>1</sub> 是路径 <em>p</em> 中从顶点 <em>i</em> 到顶点 <em>k</em> 的那一段，它的所有中间顶点都属于集合 {1, 2, … , <em>k</em> − 1}。从顶点 <em>k</em> 到顶点 <em>j</em> 的路径 <em>p</em><sub>2</sub> 也具有这一性质。

<a id="b6"></a>

- 如果 <em>k</em> 不是路径 <em>p</em> 的中间顶点，那么路径 <em>p</em> 的所有中间顶点都属于集合 {1, 2, … , <em>k</em> − 1}。因此，从顶点 <em>i</em> 到顶点 <em>j</em> 且所有中间顶点都在集合 {1, 2, … , <em>k</em> − 1} 中的一条最短路径，也是从 <em>i</em> 到 <em>j</em> 且所有中间顶点都在集合 {1, 2, … , <em>k</em>} 中的一条最短路径。

<a id="b7"></a>

- 如果 <em>k</em> 是路径 <em>p</em> 的中间顶点，则如[图 23.3](clrs-23-2.md#b4) 所示，把 <em>p</em> 分解为 $i\overset{p_1}{\leadsto}k\overset{p_2}{\leadsto}j$。由[引理 22.1](clrs-22.md#b16) 可知，<em>p</em><sub>1</sub> 是从 <em>i</em> 到 <em>k</em> 且所有中间顶点都属于集合 {1, 2, … , <em>k</em>} 的一条最短路径。事实上，还可以得到一个稍强的结论。由于顶点 <em>k</em> 并非路径 <em>p</em><sub>1</sub> 的中间顶点，因此 <em>p</em><sub>1</sub> 的所有中间顶点都属于集合 {1, 2, … , <em>k</em> − 1}。所以 <em>p</em><sub>1</sub> 是从 <em>i</em> 到 <em>k</em> 且所有中间顶点都属于集合 {1, 2, … , <em>k</em> − 1} 的一条最短路径。同理，<em>p</em><sub>2</sub> 是从顶点 <em>k</em> 到顶点 <em>j</em> 且所有中间顶点都属于集合 {1, 2, … , <em>k</em> − 1} 的一条最短路径。

<a id="b8"></a>

### 递归求解所有顶点对之间的最短路径问题

<a id="b9"></a>

上述观察启发我们对最短路径估计给出一种不同于[第 23.1 节](clrs-23-1.md)的递归表述。设 d<sub>ij</sub><sup>(k)</sup> 为从顶点 <em>i</em> 到顶点 <em>j</em>、所有中间顶点都属于集合 {1, 2, … , <em>k</em>} 的最短路径的权重。当 <em>k</em> = 0 时，从顶点 <em>i</em> 到顶点 <em>j</em> 的路径如果不含编号大于 0 的中间顶点，那它就根本没有中间顶点。这样的路径至多含一条边，因此 d<sub>ij</sub><sup>(0)</sup> = w<sub>ij</sub>。根据前面的讨论，递归定义 d<sub>ij</sub><sup>(k)</sup> 如下

<a id="b10"></a>

$$
d_{ij}^{(k)}=\begin{cases}w_{ij}&\text{若 }k=0,\\\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}&\text{若 }k\ge1.\end{cases}\tag{23.6}
$$

<a id="b11"></a>

由于任意路径的所有中间顶点都属于集合 {1, 2, …, <em>n</em>}，矩阵 D<sup>(n)</sup> = (d<sub>ij</sub><sup>(n)</sup>) 给出了最终答案，即对所有 <em>i</em>, <em>j</em> ∈ <em>V</em> 都有 d<sub>ij</sub><sup>(n)</sup> = δ(i, j)。

<a id="b12"></a>

### 自底向上计算最短路径权重

<a id="b13"></a>

根据递归式 (23.6)，自底向上的过程 FLOYD-WARSHALL 按 <em>k</em> 递增的顺序计算各个 d<sub>ij</sub><sup>(k)</sup> 的值。其输入为式 (23.1) 定义的 <em>n</em> × <em>n</em> 矩阵 <em>W</em>。该过程返回最短路径权重矩阵 <em>D</em><sup>(<em>n</em>)</sup>。[图 23.4](clrs-23-2.md#b19) 给出了 Floyd-Warshall 算法对[图 23.1](clrs-23-1.md#b34) 中的图计算出的各个矩阵 <em>D</em><sup>(<em>k</em>)</sup>。

<a id="b14"></a>

```
FLOYD-WARSHALL(W, n)
1  D^{(0)} = W
2  for k = 1 to n
3      let D^{(k)} = (d_{ij}^{(k)}) be a new n × n matrix
4      for i = 1 to n
5          for j = 1 to n
6              d_{ij}^{(k)} = min {d_{ij}^{(k−1)}, d_{ik}^{(k−1)} + d_{kj}^{(k−1)}}
7  return D^{(n)}
```

<a id="b15"></a>

Floyd-Warshall 算法的运行时间由第 2–6 行的三层嵌套 <strong>for</strong> 循环决定。由于每次执行第 6 行需要 <em>O</em>(1) 时间，算法的运行时间为 Θ(<em>n</em><sup>3</sup>)。与[第 23.1 节](clrs-23-1.md)最后一个算法一样，代码紧凑，没有复杂的数据结构，因此 Θ 记号中隐藏的常数很小。所以，即使输入图达到中等规模，Floyd-Warshall 算法也相当实用。

<a id="b16"></a>

### 构造最短路径

<a id="b17"></a>

在 Floyd-Warshall 算法中，有多种构造最短路径的方法。一种方法是先计算最短路径权重矩阵 <em>D</em>，再根据矩阵 <em>D</em> 构造前驱矩阵 Π。[练习 23.1-7](clrs-23-1.md#b55) 要求你实现这一方法，使其运行时间为 <em>O</em>(<em>n</em><sup>3</sup>)。给定前驱矩阵 Π，过程 PRINT-ALL-PAIRS-SHORTEST-PATH 就能打印出指定最短路径上的各个顶点。

<a id="b18"></a>

另一种做法是在算法计算矩阵 <em>D</em><sup>(0)</sup>, <em>D</em><sup>(1)</sup>，…，<em>D</em><sup>(<em>n</em>)</sup> 的同时计算前驱矩阵 …。具体来说，计算矩阵序列 Π<sup>(0)</sup>, Π<sup>(1)</sup>，…，Π<sup>(<em>n</em>)</sup>，其中 Π = Π<sup>(<em>n</em>)</sup>，π<sub>ij</sub><sup>(k)</sup> 表示在从顶点 <em>i</em> 出发且所有中间顶点均属于集合 {1, 2, … , <em>k</em>} 的一条最短路径上，顶点 <em>j</em> 的前驱。

<a id="b19"></a>

$D^{(0)}=\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{pmatrix}$$\Pi^{(0)}=\begin{pmatrix}\mathrm{NIL}&1&1&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\\4&\mathrm{NIL}&4&\mathrm{NIL}&\mathrm{NIL}\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{pmatrix}$$D^{(1)}=\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&5&-5&0&-2\\\infty&\infty&\infty&6&0\end{pmatrix}$$\Pi^{(1)}=\begin{pmatrix}\mathrm{NIL}&1&1&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}\\4&1&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{pmatrix}$$D^{(2)}=\begin{pmatrix}0&3&8&4&-4\\\infty&0&\infty&1&7\\\infty&4&0&5&11\\2&5&-5&0&-2\\\infty&\infty&\infty&6&0\end{pmatrix}$$\Pi^{(2)}=\begin{pmatrix}\mathrm{NIL}&1&1&2&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&2&2\\4&1&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{pmatrix}$$D^{(3)}=\begin{pmatrix}0&3&8&4&-4\\\infty&0&\infty&1&7\\\infty&4&0&5&11\\2&-1&-5&0&-2\\\infty&\infty&\infty&6&0\end{pmatrix}$$\Pi^{(3)}=\begin{pmatrix}\mathrm{NIL}&1&1&2&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&2&2\\\mathrm{NIL}&3&\mathrm{NIL}&2&2\\4&3&4&\mathrm{NIL}&1\\\mathrm{NIL}&\mathrm{NIL}&\mathrm{NIL}&5&\mathrm{NIL}\end{pmatrix}$$D^{(4)}=\begin{pmatrix}0&3&-1&4&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$$\Pi^{(4)}=\begin{pmatrix}\mathrm{NIL}&1&4&2&1\\4&\mathrm{NIL}&4&2&1\\4&3&\mathrm{NIL}&2&1\\4&3&4&\mathrm{NIL}&1\\4&3&4&5&\mathrm{NIL}\end{pmatrix}$$D^{(5)}=\begin{pmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$$\Pi^{(5)}=\begin{pmatrix}\mathrm{NIL}&3&4&5&1\\4&\mathrm{NIL}&4&2&1\\4&3&\mathrm{NIL}&2&1\\4&3&4&\mathrm{NIL}&1\\4&3&4&5&\mathrm{NIL}\end{pmatrix}$

<a id="b20"></a>

<strong>[图 23.4](clrs-23-2.md#b19)</strong> Floyd-Warshall 算法对[图 23.1](clrs-23-1.md#b34) 中的图计算得到的矩阵序列 <em>D</em><sup>(<em>k</em>)</sup> 和 Π<sup>(<em>k</em>)</sup>。

<a id="b21"></a>

下面给出 π<sub>ij</sub><sup>(k)</sup> 的递归表示。当 <em>k</em> = 0 时，从 <em>i</em> 到 <em>j</em> 的最短路径上没有中间顶点，因此

<a id="b22"></a>

$$
\pi_{ij}^{(0)}=\begin{cases}\mathrm{NIL}&\text{若 }i=j\text{ 或 }w_{ij}=\infty,\\i&\text{若 }i\ne j\text{ 且 }w_{ij}<\infty.\end{cases}\tag{23.7}
$$

<a id="b23"></a>

对于 <em>k</em> ≥ 1，如果路径以 <em>k</em> 为中间顶点，即路径为 <em>i</em> ⇝ <em>k</em> ⇝ <em>j</em>，其中 <em>k</em> ≠ <em>j</em>，那么在一条从 <em>k</em> 出发且所有中间顶点都在集合 {1, 2, … , <em>k</em> − 1} 中的最短路径上为 <em>j</em> 选取的前驱，也用作这条路径上 <em>j</em> 的前驱。否则，若从 <em>i</em> 到 <em>j</em> 的路径不以 <em>k</em> 为中间顶点，则为 <em>j</em> 选取的前驱与在一条从 <em>i</em> 出发且所有中间顶点都在集合 {1, 2, … , <em>k</em> − 1} 中的最短路径上选取的前驱相同。形式化地，对于 <em>k</em> ≥ 1，有

<a id="b24"></a>

$$
\pi_{ij}^{(k)}=\begin{cases}\pi_{kj}^{(k-1)}&\text{若 }d_{ij}^{(k-1)}>d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ 是中间顶点}),\\\pi_{ij}^{(k-1)}&\text{若 }d_{ij}^{(k-1)}\le d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ 不是中间顶点}).\end{cases}\tag{23.8}
$$

<a id="b25"></a>

[练习 23.2-3](clrs-23-2.md#b42) 要求你说明如何将矩阵 Π<sup>(<em>k</em>)</sup> 的计算纳入过程 FLOYD-WARSHALL。[图 23.4](clrs-23-2.md#b19) 展示了所得算法针对[图 23.1](clrs-23-1.md#b34) 中的图计算出的 Π<sup>(<em>k</em>)</sup> 矩阵序列。该练习还有一项更困难的任务，即证明前驱子图 <em>G</em><sub>π,<em>i</em></sub> 是一棵以 <em>i</em> 为根的最短路径树。[练习 23.2-7](clrs-23-2.md#b49) 则要求你再给出一种重构最短路径的方法。

<a id="b26"></a>

### 有向图的传递闭包

<a id="b27"></a>

给定一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其顶点集为 <em>V</em> = {1, 2, … , <em>n</em>}，你可能只想对所有顶点对 <em>i</em>, <em>j</em> ∈ <em>V</em> 判断 <em>G</em> 中是否存在从 <em>i</em> 到 <em>j</em> 的路径，而不关心边的权重。把 <em>G</em> 的传递闭包定义为图 <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>)，其中

<a id="b28"></a>

<em>E</em><sup>\*</sup> = {(<em>i</em>, <em>j</em>)：<em>G</em> 中存在从顶点 <em>i</em> 到顶点 <em>j</em> 的路径}。

<a id="b29"></a>

在 Θ(<em>n</em><sup>3</sup>) 时间内计算图的传递闭包的一种方法是，给 <em>E</em> 中每条边赋予权重 1，再运行 Floyd-Warshall 算法。若存在从顶点 <em>i</em> 到顶点 <em>j</em> 的路径，便得到 <em>d</em><sub><em>ij</em></sub> &lt; <em>n</em>。否则，得到 <em>d</em><sub><em>ij</em></sub> = ∞。

<a id="b30"></a>

还有一种类似的方法可以在 Θ(<em>n</em><sup>3</sup>) 时间内计算 <em>G</em> 的传递闭包，在实际应用中能节省时间和空间。该方法用逻辑运算 ∨（逻辑或）和 ∧（逻辑与）分别替换 Floyd-Warshall 算法中的算术运算 min 和 +。对 <em>i</em>, <em>j</em>, <em>k</em> = 1, 2，…，<em>n</em>，若图 <em>G</em> 中存在一条从顶点 <em>i</em> 到顶点 <em>j</em> 且所有中间顶点都属于集合 {1, 2, … , <em>k</em>} 的路径，就定义 t<sub>ij</sub><sup>(k)</sup> 为 1，否则为 0。构造传递闭包 <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>) 时，当且仅当 t<sub>ij</sub><sup>(n)</sup> = 1 才将边 (<em>i</em>, <em>j</em>) 加入 <em>E</em><sup>\*</sup>。类似于递归式 (23.6)，t<sub>ij</sub><sup>(k)</sup> 的递归定义为

<a id="b31"></a>

![有向图，顶点 1 至 4](../../assets/cfig/graph-120.png)$T^{(0)}=\begin{pmatrix}1&0&0&0\\0&1&1&1\\0&1&1&0\\1&0&1&1\end{pmatrix}$$T^{(1)}=\begin{pmatrix}1&0&0&0\\0&1&1&1\\0&1&1&0\\1&0&1&1\end{pmatrix}$$T^{(2)}=\begin{pmatrix}1&0&0&0\\0&1&1&1\\0&1&1&1\\1&0&1&1\end{pmatrix}$$T^{(3)}=\begin{pmatrix}1&0&0&0\\0&1&1&1\\0&1&1&1\\1&1&1&1\end{pmatrix}$$T^{(4)}=\begin{pmatrix}1&0&0&0\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{pmatrix}$

<a id="b32"></a>

<strong>[图 23.5](clrs-23-2.md#b31)</strong> 一个有向图以及传递闭包算法计算出的矩阵 <em>T</em><sup>(<em>k</em>)</sup>。

<a id="b33"></a>

$$
t_{ij}^{(0)}=\begin{cases}0&\text{若 }i\ne j\text{ 且 }(i,j)\notin E,\\1&\text{若 }i=j\text{ 或 }(i,j)\in E,\end{cases}
$$

<a id="b34"></a>

$\text{当 }k\ge 1\text{ 时，}$

<a id="b35"></a>

<math displaystyle="true"><msubsup><mi>t</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>t</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">∨</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>t</mi><mrow><mi>i</mi><mi>k</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">∧</mo><msubsup><mi>t</mi><mrow><mi>k</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(23.9)

<a id="b36"></a>

与 Floyd-Warshall 算法一样，过程 TRANSITIVE-CLOSURE 按 <em>k</em> 递增的顺序计算各个矩阵 T<sup>(k)</sup> = (t<sub>ij</sub><sup>(k)</sup>)。

<a id="b37"></a>

```
TRANSITIVE-CLOSURE(G, n)
 1  let T^{(0)} = (t_{ij}^{(0)}) be a new n × n matrix
 2  for i = 1 to n
 3      for j = 1 to n
 4          if i == j or (i, j) ∈ G.E
 5              t_{ij}^{(0)} = 1
 6          else t_{ij}^{(0)} = 0
 7  for k = 1 to n
 8      let T^{(k)} = (t_{ij}^{(k)}) be a new n × n matrix
 9      for i = 1 to n
10          for j = 1 to n
11              t_{ij}^{(k)} = t_{ij}^{(k−1)} ∨ (t_{ik}^{(k−1)} ∧ t_{kj}^{(k−1)})
12  return T^{(n)}
```

<a id="b38"></a>

[图 23.5](clrs-23-2.md#b31) 给出了 TRANSITIVE-CLOSURE 过程在一个示例图上计算出的各个矩阵 <em>T</em><sup>(<em>k</em>)</sup>。与 Floyd-Warshall 算法一样，TRANSITIVE-CLOSURE 过程的运行时间为 Θ(<em>n</em><sup>3</sup>)。不过，在某些计算机上，对单个位的值进行逻辑运算比对整字的整数数据进行算术运算更快。此外，由于直接计算传递闭包的算法只使用布尔值，无须使用整数值，因此所需的空间比 Floyd-Warshall 算法少一个因子，该因子就是计算机存储字的位数。

<a id="b39"></a>

### 练习

<a id="b40"></a>

<strong>23.2-1</strong> 在[图 23.2](clrs-23-1.md#b46) 的带权有向图上运行 Floyd-Warshall 算法。给出外层循环每次迭代后得到的矩阵 <em>D</em><sup>(<em>k</em>)</sup>。

<a id="b41"></a>

<strong>23.2-2</strong> 说明如何利用[第 23.1 节](clrs-23-1.md)的技术计算传递闭包。

[答案](clrs-sup-3-s-23-2-2.md#b0) · [手册](clrs-sup-2-s-23-2-2.md#b0)

<a id="b42"></a>

<strong>23.2-3</strong> 修改过程 FLOYD-WARSHALL，使它根据式 (23.7) 和式 (23.8) 计算各个矩阵 Π<sup>(<em>k</em>)</sup>。严格证明对所有 <em>i</em> ∈ <em>V</em>，前驱子图 <em>G</em><sub>π,<em>i</em></sub> 都是以 <em>i</em> 为根的最短路径树。（提示　为证明 <em>G</em><sub>π,<em>i</em></sub> 无环，先根据 π<sub>ij</sub><sup>(k)</sup> 的定义证明 π<sub>ij</sub><sup>(k)</sup> = l 可推出 d<sub>ij</sub><sup>(k)</sup> ≥ d<sub>il</sub><sup>(k)</sup> + w<sub>lj</sub>，再适当修改[引理 22.16](clrs-22-5.md#b35) 的证明。）

<a id="b43"></a>

<strong>23.2-4</strong> 按第 657 页所给的形式，Floyd-Warshall 算法对 <em>i</em>, <em>j</em>, <em>k</em> = 1, 2，…，<em>n</em> 都要创建 d<sub>ij</sub><sup>(k)</sup>，因而需要 Θ(<em>n</em><sup>3</sup>) 空间。证明直接去掉所有上标得到的过程 FLOYD-WARSHALL′ 是正确的，从而说明只需 Θ(<em>n</em><sup>2</sup>) 空间。

[答案](clrs-sup-3-s-23-2-4.md#b0) · [手册](clrs-sup-2-s-23-2-4.md#b0)

<a id="b44"></a>

```
FLOYD-WARSHALL′(W, n)
1  D = W
2  for k = 1 to n
3      for i = 1 to n
4          for j = 1 to n
5              d_{ij} = min {d_{ij}, d_{ik} + d_{kj}}
6  return D
```

<a id="b45"></a>

<strong>23.2-5</strong> 考虑将式 (23.8) 中处理相等情形的方式改为如下形式：

[答案](clrs-sup-3-s-23-2-5.md#b0) · [手册](clrs-sup-2-s-23-2-5.md#b0)

<a id="b46"></a>

$$
\pi_{ij}^{(k)}=\begin{cases}\pi_{kj}^{(k-1)}&\text{若 }d_{ij}^{(k-1)}\ge d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ 是中间顶点}),\\\pi_{ij}^{(k-1)}&\text{若 }d_{ij}^{(k-1)}<d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\ (k\text{ 不是中间顶点}).\end{cases}
$$

<a id="b47"></a>

这样定义前驱矩阵 Π 是否正确？

<a id="b48"></a>

<strong>23.2-6</strong> 说明如何利用 Floyd-Warshall 算法的输出来检测是否存在负权环。

[答案](clrs-sup-3-s-23-2-6.md#b0) · [手册](clrs-sup-2-s-23-2-6.md#b0)

<a id="b49"></a>

<strong>23.2-7</strong> 在 Floyd-Warshall 算法中重构最短路径的另一种方法是利用 ϕ<sub>ij</sub><sup>(k)</sup> 的值，其中 <em>i</em>,<em>j</em>,<em>k</em> = 1, 2，…，<em>n</em>。这里，ϕ<sub>ij</sub><sup>(k)</sup> 表示从 <em>i</em> 到 <em>j</em>、所有中间顶点均属于集合 {1, 2, … , <em>k</em>} 的一条最短路径上编号最大的中间顶点。给出 ϕ<sub>ij</sub><sup>(k)</sup> 的递归表示，修改过程 FLOYD-WARSHALL 以计算 ϕ<sub>ij</sub><sup>(k)</sup> 的值，并改写过程 PRINT-ALL-PAIRS-SHORTEST-PATH，使其以矩阵 Φ = (ϕ<sub>ij</sub><sup>(n)</sup>) 为输入。矩阵 Φ 与[第 14.2 节](clrs-14-2.md)矩阵链乘法问题中的表 <em>s</em> 有何相似之处？

<a id="b50"></a>

<strong>23.2-8</strong> 给出一个在 <em>O</em>(<em>VE</em>) 时间内计算有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的传递闭包的算法。假设 |<em>V</em>| = <em>O</em>(<em>E</em>)，且图用邻接表表示。

[答案](clrs-sup-3-s-23-2-8.md#b0) · [手册](clrs-sup-2-s-23-2-8.md#b0)

<a id="b51"></a>

<strong>23.2-9</strong> 假设计算有向无环图的传递闭包需要 <em>f</em>(|<em>V</em>|, |<em>E</em>|) 时间，其中函数 <em>f</em> 关于 |<em>V</em>| 和 |<em>E</em>| 都单调递增。证明此时计算一般有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的传递闭包 <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>) 所需的时间为 <em>f</em>(|<em>V</em>|, |<em>E</em>|) + <em>O</em>(<em>V</em> + <em>E</em><sup>\*</sup>)。

[答案](clrs-sup-3-s-23-2-9.md#b0) · [手册](clrs-sup-2-s-23-2-9.md#b0)
