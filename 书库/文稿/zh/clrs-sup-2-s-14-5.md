# 思考题 14-5 解答

原版第 367–370 页 · [English](../en/clrs-sup-2-s-14-5.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b14)

<a id="b0"></a>

a. 这个问题与最长公共子序列问题有些相似。事实上，为方便起见，我们像求解 LCS 问题时那样定义记号 X<sub>i</sub> 和 Y<sub>j</sub>，即 X<sub>i</sub> = x\[1: i\] 和 Y<sub>j</sub> = y\[1: j\]。

<a id="b1"></a>

我们的子问题是，对于 0 ≤ i ≤ m 和 0 ≤ j ≤ n，确定将 X<sub>i</sub> 转换为 Y<sub>j</sub> 的最优操作序列。我们称之为“X<sub>i</sub> → Y<sub>j</sub> 问题”。原问题就是 X<sub>m</sub> → Y<sub>n</sub> 问题。

<a id="b2"></a>

暂且假设我们知道将 X<sub>i</sub> 转换为 Y<sub>j</sub> 所用的最后一个操作。共有六种可能。用 c\[i, j\] 表示 X<sub>i</sub> → Y<sub>j</sub> 问题的最优解的代价。

<a id="b3"></a>

- 若最后一个操作是复制，则必有 x\[i\] = y\[j\]。剩下的子问题是将 X<sub>i −1</sub> 转换为 Y<sub>j −1</sub>。X<sub>i</sub> → Y<sub>j</sub> 问题的最优解必然包含 X<sub>i −1</sub> → Y<sub>j −1</sub> 问题的最优解。这里可以用剪切粘贴法论证。因此，假设最后一个操作是复制，就有 c\[i, j\] = c\[i − 1, j − 1\] + Q<sub>C</sub>。

<a id="b4"></a>

- 若最后一个操作是替换，则必有 x\[i\] ≠ y\[j\]。（这里假设不能用一个字符替换它自身。若允许用字符替换自身，只需做简单修改。）关于最优子结构的论证与复制时相同。假设最后一个操作是替换，就有 c\[i, j\] = c\[i − 1, j − 1\] + Q<sub>R</sub>。

<a id="b5"></a>

- 若最后一个操作是交换相邻字符，则必有 x\[i\] = y\[j − 1\] 且 x\[i − 1\] = y\[j\]，这里还隐含假设 i, j ≥ 2。此时子问题为 X<sub>i −2</sub> → Y<sub>j −2</sub>。假设最后一个操作是交换相邻字符，就有 c\[i, j\] = c\[i − 2, j − 2\] + Q<sub>T</sub>。

<a id="b6"></a>

- 若最后一个操作是删除，则对 x 和 y 均无限制。由于删除可以看作从 X<sub>i</sub> 中去掉一个字符而保持 Y<sub>j</sub> 不变，子问题为 X<sub>i −1</sub> → Y<sub>j</sub>。假设最后一个操作是删除，就有

<a id="b7"></a>

$$
c[i,\allowbreak  j] = c[i - 1,\allowbreak  j] + Q_{D} .
$$

<a id="b8"></a>

- 若最后一个操作是插入，则对 x 和 y 均无限制。子问题为 X<sub>i</sub> → Y<sub>j −1</sub>。假设最后一个操作是插入，就有

<a id="b9"></a>

$$
c[i,\allowbreak  j] = c[i,\allowbreak  j - 1] + Q_{I} .
$$

<a id="b10"></a>

- 若最后一个操作是终止，则必须已经完成从 X<sub>m</sub> 到 Y<sub>n</sub> 的转换，因此当前问题必定是 X<sub>m</sub> → Y<sub>n</sub> 问题。换言之，必有 i = m 且 j = n。若将终止看作一次删除多个字符，那么任何满足 0 ≤ i &lt; m 的 X<sub>i</sub> → Y<sub>n</sub> 都可能是子问题。我们从中选取最优者，因此，假设最后一个操作是终止，就有

<a id="b11"></a>

$$
c[m,\allowbreak  n] = \min  \{ c[i,\allowbreak  n]: 0 \le  i < m\}  + Q_{K}.
$$

<a id="b12"></a>

我们尚未处理 i = 0 或 j = 0 的基本情况。这些情况很简单。X<sub>0</sub> 和 Y<sub>0</sub> 都是空串。通过连续 j 次插入可以把空串转换为 Y<sub>j</sub>，因此 c\[0, j\] = j ⋅ Q<sub>I</sub>。类似地，通过连续 i 次删除可以把 X<sub>i</sub> 转换为 Y<sub>0</sub>，因此 c\[i, 0\] = i ⋅ Q<sub>D</sub>。当 i = j = 0 时，两式都给出 c\[0, 0\] = 0，这是合理的，因为将空串转换为空串无须任何代价。

<a id="b13"></a>

