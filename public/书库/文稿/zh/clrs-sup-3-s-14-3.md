# 思考题 14-3 解答

原版第 197–199 页 · [English](../en/clrs-sup-3-s-14-3.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b5)

<a id="b0"></a>

按照教材的提示，我们用 O(n lg n) 时间将各点按 x 坐标从左到右排序。设排好序的各点从左到右依次为 ⟨p<sub>1</sub>, p<sub>2</sub>, p<sub>3</sub>, …, p<sub>n</sub>⟩。因此，p<sub>1</sub> 是最左边的点，p<sub>n</sub> 是最右边的点。

<a id="b1"></a>

我们把求如下形式的路径定义为子问题，称这种路径为双调路径。双调路径 P<sub>i, j</sub>（其中 i ≤ j）包含所有的点 p<sub>1</sub>, p<sub>2</sub>, …, p<sub>j</sub>。它从某点 p<sub>i</sub> 出发，严格向左走到点 p<sub>1</sub>，再严格向右走到点 p<sub>j</sub>。「严格向左走」是指路径上每个点的 x 坐标都比前一点小。换言之，排序后各点的下标构成严格递减序列。类似地，「严格向右走」是指排序后各点的下标构成严格递增序列。此外，P<sub>i, j</sub> 包含所有的点 p<sub>1</sub>, p<sub>2</sub>, p<sub>3</sub>, …, p<sub>j</sub>。注意，p<sub>j</sub> 是 P<sub>i, j</sub> 中最右边的点，位于向右的子路径上。向左的子路径可以退化为仅含 p<sub>1</sub> 一个点。

<a id="b2"></a>

用 |p<sub>i</sub>p<sub>j</sub>| 表示任意两点 p<sub>i</sub> 和 p<sub>j</sub> 之间的欧几里得距离。对于 1 ≤ i ≤ j ≤ n，用 b\[i, j\] 表示最短双调路径 P<sub>i, j</sub> 的长度。由于向左的子路径可以退化，可以很容易地算出所有 b\[1, j\] 的值。对于 b\[i, i\]，我们只需要 b\[n, n\] 的值，即最短双调巡回路线的长度。下面给出 b\[i, j\] 的计算公式，适用范围为

<a id="b3"></a>

$$
\begin{aligned}1\le i\le j\le n\mathpunct{:}&\\ b[1,2]&=|p_1p_2|,\\ b[i,j]&=b[i,j-1]+|p_{j-1}p_j|\quad\text{当 }i<j-1,\\ b[j-1,j]&=\min\{b[k,j-1]+|p_kp_j|:1\le k<j-1\}.\end{aligned}
$$

<a id="b4"></a>

为什么这些公式是正确的？任意终点为 p<sub>2</sub> 的双调路径都以 p<sub>2</sub> 为最右边的点，因此只含 p<sub>1</sub> 和 p<sub>2</sub> 两个点。所以其长度为 |p<sub>1</sub>p<sub>2</sub>|。

<a id="b5"></a>

现在考虑一条最短双调路径 P<sub>i, j</sub>。点 p<sub>j −1</sub> 一定位于这条路径的某个位置。如果它位于向右的子路径上，就必定在这条子路径上紧邻 p<sub>j</sub> 之前。否则，它位于向左的子路径上，且必定是这条子路径上最右边的点，因此 i = j − 1。第一种情况下，从 p<sub>i</sub> 到 p<sub>j −1</sub> 的子路径必定是一条最短双调路径 P<sub>i, j −1</sub>，否则就可以用剪切粘贴论证法构造一条比 P<sub>i, j</sub> 更短的双调路径。（这是最优子结构的一部分。）因此，P<sub>i, j</sub> 的长度为 b\[i, j − 1\] + |p<sub>j −1</sub>p<sub>j</sub>|。第二种情况下，p<sub>j</sub> 在向右的子路径上有一个直接前驱 p<sub>k</sub>，其中 k &lt; j − 1。这里同样可以利用最优子结构。从 p<sub>k</sub> 到 p<sub>j −1</sub> 的子路径必定是一条最短双调路径 P<sub>k, j −1</sub>，否则就可以通过剪切粘贴构造一条比 P<sub>i, j</sub> 更短的双调路径。（这里隐含地利用了路径长度与遍历方向无关这一事实。）因此，当 k &lt; j − 1 时，P<sub>i, j</sub> 的长度等于 min {b\[k, j − 1\] + |p<sub>k</sub>p<sub>j</sub>|: 1 ≤ k &lt; j − 1}。

