# 思考题 14-9 解答

原版第 209–211 页 · [English](../en/clrs-sup-3-s-14-9.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b47)

<a id="b0"></a>

第一步是找出满足最优子结构性质的子问题。在定义子问题之前，先对输入做两处简化处理。

<a id="b1"></a>

- 对 L 排序，使 L 中的下标按升序排列。

<a id="b2"></a>

- 在 L 的开头插入下标 0，并在 L 的末尾追加 n。

<a id="b3"></a>

令 L\[i: j\] 表示 L 中从下标 i 开始到下标 j 结束的子数组。用 S\[1: n\] 表示待切分的、含 n 个字符的字符串。将子问题 (i, j) 定义为「切分子串 S\[L\[i\] + 1: L\[j\]\] 的最低代价切分顺序是什么？」注意，子数组 L\[i: j\] 的首尾元素界定了子串的两个端点，因此只需考虑子数组 L\[i + 1: j − 1\] 中的下标。

<a id="b4"></a>

例如，设 L = ⟨20, 17, 14, 11, 25⟩ 且 n = 30。先对 L 排序。然后按上面所述，在开头插入 0，在末尾追加 n，得到 L = ⟨0, 11, 14, 17, 20, 25, 30⟩。现在，子问题 (2, 6) 是什么？将 S 在第 L\[2\] = 11 个字符和第 L\[6\] = 25 个字符之后切分，得到一个子串。要问的是「切分子串 S\[12: 25\] 的最低代价切分顺序是什么？」只需考虑子数组 L\[3: 5\] = ⟨14, 17, 20⟩ 中的下标，因为其他下标不在这个子串中。

<a id="b5"></a>

至此，问题看起来与矩阵链乘法类似（见[第 14.2 节](clrs-14-2.md)）。可以在 L\[i + 1: j − 1\] 中任意一个元素指定的位置进行第一次切分。

<a id="b6"></a>

假设子问题 (i, j) 的一个最优切分顺序 σ 在 L\[k\] 处做第一次切分，其中 i &lt; k &lt; j。这次切分产生两个子问题。

<a id="b7"></a>

- 「前缀」子问题 (i, k)，对应子数组 L\[i + 1: k − 1\]。

<a id="b8"></a>

- 「后缀」子问题 (k, j)，对应子数组 L\[k + 1: j − 1\]。

<a id="b9"></a>

总代价可以表示为子串长度、前缀的切分代价和后缀的切分代价三者之和。

<a id="b10"></a>

为了说明最优子结构，我们断言，σ 中属于前缀子问题 (i, k) 的切分顺序一定是最优的。为什么？如果有代价更低的方法切分子问题 (i, k) 所代表的子串 S\[L\[i\] + 1: L\[k\]\]，那么在 σ 中换用这一切分顺序，就会得到一个代价低于 σ 的切分顺序，矛盾。类似地，后缀子问题 (k, j) 的切分顺序也必须是最优的。

<a id="b11"></a>

用 cost\[i, j\] 表示子问题 (i, j) 的最低求解代价，其中 1 ≤ i ≤ j ≤ m。由于形如 (i, i) 和 (i, i + 1) 的子问题在内部都没有可供切分的位置，因此当 j ≤ i + 1 时，cost\[i, j\] = 0。可以把 cost 的递归关系写成

<a id="b12"></a>

$$
\mathit{cost}[i,j]=\begin{cases} 0&\text{若 }j\le i+1,\\ \min\{\mathit{cost}[i,k]+\mathit{cost}[k,j]+(L[j]-L[i]):i<k<j\}&\\ &\text{若 }j>i+1. \end{cases}
$$

<a id="b13"></a>

因此，求解子问题 (i, j) 时，我们对严格介于 i 和 j 之间的每个 k 值，都尝试在相应位置切分子串，然后选出使代价最小的切分点。需要注意，必须先求解较小的子问题，再求解较大的子问题。具体来说，按长度 j − i 递增的顺序求解子问题。

<a id="b14"></a>

