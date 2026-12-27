# 9.3 最坏情况下的线性时间选择算法

原版第 324–332 页 · [English](../en/clrs-9-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 9.3 最坏情况为线性时间的选择算法](../../references/clrs.pdf#page=137)

<a id="b0"></a>

现在来研究一种引人注目且在理论上很有意思的选择算法，其最坏情况运行时间为 Θ(<em>n</em>)。[第 9.2 节](clrs-9-2.md)的 RANDOMIZED-SELECT 算法虽然达到了线性期望时间，但我们已经看到，其最坏情况运行时间为平方时间。本节介绍的选择算法在最坏情况下也能达到线性时间，不过它的实用性远不及 RANDOMIZED-SELECT。它的价值主要在理论方面。

<a id="b1"></a>

与期望运行时间为线性的 RANDOMIZED-SELECT 一样，最坏情况运行时间为线性的算法 SELECT 也通过递归地划分输入数组来找到所需的元素。不过，与 RANDOMIZED-SELECT 不同的是，SELECT 划分数组时会选出一个可证明足够好的主元，从而保证得到良好的划分。这个算法的巧妙之处在于递归地寻找主元。因此，SELECT 有两处递归调用，第一次是为了找到一个好的主元，第二次是为了递归地找到所需的顺序统计量。

<a id="b2"></a>

SELECT 使用的划分算法与快速排序中的确定性划分算法 PARTITION（见[第 7.1 节](clrs-7-1.md)）相似，只是经过了修改，增加了一个输入参数，用来指定围绕哪个元素进行划分。和 PARTITION 一样，算法 PARTITION-AROUND 也返回主元的下标。由于 PARTITION-AROUND 与 PARTITION 非常相似，这里省略其伪代码。

<a id="b3"></a>

过程 SELECT 的输入是含有 <em>n</em> = <em>r</em> – <em>p</em> + 1 个元素的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 和满足 1 ≤ <em>i</em> ≤ <em>n</em> 的整数 <em>i</em>。它返回 <em>A</em> 中第 <em>i</em> 小的元素。这段伪代码乍看有些复杂，实际上并不难理解。

<a id="b4"></a>

```
SELECT(A, p, r, i)
 1  while (r – p + 1) mod 5 ≠ 0
 2      for j = p + 1 to r   // 将最小值放入 A[p]
 3          if A[p] > A[j]
 4              exchange A[p] with A[j]
 5      // 如果要找的是 A[p : r] 的最小值，就已完成。
 6      if i == 1
 7          return A[p]
 8      // 否则，要找的是 A[p + 1 : r] 中第 (i – 1) 小的元素。
 9      p = p + 1
10      i = i – 1
11  g = (r – p + 1)/5   // 每组 5 个元素的组数
12  for j = p to p + g – 1   // 对每组分别排序
13      sort 〈A[j], A[j + g], A[j + 2g], A[j + 3g], A[j + 4g]〉 in place
14  // 现在所有组的中位数都位于 A[p : r] 正中间的五分之一区域内。
15  // 递归地求出各组中位数的中位数，作为主元 x。
16  x = SELECT(A, p + 2g, p + 3g – 1, ⌈g/2⌉)
17  q = PARTITION-AROUND(A, p, r, x)   // 围绕主元划分
18  // 其余部分与 RANDOMIZED-SELECT 的第 3～9 行相同。
19  k = q – p + 1
20  if i == k
21      return A[q]   // 主元值就是答案
22  elseif i < k
23      return SELECT(A, p, q – 1, i)
24  else return SELECT(A, q + 1, r, i – k)
```

<a id="b5"></a>

伪代码首先执行第 1–10 行的 <strong>while</strong> 循环，减少子数组的元素个数 <em>r</em> – <em>p</em> + 1，直到它能被 5 整除。<strong>while</strong> 循环执行 0 到 4 次，每次都重新排列 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素，使 <em>A</em>\[<em>p</em>\] 存放最小元素。如果 <em>i</em> = 1，说明我们要找的恰好是最小元素，于是过程在第 7 行直接将其返回。否则，SELECT 从子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中去掉最小元素，再通过迭代查找 <em>A</em>\[<em>p</em> + 1 : <em>r</em>\] 中第 (<em>i</em> – 1) 小的元素。第 9–10 行通过将 <em>p</em> 加 1、将 <em>i</em> 减 1 来实现这一点。如果 <strong>while</strong> 循环完成了所有迭代仍未返回结果，那么过程就执行第 11–24 行的算法核心部分，此时可以保证 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素个数 <em>r</em> – <em>p</em> + 1 能被 5 整除。

<a id="b6"></a>

![Figure 9.3 The relationships between elements (shown as circles) immediately after line…](../../assets/clrs/i5433.jpg)

<a id="b7"></a>

<strong>[图 9.3](clrs-9-3.md#b6)</strong> 选择算法 SELECT 刚执行完第 17 行时各元素（用圆圈表示）之间的关系。共有 <em>g</em> = (<em>r</em> – <em>p</em> + 1)/5 组，每组 5 个元素，占一列。例如，最左一列包含元素 <em>A</em>\[<em>p</em>\], <em>A</em>\[<em>p</em> + <em>g</em>\], <em>A</em>\[<em>p</em> + 2<em>g</em>\], <em>A</em>\[<em>p</em> + 3<em>g</em>\], <em>A</em>\[<em>p</em> + 4<em>g</em>\]，下一列包含 <em>A</em>\[<em>p</em> + 1\], <em>A</em>\[<em>p</em> + <em>g</em> + 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> + 1\]。各组的中位数用红色表示，图中还标出了主元 <em>x</em>。箭头从较小元素指向较大元素。已知蓝色背景上的元素都小于或等于 <em>x</em>，不可能落在围绕 <em>x</em> 所做划分的高端。已知黄色背景上的元素都大于或等于 <em>x</em>，不可能落在围绕 <em>x</em> 所做划分的低端。主元 <em>x</em> 既属于蓝色区域又属于黄色区域，故用绿色背景表示。白色背景上的元素可能落在划分的任意一端。

<a id="b8"></a>

接下来，算法实现的是[图 9.3](clrs-9-3.md#b6) 所示的思路。将 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素分为 <em>g</em> = (<em>r</em> – <em>p</em> + 1)/5 组，每组 5 个元素。第一组的 5 个元素为

<a id="b9"></a>

〈<em>A</em>\[<em>p</em>\], <em>A</em>\[<em>p</em> + <em>g</em>\], <em>A</em>\[<em>p</em> + 2<em>g</em>\], <em>A</em>\[<em>p</em> + 3<em>g</em>\], <em>A</em>\[<em>p</em> + 4<em>g</em>\]〉,

<a id="b10"></a>

第二组为 〈<em>A</em>\[<em>p</em> + 1\], <em>A</em>\[<em>p</em> + <em>g</em> + 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> + 1\]〉，

<a id="b11"></a>

依此类推，直到最后一组，其元素为

<a id="b12"></a>

〈<em>A</em>\[<em>p</em> + <em>g</em> – 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> – 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> – 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> – 1\], <em>A</em>\[<em>r</em>\]〉.

<a id="b13"></a>

（注意，<em>r</em> = <em>p</em> + 5<em>g</em> – 1。）第 13 行对每组元素进行排序，例如可以使用插入排序（[第 2.1 节](clrs-2-1.md)），使得对于 <em>j</em> = <em>p</em>, <em>p</em> + 1，…，<em>p</em> + <em>g</em> – 1，有

<a id="b14"></a>

A\[<em>j</em>\] ≤ <em>A</em>\[<em>j</em> + <em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 2<em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 3<em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 4<em>g</em>\].

<a id="b15"></a>

[图 9.3](clrs-9-3.md#b6) 中的每一列表示排好序的一组 5 个元素。每组 5 个元素的中位数是 <em>A</em>\[<em>j</em> + 2<em>g</em>\]，因此图中用红色表示的各组中位数都位于 <em>A</em>\[<em>p</em> + 2<em>g</em> : <em>p</em> + 3<em>g</em> – 1\] 中。

<a id="b16"></a>

接下来，第 16 行递归调用 SELECT，找出 <em>g</em> 个组中位数的中位数（确切地说，是第 ⌈<em>g</em>/2⌉ 小的元素），以此确定主元 <em>x</em>。第 17 行使用修改后的算法 PARTITION-AROUND，围绕 <em>x</em> 对 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素进行划分，返回 <em>x</em> 的下标 <em>q</em>。于是 <em>A</em>\[<em>q</em>\] = <em>x</em>，<em>A</em>\[<em>p</em> : <em>q</em>\] 中的元素都不大于 <em>x</em>，<em>A</em>\[<em>q</em> : <em>r</em>\] 中的元素都大于或等于 <em>x</em>。

<a id="b17"></a>

其余代码与 RANDOMIZED-SELECT 的代码相仿。如果主元 <em>x</em> 是第 <em>i</em> 大的元素，过程就返回它。否则，过程根据 <em>i</em> 的值，对 <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 或 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 递归调用自身。

<a id="b18"></a>

下面分析 SELECT 的运行时间，看看精心选择主元 <em>x</em> 如何使最坏情况运行时间得到保证。

<a id="b19"></a>

> 定理 9.3

<a id="b20"></a>

对于含 <em>n</em> 个元素的输入，SELECT 的运行时间为 Θ(<em>n</em>)。

<a id="b21"></a>

证明　将 <em>T</em> (<em>n</em>) 定义为在规模至多为 <em>n</em>（即满足 <em>r</em> – <em>p</em> + 1 ≤ <em>n</em>）的任意输入子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 上运行 SELECT 的最坏情况时间。由此定义，<em>T</em> (<em>n</em>) 单调递增。

<a id="b22"></a>

我们先确定除第 16、23 和 24 行递归调用外所耗时间的一个上界。第 1～10 行的 <strong>while</strong> 循环执行 0 到 4 次，即 <em>O</em>(1) 次。由于循环内的时间主要花在第 2～4 行求最小值上，而这需要 Θ(<em>n</em>) 时间，故第 1～10 行的执行时间为 <em>O</em>(1) · Θ(<em>n</em>) = <em>O</em>(<em>n</em>)。第 12～13 行对各个 5 元素组排序耗时 Θ(<em>n</em>)，因为对每个 5 元素组排序只需 Θ(1) 时间（即使用插入排序这样渐近效率不高的排序算法也是如此），且有 <em>g</em> 个元素要排序，其中 <em>n</em>/5 – 1 &lt; <em>g</em> ≤ <em>n</em>/5。最后，第 17 行的划分耗时 Θ(<em>n</em>)，这是第 187 页[练习 7.1-3](clrs-7-1.md#b29) 要求证明的结论。由于其余的辅助操作只需 Θ(1) 时间，故递归调用之外所花的总时间为 <em>O</em>(<em>n</em>) + Θ(<em>n</em>) + Θ(<em>n</em>) + Θ(1) = Θ(<em>n</em>)。

<a id="b23"></a>

现在来确定递归调用的运行时间。由于 <em>g</em> ≤ <em>n</em>/5 且 <em>T</em> (<em>n</em>) 单调递增，第 16 行为寻找主元而做的递归调用耗时 <em>T</em> (<em>g</em>) ≤ <em>T</em> (<em>n</em>/5)。第 23 和 24 行的两次递归调用至多执行一次。不过我们将看到，无论实际执行的是这两次 SELECT 递归调用中的哪一次，递归调用中的元素个数都至多为 7<em>n</em>/10，因此第 23 和 24 行的最坏情况代价至多为 <em>T</em> (7<em>n</em>/10)。现在来说明，对各组中位数所做的巧妙处理，以及选取各组中位数的中位数作为主元 <em>x</em> 的做法，如何保证这一性质成立。

<a id="b24"></a>

[图 9.3](clrs-9-3.md#b6) 有助于直观理解这一过程。图中共有 <em>g</em> ≤ <em>n</em>/5 组，每组 5 个元素，画成从下到上排好序的一列。箭头表示列内各元素的大小关系。各列从左到右按如下方式排列：在 <em>x</em> 所在组左边的各组，其中位数都小于 <em>x</em>；在 <em>x</em> 所在组右边的各组，其中位数都大于 <em>x</em>。尽管每组内元素的相对次序很重要，但 <em>x</em> 所在列左边各组之间的相对次序并不重要，<em>x</em> 所在列右边各组之间的相对次序也不重要。重要的是，左边各组的中位数都小于 <em>x</em>（用指向 <em>x</em> 的水平箭头表示），右边各组的中位数都大于 <em>x</em>（用从 <em>x</em> 出发的水平箭头表示）。因此，我们知道黄色区域中的元素都大于或等于 <em>x</em>，蓝色区域中的元素都小于或等于 <em>x</em>。

<a id="b25"></a>

这两个区域各自都至少包含 3<em>g</em>/2 个元素。黄色区域中的组中位数有 ⌊<em>g</em>/2⌋ + 1 个，每个组中位数所在的组中还有两个元素比它大，合计 3(⌊<em>g</em>/2⌋ + 1) ≥ 3<em>g</em>/2 个元素。同理，蓝色区域中的组中位数有 ⌈<em>g</em>/2⌉ 个，每个组中位数所在的组中还有两个元素比它小，合计 3 ⌈<em>g</em>/2 ⌉ ≥ 3<em>g</em>/2 个元素。

<a id="b26"></a>

以 <em>x</em> 为主元进行划分时，黄色区域中的元素不可能落入低端，蓝色区域中的元素不可能落入高端。不属于这两个区域的元素，即白色背景上的元素，可能落入任意一端。但由于低端不含黄色区域中的元素，而元素总数为 5<em>g</em>，因此低端至多包含 5<em>g</em> – 3<em>g</em>/2 = 7<em>g</em>/2 ≤ 7<em>n</em>/10 个元素。同样，高端不含蓝色区域中的元素，做类似的计算可知，高端也至多包含 7<em>n</em>/10 个元素。

<a id="b27"></a>

综合以上各点，得到 SELECT 的最坏情况运行时间满足如下递归式。

<a id="b28"></a>

T(n) ≤ T(n/5) + T(7n/10) + Θ(n).  (9.1)

<a id="b29"></a>

我们可以用代入法证明 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)。<sup>2</sup>具体而言，我们将证明，存在足够大的常数 <em>c</em> &gt; 0，使得对所有 <em>n</em> &gt; 0 都有 <em>T</em> (<em>n</em>) ≤ <em>cn</em>。将这一归纳假设代入递归式 (9.1) 的右端，并假设 <em>n</em> ≥ 5，得到

<a id="b30"></a>

<em>T</em> (<em>n</em>) ≤ <em>c</em>(<em>n</em>/5) + <em>c</em>(7<em>n</em>/10) + Θ(<em>n</em>)<br>≤ 9<em>cn</em>/10 + Θ(<em>n</em>)<br>= <em>cn</em> – <em>cn</em>/10 + Θ(<em>n</em>)<br>≤ <em>cn</em>

<a id="b31"></a>

只要所选的 <em>c</em> 足够大，使 <em>c</em>/10 不小于 Θ(<em>n</em>) 中隐藏的上界常数即可。除满足这一约束外，还可以把 <em>c</em> 取得足够大，使得对所有 <em>n</em> ≤ 4 都有 <em>T</em> (<em>n</em>) ≤ <em>cn</em>，这对应于 SELECT 中递归的基本情况。因此，SELECT 的最坏情况运行时间为 <em>O</em>(<em>n</em>)，又因为仅第 13 行就需要 Θ(<em>n</em>) 时间，所以总时间为 Θ(<em>n</em>)。▪

<a id="b32"></a>

与比较排序（见[第 8.1 节](clrs-8-1.md)）一样，SELECT 和 RANDOMIZED-SELECT 仅通过比较元素来获取有关元素相对次序的信息。回顾[第 8 章](clrs-8.md)，在比较模型中，即便在平均情况下，排序也需要 Ω(<em>n</em> lg <em>n</em>) 时间（见[思考题 8-1](clrs-8-problems.md#b0)）。[第 8 章](clrs-8.md)的线性时间排序算法对输入的类型做了假设。相比之下，本章的线性时间选择算法对输入的类型没有任何要求，只要求各元素互不相同，且能按某个线性序两两比较。本章的算法无须对所有元素排序就能解决选择问题，因此不受 Ω(<em>n</em> lg <em>n</em>) 这一下界的限制。由此可见，在比较模型中，用本章引言所介绍的先排序再按下标取值的方法解决选择问题，渐近效率并不高。

<a id="b33"></a>

### 练习

<a id="b34"></a>

<strong>9.3-1</strong> 在 SELECT 算法中，输入元素按每组 5 个分组。证明若将每组的元素个数从 5 个改为 7 个，算法仍能在线性时间内完成。

[答案](clrs-sup-3-s-9-3-1.md#b0) · [手册](clrs-sup-2-s-9-3-1.md#b0)

<a id="b35"></a>

<strong>9.3-2</strong> 假设将 SELECT 第 1～10 行的预处理替换为 <em>n</em> ≥ <em>n</em><sub>0</sub> 时的基本情况，其中 <em>n</em><sub>0</sub> 是适当选取的常数；令 <em>g</em> 取值为 ⌊<em>r</em> – <em>p</em> + 1)/5⌋；并且不把 <em>A</em>\[5<em>g</em> : <em>n</em>\] 中的元素分入任何组。证明尽管运行时间的递归式变得更复杂，其解仍为 Θ(<em>n</em>)。

<a id="b36"></a>

<strong>9.3-3</strong> 假设所有元素互不相同，说明如何将 SELECT 用作子程序，使快速排序即使在最坏情况下也能在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内完成。

[答案](clrs-sup-3-s-9-3-3.md#b0) · [手册](clrs-sup-2-s-9-3-3.md#b0)

<a id="b37"></a>

![Figure 9.4 Professor Olay needs to determine the position of the east-west oil pipeline…](../../assets/clrs/i5453.jpg)

<a id="b38"></a>

<strong>[图 9.4](clrs-9-3.md#b37)</strong> Olay 教授需要确定东西走向输油管道的位置，使南北走向的各条支管的总长度最小。

<a id="b39"></a>

★ 9.3-4 假设一个算法仅通过比较来找出含 <em>n</em> 个元素的集合中第 <em>i</em> 小的元素。证明无须进行任何额外的比较，它也能找出比该元素小的 <em>i</em> – 1 个元素和比它大的 <em>n</em> – <em>i</em> 个元素。

<a id="b40"></a>

<strong>9.3-5</strong> 说明如何仅用 6 次比较就确定含 5 个元素的集合的中位数。

<a id="b41"></a>

<strong>9.3-6</strong> 现有一个用来求中位数的“黑箱”子程序，其最坏情况运行时间为线性。给出一个简单的线性时间算法，求解任意顺序统计量的选择问题。

[答案](clrs-sup-3-s-9-3-6.md#b0) · [手册](clrs-sup-2-s-9-3-6.md#b0)

<a id="b42"></a>

<strong>9.3-7</strong> Olay 教授正为一家石油公司提供咨询。这家公司计划修建一条大型输油管道，沿东西方向穿过一个有 <em>n</em> 口油井的油田。公司希望从每口油井沿最短路线（向北或向南）铺设一条直达主管道的支管，如[图 9.4](clrs-9-3.md#b37) 所示。给定各口油井的 <em>x</em> 坐标和 <em>y</em> 坐标，教授应如何选定主管道的最优位置，使支管总长度最小？说明如何在线性时间内确定一个最优位置。

[答案](clrs-sup-3-s-9-3-7.md#b0) · [手册](clrs-sup-2-s-9-3-7.md#b0)

<a id="b43"></a>

<strong>9.3-8</strong> 含 <em>n</em> 个元素的集合的 <em>k</em> 分位数是指将排好序的集合分成 <em>k</em> 个大小相等（相差至多 1）的集合的 <em>k</em> – 1 个顺序统计量。给出一个时间复杂度为 <em>O</em>(<em>n</em> lg <em>k</em>) 的算法，列出一个集合的各个 <em>k</em> 分位数。

[答案](clrs-sup-3-s-9-3-8.md#b0) · [手册](clrs-sup-2-s-9-3-8.md#b0)

<a id="b44"></a>

<strong>9.3-9</strong> 描述一个运行时间为 <em>O</em>(<em>n</em>) 的算法，给定含有 <em>n</em> 个互不相同的数的集合 <em>S</em> 和正整数 <em>k</em> ≤ <em>n</em>，找出 <em>S</em> 中最接近 <em>S</em> 的中位数的 <em>k</em> 个数。

[答案](clrs-sup-3-s-9-3-9.md#b0) · [手册](clrs-sup-2-s-9-3-9.md#b0)

<a id="b45"></a>

<strong>9.3-10</strong> 设 <em>X</em>\[1 : <em>n</em>\] 和 <em>Y</em> \[1 : <em>n</em>\] 是两个各含 <em>n</em> 个数的有序数组。给出一个时间复杂度为 <em>O</em>(lg <em>n</em>) 的算法，求出数组 <em>X</em> 和 <em>Y</em> 中全部 2<em>n</em> 个元素的中位数。假设这 2<em>n</em> 个数互不相同。

[答案](clrs-sup-3-s-9-3-10.md#b0) · [手册](clrs-sup-2-s-9-3-10.md#b0)