<a id="b6"></a>

需要计算 b\[n, n\]。在最优双调巡回路线中，与 p<sub>n</sub> 相邻的两个点中必有一个是 p<sub>n−1</sub>，因此得到

<a id="b7"></a>

$$
b[n,\allowbreak  n] = b[n - 1,\allowbreak  n] + |p_{n-1}p_{n}|.
$$

<a id="b8"></a>

为了重建最短双调巡回路线上的点序列，定义 r\[i, j\] 为最短双调路径 P<sub>i, j</sub> 上 p<sub>j</sub> 的直接前驱的下标。由于 P<sub>1, 2</sub> 上 p<sub>2</sub> 的直接前驱为 p<sub>1</sub>，因此 r\[1, 2\] 必为 1。下面的伪代码说明如何计算 b\[i, j\] 和 r\[i, j\]。对于表项 b\[i, j\]，只填写满足 1 ≤ i ≤ n − 1 且 i + 1 ≤ j ≤ n，或满足 i = j = n 的项。对于表项 r\[i, j\]，只填写满足 1 ≤ i ≤ n − 2 且 i + 2 ≤ j ≤ n 的项。

<a id="b9"></a>

```
EUCLIDEAN-TSP(p, n)
  sort the points so that ⟨p₁, p₂, p₃, …, p_{n}⟩ are in order
      of increasing x-coordinate
  let b[1 : n, 2 : n] and r[1 : n − 1, 3 : n] be new tables
  b[1, 2] = |p₁p₂|
  for j = 3 to n
    for i = 1 to j − 2
      b[i, j] = b[i, j − 1] + |p_{j −1}p_{j}|
      r[i, j] = j − 1
    b[j − 1, j] = ∞
    for k = 1 to j − 2
      q = b[k, j − 1] + |p_{k}p_{j}|
      if q < b[j − 1, j]
        b[j − 1, j] = q
        r[j − 1, j] = k
  b[n, n] = b[n − 1, n] + |p_{n−1}p_{n}|
  return b and r
```

<a id="b10"></a>

要打印出找到的巡回路线，从 p<sub>n</sub> 开始，自右向左打印包含 p<sub>n−1</sub> 的那条向左的子路径，直至到达 p<sub>1</sub>。然后自右向左打印不包含 p<sub>n−1</sub> 的那条剩余子路径。对于第 408 页[图 14.11](clrs-14-problems.md#b7)(b) 的例子，要打印的序列为 p<sub>7</sub>, p<sub>6</sub>, p<sub>4</sub>, p<sub>3</sub>, p<sub>1</sub>, p<sub>2</sub>, p<sub>5</sub>。代码采用递归方式。递归逐层深入时打印从右向左的子路径，逐层返回时打印从左向右的子路径。初始调用为 `PRINT-TOUR`(r, p, n)。

<a id="b11"></a>

```
PRINT-TOUR(r, p, n)
  print p_{n}
  print p_{n−1}
  k = r[n − 1, n]
  PRINT-PATH(r, p, k, n − 1)
  print p_{k}
```

<a id="b12"></a>

```
PRINT-PATH(r, p, i, j)
  if i < j
    k = r[i, j]
    if k ≠ i
      print p_{k}
    if k > 1
      PRINT-PATH(r, p, i, k)
  else k = r[j, i]
    if k > 1
      PRINT-PATH(r, p, k, j)
      print p_{k}
```

<a id="b13"></a>

每次调用 `PRINT-PATH` 时，参数 i 和 j 的相对大小表明当前正在处理哪条子路径。若 i &lt; j，则正在处理从右向左的子路径。若 i &gt; j，则正在处理从左向右的子路径。判断条件 k ≠ i 可防止多打印一次 p<sub>1</sub>，这种情况可能出现在调用 `PRINT-PATH`(r, p, 1, 2) 时。

<a id="b14"></a>

`EUCLIDEAN-TSP` 的运行时间为 O(n<sup>2</sup>)，因为关于 j 的外层循环迭代 n − 2 次，关于 i 和 k 的两个内层循环各至多运行 n − 2 次。最初的排序步骤需要 O(n lg n) 时间，比循环所用时间的阶低。`PRINT-TOUR` 的运行时间为 O(n)，因为每个点只打印一次。