```
BREAK-STRING(L, m, n)
  prepend 0 to the start of L and append n to the end of L
  sort L into increasing order
  let cost[1 : m, 1 : m] and break[1 : m, 1 : m] be new tables
  for i = 1 to m − 1
    cost[i, i] = 0
    cost[i, i + 1] = 0
  cost[m, m] = 0
  for length = 3 to m
    for i = 1 to m − length + 1
      j = i + length − 1
      min-cost = ∞
      for k = i + 1 to j − 1
        if cost[i, k] + cost[k, j] < min-cost
          min-cost = cost[i, k] + cost[k, j]
          break[i, j] = k
      cost[i, j] = min-cost + L[j] − L[i]
  print “The minimum cost of breaking the string is ” cost[1, m]
  PRINT-BREAKS(L, break, 1, m)
```

<a id="b15"></a>

将 L 排序后，代码初始化基本情形，即 i = j 或 j = i + 1 的情形。

<a id="b16"></a>

嵌套的 <strong>for</strong> 循环执行主要计算。最外层的 <strong>for</strong> 循环从 length = 3 运行到 m，因此考虑的是 L 中长度至少为 3 的子数组。这是因为首尾两个元素界定了子串，至少还需要一个元素来指定切分点。length 的值逐渐增大，也就保证了先求解长度较小的子问题，再求解长度较大的子问题。

<a id="b17"></a>

以 i 为循环变量的 <strong>for</strong> 循环从 1 运行到 m − length + 1。上界 m − length + 1 是使 i + length − 1 ≤ m 成立的下标 i 的最大取值。

<a id="b18"></a>

最内层的 <strong>for</strong> 循环尝试将每个可能的位置 k 作为子问题 (i, j) 的第一个切分点。第一个这样的位置是 L\[i + 1\]，而不能是 L\[i\]，因为 L\[i\] 表示子串的起点（因此不是有效切分点）。类似地，最后一个有效位置为 L\[j − 1\]，因为 L\[j\] 表示子串的终点。<strong>if</strong> 条件判断 k 是否为迄今找到的最佳切分位置，若是，就更新 min-cost 中的最优值。用 break\[i, j\] 记录第一次切分的最佳位置是 k。具体来说，若 break\[i, j\] = k，则 (i, j) 的一个最优切分顺序在 L\[k\] 处进行第一次切分。找到代价最低的切分点后，代码将 cost\[i, j\] 设为该切分点对应的代价加上子串长度 L\[j\] − L\[i\]，因为无论第一次在何处切分，进行这次切分的代价都等于子串的长度。

<a id="b19"></a>

原问题的最低代价最终存放在 cost\[1, m\] 中。根据初始化方式，L\[1\] = 0 且 L\[m\] = n。因此，cost\[1, m\] 将保存切分从 L\[1\] + 1 = 1 到 L\[m\] = n 的子串的最优代价，而这个子串就是整个字符串。

<a id="b20"></a>

运行时间为 Θ(m<sup>3</sup>)，由三层嵌套的 <strong>for</strong> 循环决定。它们填写两个表中主对角线上方除 j = i + 1 以外的各个表项。也就是说，它们填写的行号为 i = 1, 2, …, m − 2，列号为 j = i + 2, i + 3, …, m。为了填写表项 \[i, j\]，代码检查 k 从 i + 1 到 j − 1 的各个值，即检查 j − i − 1 项。因此，最内层 <strong>for</strong> 循环的总迭代次数为

<a id="b21"></a>

$$
\sum^{m-2}_{i=1}\sum^{m}_{j=i+2}(j-i-1)=\sum^{m-2}_{i=1}\sum^{m-i-1}_{d=1}d
$$

（更换下标，令 d = j − i − 1）

<a id="b22"></a>

$$
\begin{aligned}&=\sum_{i=1}^{m-2}\Theta((m-i)^2)&&\text{（式 (A.2)）}\\&=\sum_{h=2}^{m-1}\Theta(h^2)&&\text{（改换求和下标，}h=m-i\text{）}\end{aligned}
$$

<a id="b23"></a>

$$
=\Theta(m^3)
$$

（式 (A.4)）。

<a id="b24"></a>

由于最内层的 <strong>for</strong> 循环每次迭代需要常数时间，总运行时间为 Θ(m<sup>3</sup>)。运行时间与字符串的长度 n 无关。

<a id="b25"></a>

```
PRINT-BREAKS(L, break, i, j)
  if j > i + 1
    k = break[i, j]
    print “break at ” L[k]
    PRINT-BREAKS(L, break, i, k)
    PRINT-BREAKS(L, break, k, j)
```

<a id="b26"></a>

`PRINT-BREAKS` 利用 break 中存储的信息打印出实际的切分顺序。
