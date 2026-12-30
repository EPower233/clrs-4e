# 思考题 14-8 解答

原版第 206–209 页 · [English](../en/clrs-sup-3-s-14-8.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b42)

<a id="b0"></a>

a. 我们来建立一个递归式，将合法接缝的条数表示为 m 的函数。假设我们正从第一行开始逐行切出一条接缝，最后切出的像素为 A\[i, j\]。为了延续这条接缝，第 i + 1 行的像素有多少种选择？若最后一个像素 A\[i, j\] 位于第一列或最后一列（j = 1 或 j = n），则下一个像素有两种选择。当 j = 1 时，下一个像素可以是 A\[i + 1, j\] 或 A\[i + 1, j + 1\]。当 j = n 时，下一个像素可以是 A\[i + 1, j − 1\] 或 A\[i + 1, j\]。否则，即最后一个像素既不在第一列也不在最后一列时，下一个像素有三种选择，即 A\[i + 1, j − 1\]、A\[i + 1, j\] 和 A\[i + 1, j + 1\]。因此，对于一般的像素 A\[i, j\]，在下一行选择像素 p 时，至少有两种选择能使 p 延续以 A\[i, j\] 结尾的接缝。用 T(i) 表示从第 1 行到第 i 行的可能接缝数。于是有 T(1) = n（因为接缝可以从第 1 行的任意一列开始），并且当 i &gt; 1 时有 T(i) ≥ 2T(i − 1)。

<a id="b1"></a>

我们猜测 T(i) ≥ n2<sup>i −1</sup>，并通过直接代入来验证。有 T(1) = n ≥ n ⋅ 2<sup>0</sup>，且当 i &gt; 1 时，有

<a id="b2"></a>

$$
\begin{aligned}T(i)&\ge2T(i-1)\\&\ge2\cdot n2^{i-2}\\&=n2^{i-1}.\end{aligned}
$$

<a id="b3"></a>

因此，接缝总数 T(m) 至少为 n2<sup>m−1</sup>。由此得出结论，接缝数至少随 m 呈指数增长。

<a id="b4"></a>

b. 如上一问所证，由于可能的接缝数呈指数增长，逐一检查每条接缝是不可行的。

<a id="b5"></a>

问题的结构使我们可以逐行构造解。考虑像素 A\[i, j\]。我们要问：“如果第 i 行是图片的第一行，那么从像素 A\[i, j\] 开始的接缝的最小破坏度是多少？”

<a id="b6"></a>

设 S<sup>∗</sup> 为以像素 A\[i, j\] 开始的所有缝中破坏度最小的一条。设 A\[i + 1, p\] 是 S<sup>∗</sup> 在下一行的像素，其中 p ∈ {j − 1, j, j + 1}。令 S′ 为 S<sup>∗</sup> 中以 A\[i + 1, p\] 开始的子缝。我们断言，在所有以 A\[i + 1, p\] 开始的缝中，S′ 的破坏度最小。为什么？假设另有一条以 A\[i + 1, p\] 开始的缝 S′′，破坏度小于 S′。用 S′′ 代替 S′ 作为子缝，就可以得到另一条以 A\[i, j\] 开始的缝，且破坏度小于 S<sup>∗</sup>。这与 S<sup>∗</sup> 是一条破坏度最小的缝的假设矛盾。

<a id="b7"></a>

设 disr\[i, j\] 为以像素 A\[i, j\] 开始的所有缝中的最小破坏度。对于第 m 行，破坏度最小的缝仅由一个点组成。现在可以写出 disr\[i, j\] 的递归式。基本情形下，对于 j = 1, 2, …, n，有 disr\[m, j\] = d\[m, j\]。递归情形下，对于 j = 1, 2, …, n，

<a id="b8"></a>

disr\[i, j\] = d\[i, j\] + min { disr\[i + 1, j + k\]: k ∈ K},

<a id="b9"></a>

其中下标偏移量的集合 K 为

<a id="b10"></a>

$$
K=\begin{cases}\{0,1\}&\text{若 }j=1,\\\{-1,0,1\}&\text{若 }1<j<n,\\\{-1,0\}&\text{若 }j=n.\end{cases}
$$

<a id="b11"></a>

由于每条缝都必须从第一行的某个像素开始，只需在第一行的像素中找出 disr\[1, j\] 的最小值，就能得到最小破坏度。

<a id="b12"></a>

```
COMPRESS-IMAGE(d, m, n)
  let disr[1 : m, 1 : n] and next[1 : m, 1 : n] be new tables
  for j = 1 to n
    disr[m, j] = d[m, j]
  for i = m − 1 downto 1
    for j = 1 to n
      if j == 1
        low = 0
      else low = −1
      if j == n
        high = 0
      else high = 1
      min-neighbor-disruption = ∞
      for k = low to high
        if disr[i + 1, j + k] < min-neighbor-disruption
          min-neighbor-disruption = disr[i + 1, j + k]
          next[i, j] = j + k
      disr[i, j] = min-neighbor-disruption + d[i, j]
  min-overall-disruption = ∞
  column = 1
  for j = 1 to n
    if disr[1, j] < min-overall-disruption
      min-overall-disruption = disr[1, j]
      column = j
  print “The minimum value of the disruptive measure is ”
      min-overall-disruption
  for i = 1 to m
    print “cut point at ” (i, column)
    column = next[i, column]
```

<a id="b13"></a>

过程 `COMPRESS-IMAGE` 就是对这个递归式的自底向上实现。

<a id="b14"></a>

它首先初始化基本情形，即行号 i = m 的各个情形。基本情形的最小破坏度就是 d\[m, j\]，对应的列号为

<a id="b15"></a>

$$
j = 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  n .
$$

<a id="b16"></a>

接下来的 <strong>for</strong> 循环从 m − 1 递减到 1。因此，在为第 i 行各像素计算 disr\[i, j\] 之前，disr\[i + 1, j\] 已经算好。

<a id="b17"></a>

对 low 和 high 的赋值使下标偏移量 k 能够遍历上面给出的正确集合 K。当 j = 1 时将 low 设为 0，当 j &gt; 1 时则设为 −1。当 j = n 时将 high 设为 0，当 j &lt; n 时则设为 1。最内层的 <strong>for</strong> 循环找出所有 k ∈ K 对应的 disr\[i + 1, j + k\] 中的最小值。然后将 disr\[i, j\] 设为这个最小值加上破坏度 d\[i, j\]。

<a id="b18"></a>

表 next 用于重建实际的缝。对于给定像素，它记录选取哪个像素作为下一个像素。具体来说，对于像素 A\[i, j\]，若 next\[i, j\] = p，其中 p ∈ {j − 1, j, j + 1}，则缝中的下一个像素为 A\[i + 1, p\]。

<a id="b19"></a>

接下来的 <strong>for</strong> 循环在第一行的像素中找出全局最小破坏度。过程打印出这个全局最小破坏度作为答案。

<a id="b20"></a>

余下的代码利用数组 next 中保存的信息重建实际的缝。

<a id="b21"></a>

注意到最内层的 <strong>for</strong> 循环至多遍历 k 的三个值，可知 `COMPRESS-IMAGE` 的运行时间为 O(mn)。所需的空间也是 O(mn)。
