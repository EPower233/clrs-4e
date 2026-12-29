# 2.3 算法设计

原版第 64–78 页 · [English](../en/clrs-2-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-2-4.md#b0) · [手册](clrs-sup-2-l-2-4.md#b0)

参校 · 中文第 3 版 · 2.3 设计算法 · 第 30 页

<a id="b0"></a>

算法设计有多种技术可供选择。插入排序采用增量法，即对于每个元素 <em>A</em>\[<em>i</em>\]，在子数组 <em>A</em>\[1 : <em>i</em> – 1\] 已经排好序的前提下，将它插到子数组 <em>A</em>\[1 : <em>i</em>\] 中恰当的位置。

<a id="b1"></a>

本节考察另一种设计方法，称为“分治法”，我们将在[第 4 章](clrs-4.md)更详细地探讨它。我们将用分治法设计一种排序算法，它在最坏情况下的运行时间远少于插入排序。采用分治法的算法有一个优点，即利用[第 4 章](clrs-4.md)将要探讨的技术，往往很容易分析其运行时间。

<a id="b2"></a>

### 2.3.1 分治法

<a id="b3"></a>

许多实用的算法都具有递归结构。为了求解给定问题，它们会递归一次或多次（即调用自身），以处理密切相关的子问题。这些算法通常采用分治法，把原问题分解为几个与之相似但规模较小的子问题，递归地求解这些子问题，然后将子问题的解合并，得到原问题的解。

<a id="b4"></a>

用分治法求解问题时，若问题规模足够小，就到了<strong>基本情形</strong>，可以直接求解，无须递归。否则就处于<strong>递归情形</strong>，需要执行以下三个步骤。

<a id="b5"></a>

<strong>分解。</strong> 把原问题分解成一个或多个子问题，每个子问题都是同一问题的一个规模更小的实例。

<a id="b6"></a>

<strong>解决。</strong> 递归地求解各个子问题。

<a id="b7"></a>

<strong>合并。</strong> 把各个子问题的解合并起来，得到原问题的解。

<a id="b8"></a>

<strong>归并排序</strong>算法遵循分治法的这三个步骤。它每一步都对子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 排序，从整个数组 <em>A</em>\[1 : <em>n</em>\] 开始，逐层递归，处理越来越小的子数组。归并排序的工作方式如下。

<a id="b9"></a>

<strong>分解。</strong> 把待排序的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 分成两个相邻的子数组，每个子数组的规模约为原来的一半。为此，先计算 <em>A</em>\[<em>p</em> : <em>r</em>\] 的中点 <em>q</em>（取 <em>p</em> 和 <em>r</em> 的平均值并向下取整），再把 <em>A</em>\[<em>p</em> : <em>r</em>\] 分成子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]。

<a id="b10"></a>

<strong>解决。</strong> 递归地用归并排序分别排好两个子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]。

<a id="b11"></a>

<strong>合并。</strong> 将两个已排好序的子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 归并回 <em>A</em>\[<em>p</em> : <em>r</em>\]，得到排好序的结果。

<a id="b12"></a>

当待排序的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 只有 1 个元素，即 <em>p</em> 等于 <em>r</em> 时，递归就“触底”了，也就是到达了基本情形。正如我们在论证 INSERTION-SORT 的循环不变式的初始化性质时所指出的，只有一个元素的子数组总是有序的。

<a id="b13"></a>

