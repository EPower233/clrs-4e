# 练习 15.1-1 解答

原版第 397–398 页 · [English](../en/clrs-sup-2-s-15-1-1.md) · [目录](../目录.md)

[原题](clrs-15-1.md#b41)

<a id="b0"></a>

难点在于确定哪些活动属于集合 S<sub>ij</sub>。若活动 k 属于 S<sub>ij</sub>，则必有 i &lt; k &lt; j，这意味着 j − i ≥ 2。此外，还必须有 f<sub>i</sub> ≤ s<sub>k</sub> 且 f<sub>k</sub> ≤ s<sub>j</sub>。若让 k 从 j − 1 开始，并逐次将 k 减 1，则当 k 达到 i 时即可停止。也可以在发现 f<sub>k</sub> ≤ f<sub>i</sub> 时立即停止，因为此时从 i + 1 到 k 的活动都不可能与活动 i 兼容。

<a id="b1"></a>

我们引入两个虚拟活动，即满足 f<sub>0</sub> = 0 的 a<sub>0</sub> 和满足 s<sub>n+1</sub> = ∞ 的 a<sub>n+1</sub>。我们要在 S<sub>0, n+1</sub> 中找出一个规模最大的相互兼容的活动集合 A<sub>0, n+1</sub>。为此，使用递归式（15.2）中的表 c\[0: n + 1, 0: n + 1\]（因此 c\[i, j\] = |A<sub>ij</sub>|），以及表 activity\[0: n + 1, 0: n + 1\]，其中 activity\[i, j\] 是我们选择放入 A<sub>ij</sub> 的活动 k。

<a id="b2"></a>

我们按差值 j − i 递增的顺序填表，在伪代码中用 l 表示这个差值。由于 j − i &lt; 2 时有 S<sub>ij</sub> = ∅，我们对所有 i 初始化 c\[i, i\] = 0，对 0 ≤ i ≤ n 初始化 c\[i, i + 1\] = 0。与 `RECURSIVE-ACTIVITY-SELECTOR` 和 `GREEDY-ACTIVITY-SELECTOR` 一样，开始时间和结束时间分别由数组 s 和 f 给出。这里假设数组已包含两个虚拟活动，且活动已按结束时间单调递增的顺序排好。

<a id="b3"></a>

```
DYNAMIC-ACTIVITY-SELECTOR(s, f, n)
  let c[0 : n + 1, 0 : n + 1] and activity[0 : n + 1, 0 : n + 1] be new tables
  for i = 0 to n
    c[i, i] = 0
    c[i, i + 1] = 0
  c[n + 1, n + 1] = 0
  for l = 2 to n + 1
    for i = 0 to n − l + 1
      j = i + l
      c[i, j] = 0
      k = j − 1
      while f [i] < f [k]
        if f [i] ≤ s[k] and f [k] ≤ s[j] and c[i, k] + c[k, j] + 1 > c[i, j]
          c[i, j] = c[i, k] + c[k, j] + 1
          activity[i, j] = k
        k = k − 1
  print “A maximum-size set of mutually compatible activities
      has size ” c[0, n + 1]
  print “The set contains ”
  PRINT-ACTIVITIES(c, activity, 0, n + 1)
```

<a id="b4"></a>

```
PRINT-ACTIVITIES(c, activity, i, j)
  if c[i, j] > 0
    k = activity[i, j]
    print k
    PRINT-ACTIVITIES(c, activity, i, k)
    PRINT-ACTIVITIES(c, activity, k, j)
```

<a id="b5"></a>

过程 `PRINT-ACTIVITIES` 递归输出选入最优解 A<sub>ij</sub> 的活动集合。它先输出使 c\[i, j\] 达到最大值的活动 k，再递归输出 A<sub>ik</sub> 和 A<sub>kj</sub> 中的活动。当 c\[i, j\] = 0 时，A<sub>ij</sub> = ∅，递归到达基本情况。

<a id="b6"></a>

`GREEDY-ACTIVITY-SELECTOR` 的运行时间为 Θ(n)，而 `DYNAMIC-ACTIVITY-SELECTOR` 过程的运行时间为 O(n<sup>3</sup>)。
