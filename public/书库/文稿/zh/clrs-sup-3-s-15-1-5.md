# 练习 15.1-5 解答

原版第 221–222 页 · [English](../en/clrs-sup-3-s-15-1-5.md) · [目录](../目录.md)

[原题](clrs-15-1.md#b46)

<a id="b0"></a>

已经不能用原来的贪心算法求解这个问题。不过，下面将说明这个问题仍具有最优子结构，因此可以设计动态规划解法。这里的分析紧随教材[第 15.1 节](clrs-15-1.md)的分析。将一组相容活动的价值定义为集合中各项活动的价值之和。沿用[第 15.1 节](clrs-15-1.md)对 S<sub>ij</sub> 的定义。S<sub>ij</sub> 的最优解是 S<sub>ij</sub> 中价值最大的、由相互相容的活动组成的子集。设 A<sub>ij</sub> 为 S<sub>ij</sub> 的最优解。假设 A<sub>ij</sub> 包含活动 a<sub>k</sub>。沿用[第 15.1 节](clrs-15-1.md)对 A<sub>ik</sub> 和 A<sub>kj</sub> 的定义。于是有 A<sub>ij</sub> = A<sub>ik</sub> ∪ {a<sub>k</sub>} ∪ A<sub>kj</sub>，所以最大价值集合 A<sub>ij</sub> 的价值等于 A<sub>ik</sub> 的价值、A<sub>kj</sub> 的价值与 v<sub>k</sub> 三者之和。

<a id="b1"></a>

用通常的剪切粘贴论证法可知，最优解 A<sub>ij</sub> 还必须包含对应于 S<sub>ik</sub> 和 S<sub>kj</sub> 的两个子问题的最优解。若能在 S<sub>kj</sub> 中找到由相互相容的活动组成的集合 A′<sub>kj</sub>，且 A′<sub>kj</sub> 的价值大于 A<sub>kj</sub> 的价值，那么在对应于 S<sub>ij</sub> 的子问题的解中，就可以用 A′<sub>kj</sub> 代替 A<sub>kj</sub>。这样就构造出了一个比 A<sub>ij</sub> 价值更高的相容活动集合，与 A<sub>ij</sub> 是最优解的假设矛盾。对 S<sub>ik</sub> 中的活动可以做对称的论证。

<a id="b2"></a>

用 value\[i, j\] 表示集合 S<sub>ij</sub> 的最优解的价值。于是得到递归式

<a id="b3"></a>

value\[i, j\] = value\[i, k\] + value\[k, j\] + v<sub>k</sub>.

<a id="b4"></a>

当然，由于不知道集合 S<sub>ij</sub> 的最优解是否包含活动 a<sub>k</sub>，必须考察 S<sub>ij</sub> 中的所有活动才能确定选哪一项。因此，

<a id="b5"></a>

$$
\mathit{value}[i,j]=\begin{cases}0&\text{若 }S_{ij}=\varnothing,\\\max\{\mathit{value}[i,k]+\mathit{value}[k,j]+v_k:a_k\in S_{ij}\}&\text{若 }S_{ij}\ne\varnothing.\end{cases}
$$

<a id="b6"></a>

实现这个递归式的难点在于确定哪些活动属于集合 S<sub>ij</sub>。若活动 k 属于 S<sub>ij</sub>，必有 i &lt; k &lt; j，这意味着 j − i ≥ 2。此外，还必须有 f<sub>i</sub> ≤ s<sub>k</sub> 且 f<sub>k</sub> ≤ s<sub>j</sub>。若让 k 从 j − 1 开始，逐次将 k 减 1，就可以在 k 达到 i 时停止。也可以在发现 f<sub>k</sub> ≤ f<sub>i</sub> 时立即停止，因为此时活动 i + 1 到 k 都不可能与活动 i 相容。

<a id="b7"></a>

创建两项虚拟活动，分别为满足 f<sub>0</sub> = 0 的 a<sub>0</sub> 和满足 s<sub>n+1</sub> = ∞ 的 a<sub>n+1</sub>。我们要在 S<sub>0, n+1</sub> 中找出一个规模最大的相互相容的活动集合 A<sub>0, n+1</sub>。将使用递归式中的表 value\[0: n + 1, 0: n + 1\] 以及表 activity\[0: n + 1, 0: n + 1\]，其中 activity\[i, j\] 是我们选择放入 A<sub>ij</sub> 的活动 k。

<a id="b8"></a>

按差值 j − i 递增的顺序填表，伪代码中将该差值记作 l。由于当 j − i &lt; 2 时有 S<sub>ij</sub> = ∅，因此对所有 i 初始化 value\[i, i\] = 0，对 0 ≤ i ≤ n 初始化 value\[i, i + 1\] = 0。与 `RECURSIVE-ACTIVITY-SELECTOR` 和 `GREEDY-ACTIVITY-SELECTOR` 一样，开始时间和结束时间分别用数组 s 和 f 给出。假设这两个数组已包含两项虚拟活动，且活动已按结束时间单调递增的顺序排好。数组 v 给出每项活动的价值。

<a id="b9"></a>

```
MAX-VALUE-ACTIVITY-SELECTOR(s, f, v, n)
  let value[0 : n + 1, 0 : n + 1] and activity[0 : n + 1, 0 : n + 1] be new tables
  for i = 0 to n
    value[i, i] = 0
    value[i, i + 1] = 0
  value[n + 1, n + 1] = 0
  for l = 2 to n + 1
    for i = 0 to n − l + 1
      j = i + l
      value[i, j] = 0
      k = j − 1
      while f [i] < f [k]
        if f [i] ≤ s[k] and f [k] ≤ s[j] and
            value[i, k] + value[k, j] + v_{k} > value[i, j]
          value[i, j] = value[i, k] + value[k, j] + v_{k}
          activity[i, j] = k
        k = k − 1
  print “A maximum-value set of mutually compatible activities has value ”
      value[0, n + 1]
  print “The set contains ”
  PRINT-ACTIVITIES(value, activity, 0, n + 1)
```

<a id="b10"></a>

```
PRINT-ACTIVITIES(value, activity, i, j)
  if value[i, j] > 0
    k = activity[i, j]
    print k
    PRINT-ACTIVITIES(value, activity, i, k)
    PRINT-ACTIVITIES(value, activity, k, j)
```

<a id="b11"></a>

过程 `PRINT-ACTIVITIES` 递归地打印选入最优解 A<sub>ij</sub> 的活动集合。它先打印使 value\[i, j\] 取得最大值的活动 k，然后递归地打印 A<sub>ik</sub> 和 A<sub>kj</sub> 中的活动。当 value\[i, j\] = 0 时，A<sub>ij</sub> = ∅，递归到达基本情形。

<a id="b12"></a>

`GREEDY-ACTIVITY-SELECTOR` 的运行时间为 Θ(n)，而过程 `MAX-VALUE-ACTIVITY-SELECTOR` 的运行时间为 O(n<sup>3</sup>)。
