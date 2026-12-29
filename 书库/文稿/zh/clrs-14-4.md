# 14.4 最长公共子序列

原版第 521–529 页 · [English](../en/clrs-14-4.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-14-4.md#b0) · [手册](clrs-sup-2-l-14-4.md#b0)

参校 · 中文第 3 版 · 15.4 最长公共子序列 · 第 236 页

<a id="b0"></a>

在生物学应用中，经常需要比较两种（或多种）不同生物的 DNA。一条 DNA 链由一串称为碱基的分子组成，碱基可能是腺嘌呤、胞嘧啶、鸟嘌呤或胸腺嘧啶。用每种碱基英文名称的首字母来表示该碱基，就能将一条 DNA 链表示为四元素集合 {`A`，`C`，`G`，`T`} 上的一个串。（串的定义见[第 C.1 节](clrs-c-1.md)。）例如，一种生物的 DNA 可能为 <em>S</em><sub>1</sub> = `ACCGGTCGAGTGCGCGGAAGCCGGCCGAA`，另一种生物的 DNA 可能为 <em>S</em><sub>2</sub> = `GTCGTTCGGAATGCCGTTGCTCTGTAAA`。比较两条 DNA 链的原因之一，是想确定它们有多“相似”，以此衡量两种生物的亲缘关系有多近。相似性可以有许多不同的定义，实际中也确实如此。例如，若两条 DNA 链中的一条是另一条的子串，就可以说它们相似。（[第 32 章](clrs-32.md)将探讨求解这个问题的算法。）在上面的例子中，<em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 互不为对方的子串。另一种定义是，若把一条链变成另一条链所需的改动次数很少，就说两条链相似。（[思考题 14-5](clrs-14-problems.md#b14) 将研究这一概念。）还有一种衡量链 <em>S</em><sub>1</sub> 与 <em>S</em><sub>2</sub> 相似性的方法，即寻找第三条链 <em>S</em><sub>3</sub>，使 <em>S</em><sub>3</sub> 中的碱基在 <em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 中都出现。 这些碱基必须以相同的次序出现，但不一定要连续出现。我们能找到的链 <em>S</em><sub>3</sub> 越长，<em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 就越相似。在这个例子中，最长的链 <em>S</em><sub>3</sub> 为 `GTCGTCGGAAGCCGGCCGAA`。

<a id="b1"></a>

把最后一种相似性的概念形式化，就得到最长公共子序列问题。给定一个序列，从中去掉 0 个或多个元素，就得到它的一个子序列。形式上，给定序列 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉，如果存在 <em>X</em> 的一个严格递增的下标序列 〈<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>, …, <em>i</em><sub><em>k</em></sub>〉，使得对所有 <em>j</em> = 1, 2，…，<em>k</em> 都有 x<sub>i<sub>j</sub></sub> = z<sub>j</sub>，就称另一个序列 <em>Z</em> = 〈<em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, …, <em>z</em><sub><em>k</em></sub>〉 是 <em>X</em> 的子序列。例如，<em>Z</em> = 〈<em>B</em>, <em>C</em>, <em>D</em>, <em>B</em>〉 是 <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 的子序列，相应的下标序列为 〈2, 3, 5, 7〉。

<a id="b2"></a>

给定两个序列 <em>X</em> 和 <em>Y</em>，若序列 <em>Z</em> 既是 <em>X</em> 的子序列又是 <em>Y</em> 的子序列，就称 <em>Z</em> 是 <em>X</em> 和 <em>Y</em> 的公共子序列。例如，若 <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 且 <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉，则序列 〈<em>B</em>, <em>C</em>, <em>A</em>〉 是 <em>X</em> 和 <em>Y</em> 的公共子序列。不过，序列 〈<em>B</em>, <em>C</em>, <em>A</em>〉 并非 <em>X</em> 和 <em>Y</em> 的最长公共子序列（LCS），因为它的长度为 3，而同为 <em>X</em> 和 <em>Y</em> 的公共子序列的 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉 长度为 4。序列 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉 是 <em>X</em> 和 <em>Y</em> 的一个 LCS，序列 〈<em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 也是，因为 <em>X</em> 和 <em>Y</em> 没有长度大于或等于 5 的公共子序列。

<a id="b3"></a>

在最长公共子序列问题中，输入为两个序列 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 和 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉，目标是找出 <em>X</em> 和 <em>Y</em> 的一个长度最大的公共子序列。本节将介绍如何用动态规划高效地求解 LCS 问题。

<a id="b4"></a>

### 步骤 1 刻画最长公共子序列

<a id="b5"></a>

可以用蛮力法求解 LCS 问题。枚举 <em>X</em> 的所有子序列，逐一检查它们是否也是 <em>Y</em> 的子序列，并记录找到的最长公共子序列。<em>X</em> 的每个子序列都对应于 <em>X</em> 的下标集合 {1, 2, …, <em>m</em>} 的一个子集。由于 <em>X</em> 有 2<sup><em>m</em></sup> 个子序列，这种方法需要指数时间，对长序列并不实用。

<a id="b6"></a>

不过，正如下面的定理所示，LCS 问题具有最优子结构性质。我们将看到，这个问题自然地分解出的各类子问题对应于两个输入序列的“前缀”对。确切地说，给定序列 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉，对 <em>i</em> = 0, 1，…，<em>m</em>，定义 <em>X</em> 的第 <em>i</em> 个前缀为 <em>X</em><sub><em>i</em></sub> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>i</em></sub>〉。例如，若 <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉，则 <em>X</em><sub>4</sub> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>〉，而 <em>X</em><sub>0</sub> 为空序列。

<a id="b7"></a>

> 定理 14.1（LCS 的最优子结构）

<a id="b8"></a>

设 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 和 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 是两个序列，<em>Z</em> = 〈<em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, …, <em>z</em><sub><em>k</em></sub>〉 是 <em>X</em> 和 <em>Y</em> 的任一 LCS。

<a id="b9"></a>

1\. 若 <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，则 <em>z</em><sub><em>k</em></sub> = <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，且 <em>Z</em><sub><em>k</em>−1</sub> 是 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS。

<a id="b10"></a>

2\. 若 <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub> 且 <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>，则 <em>Z</em> 是 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em> 的一个 LCS。

<a id="b11"></a>

3\. 若 <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub> 且 <em>z</em><sub><em>k</em></sub> ≠ <em>y</em><sub><em>n</em></sub>，则 <em>Z</em> 是 <em>X</em> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS。

<a id="b12"></a>

证明　(1) 若 <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>，就可以在 <em>Z</em> 的末尾追加 <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，得到 <em>X</em> 和 <em>Y</em> 的一个长度为 <em>k</em> + 1 的公共子序列，这与 <em>Z</em> 是 <em>X</em> 和 <em>Y</em> 的一个最长公共子序列的假设矛盾。因此，必有 <em>z</em><sub><em>k</em></sub> = <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>。此时，前缀 <em>Z</em><sub><em>k</em>−1</sub> 是 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个长度为 (<em>k</em> − 1) 的公共子序列。我们要证明它是一个 LCS。用反证法，假设 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em><sub><em>n</em>−1</sub> 存在长度大于 <em>k</em> − 1 的公共子序列 <em>W</em>。那么在 <em>W</em> 末尾追加 <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，就得到 <em>X</em> 和 <em>Y</em> 的一个长度大于 <em>k</em> 的公共子序列，矛盾。

<a id="b13"></a>

(2) 若 <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>，则 <em>Z</em> 是 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em> 的一个公共子序列。假如 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em> 存在长度大于 <em>k</em> 的公共子序列 <em>W</em>，那么 <em>W</em> 也会是 <em>X</em><sub><em>m</em></sub> 和 <em>Y</em> 的公共子序列，这就与 <em>Z</em> 是 <em>X</em> 和 <em>Y</em> 的一个 LCS 的假设矛盾。

<a id="b14"></a>

(3) 证明与 (2) 的证明对称。▪

<a id="b15"></a>

[定理 14.1](clrs-14-4.md#b7) 对最长公共子序列的刻画表明，两个序列的一个 LCS 包含这两个序列的某对前缀的一个 LCS。因此，LCS 问题具有最优子结构性质。我们马上会看到，递归求解时还具有子问题重叠的性质。

<a id="b16"></a>

### 步骤 2 递归求解

<a id="b17"></a>

由[定理 14.1](clrs-14-4.md#b7) 可知，求 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 和 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 的一个 LCS 时，需要考察一个或两个子问题。若 <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，则需要找出 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS。在这个 LCS 的末尾追加 <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>，就得到 <em>X</em> 和 <em>Y</em> 的一个 LCS。若 <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub>，则要解两个子问题，即分别求 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em> 的一个 LCS 以及 <em>X</em> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS。这两个 LCS 中较长的一个就是 <em>X</em> 和 <em>Y</em> 的一个 LCS。由于这些情况穷尽了所有可能性，必有一个子问题的最优解包含在 <em>X</em> 和 <em>Y</em> 的某个 LCS 中。

<a id="b18"></a>

LCS 问题具有子问题重叠的性质，原因如下。为了求 <em>X</em> 和 <em>Y</em> 的一个 LCS，可能需要分别求 <em>X</em> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS 以及 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em> 的一个 LCS。但这两个子问题又都有一个相同的下一级子问题，即求 <em>X</em><sub><em>m</em>−1</sub> 和 <em>Y</em><sub><em>n</em>−1</sub> 的一个 LCS。许多其他子问题也有共同的下一级子问题。

<a id="b19"></a>

与矩阵链乘法问题一样，递归求解 LCS 问题需要建立最优解的值所满足的递归式。定义 <em>c</em>\[<em>i</em>, <em>j</em>\] 为序列 <em>X</em><sub><em>i</em></sub> 和 <em>Y</em><sub><em>j</em></sub> 的一个 LCS 的长度。若 <em>i</em> = 0 或 <em>j</em> = 0，则至少有一个序列的长度为 0，因而 LCS 的长度也为 0。由 LCS 问题的最优子结构可得递归公式

<a id="b20"></a>

$$
c[i,j]=\begin{cases}0&\text{若 }i=0\text{ 或 }j=0\,,\\c[i-1,j-1]+1&\text{若 }i,j>0\text{ 且 }x_i=y_j\,,\\\max\{c[i,j-1],c[i-1,j]\}&\text{若 }i,j>0\text{ 且 }x_i\ne y_j\,.\end{cases}\tag{14.9}
$$

<a id="b21"></a>

在这一递归表述中，问题中的一个条件限制了需要考虑的子问题。当 <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> 时，可以且应当考虑求 <em>X</em><sub><em>i</em>−1</sub> 和 <em>Y</em><sub><em>j</em>−1</sub> 的一个 LCS 这一子问题。否则，就要改为考虑两个子问题，即求 <em>X</em><sub><em>i</em></sub> 和 <em>Y</em><sub><em>j</em>−1</sub> 的一个 LCS，以及求 <em>X</em><sub><em>i</em>−1</sub> 和 <em>Y</em><sub><em>j</em></sub> 的一个 LCS。此前我们考察过的钢条切割和矩阵链乘法的动态规划算法都没有根据问题中的条件排除任何子问题。求 LCS 并非唯一根据问题中的条件排除子问题的动态规划算法。例如，编辑距离问题（见[思考题 14-5](clrs-14-problems.md#b14)）也具有这一特点。

<a id="b22"></a>

### 步骤 3 计算最长公共子序列的长度

<a id="b23"></a>

根据式 (14.9)，可以写出一个指数时间的递归算法来计算两个序列的 LCS 长度。由于 LCS 问题只有 Θ(<em>mn</em>) 个不同的子问题（对满足 0 ≤ <em>i</em> ≤ <em>m</em> 和 0 ≤ <em>j</em> ≤ <em>n</em> 的下标计算 <em>c</em>\[<em>i</em>, <em>j</em>\]），因此可以用动态规划自底向上地求出各子问题的解。

<a id="b24"></a>

[LCS-LENGTH](clrs-14-4.md#b25) 过程以两个序列 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 和 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 及其长度为输入。它把 <em>c</em>\[<em>i</em>, <em>j</em>\] 的值存入表 <em>c</em>\[0 : <em>m</em>, 0 : <em>n</em>\]，并按行主序计算各个表项。也就是说，该过程从左到右填好 <em>c</em> 的第一行，再填第二行，依此类推。该过程还维护一张表 <em>b</em>\[1 : <em>m</em>, 1 : <em>n</em>\]，以帮助构造最优解。直观地说，<em>b</em>\[<em>i</em>, <em>j</em>\] 指向的表项对应于计算 <em>c</em>\[<em>i</em>, <em>j</em>\] 时所选择的子问题最优解。该过程返回表 <em>b</em> 和 <em>c</em>，其中 <em>c</em>\[<em>m</em>, <em>n</em>\] 存放 <em>X</em> 和 <em>Y</em> 的 LCS 长度。[图 14.8](clrs-14-4.md#b29) 给出了 LCS-LENGTH 处理序列 <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 和 <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉 时生成的两张表。由于计算每个表项需要 Θ(1) 时间，该过程的运行时间为 Θ(<em>mn</em>)。

<a id="b25"></a>

```
LCS-LENGTH(X, Y, m, n)
 1  let b[1 : m, 1 : n] and c[0 : m, 0 : n] be new tables
 2  for i = 1 to m
 3      c[i, 0] = 0
 4  for j = 0 to n
 5      c[0, j] = 0
 6  for i = 1 to m   // 按行优先顺序计算各表项
 7      for j = 1 to n
 8          if x_{i} == y_{j}
 9              c[i, j] = c[i − 1, j − 1] + 1
10              b[i, j] = “↖”
11          elseif c[i − 1, j] ≥ c[i, j − 1]
12              c[i, j] = c[i − 1, j]
13              b[i, j] = “↑”
14          else c[i, j] = c[i, j − 1]
15              b[i, j] = “←”
16  return c and b
```

<a id="b26"></a>

```
PRINT-LCS(b, X, i, j)
1  if i == 0 or j == 0
2      return   // 最长公共子序列的长度为 0
3  if b[i, j] == “↖”
4      PRINT-LCS(b, X, i − 1, j − 1)
5      print x_{i}   // 与 y_{j} 相同
6  elseif b[i, j] == “↑”
7      PRINT-LCS(b, X, i − 1, j)
8  else PRINT-LCS(b, X, i, j − 1)
```

<a id="b27"></a>

### 步骤 4 构造最长公共子序列

<a id="b28"></a>

利用 LCS-LENGTH 返回的表 <em>b</em>，可以迅速构造出 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 和 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 的一个 LCS。从 <em>b</em>\[<em>m</em>, <em>n</em>\] 开始，沿着箭头在表中回溯。每当在表项 <em>b</em>\[<em>i</em>, <em>j</em>\] 中遇到“↖”时，就表明 <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> 是 LCS-LENGTH 找到的 LCS 中的一个元素。用这种方法得到的各元素次序与它们在该 LCS 中的次序相反。递归过程 PRINT-LCS 按正确的正向次序打印出 <em>X</em> 和 <em>Y</em> 的一个 LCS。

<a id="b29"></a>

<table><thead><tr><td></td><th scope="col"><i>j</i></th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr><tr><th scope="col"><i>i</i></th><td></td><th scope="col"><i>y</i><sub>j</sub></th><th scope="col"><span><i>B</i></span></th><th scope="col"><i>D</i></th><th scope="col"><span><i>C</i></span></th><th scope="col"><i>A</i></th><th scope="col"><span><i>B</i></span></th><th scope="col"><span><i>A</i></span></th></tr></thead><tbody><tr><th scope="row">0</th><th scope="row"><i>x</i><sub>i</sub></th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th scope="row">1</th><th scope="row"><i>A</i></th><td>0</td><td><span>↑</span>0</td><td><span>↑</span>0</td><td><span>↑</span>0</td><td><span>↖</span>1</td><td><span>←</span>1</td><td><span>↖</span>1</td></tr><tr><th scope="row">2</th><th scope="row"><span><i>B</i></span></th><td>0</td><td><span>↖</span>1</td><td><span>←</span>1</td><td><span>←</span>1</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>←</span>2</td></tr><tr><th scope="row">3</th><th scope="row"><span><i>C</i></span></th><td>0</td><td><span>↑</span>1</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>←</span>2</td><td><span>↑</span>2</td><td><span>↑</span>2</td></tr><tr><th scope="row">4</th><th scope="row"><span><i>B</i></span></th><td>0</td><td><span>↖</span>1</td><td><span>↑</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↖</span>3</td><td><span>←</span>3</td></tr><tr><th scope="row">5</th><th scope="row"><i>D</i></th><td>0</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↑</span>3</td><td><span>↑</span>3</td></tr><tr><th scope="row">6</th><th scope="row"><span><i>A</i></span></th><td>0</td><td><span>↑</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↖</span>3</td><td><span>↑</span>3</td><td><span>↖</span>4</td></tr><tr><th scope="row">7</th><th scope="row"><i>B</i></th><td>0</td><td><span>↖</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↑</span>3</td><td><span>↖</span>4</td><td><span>↑</span>4</td></tr></tbody></table>

<a id="b30"></a>

<strong>[图 14.8](clrs-14-4.md#b29)</strong> LCS-LENGTH 对序列 <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 和 <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉 计算出的表 <em>c</em> 和 <em>b</em>。第 <em>i</em> 行第 <em>j</em> 列的方格中含有 <em>c</em>\[<em>i</em>, <em>j</em>\] 的值和表示 <em>b</em>\[<em>i</em>, <em>j</em>\] 的值的相应箭头。表的右下角 <em>c</em>\[7, 6\] 中的值 4 是 <em>X</em> 和 <em>Y</em> 的一个 LCS 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉 的长度。对于 <em>i</em>, <em>j</em> &gt; 0，表项 <em>c</em>\[<em>i</em>, <em>j</em>\] 只取决于 <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> 是否成立以及表项 <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\] 和 <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\] 的值，这几个表项都在 <em>c</em>\[<em>i</em>, <em>j</em>\] 之前计算出来。要重构一个 LCS 的各个元素，从右下角开始沿 <em>b</em>\[<em>i</em>, <em>j</em>\] 中的箭头回溯即可，如蓝色阴影所示的路径。蓝色路径上的每个“↖”都对应一个突出显示的表项，对于这样的表项，<em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> 是该 LCS 的一个元素。

<a id="b31"></a>

初始调用为 PRINT-LCS(<em>b</em>, <em>X</em>, <em>m</em>, <em>n</em>)。对于[图 14.8](clrs-14-4.md#b29) 中的表 <em>b</em>，该过程打印出 BCBA。由于每次递归调用都将 <em>i</em> 和 <em>j</em> 中的至少一个减 1，该过程的运行时间为 <em>O</em>(<em>m</em> + <em>n</em>)。

<a id="b32"></a>

### 改进代码

<a id="b33"></a>

设计出一个算法后，你常会发现还可以减少它所用的时间或空间。有些修改能简化代码、改善常数因子，但无法改善渐近性能。另一些修改则能在渐近意义下大幅节省时间和空间。

<a id="b34"></a>

例如，在求最长公共子序列的算法中，可以完全省去表 <em>b</em>。每个表项 <em>c</em>\[<em>i</em>, <em>j</em>\] 只依赖于表 <em>c</em> 中的另外三个表项，即 <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\], <em>c</em>\[<em>i</em> − 1, <em>j</em>\] 和 <em>c</em>\[<em>i</em>, <em>j</em> − 1\]。给定 <em>c</em>\[<em>i</em>, <em>j</em>\] 的值，无须查看表 <em>b</em>，就可以在 <em>O</em>(1) 时间内确定这三个值中哪一个用于计算 <em>c</em>\[<em>i</em>, <em>j</em>\]。因此，可以用类似于 PRINT-LCS 的过程在 <em>O</em>(<em>m</em>+<em>n</em>) 时间内重构一个最长公共子序列。（[练习 14.4-2](clrs-14-4.md#b38) 要求你给出伪代码。）尽管这个方法节省了 Θ(<em>mn</em>) 空间，但由于表 <em>c</em> 无论如何都要占用 Θ(<em>mn</em>) 空间，计算最长公共子序列所需的辅助空间在渐近意义下并没有减少。

<a id="b35"></a>

不过，你可以降低 LCS-LENGTH 的渐近空间需求，因为它一次只需要表 <em>c</em> 中的两行，即当前正在计算的行和前一行。（事实上，正如[练习 14.4-4](clrs-14-4.md#b40) 要求你证明的那样，计算最长公共子序列的长度只需比表 <em>c</em> 的一行稍多一点的空间。）这种改进适用于只需要最长公共子序列长度的情况。如果需要重构最长公共子序列中的各个元素，缩小后的表就没有保留足够的信息来在 <em>O</em>(<em>m</em> + <em>n</em>) 时间内回溯算法的执行步骤。

<a id="b36"></a>

### 练习

<a id="b37"></a>

<strong>14.4-1</strong> 求 〈1, 0, 0, 1, 0, 1, 0, 1〉 和 〈0, 1, 0, 1, 1, 0, 1, 1, 0〉 的一个最长公共子序列。

[答案](clrs-sup-3-s-14-4-1.md#b0) · [手册](clrs-sup-2-s-14-4-1.md#b0)

<a id="b38"></a>

<strong>14.4-2</strong> 给出伪代码，在不使用表 <em>b</em> 的情况下，根据已填好的表 <em>c</em> 和原序列 <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 与 <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉，在 <em>O</em>(<em>m</em> + <em>n</em>) 时间内重构一个最长公共子序列。

[答案](clrs-sup-3-s-14-4-2.md#b0) · [手册](clrs-sup-2-s-14-4-2.md#b0)

<a id="b39"></a>

<strong>14.4-3</strong> 给出 LCS-LENGTH 的一个记忆化版本，使其运行时间为 <em>O</em>(<em>mn</em>)。

[答案](clrs-sup-3-s-14-4-3.md#b0) · [手册](clrs-sup-2-s-14-4-3.md#b0)

<a id="b40"></a>

<strong>14.4-4</strong> 说明如何只用表 <em>c</em> 中的 2 · min {<em>m</em>, <em>n</em>} 个表项和 <em>O</em>(1) 的额外空间来计算最长公共子序列的长度。再说明如何只用 min {<em>m</em>, <em>n</em>} 个表项和 <em>O</em>(1) 的额外空间完成同样的任务。

[答案](clrs-sup-3-s-14-4-4.md#b0) · [手册](clrs-sup-2-s-14-4-4.md#b0)

<a id="b41"></a>

<strong>14.4-5</strong> 给出一个运行时间为 <em>O</em>(<em>n</em><sup>2</sup>) 的算法，求由 <em>n</em> 个数组成的序列的最长单调递增子序列。

[答案](clrs-sup-3-s-14-4-5.md#b0) · [手册](clrs-sup-2-s-14-4-5.md#b0)

<a id="b42"></a>

★ 14.4-6 给出一个运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>) 的算法，求由 <em>n</em> 个数组成的序列的最长单调递增子序列。（提示：长度为 <em>i</em> 的候选子序列的末尾元素至少与长度为 <em>i</em> −1 的候选子序列的末尾元素一样大。通过在输入序列中建立链接来维护各候选子序列。）
