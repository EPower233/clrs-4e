# 思考题 14-4 解答

原版第 199–201 页 · [English](../en/clrs-sup-3-s-14-4.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b12)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

首先定义一些量，使问题的表述更加统一。在这些定义中处理最后一行的特殊情况以及一串单词能否放入一行的问题，这样在制定总体策略时就无须再考虑这些细节。

<a id="b2"></a>

- 定义 extras$[i,j]=M-j+i-\sum^{j}_{k=i}l_{k}$ 为将第 i 到第 j 个单词排在一行时，行末剩余的空格数。注意，extras 可以为负。

<a id="b3"></a>

- 现在定义包含第 i 到第 j 个单词的一行在待最小化的总和中所占的代价。

<a id="b4"></a>

$$
\mathit{lc}[i,j]=\begin{cases} \infty&\text{若 }\mathit{extras}[i,j]<0\ \text{（即第 }i\text{ 至第 }j\text{ 个单词排不进一行）},\\ 0&\text{若 }j=n\text{ 且 }\mathit{extras}[i,j]\ge0\ \text{（最后一行的代价为 0）},\\ (\mathit{extras}[i,j])^3&\text{其他情况}. \end{cases}
$$

<a id="b5"></a>

当单词在一行内排不下时，将该行的代价设为无穷大，就能防止这种排法成为最小总和的一部分。将最后一行的代价设为 0（前提是单词能排下），就能使最后一行的排法不影响待最小化的总和。

<a id="b6"></a>

我们要使段落中所有行的 lc 值之和最小。

<a id="b7"></a>

子问题是如何最优地排放第 1, …, j 个单词，其中 j 从 1 取到 n。

<a id="b8"></a>

考虑第 1, …, j 个单词的一种最优排法。假设已知最后一行以第 i 个单词开头，以第 j 个单词结尾。那么前面的各行就包含第 1, …, i − 1 个单词。实际上，前面的各行必须构成第 1, …, i − 1 个单词的一种最优排法。（可以用通常的剪切粘贴论证法证明。）

<a id="b9"></a>

设 c\[j\] 为第 1, …, j 个单词的最优排法的代价。若已知最后一行包含第 i, …, j 个单词，则 c\[j\] = c\[i − 1\] + lc\[i, j\]。对于基本情形，计算 c\[1\] 时需要用到 c\[0\]。若置 c\[0\] = 0，就得到 c\[1\] = lc\[1, 1\]，正是我们想要的结果。

<a id="b10"></a>

当然，对于第 1, …, j 个单词构成的子问题，还要确定最后一行以哪个单词开头。因此，尝试第 i 个单词的所有可能选择，并选出代价最低的那个。这里 i 的取值范围从 1 到 j。于是可以递归地定义 c\[j\] 为

<a id="b11"></a>

$$
c[j]=\begin{cases}0&\text{若 }j=0,\\\min\{c[i-1]+\mathit{lc}[i,j]:1\le i\le j\}&\text{若 }j>0.\end{cases}
$$

<a id="b12"></a>

注意，lc 的定义保证了以下两点。

<a id="b13"></a>

- 所有选定的排法都能在一行内排下这些单词（因为 lc = ∞ 的排法不可能被选为最小值），并且

<a id="b14"></a>

- 只有当这一行确实是段落的最后一行（j = n），或编号为 i…j 的这些单词恰好占满整行时，把编号为 i, …, j 的这些单词排在最后一行的代价才可能为 0。

<a id="b15"></a>

可以从左到右计算 c 值表，因为每个值仅依赖于之前的值。

<a id="b16"></a>

为了记录哪些单词排在哪些行上，可以并行维护一张表 p，指明每个 c 值的来源。计算 c\[j\] 时，若 c\[j\] 是根据 c\[k − 1\] 的值得到的，就置 p\[j\] = k。这样，算出 c\[n\] 后，就能沿指针追踪，找到各处换行的位置。最后一行从第 p\[n\] 个单词开始，到第 n 个单词结束。上一行从第 p\[p\[n\]\] 个单词开始，到第 p\[n\] − 1 个单词结束，以此类推。

<a id="b17"></a>

构造各表的伪代码如下。

<a id="b18"></a>

```
PRINT-NEATLY(l, n, M)
  let extras[1 : n, 1 : n], lc[1 : n, 1 : n], c[0 : n], and p[1 : n] be new tables
  // 对 1 ≤ i ≤ j ≤ n，计算 extras[i, j]。
  for i = 1 to n
    extras[i, i] = M − l_{i}
    for j = i + 1 to n
      extras[i, j] = extras[i, j − 1] − l_{j} − 1
  // 对 1 ≤ i ≤ j ≤ n，计算 lc[i, j]。
  for i = 1 to n
    for j = i to n
      if extras[i, j] < 0
        lc[i, j] = ∞
      elseif j == n and extras[i, j] ≥ 0
        lc[i, j] = 0
      else lc[i, j] = (extras[i, j])³
  // 对 0 ≤ j ≤ n，计算 c[j]，对 1 ≤ j ≤ n，计算 p[j]。
  c[0] = 0
  for j = 1 to n
    c[j] = ∞
    for i = 1 to j
      if c[i − 1] + lc[i, j] < c[j]
        c[j] = c[i − 1] + lc[i, j]
        p[j] = i
  return c and p
```

<a id="b19"></a>

显然，时间和空间复杂度均为 Θ(n<sup>2</sup>)。

<a id="b20"></a>

实际上还可以稍加改进，将时间和空间复杂度都降至 Θ(nM)。关键在于注意到一行至多能容纳 ⌈M/2⌉ 个单词。（每个单词至少有一个字符，单词之间还要留一个空格。）由于包含第 i, …, j 个单词的这一行共有 j − i + 1 个单词，若 j − i + 1 &gt; ⌈M/2⌉，就知道 lc\[i, j\] = ∞。因此，只需在 j − i + 1 ≤ ⌈M/2⌉ 时计算并存储 extras\[i, j\] 和 lc\[i, j\]。计算 c\[j\] 和 p\[j\] 时，内层 <strong>for</strong> 循环的范围也可改为从 max {1, j − ⌈M/2⌉ + 1} 到 j。

<a id="b21"></a>

空间还可进一步减至 Θ(n)。为此，我们不再存储表 lc 和 extras，而在最后一个循环中按需计算 lc\[i, j\] 的值。思路是，若已知 extras\[i, j\] 的值，就能在 O(1) 时间内算出 lc\[i, j\]。若按 i 递减的顺序扫描以查找最小值，就能按 extras\[i, j\] = extras\[i + 1, j\] − l<sub>i</sub> − 1 计算该值。（初始时，extras\[j, j\] = M − l<sub>j</sub>。）这一改进将空间减至 Θ(n)，因为现在只需存储表 c 和 p。

<a id="b22"></a>

输出方法如下。调用 `PRINT-LINES`(p, j) 会输出从第 1 个到第 j 个的所有单词。

<a id="b23"></a>

```
PRINT-LINES(p, j)
  if j > 0
    i = p[j]
    PRINT-LINES(p, i − 1)
    print the line containing words i through j,
      with one space between each pair of words
```

<a id="b24"></a>

初始调用为 `PRINT-LINES`(p, n)。由于每次递归调用时 j 的值都会减小，`PRINT-LINES` 输出全部 n 个单词共需 O(n + k) 时间，其中 k 是所有单词的总长度。（注意，由于每个单词至少包含一个字符，即使把空格和换行符也算作输出的字符，输出的字符总数也至多为 2k。）
