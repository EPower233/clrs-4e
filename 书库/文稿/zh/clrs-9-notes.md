# 本章注记

原版第 336–338 页 · [English](../en/clrs-9-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Blum、Floyd、Pratt、Rivest 和 Tarjan [\[62\]](clrs-bibliography-51.md#b11) 设计了在最坏情况下也只需线性时间的中位数查找算法。快速的随机化版本由 Hoare [\[218\]](clrs-bibliography-201.md#b17) 提出。Floyd 和 Rivest [\[147\]](clrs-bibliography-101.md#b46) 又开发了一个改进的随机化版本，从少量样本元素中递归地选出一个元素，以它为主元进行划分。

<a id="b1"></a>

```
SELECT3(A, p, r, i)
 1  while (r – p + 1) mod 9 ≠ 0
 2      for j = p + 1 to r   // 将最小值放入 A[p]
 3          if A[p] > A[j]
 4              exchange A[p] with A[j]
 5      // 如果要找的是 A[p : r] 的最小值，就已完成。
 6      if i == 1
 7          return A[p]
 8      // 否则，要找的是 A[p + 1 : r] 中第 (i – 1) 小的元素。
 9      p = p + 1
10      i = i – 1
11  g = (r – p + 1)/3   // 每组 3 个元素的组数
12  for j = p to p + g – 1   // 逐组处理
13      sort 〈A[j], A[j + g], A[j + 2g]〉 in place
14  // 现在所有组的中位数都位于 A[p : r] 正中间的三分之一区域内。
15  g′ = g/3   // 每个子组有 3 个元素的子组数
16  for j = p + g to p + g + g′ – 1   // 对各子组分别排序
17      sort 〈A[j], A[j + g′], A[j + 2g′]〉 in place
18  // 现在所有子组的中位数都位于 A[p : r] 正中间的九分之一区域内。
19  // 递归地求出各子组中位数的中位数，作为主元 x。
20  x = SELECT3(A, p + 4g′, p + 5g′ – 1, ⌈g′/2⌉)
21  q = PARTITION-AROUND(A, p, r, x)   // 围绕主元划分
22  // 其余部分与 SELECT 的第 19～24 行相同。
23  k = q – p + 1
24  if i == k
25      return A[q]   // 主元值就是答案
26  elseif i < k
27      return SELECT3(A, p, q – 1, i)
28  else return SELECT3(A, q + 1, r, i – k)
```

<a id="b2"></a>

确定中位数究竟需要多少次比较，至今仍无定论。Bent 和 John [\[48\]](clrs-bibliography.md#b47) 给出了查找中位数所需比较次数的下界 2<em>n</em>，Schönhage、Paterson 和 Pippenger [\[397\]](clrs-bibliography-351.md#b46) 则给出了上界 3<em>n</em>。Dor 和 Zwick 改进了这两个界。他们给出的上界 [\[123\]](clrs-bibliography-101.md#b22) 略小于 2.95<em>n</em>，下界 [\[124\]](clrs-bibliography-101.md#b23) 为 (2 + <em>ϵ</em>)<em>n</em>，其中 <em>ϵ</em> 为较小的正常数。这稍微改进了 Dor 等人 [\[122\]](clrs-bibliography-101.md#b21) 的相关工作。Paterson [\[354\]](clrs-bibliography-351.md#b3) 介绍了其中一些结果及其他相关工作。

<a id="b3"></a>

[思考题 9-6](clrs-9-problems.md#b42) 的灵感来自 Chen 和 Dumitrescu [\[84\]](clrs-bibliography-51.md#b33) 的一篇论文。

<a id="b4"></a>

> [<sup>1</sup>](../../original/0.pdf#page=312) 与第 182 页的脚注一样，可将每个输入值 <em>A</em>\[<em>i</em>\] 转换为有序对 (<em>A</em>\[<em>i</em>\], <em>i</em>)，以保证各数互不相同。规定若 <em>A</em>\[<em>i</em>\] &lt; <em>A</em>\[<em>j</em>\]，或者 <em>A</em>\[<em>i</em>\] = <em>A</em>\[<em>j</em>\] 且 <em>i</em> &lt; <em>j</em>，则 (<em>A</em>\[<em>i</em>\], <em>i</em>) &lt; (<em>A</em>\[<em>j</em>\], <em>j</em>)。

<a id="b5"></a>

> [<sup>2</sup>](../../original/0.pdf#page=329) 我们也可以用[第 4.7 节](clrs-4-7.md)中涉及微积分的 Akra-Bazzi 方法求解这个递归式。事实上，第 117 页就用一个类似的递归式 (4.24) 说明了这种方法。