归并排序算法的关键操作发生在“合并”这一步，即将两个相邻的有序子数组归并起来。辅助过程 [MERGE](clrs-2-3.md#b17)(<em>A</em>, <em>p</em>, <em>q</em>, <em>r</em>) 执行归并操作，其中 <em>A</em> 是一个数组，<em>p</em>, <em>q</em> 和 <em>r</em> 是数组下标，且满足 <em>p</em> ≤ <em>q</em> &lt; <em>r</em>。该过程假设相邻的子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 已经递归地排好序。它把这两个有序子数组归并为一个有序子数组，替换当前的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\]。

<a id="b14"></a>

为了理解 MERGE 过程如何工作，我们再来看看扑克牌的例子。假设桌上有两叠正面朝上的牌，每叠牌都已排好序，点数最小的牌在最上面。你想把这两叠牌归并成一叠有序的输出牌，正面朝下放在桌上。基本步骤是从两叠正面朝上的牌各自最上面的那张牌中选出点数较小的一张，从所在牌堆取走它（于是露出新的一张顶牌），正面朝下放到输出牌堆上。重复这一步骤，直到其中一个输入牌堆为空。这时只要把另一个输入牌堆中剩下的牌整叠翻过来，正面朝下放到输出牌堆上即可。

<a id="b15"></a>

想一想，归并两叠已排好序的牌需要多长时间。每个基本步骤只比较两张顶牌，因而耗时为常数。如果起初两叠有序的牌各有 <em>n</em>/2 张，那么基本步骤至少要执行 <em>n</em>/2 次（因为无论哪一叠牌先取空，其中的每张牌都曾与另一叠中的某张牌比较，并被判定为较小者），至多执行 <em>n</em> 次（确切地说，至多 <em>n</em> – 1 次，因为执行 <em>n</em> – 1 个基本步骤之后，必有一叠牌已取空）。每个基本步骤耗时为常数，而基本步骤的总数介于 <em>n</em>/2 和 <em>n</em> 之间，因此可以说归并所需的时间与 <em>n</em> 大致成正比。也就是说，归并需要 Θ(<em>n</em>) 时间。

<a id="b16"></a>

具体而言，MERGE 过程的工作方式如下。它把两个子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 分别复制到临时数组 <em>L</em> 和 <em>R</em>（分别表示“左”和“右”）中，然后把 <em>L</em> 和 <em>R</em> 中的值归并回 <em>A</em>\[<em>p</em> : <em>r</em>\]。第 1 行和第 2 行分别计算子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 的长度 <em>n</em><sub><em>L</em></sub> 和 <em>n</em><sub><em>R</em></sub>。接着，第 3 行创建数组 <em>L</em>\[0 : <em>n</em><sub><em>L</em></sub> – 1\] 和 <em>R</em>\[0 : <em>n</em><sub><em>R</em></sub> – 1\]，长度分别为 <em>n</em><sub><em>L</em></sub> 和 <em>n</em><sub><em>R</em></sub>。[<sup>12</sup>](clrs-2-notes.md#b16) 第 4–5 行的 <strong>for</strong> 循环把子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 复制到 <em>L</em> 中，第 6–7 行的 <strong>for</strong> 循环把子数组 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 复制到 <em>R</em> 中。

<a id="b17"></a>

```
MERGE(A, p, q, r)
 1  n_{L} = q – p + 1   // A[p : q] 的长度
 2  n_{R} = r – q   // A[q + 1 : r] 的长度
 3  let L[0 : n_{L} – 1] and R[0 : n_{R} – 1] be new arrays
 4  for i = 0 to n_{L} – 1   // 将 A[p : q] 复制到 L[0 : n_{L} – 1]
 5      L[i] = A[p + i]
 6  for j = 0 to n_{R} – 1   // 将 A[q + 1 : r] 复制到 R[0 : n_{R} – 1]
 7      R[j] = A[q + j + 1]
 8  i = 0   // i 指向 L 中剩余的最小元素
 9  j = 0   // j 指向 R 中剩余的最小元素
10  k = p   // k 指向 A 中待填入元素的位置
11  // 只要数组 L 和 R 中都还有尚未归并的元素，就将尚未归并的最小元素复制回 A[p : r]。
12  while i < n_{L} and j < n_{R}
13      if L[i] ≤ R[j]
14          A[k] = L[i]
15          i = i + 1
16      else A[k] = R[j]
17          j = j + 1
18      k = k + 1
19  // 遍历完 L 和 R 中的一个数组后，将另一个数组的剩余部分复制到 A[p : r] 的末尾。
20  while i < n_{L}
21      A[k] = L[i]
22      i = i + 1
23      k = k + 1
24  while j < n_{R}
25      A[k] = R[j]
26      j = j + 1
27      k = k + 1
```

<a id="b18"></a>

第 8–18 行执行[图 2.3](clrs-2-3.md#b19) 所示的基本步骤。第 12–18 行的 <strong>while</strong> 循环反复从 <em>L</em> 和 <em>R</em> 中找出尚未复制回 <em>A</em>\[<em>p</em> : <em>r</em>\] 的最小值，并将它复制回去。正如注释所示，下标 <em>k</em> 给出 <em>A</em> 中当前要填入值的位置，下标 <em>i</em> 和 <em>j</em> 分别给出 <em>L</em> 和 <em>R</em> 中剩余最小值的位置。最终，<em>L</em> 或 <em>R</em> 中的值会全部复制回 <em>A</em>\[<em>p</em> : <em>r</em>\]，循环随之终止。如果循环因 <em>R</em> 中的值已全部复制回去而终止，即 <em>j</em> 等于 <em>n</em><sub><em>R</em></sub>，那么 <em>i</em> 仍小于 <em>n</em><sub><em>L</em></sub>，因此 <em>L</em> 中还有一些值尚未复制回去，这些值是 <em>L</em> 和 <em>R</em> 两个数组中最大的几个值。此时，第 20–23 行的 <strong>while</strong> 循环把 <em>L</em> 中剩余的值复制到 <em>A</em>\[<em>p</em> : <em>r</em>\] 的最后几个位置。由于 <em>j</em> 等于 <em>n</em><sub><em>R</em></sub>，第 24–27 行的 <strong>while</strong> 循环迭代 0 次。反过来，如果第 12–18 行的 <strong>while</strong> 循环因 <em>i</em> 等于 <em>n</em><sub><em>L</em></sub> 而终止，那么 <em>L</em> 中的所有值均已复制回 <em>A</em>\[<em>p</em> : <em>r</em>\]，第 24–27 行的 <strong>while</strong> 循环将 <em>R</em> 中剩余的值复制回 <em>A</em>\[<em>p</em> : <em>r</em>\] 的末尾。

<a id="b19"></a>

![Figure 2.3 The operation of the while loop in lines 8–18 in the call MERGE(A, 9, 12, 16…](../../assets/merge-redraw/i1698.svg)

分步图　[(a)](../../assets/merge-redraw/i1698-a.svg) · [(b)](../../assets/merge-redraw/i1698-b.svg) · [(c)](../../assets/merge-redraw/i1698-c.svg) · [(d)](../../assets/merge-redraw/i1698-d.svg) · [(e)](../../assets/merge-redraw/i1698-e.svg) · [(f)](../../assets/merge-redraw/i1698-f.svg) · [(g)](../../assets/merge-redraw/i1698-g.svg) · [(h)](../../assets/merge-redraw/i1698-h.svg)

<a id="b20"></a>

<strong>[图 2.3](clrs-2-3.md#b19)</strong> 子数组 <em>A</em>\[9 : 16\] 包含值 〈2, 4, 6, 7, 1, 2, 3, 5〉。本图展示调用 [MERGE](clrs-2-3.md#b17)(<em>A</em>, 9, 12, 16) 时第 8–10 行的初始化操作和第 12–18 行 <strong>while</strong> 循环的执行过程。为数组 <em>L</em> 和 <em>R</em> 分配空间并将数据复制到其中后，数组 <em>L</em> 包含 〈2, 4, 6, 7〉，数组 <em>R</em> 包含 〈1, 2, 3, 5〉。<em>A</em> 中的浅褐色位置存放的是最终值，<em>L</em> 和 <em>R</em> 中的浅褐色位置存放的是尚未复制回 <em>A</em> 的值。所有浅褐色位置中的值合在一起，始终恰好是 <em>A</em>\[9 : 16\] 中原有的那些值。<em>A</em> 中的蓝色位置存放的是将被覆盖的值，<em>L</em> 和 <em>R</em> 中的深色位置存放的是已经复制回 <em>A</em> 的值。(a)–(g) 第 12–18 行循环每次迭代前的数组 <em>A</em>, <em>L</em> 和 <em>R</em> 及其各自的下标 <em>k</em>, <em>i</em> 和 <em>j</em>。在图 (g) 所示的时刻，<em>R</em> 中的所有值都已复制回 <em>A</em>（此时 <em>j</em> 等于 <em>R</em> 的长度），因而第 12–18 行的 <strong>while</strong> 循环终止。(h) 过程终止时的数组和下标。第 20–23 行和第 24–27 行的 <strong>while</strong> 循环将 <em>L</em> 和 <em>R</em> 中剩余的值复制回 <em>A</em>，这些值是 <em>A</em>\[9 : 16\] 中原有的最大的那些值。在本例中，第 20–23 行把 <em>L</em>\[2 : 3\] 复制到 <em>A</em>\[15 : 16\] 中。由于 <em>R</em> 中的所有值都已复制回 <em>A</em>，第 24–27 行的 <strong>while</strong> 循环迭代了 0 次。此时，子数组 <em>A</em>\[9 : 16\] 已排好序。

> 校注　原书图 2.3(c) 将 R\[0\] 标为蓝色。此时 R\[0\] 的值 1 已写回 A\[9\]，j 已移到 1。这里按图例改为深色，与 (b)、(d) 保持一致。

<a id="b21"></a>

要看出 MERGE 过程的运行时间为 Θ(<em>n</em>)（其中 <em>n</em> = <em>r</em> – <em>p</em> + 1[<sup>13</sup>](clrs-2-notes.md#b17)），只需注意到第 1–3 行和第 8–10 行中的每一行都只需常量时间，而第 4–7 行的 <strong>for</strong> 循环需要 Θ(<em>n</em><sub><em>L</em></sub> + <em>n</em><sub><em>R</em></sub>) = Θ(<em>n</em>) 时间。[<sup>14</sup>](clrs-2-notes.md#b18) 要计算第 12–18 行、第 20–23 行和第 24–27 行这 3 个 <strong>while</strong> 循环的耗时，请注意，这些循环每迭代一次，都恰好将一个值从 <em>L</em> 或 <em>R</em> 复制回 <em>A</em>，而且每个值都恰好被复制回 <em>A</em> 一次。因此，这 3 个循环总共迭代 <em>n</em> 次。由于这 3 个循环的每次迭代都只需常量时间，花在这 3 个循环上的总时间为 Θ(<em>n</em>)。

<a id="b22"></a>

现在可以把 MERGE 过程用作归并排序算法的子程序了。过程 [MERGE-SORT](clrs-2-3.md#b24)(<em>A</em>, <em>p</em>, <em>r</em>) 对子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素进行排序。如果 <em>p</em> 等于 <em>r</em>，子数组就只有 1 个元素，因此它已经排好序。否则必有 <em>p</em> &lt; <em>r</em>，MERGE-SORT 依次执行分解、解决和合并三个步骤。分解步骤只需计算出一个下标 <em>q</em>，把 <em>A</em>\[<em>p</em> : <em>r</em>\] 分成两个相邻的子数组，即含有 ⌈<em>n</em>/2⌉ 个元素的 <em>A</em>\[<em>p</em> : <em>q</em>\] 和含有 ⌊<em>n</em>/2⌋ 个元素的 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]。[<sup>15</sup>](clrs-2-notes.md#b19) 初始调用 MERGE-SORT(<em>A,</em> 1, <em>n</em>) 对整个数组 <em>A</em>\[1 : <em>n</em>\] 进行排序。

<a id="b23"></a>

[图 2.4](clrs-2-3.md#b30) 说明了当 <em>n</em> = 8 时这个过程如何运行，也展示了分解与归并各步骤的执行顺序。算法递归地分解数组，直至得到只含 1 个元素的子数组。在合并步骤中，先将只含 1 个元素的子数组两两归并，形成长度为 2 的有序子数组，再将它们归并成长度为 4 的有序子数组，最后归并成长度为 8 的有序子数组。如果 <em>n</em> 不是 2 的整数次幂，那么某些分解步骤会产生长度相差 1 的子数组。（例如，分解长度为 7 的子数组时，一个子数组长为 4，另一个长为 3。）不管要归并的两个子数组各有多长，归并总共 <em>n</em> 个元素所需的时间都是 Θ(<em>n</em>)。

<a id="b24"></a>

```
MERGE-SORT(A, p, r)
1  if p ≥ r   // 只有零个或一个元素吗？
2      return
3  q = ⌊(p + r)/2⌋   // A[p : r] 的中点
4  MERGE-SORT(A, p, q)   // 递归地对 A[p : q] 排序
5  MERGE-SORT(A, q + 1, r)   // 递归地对 A[q + 1 : r] 排序
6  // 将 A[p : q] 和 A[q + 1 : r] 归并到 A[p : r] 中。
7  MERGE(A, p, q, r)
```

<a id="b25"></a>

### 2.3.2 分治算法分析

<a id="b26"></a>

当算法中含有递归调用时，往往可以用递归方程（简称递归式）来描述它的运行时间。递归式用同一算法在较小规模输入上的运行时间来表示求解规模为 <em>n</em> 的问题所需的总运行时间。然后就能借助数学工具求解递归式，给出算法性能的界。

<a id="b27"></a>

根据分治法的 3 个基本步骤，就能自然地得出描述分治算法运行时间的递归式。与分析插入排序时一样，用 <em>T</em> (<em>n</em>) 表示求解规模为 <em>n</em> 的问题的最坏情况运行时间。如果问题规模足够小，比如对于某个常数 <em>n</em><sub>0</sub> &gt; 0 有 <em>n</em> &lt; <em>n</em><sub>0</sub>，那么直接求解只需常量时间，记为 Θ(1)。[<sup>16</sup>](clrs-2-notes.md#b20) 假设将问题分解后得到 <em>a</em> 个子问题，每个子问题的规模为 <em>n</em>/<em>b</em>，即原问题规模的 1/<em>b</em>。对于归并排序，<em>a</em> 和 <em>b</em> 都是 2，但我们还会看到其他一些分治算法满足 <em>a</em> ≠ <em>b</em>。求解一个规模为 <em>n</em>/<em>b</em> 的子问题需要 <em>T</em> (<em>n</em>/<em>b</em>) 时间，因此求解全部 <em>a</em> 个子问题需要 aT(<em>n</em>/<em>b</em>) 时间。如果将问题分解为子问题需要 <em>D</em>(<em>n</em>) 时间，而将子问题的解合并成原问题的解需要 <em>C</em>(<em>n</em>) 时间，就得到如下递归式：

<a id="b28"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{若 }n<n_0\,,\\D(n)+aT\left(\frac{n}{b}\right)+C(n)&\text{其他情况}\,.\end{cases}
$$

<a id="b29"></a>

[第 4 章](clrs-4.md)将介绍如何求解这种形式的常见递归式。

<a id="b30"></a>

![Figure 2.4 The operation of merge sort on the array A with length 8 that initially cont…](../../assets/merge-redraw/i1716-zh.svg)

<a id="b31"></a>

<strong>[图 2.4](clrs-2-3.md#b30)</strong> [归并排序](clrs-2-3.md#b24)在长度为 8、初始序列为 〈12, 3, 7, 9, 14, 6, 11, 2〉 的数组 <em>A</em> 上的执行过程。指向各个子数组的下标 <em>p</em>, <em>q</em> 和 <em>r</em> 标在其取值上方。斜体数字表示初始调用 MERGE-SORT (<em>A,</em> 1, 8) 之后，调用 MERGE-SORT 和 MERGE 过程的顺序。

<a id="b32"></a>

有时，分解步骤得到的子问题规模 <em>n</em>/<em>b</em> 并非整数。例如，过程 MERGE-SORT 把规模为 <em>n</em> 的问题分解成规模分别为 ⌈<em>n</em>/2⌉ 和 ⌊<em>n</em>/2⌋ 的子问题。由于 ⌈<em>n</em>/2⌉ 与 ⌊<em>n</em>/2⌋ 最多相差 1，在 <em>n</em> 很大时，这一差距与把 <em>n</em> 除以 2 带来的变化相比微不足道，所以我们不妨粗略一些，把两者的规模都当作 <em>n</em>/2。正如[第 4 章](clrs-4.md)将要讨论的，略去向下取整和向上取整的这种简化做法，通常不会影响分治递归式的解的增长阶。

<a id="b33"></a>

我们还约定省略递归式的基本情形，[第 4 章](clrs-4.md)也会更详细地讨论这一点。

<a id="b34"></a>

原因在于，基本情形几乎总是 <em>T</em>(<em>n</em>) = Θ(1)，其成立条件为对某个常量 <em>n</em><sub>0</sub> &gt; 0 有 <em>n</em> &lt; <em>n</em><sub>0</sub>。这是因为算法在规模为常量的输入上的运行时间是常量。采用这个约定，可以省去许多不必要的书写。

<a id="b35"></a>

### 归并排序分析

<a id="b36"></a>

下面来建立 <em>T</em> (<em>n</em>) 的递归式，它表示归并排序对 <em>n</em> 个数排序时的最坏情况运行时间。

<a id="b37"></a>

分解：分解步骤只需计算子数组的中点，耗费常量时间。因此，<em>D</em>(<em>n</em>) = Θ(1)。

<a id="b38"></a>

解决：递归地求解两个规模均为 <em>n</em>/2 的子问题，所需的运行时间为 2<em>T</em> (<em>n</em>/2)（如前所述，略去向下取整和向上取整）。

<a id="b39"></a>

合并：由于对含有 <em>n</em> 个元素的子数组执行 MERGE 过程需要 Θ(<em>n</em>) 时间，因此 <em>C</em>(<em>n</em>) = Θ(<em>n</em>)。

<a id="b40"></a>

在分析归并排序时，把函数 <em>D</em>(<em>n</em>) 和 <em>C</em>(<em>n</em>) 相加，就是把一个 Θ(<em>n</em>) 函数和一个 Θ(1) 函数相加。两者之和是 <em>n</em> 的线性函数。也就是说，当 <em>n</em> 很大时，这个和大致与 <em>n</em> 成正比，因此归并排序中分解与合并的时间之和为 Θ(<em>n</em>)。将 Θ(<em>n</em>) 与解决步骤所需的 2<em>T</em> (<em>n</em>/2) 项相加，就得到归并排序的最坏情况运行时间 <em>T</em> (<em>n</em>) 的递归式：

<a id="b41"></a>

$$
T(n)=2T\left(\frac{n}{2}\right)+\Theta(n)\,.\tag{2.3}
$$

<a id="b42"></a>

[第 4 章](clrs-4.md)将介绍“主定理”，由此可得 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。[<sup>17</sup>](clrs-2-notes.md#b21) 与最坏情况运行时间为 Θ(<em>n</em><sup>2</sup>) 的插入排序相比，归并排序用因子 lg <em>n</em> 替换了因子 <em>n</em>。由于对数函数比任何线性函数增长得都慢，这笔交换很划算。当输入规模足够大时，最坏情况运行时间为 Θ(<em>n</em> lg <em>n</em>) 的归并排序优于最坏情况运行时间为 Θ(<em>n</em><sup>2</sup>) 的插入排序。

<a id="b43"></a>

不过，要直观地理解为什么递归式 [(2.3)](clrs-2-3.md#b41) 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)，并不需要借助主定理。为简单起见，假设 <em>n</em> 是 2 的整数次幂，省略的基本情形是 <em>n</em> = 1。那么，递归式 [(2.3)](clrs-2-3.md#b41) 实质上就是

<a id="b44"></a>

$$
T(n)=\begin{cases}c_1&\text{若 }n=1\,,\\2T\left(\frac{n}{2}\right)+c_2n&\text{若 }n>1\,,\end{cases}\tag{2.4}
$$

<a id="b45"></a>

其中，常量 <em>c</em><sub>1</sub> &gt; 0 表示求解规模为 1 的问题所需的时间，<em>c</em><sub>2</sub> &gt; 0 表示分解和合并步骤中每个数组元素所需的时间。[<sup>18</sup>](clrs-2-notes.md#b22)

<a id="b46"></a>

[图 2.5](clrs-2-3.md#b49) 展示了求解递归式 [(2.4)](clrs-2-3.md#b44) 的一种方法。图（a）给出 <em>T</em> (<em>n</em>)，图（b）将其展开成一棵表示该递归式的等价树。<em>c</em><sub>2</sub><em>n</em> 项表示递归最顶层的分解与合并代价，根结点的两棵子树分别对应两个规模较小的递归式 <em>T</em> (<em>n</em>/2)。图（c）将 <em>T</em> (<em>n</em>/2) 展开，使这一过程又前进了一步。在递归的第二层，两个结点各自的分解与合并代价为 <em>c</em><sub>2</sub><em>n</em>/2。按照递归式确定的组成部分继续展开树中每个结点，直到问题规模减小为 1，此时每个问题的代价为 <em>c</em><sub>1</sub>。图（d）展示了由此得到的递归树。

<a id="b47"></a>

接下来，把树中每一层各结点的代价相加。顶层的总代价为 <em>c</em><sub>2</sub><em>n</em>，下一层的总代价为 <em>c</em><sub>2</sub>(<em>n</em>/2) + <em>c</em><sub>2</sub>(<em>n</em>/2) = <em>c</em><sub>2</sub><em>n</em>，再下一层的总代价为 <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) = <em>c</em><sub>2</sub><em>n</em>，依此类推。每层的结点数是上一层的两倍，但每个结点的代价只有上一层结点的一半。从一层到下一层，翻倍和减半恰好抵消，因此各层的代价相同，都是 <em>c</em><sub>2</sub><em>n</em>。一般地，距顶层 <em>i</em> 层的那一层有 2<sup><em>i</em></sup> 个结点，每个结点的代价为 <em>c</em><sub>2</sub>(<em>n</em>/2<sup><em>i</em></sup>)，所以顶层以下第 <em>i</em> 层的总代价为 2<sup><em>i</em></sup> · <em>c</em><sub>2</sub>(<em>n</em>/2<sup><em>i</em></sup>) = <em>c</em><sub>2</sub><em>n</em>。最底层有 <em>n</em> 个结点，每个结点的代价为 <em>c</em><sub>1</sub>，总代价为 <em>c</em><sub>1</sub><em>n</em>。

<a id="b48"></a>

[图 2.5](clrs-2-3.md#b49) 中递归树的总层数为 lg <em>n</em> + 1，其中 <em>n</em> 是叶结点数，对应于输入规模。用一个非形式化的归纳论证便能说明这一点。基本情形为 <em>n</em> = 1，此时树只有 1 层。由于 lg 1 = 0，lg <em>n</em> + 1 给出了正确的层数。现在做归纳假设，设具有 2<sup><em>i</em></sup> 个叶结点的递归树的层数为 lg 2<sup><em>i</em></sup> + 1 = <em>i</em> + 1（因为对任意 <em>i</em>，都有 lg 2<sup><em>i</em></sup> = <em>i</em>）。由于假设输入规模是 2 的整数次幂，接下来要考虑的输入规模就是 2<sup><em>i</em> + 1</sup>。有 <em>n</em> = 2<sup><em>i</em> + 1</sup> 个叶结点的树比有 2<sup><em>i</em></sup> 个叶结点的树多 1 层，因此总层数为 (<em>i</em> + 1) + 1 = lg 2<sup><em>i</em> + 1</sup> + 1。

<a id="b49"></a>

![Figure 2.5 How to construct a recursion tree for the recurrence (2.4). Part (a) shows T…](../../assets/credA/i1734-zh.svg)

<a id="b50"></a>

<strong>[图 2.5](clrs-2-3.md#b49)</strong> 如何为递归式 [(2.4)](clrs-2-3.md#b44) 构造递归树。图（a）给出 <em>T</em> (<em>n</em>)，图（b）～（d）将它逐步展开，形成递归树。图（d）中完全展开的树有 lg <em>n</em> + 1 层。叶结点之上的每一层的总代价均为 <em>c</em><sub>2</sub><em>n</em>，叶结点所在层的代价为 <em>c</em><sub>1</sub><em>n</em>。因此，总代价为 <em>c</em><sub>2</sub><em>n</em> lg <em>n</em> + <em>c</em><sub>1</sub><em>n</em> = Θ(<em>n</em> lg <em>n</em>)。

<a id="b51"></a>

要计算递归式 [(2.4)](clrs-2-3.md#b44) 所表示的总代价，只需把所有层的代价加起来。递归树有 lg <em>n</em> + 1 层。叶结点之上的各层代价均为 <em>c</em><sub>2</sub><em>n</em>，叶结点所在层的代价为 <em>c</em><sub>1</sub><em>n</em>，故总代价为 <em>c</em><sub>2</sub><em>n</em> lg <em>n</em> + <em>c</em><sub>1</sub><em>n</em> = Θ(<em>n</em> lg <em>n</em>)。

<a id="b52"></a>

### 练习

<a id="b53"></a>

<strong>2.3-1</strong> 仿照[图 2.4](clrs-2-3.md#b30)，图示说明归并排序在初始序列为 〈3, 41, 52, 26, 38, 57, 9, 49〉 的数组上的执行过程。

<a id="b54"></a>

<strong>2.3-2</strong> 过程 MERGE-SORT 第 1 行的判断条件写作“<strong>if</strong> <em>p</em> ≥ <em>r</em>”，而非“<strong>if</strong> <em>p</em> ≠ <em>r</em>”。如果调用 MERGE-SORT 时有 <em>p</em> &gt; <em>r</em>，那么子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 为空。论证只要初始调用 MERGE-SORT (<em>A,</em> 1, <em>n</em>) 满足 <em>n</em> ≥ 1，判断条件“<strong>if</strong> <em>p</em> ≠ <em>r</em>”就足以保证任何递归调用都不会出现 <em>p</em> &gt; <em>r</em> 的情形。

[答案](clrs-sup-3-s-2-3-2.md#b0) · [手册](clrs-sup-2-s-2-3-2.md#b0)

<a id="b55"></a>

<strong>2.3-3</strong> 为 MERGE 过程第 12–18 行的 <strong>while</strong> 循环给出一个循环不变式。说明如何利用它以及第 20–23 行和第 24–27 行的 <strong>while</strong> 循环证明 MERGE 过程的正确性。

[答案](clrs-sup-3-s-2-3-3.md#b0) · [手册](clrs-sup-2-s-2-3-3.md#b0)

<a id="b56"></a>

<strong>2.3-4</strong> 用数学归纳法证明，当 <em>n</em> ≥ 2 且恰为 2 的整数次幂时，递归式

[答案](clrs-sup-3-s-2-3-4.md#b0) · [手册](clrs-sup-2-s-2-3-4.md#b0)

<a id="b57"></a>

$$
T(n)=\begin{cases}2&\text{若 }n=2\,,\\2T\left(\frac{n}{2}\right)+n&\text{若 }n>2\end{cases}
$$

<a id="b58"></a>

$$
\text{的解为 }T(n)=n\lg n\text{。}
$$

<a id="b59"></a>

<strong>2.3-5</strong> 也可以把插入排序看作一种递归算法。为了对 <em>A</em>\[1 : <em>n</em>\] 排序，先递归地对子数组 <em>A</em>\[1 : <em>n</em> – 1\] 排序，再将 <em>A</em>\[<em>n</em>\] 插入已排好序的子数组 <em>A</em>\[1 : <em>n</em> – 1\] 中。写出这种递归版本的插入排序的伪代码，并给出描述其最坏情况运行时间的递归式。

[答案](clrs-sup-3-s-2-3-5.md#b0) · [手册](clrs-sup-2-s-2-3-5.md#b0)

<a id="b60"></a>

<strong>2.3-6</strong> 回顾查找问题（见[练习 2.1-4](clrs-2-1.md#b49)），注意到如果待查找的子数组已经排好序，查找算法就可以把子数组正中间的元素与 <em>v</em> 比较，从而排除一半的元素，不必再考虑它们。二分查找算法反复执行这一步骤，每次都把子数组剩余部分的规模减半。用迭代或递归的方式写出二分查找的伪代码。论证二分查找的最坏情况运行时间为 Θ(lg <em>n</em>)。

[答案](clrs-sup-3-s-2-3-6.md#b0) · [手册](clrs-sup-2-s-2-3-6.md#b0)

<a id="b61"></a>

<strong>2.3-7</strong> [第 2.1 节](clrs-2-1.md)的 INSERTION-SORT 过程中，第 5–7 行的 <strong>while</strong> 循环采用线性查找来（反向）扫描已排好序的子数组 <em>A</em>\[1 : <em>j</em> – 1\]。如果插入排序把线性查找换成二分查找（见[练习 2.3-6](clrs-2-3.md#b60)），结果会怎样？这样做能把插入排序整体的最坏情况运行时间改进到 Θ(<em>n</em> lg <em>n</em>) 吗？

[答案](clrs-sup-3-s-2-3-7.md#b0) · [手册](clrs-sup-2-s-2-3-7.md#b0)

<a id="b62"></a>

<strong>2.3-8</strong> 描述这样一个算法：给定一个包含 <em>n</em> 个整数的集合 <em>S</em> 和另一个整数 <em>x</em>，判断 <em>S</em> 中是否存在两个元素，其和恰好等于 <em>x</em>。你的算法在最坏情况下应当耗时 Θ(<em>n</em> lg <em>n</em>)。

[答案](clrs-sup-3-s-2-3-8.md#b0) · [手册](clrs-sup-2-s-2-3-8.md#b0)
