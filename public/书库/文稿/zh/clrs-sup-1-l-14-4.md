# 最长公共子序列

原版第 159–163 页 · [English](../en/clrs-sup-1-l-14-4.md) · [目录](../目录.md)

[教材](clrs-14-4.md#b0)

<a id="b0"></a>

> \[教材接下来的一节介绍动态规划的要素。本讲义将这一节放在章末，以便讲解时能再引用两个动态规划的例子。\]

<a id="b1"></a>

问题　给定两个序列 X = ⟨x<sub>1</sub>, …, x<sub>m</sub>⟩ 和 Y = ⟨y<sub>1</sub>, …, y<sub>n</sub>⟩，求它们最长的公共子序列。子序列中的元素不必连续，但必须保持原来的顺序。

<a id="b2"></a>

> \[为了找出最长公共子序列的示例，可以在词典中查找所有以目标单词为子序列的单词。例如，在 UNIX 系统中，要找出所有以 `pine` 为子序列的单词，可以使用命令 `grep ’.*p.*i.*n.*e.*’ dict`，其中 `dict` 是本地词典。然后检查目标单词是否确实是最长公共子序列。可在 `http://www.cs.dartmouth.edu/~thc/code/lcs.c` 找到用于求两个字符串的一个最长公共子序列的可运行 C 代码。代码中的注释指向教材第 2 版，但代码本身是正确的。\]

<a id="b3"></a>

#### 示例

<a id="b4"></a>

> \[例子中用的是不同种类的树木名称。\]

<a id="b5"></a>

![Diagram from Longest common subsequence](../../assets/supfig/c057.svg)

<a id="b6"></a>

穷举算法如下。

<a id="b7"></a>

对 X 的每个子序列，检查它是否也是 Y 的子序列。

<a id="b8"></a>

时间为 Θ(n2<sup>m</sup>)。

<a id="b9"></a>

- 需要检查 X 的 2<sup>m</sup> 个子序列。

<a id="b10"></a>

- 检查每个子序列需要 Θ(n) 时间。扫描 Y 找到第一个字母，从这个位置继续扫描，找到第二个字母，依此类推。

<a id="b11"></a>

### 步骤 1：刻画最长公共子序列的特征

<a id="b12"></a>

记号

<a id="b13"></a>

X<sub>i</sub> = 前缀 ⟨x<sub>1</sub>, …, x<sub>i</sub>⟩

<a id="b14"></a>

Y<sub>i</sub> = 前缀 ⟨y<sub>1</sub>, …, y<sub>i</sub>⟩

<a id="b15"></a>

#### 定理

<a id="b16"></a>

设 Z = ⟨z<sub>1</sub>, …, z<sub>k</sub>⟩ 是 X 和 Y 的任意一个最长公共子序列（LCS）。

<a id="b17"></a>

1\. 若 x<sub>m</sub> = y<sub>n</sub>，则 z<sub>k</sub> = x<sub>m</sub> = y<sub>n</sub>，且 Z<sub>k −1</sub> 是 X<sub>m−1</sub> 和 Y<sub>n−1</sub> 的一个 LCS。

<a id="b18"></a>

2\. 若 x<sub>m</sub> ≠ y<sub>n</sub> 且 z<sub>k</sub> ≠ x<sub>m</sub>，则 Z 是 X<sub>m−1</sub> 和 Y 的一个 LCS。

<a id="b19"></a>

3\. 若 x<sub>m</sub> ≠ y<sub>n</sub> 且 z<sub>k</sub> ≠ y<sub>n</sub>，则 Z 是 X 和 Y<sub>n−1</sub> 的一个 LCS。

<a id="b20"></a>

#### 证明

<a id="b21"></a>

1\. 先证明 z<sub>k</sub> = x<sub>m</sub> = y<sub>n</sub>。假设不成立，则可构造子序列 Z′ = ⟨z<sub>1</sub>, …, z<sub>k</sub>, x<sub>m</sub>⟩。它是 X 和 Y 的公共子序列，长度为 k + 1 ⇒ Z′ 是一个更长的公共子序列，长度超过 Z ⇒ 这与 Z 是 LCS 矛盾。

<a id="b22"></a>

现在证明 Z<sub>k −1</sub> 是 X<sub>m−1</sub> 和 Y<sub>n−1</sub> 的一个 LCS。显然，它是公共子序列。假设 X<sub>m−1</sub> 和 Y<sub>n−1</sub> 有一个公共子序列 W，它长于 Z<sub>k −1</sub> ⇒ 长度满足 W ≥ k。在 W 末尾附加 x<sub>m</sub>，得到子序列 W′。这样，W′ 就是 X 和 Y 的公共子序列，长度 ≥ k + 1 ⇒ 这与 Z 是 LCS 矛盾。

<a id="b23"></a>

2\. 若 z<sub>k</sub> ≠ x<sub>m</sub>，则 Z 是 X<sub>m−1</sub> 和 Y 的公共子序列。假设 X<sub>m−1</sub> 和 Y 有一个公共子序列 W，其长度 &gt; k。那么 W 也是以下两个序列的公共子序列，即 X 和 Y ⇒ 这与 Z 是 LCS 矛盾。

<a id="b24"></a>

3\. 与第 2 种情况对称。（定理证毕）∎

<a id="b25"></a>

因此，两个序列的一个 LCS 必有一个前缀，是这两个序列各自某个前缀的 LCS。

<a id="b26"></a>

### 步骤 2：递归定义最优解

<a id="b27"></a>

定义 c\[i, j\] = X<sub>i</sub> 和 Y<sub>j</sub> 的 LCS 的长度。要求的是 c\[m, n\]。

<a id="b28"></a>

$$
c[i,j]=\begin{cases}0&\text{若 }i=0\text{ 或 }j=0,\\c[i-1,j-1]+1&\text{若 }i,j>0\text{ 且 }x_i=y_j,\\\max(c[i-1,j],c[i,j-1])&\text{若 }i,j>0\text{ 且 }x_i\ne y_j.\end{cases}
$$

<a id="b29"></a>

同样，可以根据这个表述编写递归算法。

<a id="b30"></a>

试取 X = ⟨a, t, o, m⟩ 和 Y = ⟨a, n, t⟩。结点中的数字是每次递归调用时 i, j 的值。虚线表示已计算过的子问题。

<a id="b31"></a>

![Diagram from Longest common subsequence](../../assets/supfig/c058.svg)

<a id="b32"></a>

- 许多子问题反复出现。

<a id="b33"></a>

- 把结果存入表中，避免重复计算。

<a id="b34"></a>

### 步骤 3：计算最长公共子序列的长度

<a id="b35"></a>

```
LCS-LENGTH(X, Y, m, n)
  let b[1 : m, 1 : n] and c[0 : m, 0 : n] be new tables
  for i = 1 to m
    c[i, 0] = 0
  for j = 0 to n
    c[0, j] = 0
  for i = 1 to m  // 按行优先顺序计算各表项
    for j = 1 to n
      if x_{i} == y_{j}
        c[i, j] = c[i − 1, j − 1] + 1
        b[i, j] = “↖”
      else if c[i − 1, j] ≥ c[i, j − 1]
          c[i, j] = c[i − 1, j]
          b[i, j] = “↑”
        else c[i, j] = c[i, j − 1]
          b[i, j] = “←”
  return c and b
```

<a id="b36"></a>

```
PRINT-LCS(b, X, i, j)
  if i == 0 or j = 0
    return  // 最长公共子序列的长度为 0
  if b[i, j] == “↖”
    PRINT-LCS(b, X, i − 1, j − 1)
    print x_{i}  // 与 y_{j} 相同
  elseif b[i, j] == “↑”
    PRINT-LCS(b, X, i − 1, j)
  else PRINT-LCS(b, X, i, j − 1)
```

<a id="b37"></a>

- 初始调用为 `PRINT-LCS`(b, X, m, n)。

<a id="b38"></a>

- b\[i, j\] 指向一个表项，求解 X<sub>i</sub> 和 Y<sub>j</sub> 的 LCS 时用到了该表项对应的子问题。

<a id="b39"></a>

- 当 b\[i, j\] = ↖ 时，LCS 延长一个字符。所以，最长公共子序列 = 标有 ↖ 的表项所对应的字符序列。

<a id="b40"></a>

#### 演示

<a id="b41"></a>

`spanking` 和 `amputation` 有什么共同之处？\[只展示 c\[i, j\]。\]

<a id="b42"></a>

<table><caption>从右下角沿箭头回溯。圈出的数值对应匹配的字母。</caption><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">a</th><th style="text-align:center">m</th><th style="text-align:center">p</th><th style="text-align:center">u</th><th style="text-align:center">t</th><th style="text-align:center">a</th><th style="text-align:center">t</th><th style="text-align:center">i</th><th style="text-align:center">o</th><th style="text-align:center">n</th></tr></thead><tbody><tr><th style="text-align:center"> </th><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td></tr><tr><th style="text-align:center">s</th><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td></tr><tr><th style="text-align:center">p</th><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖①</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←1</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td></tr><tr><th style="text-align:center">a</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖②</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">2</td></tr><tr><th style="text-align:center">n</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">k</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">i</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖③</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←3</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">n</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td><td style="text-align:center">3</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖④</td></tr><tr><th style="text-align:center">g</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td><td style="text-align:center">3</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑4</td></tr><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">p</th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">a</th><th style="text-align:center"></th><th style="text-align:center">i</th><th style="text-align:center"></th><th style="text-align:center">n</th></tr></tbody></table>

<a id="b43"></a>

答案是 `pain`。

<a id="b44"></a>

#### 时间

<a id="b45"></a>

$$
\Theta (mn)
$$

<a id="b46"></a>

### 改进代码

<a id="b47"></a>

其实无须使用表 b。c\[i, j\] 只取决于 c\[i − 1, j − 1\]、c\[i − 1, j\] 和 c\[i, j − 1\]。给定 c\[i, j\]，可以在常数时间内确定计算 c\[i, j\] 时使用了这三个值中的哪一个。［[练习 14.4-2](clrs-14-4.md#b38)。］

<a id="b48"></a>

或者，如果只需要最长公共子序列（LCS）的长度，无须构造 LCS 本身，那么只需存储表 c 中的一行，外加常数个表项。［[练习 14.4-4](clrs-14-4.md#b40)。］
