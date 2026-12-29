# 思考题 14-2 解答

原版第 194–196 页 · [English](../en/clrs-sup-3-s-14-2.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b2)

<a id="b0"></a>

我们采用与[第 14.4 节](clrs-14-4.md)计算最长公共子序列类似的方法，求解最长回文子序列（LPS）问题。

<a id="b1"></a>

### 步骤 1：刻画最长回文子序列的特征

<a id="b2"></a>

LPS 问题具有最优子结构性质，其中每个子问题对应输入序列的一对起止下标。

<a id="b3"></a>

对于序列 X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩，用 X<sub>ij</sub> = ⟨x<sub>i</sub>, x<sub>i +1</sub>, …, x<sub>j</sub>⟩ 表示从 x<sub>i</sub> 开始、到 x<sub>j</sub> 结束的子序列。

<a id="b4"></a>

#### 定理（最长回文子序列的最优子结构）

<a id="b5"></a>

设 X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩ 为输入序列，Z = ⟨z<sub>1</sub>, z<sub>2</sub>, …, z<sub>m</sub>⟩ 为 X 的任意一个 LPS。

<a id="b6"></a>

1\. 若 n = 1，则 m = 1 且 z<sub>1</sub> = x<sub>1</sub>。

<a id="b7"></a>

2\. 若 n = 2 且 x<sub>1</sub> = x<sub>2</sub>，则 m = 2 且 z<sub>1</sub> = z<sub>2</sub> = x<sub>1</sub> = x<sub>2</sub>。

<a id="b8"></a>

3\. 若 n = 2 且 x<sub>1</sub> ≠ x<sub>2</sub>，则 m = 1，且 z<sub>1</sub> 等于 x<sub>1</sub> 或 x<sub>n</sub>。

<a id="b9"></a><a id="b10"></a>

4\. 若 n &gt; 2 且 x<sub>1</sub> = x<sub>n</sub>，则 m &gt; 2、z<sub>1</sub> = z<sub>m</sub> = x<sub>1</sub> = x<sub>n</sub>，且 Z<sub>2, m−1</sub> 是 $X_{2,n-1}$ 的一个 LPS。

<a id="b11"></a>

5\. 若 n &gt; 2、x<sub>1</sub> ≠ x<sub>n</sub> 且 z<sub>1</sub> ≠ x<sub>1</sub>，则 Z<sub>1, m</sub> 是 X<sub>2, n</sub> 的一个 LPS。

<a id="b12"></a>

6\. 若 n &gt; 2、x<sub>1</sub> ≠ x<sub>n</sub> 且 z<sub>m</sub> ≠ x<sub>n</sub>，则 Z<sub>1, m</sub> 是 X<sub>1, n−1</sub> 的一个 LPS。

<a id="b13"></a>

证明　由 LPS 的定义即可直接得出性质 (1)、(2) 和 (3)。

<a id="b14"></a>

(4) 若 n &gt; 2 且 x<sub>1</sub> = x<sub>n</sub>，可以选取 x<sub>1</sub> 和 x<sub>n</sub> 作为 Z 的两端，再从 X 中至少选取一个元素作为 Z 的一部分。由此可得 m &gt; 2。若 z<sub>1</sub> ≠ x<sub>1</sub>，则可以在 Z 的两端分别加上 x<sub>1</sub> = x<sub>n</sub>，得到 X 的一个长度为 m + 2 的回文子序列，这与 Z 是 X 的最长回文子序列的假设矛盾。因此必有 z<sub>1</sub> = x<sub>1</sub>(= x<sub>n</sub> = z<sub>m</sub>)。现在，Z<sub>2, m−1</sub> 是 X<sub>2, n−1</sub> 的一个长度为 (m − 2) 的回文子序列。我们要证明它是一个 LPS。用反证法，假设 X<sub>2, n−1</sub> 有一个长度大于 m − 2 的回文子序列 W。那么在 W 的两端分别加上 x<sub>1</sub> = x<sub>n</sub>，就得到 X 的一个长度大于 m 的回文子序列，矛盾。

<a id="b15"></a>

(5) 若 z<sub>1</sub> ≠ x<sub>1</sub>，则 Z 是 X<sub>2, n</sub> 的回文子序列。如果 X<sub>2, n</sub> 有一个长度大于 m 的回文子序列 W，那么 W 也会是 X 的回文子序列，这与 Z 是 X 的一个 LPS 的假设矛盾。

<a id="b16"></a>

(6) 证明与 (2) 对称。∎

<a id="b17"></a>

