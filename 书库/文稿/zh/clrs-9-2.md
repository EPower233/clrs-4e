# 9.2 期望线性时间选择算法

原版第 315–324 页 · [English](../en/clrs-9-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 9.2 期望为线性时间的选择算法 · 第 134 页

<a id="b0"></a>

一般选择问题，即对任意给定的 <em>i</em> 求第 <em>i</em> 个顺序统计量，看起来比求最小值这一简单问题更难。然而，令人惊讶的是，两个问题的渐近运行时间相同，都是 Θ(<em>n</em>)。本节介绍一种求解选择问题的分治算法。算法 RANDOMIZED-SELECT 仿照[第 7 章](clrs-7.md)的快速排序算法设计。与快速排序一样，它递归地划分输入数组。快速排序递归地处理划分得到的两侧，而 RANDOMIZED-SELECT 只处理其中一侧。这一区别反映在分析结果上。假设各元素互不相同，快速排序的期望运行时间为 Θ(<em>n</em> lg <em>n</em>)，而 RANDOMIZED-SELECT 的期望运行时间为 Θ(<em>n</em>)。

<a id="b1"></a>

RANDOMIZED-SELECT 使用[第 7.3 节](clrs-7-3.md)介绍的 RANDOMIZED-PARTITION 过程。与 RANDOMIZED-QUICKSORT 一样，它也是随机算法，因为其行为部分取决于随机数生成器的输出。RANDOMIZED-SELECT 过程返回数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中第 <em>i</em> 小的元素，其中 1 ≤ <em>i</em> ≤ <em>r</em> – <em>p</em> + 1。

<a id="b2"></a>

```
RANDOMIZED-SELECT(A, p, r, i)
1  if p == r
2      return A[p]   // 当 p == r 时，由 1 ≤ i ≤ r – p + 1 可知 i = 1
3  q = RANDOMIZED-PARTITION(A, p, r)
4  k = q – p + 1
5  if i == k
6      return A[q]   // 主元值就是答案
7  elseif i < k
8      return RANDOMIZED-SELECT(A, p, q – 1, i)
9  else return RANDOMIZED-SELECT(A, q + 1, r, i – k)
```

<a id="b3"></a>

[图 9.1](clrs-9-2.md#b4) 展示了 RANDOMIZED-SELECT 过程的工作原理。第 1 行检查是否到达递归的基本情形，即子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中只有一个元素。此时，<em>i</em> 必定等于 1，第 2 行直接将 <em>A</em>\[<em>p</em>\] 作为第 <em>i</em> 小的元素返回。否则，第 3 行调用 RANDOMIZED-PARTITION，把数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 划分成两个可能为空的子数组 <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]，使得 <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 中的每个元素都小于或等于 <em>A</em>\[<em>q</em>\]，而后者又小于 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 中的每个元素。（虽然分析时假定各元素互不相同，但即使有相等的元素，该过程仍能给出正确结果。）与快速排序一样，我们称 <em>A</em>\[<em>q</em>\] 为主元。第 4 行计算子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 的元素个数 <em>k</em>，也就是划分后较小一侧的元素个数再加 1，其中增加的 1 代表主元。第 5 行接着检查 <em>A</em>\[<em>q</em>\] 是否为第 <em>i</em> 小的元素。若是，则第 6 行返回 <em>A</em>\[<em>q</em>\]。否则，算法确定第 <em>i</em> 小的元素位于 <em>A</em>\[<em>p</em>: <em>q</em> – 1\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 这两个子数组中的哪一个。若 <em>i</em> &lt; <em>k</em>，则所求元素位于划分后较小的一侧，第 8 行递归地从该子数组中选出它。若 <em>i</em> &gt; <em>k</em>，则所求元素位于划分后较大的一侧。 我们已经知道有 <em>k</em> 个值小于 <em>A</em>\[<em>p</em> : <em>r</em>\] 中第 <em>i</em> 小的元素，它们就是 <em>A</em>\[<em>p</em> : <em>q</em>\] 中的各个元素。因此，所求元素是 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 中第 (<em>i</em> – <em>k</em>) 小的元素，第 9 行递归地找出该元素。从代码上看，似乎可以对含 0 个元素的子数组进行递归调用，但[练习 9.2-1](clrs-9-2.md#b35) 要求你证明这种情况不可能发生。

<a id="b4"></a>

<table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th></tr></thead><tbody><tr><td><span>A<sup>(0)</sup></span></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">19</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>14</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">15</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">13</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td></tr><tr><td><span>A<sup>(1)</sup></span></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>4</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">13</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(2)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>13</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(3)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>7</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(4)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>5</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">8</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">11</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">9</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">10</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(5)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">8</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">11</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">9</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">10</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr></tbody></table>



|   | p | r | i | 划分 | 是否有效？ |
| --- | --- | --- | --- | --- | --- |
| A<sup>(0)</sup> | 1 | 15 | 5 |   |   |
| A<sup>(1)</sup> | 1 | 12 | 5 | 1 | 否 |
| A<sup>(2)</sup> | 4 | 12 | 2 | 2 | 是 |
| A<sup>(3)</sup> | 4 | 11 | 2 | 3 | 否 |
| A<sup>(4)</sup> | 4 | 5 | 2 | 4 | 是 |
| A<sup>(5)</sup> | 5 | 5 | 1 | 5 | 是 |

<a id="b5"></a>

<strong>[图 9.1](clrs-9-2.md#b4)</strong> RANDOMIZED-SELECT 的执行过程。子数组 <em>A</em>\[<em>p</em>: <em>r</em>\] 随着一次次划分而逐步缩小，图中给出了每次递归调用时参数 <em>p</em>, <em>r</em> 和 <em>i</em> 的值。每一步递归中的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 用浅棕色表示，其中选作下一次划分主元的元素用深棕色表示。蓝色元素位于 <em>A</em>\[<em>p</em> : <em>r</em>\] 之外。答案是最下面的数组中的棕色元素，此时 <em>p</em> = <em>r</em> = 5 且 <em>i</em> = 1。[数组标号](clrs-9-2.md#b9) <em>A</em><sup>(0)</sup>, <em>A</em><sup>(1)</sup>，…，<em>A</em><sup>(5)</sup>、各次划分的编号以及哪些属于[有效划分](clrs-9-2.md#b10)，下文将逐一说明。

<a id="b6"></a>

即使只是求最小值，RANDOMIZED-SELECT 的最坏情况运行时间也是 Θ(<em>n</em><sup>2</sup>)，因为算法可能运气极差，每次都选取剩余元素中最大的一个作为划分的主元，直到只剩一个元素时才找到第 <em>i</em> 小的元素。在这种最坏情况下，每一步递归都只能排除主元。由于划分 <em>n</em> 个元素需要 Θ(<em>n</em>) 时间，最坏情况运行时间的递归式与 QUICKSORT 相同，为 <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + Θ(<em>n</em>)，其解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。不过，我们将看到，该算法的期望运行时间是线性的，而且由于算法采用了随机化方法，没有哪一种特定的输入必然导致最坏情况。

<a id="b7"></a>

为了直观地理解期望运行时间为何是线性的，不妨假设，算法每次随机选出的主元都落在剩余元素按序排列后的第二和第三个四分段中，也就是“中间一半”中。如果第 <em>i</em> 小的元素小于主元，则此后所有递归调用都不再考虑大于主元的元素。被排除的元素至少包括最大的四分之一，还可能更多。同理，如果第 <em>i</em> 小的元素大于主元，则此后所有递归调用都不再考虑小于主元的元素，其中至少包括最小的四分之一。因此，无论哪种情况，在此后的所有递归调用中，剩余元素中至少有 1/4 被排除，至多还有 3/4 需要考虑，即留在子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中。由于 RANDOMIZED-PARTITION 处理含 <em>n</em> 个元素的子数组需要 Θ(<em>n</em>) 时间，最坏情况运行时间的递归式为 <em>T</em> (<em>n</em>) = <em>T</em> (3<em>n</em>/4) + Θ(<em>n</em>)。根据主方法的情形 3（第 102 页的[定理 4.1](clrs-4-5.md#b8)），该递归式的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em>)。

<a id="b8"></a>

当然，主元未必每次都落在中间一半。由于主元是随机选取的，每次落在中间一半的概率约为 1/2。我们可以把选取主元的过程看作一次伯努利试验（见[第 C.4 节](clrs-c-4.md)），以主元落在中间一半为成功。因此，取得一次成功所需的期望试验次数可由几何分布求得，平均只需试验两次（见第 1197 页的式 (C.36)）。换言之，我们预计有一半的划分能使仍需考虑的元素个数至少减少 3/4，另有一半的划分效果没那么好。因此，划分次数的期望值至多是主元总落在中间一半时的两倍。每次额外划分的代价都比前一次划分小，所以期望运行时间仍为 Θ(<em>n</em>)。

> 校注　原文写作“至少减少 3/4”。按上段的四分位数分析，主元落在中间一半时，排除的元素至少占 1/4，仍需考虑的元素至多占 3/4。

<a id="b9"></a>

为了使上面的论证严谨起来，首先定义随机变量 <em>A</em><sup>(<em>j</em>)</sup>，表示经过 <em>j</em> 次划分后 <em>A</em> 中仍在考虑范围内的元素构成的集合（即调用 RANDOMIZED-SELECT 共 <em>j</em> 次后，子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素集合）。因此，<em>A</em><sup>(0)</sup> 由 <em>A</em> 中的所有元素组成。由于每次划分都会从考虑范围中排除至少一个元素，即主元，因此序列 |<em>A</em><sup>(0)</sup>|、|<em>A</em><sup>(1)</sup>|、|<em>A</em><sup>(2)</sup>|、… 严格递减。第 <em>j</em> 次划分之前，考虑范围内的元素构成集合 <em>A</em><sup>(<em>j</em>–1)</sup>，划分后仍在考虑范围内的元素构成集合 <em>A</em><sup>(<em>j</em>)</sup>。为方便起见，假设初始集合 <em>A</em><sup>(0)</sup> 是第 0 次“虚拟”划分的结果。

<a id="b10"></a>

如果 |<em>A</em><sup>(<em>j</em>)</sup>| ≤ (3/4)|<em>A</em><sup>(<em>j</em>–1)</sup>|，就称第 <em>j</em> 次划分为有效划分。[图 9.1](clrs-9-2.md#b4) 展示了一个示例数组对应的各个集合 <em>A</em><sup>(<em>j</em>)</sup> 以及各次划分是否有效。一次有效划分对应一次成功的伯努利试验。下面的引理表明，一次划分有效的可能性至少与无效的可能性一样大。

<a id="b11"></a>

> 引理 9.1

<a id="b12"></a>

一次划分有效的概率至少为 1/2。

<a id="b13"></a>

证明　一次划分是否有效取决于随机选出的主元。在前面的非形式化论证中，我们讨论过“中间一半”。现在来给出更精确的定义。对于含 <em>n</em> 个元素的子数组，其中间一半由除最小的 ⌈<em>n</em>/4⌉ – 1 个元素和最大的 ⌈<em>n</em>/4⌉ – 1 个元素以外的所有元素组成（即假如将子数组排好序，则除最前面的 ⌈<em>n</em>/4⌉ – 1 个元素和最后面的 ⌈<em>n</em>/4⌉ – 1 个元素以外的所有元素）。我们将证明，如果主元落在中间一半，就会产生一次有效划分，并且主元落在中间一半的概率至少为 1/2。

<a id="b14"></a>

不论主元落在哪里，划分之后，要么是所有大于主元的元素，要么是所有小于主元的元素，会连同主元本身一起被排除在考虑范围之外。因此，如果主元落在中间一半，那么划分之后，除了主元本身以外，还会有至少 ⌈<em>n</em>/4⌉ – 1 个小于主元的元素或至少 ⌈<em>n</em>/4⌉ – 1 个大于主元的元素被排除在考虑范围之外。也就是说，至少有 ⌈<em>n</em>/4⌉ 个元素不再考虑。仍在考虑范围内的元素至多有 <em>n</em> – ⌈<em>n</em>/4⌉ 个，根据第 70 页的[练习 3.3-2](clrs-3-3.md#b106)，这个数等于 ⌊3<em>n</em>/4⌋。由于 ⌊3<em>n</em>/4⌋ ≤ 3<em>n</em>/4，这次划分有效。

<a id="b15"></a>

为了求出随机选取的主元落在中间一半的概率的下界，我们先求它未落在中间一半的概率的上界。后一概率为

<a id="b16"></a>

$$
\begin{aligned}\frac{2\left(\left\lceil \frac{n}{4}\right\rceil-1\right)}n&\le\frac{2\left(\left(\frac{n}{4}+1\right)-1\right)}n&&\text{（由第 64 页的不等式（3.2））}\\&=\frac{\frac{n}{2}}n\\&=\frac{1}{2}\,.\end{aligned}
$$

<a id="b17"></a>

因此，主元落在中间一半的概率至少为 1/2，故一次划分有效的概率至少为 1/2。▪

<a id="b18"></a>

现在可以给出 RANDOMIZED-SELECT 的期望运行时间的界了。

<a id="b19"></a>

> 定理 9.2

<a id="b20"></a>

对于由 <em>n</em> 个互不相同的元素组成的输入数组，过程 RANDOMIZED-SELECT 的期望运行时间为 Θ(<em>n</em>)。

<a id="b21"></a>

证明　由于每次划分未必都有效，我们从 0 起给各次划分编号，用 〈<em>h</em><sub>0</sub>, <em>h</em><sub>1</sub>, <em>h</em><sub>2</sub>, … , <em>h</em><sub><em>m</em></sub>〉 表示所有有效划分的编号序列，即对 <em>k</em> = 0, 1, 2，…，<em>m</em>，第 <em>h</em><sub><em>k</em></sub> 次划分有效。有效划分的次数 <em>m</em> 虽是随机变量，却有上界，因为至多经过 ⌈log<sub>4/3</sub> <em>n</em>⌉ 次有效划分后，仍在考察范围内的元素就只剩一个。把虚拟的第 0 次划分视为有效划分，因而 <em>h</em><sub>0</sub> = 0。将 |A<sup>(h<sub>k</sub>)</sup>| 记作 <em>n</em><sub><em>k</em></sub>，其中 <em>n</em><sub>0</sub> = |<em>A</em><sup>(0)</sup>| 是原问题的规模。由于第 <em>h</em><sub><em>k</em></sub> 次划分有效，而且集合 <em>A</em><sup>(<em>j</em>)</sup> 的大小严格递减，所以对 <em>k</em> = 1, 2，…，<em>m</em>，有 n<sub>k</sub> = |A<sup>(h<sub>k</sub>)</sup>| ≤ (3/4)|A<sup>(h<sub>k−1</sub>)</sup>| = (3/4)n<sub>k−1</sub>。反复应用 <em>n</em><sub><em>k</em></sub> ≤ (3/4) <em>n</em><sub><em>k</em>–1</sub>，可得对 <em>k</em> = 0, 1, 2，…，<em>m</em>，有 <em>n</em><sub><em>k</em></sub> ≤ (3/4)<sup><em>k</em></sup><em>n</em><sub>0</sub>。

<a id="b22"></a>

![Figure 9.2 The sets within each generation in the proof of Theorem 9.2. Vertical lines …](../../assets/clrs/i5407.jpg)

<a id="b23"></a>

<strong>[图 9.2](clrs-9-2.md#b22)</strong> [定理 9.2](clrs-9-2.md#b19) 证明中各代所含的集合。竖线表示集合，线的高度表示集合的大小，也就是仍在考察范围内的元素数。每一代都以一次有效划分所得的集合 A<sup>(h<sub>k</sub>)</sup> 开始。这些集合用黑色绘出，大小至多是紧邻其左侧的集合的 3/4。橙色表示的集合都不是一代中的第一个集合。一代可以只含一个集合。第 <em>k</em> 代中的集合为 A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k+1</sub>−1)</sup>。各集合 A<sup>(h<sub>k</sub>)</sup> 的定义使得 |A<sup>(h<sub>k</sub>)</sup>| ≤ (3/4)|A<sup>(h<sub>k−1</sub>)</sup>| 成立。如果划分一直进行到第 <em>h</em><sub><em>m</em></sub> 代，那么集合 A<sup>(h<sub>m</sub>)</sup> 中至多还有一个元素在考察范围内。

> 校注　图 9.2 的图注在列举第 k 代的集合时，把首项 A^(hₖ) 连印了两次。按图下第一段的定义，首项只列一次，下一项是 A^(hₖ + 1)。

<a id="b24"></a>

如[图 9.2](clrs-9-2.md#b22) 所示，我们将集合序列 <em>A</em><sup>(<em>j</em>)</sup> 分成 <em>m</em> 代，每一代由连续若干次划分所得的集合组成，从某次有效划分所得的集合 A<sup>(h<sub>k</sub>)</sup> 开始，到下一次有效划分之前的最后一个集合 A<sup>(h<sub>k+1</sub>−1)</sup> 为止。这样，第 <em>k</em> 代中的集合为 A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k+1</sub>−1)</sup>。于是，对第 <em>k</em> 代中的每个元素集合 <em>A</em><sup>(<em>j</em>)</sup>，都有 |A<sup>(j)</sup>| ≤ |A<sup>(h<sub>k</sub>)</sup>| = n<sub>k</sub> ≤ (3/4)<sup>k</sup>n<sub>0</sub>。

<a id="b25"></a>

接下来，定义随机变量

<a id="b26"></a>

$$
X_{k} = h_{k + 1} - h_{k}
$$

<a id="b27"></a>

其中 <em>k</em> = 0, 1, 2，…，<em>m</em> – 1。也就是说，<em>X</em><sub><em>k</em></sub> 是第 <em>k</em> 代中的集合数，因此第 <em>k</em> 代中的集合为 A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k</sub>+X<sub>k</sub>−1)</sup>。

> 校注　本段列举第 k 代的集合时也重印了首项 A^(hₖ)。由上式可知，这一代共有 Xₖ 个集合，编号从 hₖ 到 hₖ + Xₖ − 1，首项只计一次。

<a id="b28"></a>

由[引理 9.1](clrs-9-2.md#b11) 可知，一次划分有效的概率至少为 1/2。实际概率还要高一些，因为即使主元没有落在中间一半，只要第 <em>i</em> 小的元素恰好落在划分中较小的那一端，划分也有效。不过，我们只用 1/2 这个下界即可。由式 (C.36) 可得，对于 <em>k</em> = 0, 1, 2，…，<em>m</em> – 1，有 E\[<em>X</em><sub><em>k</em></sub>\] ≤ 2。

<a id="b29"></a>

由于比较占据了运行时间的主要部分，我们来推导划分过程中比较总次数的上界。既然要求的是上界，就假设递归一直进行到只剩一个元素仍在考察范围内为止。第 <em>j</em> 次划分取出仍在考察范围内的元素组成的集合 <em>A</em><sup>(<em>j</em>–1)</sup>，把随机选取的主元与其他 |<em>A</em><sup>(<em>j</em>–1)</sup>| – 1 个元素逐一比较，因此第 <em>j</em> 次划分所做的比较少于 |<em>A</em><sup>(<em>j</em>–1)</sup>| 次。第 <em>k</em> 代中各集合的大小为 |A<sup>(h<sub>k</sub>)</sup>|, |A<sup>(h<sub>k</sub>+1)</sup>|, …, |A<sup>(h<sub>k</sub>+X<sub>k</sub>−1)</sup>|。因此，划分过程中的比较总次数小于

<a id="b30"></a>

$$
\begin{aligned}\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}|A^{(j)}|&\le\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}|A^{(h_k)}|\\&=\sum_{k=0}^{m-1}X_k|A^{(h_k)}|\\&\le\sum_{k=0}^{m-1}X_k\left(\frac34\right)^kn_0\,.\end{aligned}
$$

<a id="b31"></a>

由于 E\[<em>X</em><sub><em>k</em></sub>\] ≤ 2，划分过程中的期望比较总次数小于

<a id="b32"></a>

$$
\begin{aligned}\mathrm E\left[\sum_{k=0}^{m-1}X_k\left(\frac34\right)^k n_0\right]&=\sum_{k=0}^{m-1}\mathrm E\left[X_k\left(\frac34\right)^k n_0\right]&&\text{（由期望的线性性质）}\\&=n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\mathrm E[X_k]\\&\le2n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\\&<2n_0\sum_{k=0}^\infty\left(\frac34\right)^k\\&=8n_0&&\text{（由第 1142 页的式（A.7））}\,.\end{aligned}
$$

<a id="b33"></a>

由于 <em>n</em><sub>0</sub> 是原数组 <em>A</em> 的大小，可以得出结论，RANDOMIZED-SELECT 的期望比较次数为 <em>O</em>(<em>n</em>)，因而期望运行时间也是如此。第一次调用 RANDOMIZED-PARTITION 时要检查全部 <em>n</em> 个元素，因此得到下界 Ω(<em>n</em>)。故期望运行时间为 Θ(<em>n</em>)。▪

<a id="b34"></a>

### 练习

<a id="b35"></a>

<strong>9.2-1</strong> 证明 RANDOMIZED-SELECT 绝不会对长度为 0 的数组进行递归调用。

[答案](clrs-sup-3-s-9-2-1.md#b0) · [手册](clrs-sup-2-s-9-2-1.md#b0)

<a id="b36"></a>

<strong>9.2-2</strong> 写出 RANDOMIZED-SELECT 的迭代版本。

[答案](clrs-sup-3-s-9-2-2.md#b0) · [手册](clrs-sup-2-s-9-2-2.md#b0)

<a id="b37"></a>

<strong>9.2-3</strong> 假设用 RANDOMIZED-SELECT 选出数组 <em>A</em> = 〈2, 3, 0, 5, 7, 9, 1, 8, 6, 4〉 的最小元素。描述一个使 RANDOMIZED-SELECT 出现最坏情况性能的划分序列。

<a id="b38"></a>

<strong>9.2-4</strong> 论证 RANDOMIZED-SELECT 的期望运行时间与输入数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中元素的次序无关。也就是说，输入数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 的任意排列所对应的期望运行时间都相同。（提示　对输入数组的长度 <em>n</em> 作归纳论证。）

[答案](clrs-sup-3-s-9-2-4.md#b0) · [手册](clrs-sup-2-s-9-2-4.md#b0)