对于 i, j &gt; 0，在各个公式适用的情形下应用上述公式，即得 c\[i, j\] 的递归表达式：

<a id="b14"></a>

$$
c[i,j]=\min\left\{\begin{array}{l} \begin{array}{ll} c[i-1,j-1]+Q_C&\text{若 }x[i]=y[j],\\ c[i-1,j-1]+Q_R&\text{若 }x[i]\ne y[j],\\ c[i-2,j-2]+Q_T&\text{若 }i,j\ge2,\ x[i]=y[j-1],\\ &\text{且 }x[i-1]=y[j],\\ c[i-1,j]+Q_D&\text{始终适用},\\ c[i,j-1]+Q_I&\text{始终适用}, \end{array}\\ \min\{c[i,n]:0\le i<m\}+Q_K\quad\text{若 }i=m\text{ 且 }j=n. \end{array}\right.
$$

<a id="b15"></a>

与求 LCS 时一样，伪代码按行优先顺序填表，即自上而下逐行填写，每行从左到右填写。采用列优先顺序（从左到右逐列填写，每列自上而下填写）也可以。在填写表 c\[i, j\] 的同时，代码还填写表 op\[i, j\]，记录所用的操作。

<a id="b16"></a>

```
EDIT-DISTANCE(x, y, m, n)
  let c[0 : m, 0 : n] and op[0 : m, 0 : n] be new tables
  for i = 0 to m
    c[i, 0] = i ⋅ Q_{D}
    op[i, 0] = DELETE
  for j = 1 to n
    c[0, j] = j ⋅ Q_{I}
    op[0, j] = INSERT
  for i = 1 to m
    for j = 1 to n
      c[i, j] = ∞
      if x[i] == y[j]
        c[i, j] = c[i − 1, j − 1] + Q_{C}
        op[i, j] = COPY
      else c[i, j] = c[i − 1, j − 1] + Q_{R}
        op[i, j] = REPLACE (by y[j])
      if i ≥ 2 and j ≥ 2 and x[i] == y[j − 1] and
        x[i − 1] == y[j] and
        c[i − 2, j − 2] + Q_{T} < c[i, j]
        c[i, j] = c[i − 2, j − 2] + Q_{T}
        op[i, j] = TWIDDLE
      if c[i − 1, j] + Q_{D} < c[i, j]
        c[i, j] = c[i − 1, j] + Q_{D}
        op[i, j] = DELETE
      if c[i, j − 1] + Q_{I} < c[i, j]
        c[i, j] = c[i, j − 1] + Q_{I}
        op[i, j] = INSERT (y[j])
  for i = 0 to m − 1
    if c[i, n] + Q_{K} < c[m, n]
      c[m, n] = c[i, n] + Q_{K}
      op[m, n] = KILL i
  return c and op
```

<a id="b17"></a>

时间和空间复杂度均为 Θ(mn)。如果在 op\[m, n\] 中存储 `KILL` 操作，还要记下在哪个下标 i 之后执行了终止操作，以便重构最优操作序列。（对于替换或插入操作，无须在表 op 中存储 y\[i\]。）

<a id="b18"></a>

为重构这一序列，我们使用 `EDIT-DISTANCE` 返回的表 op。过程 `OP-SEQUENCE`(op, i, j) 重构我们找到的将 X<sub>i</sub> 转换为 Y<sub>j</sub> 的最优操作序列。基本情况为 i = j = 0。首次调用为 `OP-SEQUENCE`(op, m, n)。

<a id="b19"></a>

```
OP-SEQUENCE(op, i, j)
  if i == 0 and j == 0
    return
  if op[i, j] == COPY or op[i, j] == REPLACE
    i′ = i − 1
    j′ = j − 1
  elseif op[i, j] == TWIDDLE
    i′ = i − 2
    j′ = j − 2
  elseif op[i, j] == DELETE
    i′ = i − 1
    j′ = j
  elseif op[i, j] == INSERT  // 暂时无须关心插入的是哪个字符
    i′ = i
    j′ = j − 1
  else  // 必为 KILL，且必有 i = m 和 j = n
    let op[i, j] == KILL k
    i′ = k
    j′ = j
  OP-SEQUENCE(op, i′, j′)
  print op[i, j]
```

<a id="b20"></a>

该过程先确定用到了哪个子问题，再对子问题递归调用自身，最后输出本次调用对应的最后一个操作。

<a id="b21"></a>

b. DNA 比对问题就是编辑距离问题，其中

<a id="b22"></a>

$$
\begin{aligned}Q_C&=-1,\\Q_R&=+1,\\Q_D&=+2,\\Q_I&=+2,\end{aligned}
$$

<a id="b23"></a>

并且不允许交换相邻字符和终止这两种操作。

<a id="b24"></a>

在 DNA 比对问题中要最大化的得分，恰好是在编辑距离问题中要最小化的代价的相反数。复制的代价为负并不构成障碍，因为只有在字符相等时才能执行复制操作。