定理对最长回文子序列的刻画表明，一个序列的 LPS 包含该序列某个子序列的 LPS。因此，LPS 问题具有最优子结构性质。

<a id="b18"></a>

### 步骤 2 递归求解

<a id="b19"></a>

由定理可知，求 X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩ 的一个 LPS 时，应该考察一个还是两个子问题，取决于 x<sub>1</sub> = x<sub>n</sub> 是否成立。

<a id="b20"></a>

定义 p\[i, j\] 为子序列 X<sub>ij</sub> 的一个 LPS 的长度。若 i = j，则 LPS 的长度为 1。若 j = i + 1，则 LPS 的长度为 1 或 2，取决于 x<sub>i</sub> = x<sub>j</sub> 是否成立。根据 LPS 问题的最优子结构，得到如下递归公式。

<a id="b21"></a>

$$
p[i,j]=\begin{cases} 1&\text{若 }i=j,\\ 2&\text{若 }j=i+1\text{ 且 }x_i=x_j,\\ 1&\text{若 }j=i+1\text{ 且 }x_i\ne x_j,\\ p[i+1,j-1]+2&\text{若 }j>i+1\text{ 且 }x_i=x_j,\\ \max\{p[i,j-1],p[i+1,j]\}&\text{若 }j>i+1\text{ 且 }x_i\ne x_j. \end{cases}
$$

<a id="b22"></a>

### 步骤 3：计算最长回文子序列的长度

<a id="b23"></a>

过程 `LONGEST-PALINDROME` 以序列 X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩ 为输入。它首先处理基本情形，填写表项 p\[i, i\]（其中 1 ≤ i ≤ n）和 p\[i, i + 1\]（其中 1 ≤ i ≤ n − 1），然后开始填写满足 j &gt; i + 1 的表项 p\[i, j\]。过程从第 n − 2 行开始，朝第 1 行的方向逐行填写表 p。（第 n − 1 和第 n 行已在处理基本情形时填好。）每一行内都从左到右填写各表项。过程还维护表 b\[1: n, 1: n\]，以帮助构造一个最优解。直观地说，b\[i, j\] 指向计算 p\[i, j\] 时所选取的最优子问题解对应的表项。过程返回表 b 和表 p。表项 p\[1, n\] 存放 X 的一个 LPS 的长度。显然，`LONGEST-PALINDROME` 的运行时间为 Θ(n<sup>2</sup>)。

<a id="b24"></a>

```
LONGEST-PALINDROME(X, n)
  let p[1 : n, 1 : n] and b[1 : n, 1 : n] be new tables
  for i = 1 to n − 1
    p[i, i] = 1
    j = i + 1
    if x_{i} == x_{j}
      p[i, j] = 2
      b[i, j] = “↙”
    else p[i, j] = 1
      b[i, j] = “↓”
  p[n, n] = 1
  for i = n − 2 downto 1
    for j = i + 2 to n
      if x_{i} == x_{j}
        p[i, j] = p[i + 1, j − 1] + 2
        b[i, j] = “↙”
      elseif p[i + 1, j] ≥ p[i, j − 1]
        p[i, j] = p[i + 1, j]
        b[i, j] = “↓”
      else p[i, j] = p[i, j − 1]
        b[i, j] = “←”
  return p and b
```

<a id="b25"></a>

### 步骤 4：构造一个最长回文子序列

<a id="b26"></a>

利用 `LONGEST-PALINDROME` 返回的表 b，可以快速构造 X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>m</sub>⟩ 的一个 LPS。只需从 b\[1, n\] 出发，沿箭头在表中追踪即可。表项 b\[i, j\] 中的「↙」表示 x<sub>i</sub> = y<sub>j</sub> 分别为 `LONGEST-PALINDROME` 找到的 LPS 的首元素和尾元素。下面的递归过程返回序列 S，它包含 X 的一个 LPS。初始调用为 `GENERATE-LPS`(b, X, 1, n, ⟨⟩)，其中 ⟨⟩ 表示空序列。在该过程中，符号 ‖ 表示将一个符号与一个序列连接起来。

<a id="b27"></a>

```
GENERATE-LPS(b, X, i, j, S)
  if i > j
    return S
  elseif i == j
    return S ‖ x_{i}
  elseif b[i, j] == “↙”
    return x_{i} ‖ GENERATE-LPS(b, X, i + 1, j − 1, S) ‖ x_{i}
  elseif b[i, j] == “↓”
    return GENERATE-LPS(b, X, i + 1, j, S)
  else return GENERATE-LPS(b, X, i, j − 1, S)
```
