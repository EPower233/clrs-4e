# 26.3 并行归并排序

原版第 1004–1015 页 · [English](../en/clrs-26-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 27.3 多线程归并排序 · 第 482 页

<a id="b0"></a>

我们在[第 2.3.1 节](clrs-2-3.md#b2)初次接触了串行归并排序，在[第 2.3.2 节](clrs-2-3.md#b25)中分析了它的运行时间，证明其为 Θ(<em>n</em> lg <em>n</em>)。由于归并排序本身就采用分治方法，似乎非常适合用分叉–汇合并行来实现。

<a id="b1"></a>

P-MERGE-SORT 过程修改了归并排序，以派生方式执行第一次递归调用。与串行版本 [MERGE-SORT](clrs-2-3.md#b24) 一样，P-MERGE-SORT 过程对子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 排序。第 8 行的 sync 语句确保第 5 行和第 7 行派生的两个递归过程都已结束后，P-MERGE-SORT 调用 [P-MERGE](clrs-26-3.md#b20) 过程。这是一个并行归并算法，暂时不必细看。

<a id="b2"></a>

```
P-MERGE-SORT (A, p, r)
 1  if p ≥ r   // 只有零个或一个元素吗？
 2      return
 3  q = ⌊(p + r)/2⌋   // A[p : r] 的中点
 4  // 并行地递归排序 A[p: q]。
 5  spawn P-MERGE-SORT (A, p, q)
 6  // 并行地递归排序 A[q + 1 : r]。
 7  spawn P-MERGE-SORT (A, q + 1, r)
 8  sync   // 等待派生的子过程结束
 9  // 将 A[p : q] 和 A[q + 1 : r] 归并到 A[p : r] 中。
10  P-MERGE (A, p, q, r)
```

<a id="b3"></a>

先通过工作量与跨度分析，直观地了解为什么需要并行归并过程。毕竟，似乎只要将 MERGE-SORT 并行化，即使不考虑把归并步骤并行化，也应该能获得足够高的并行度。但如果把 P-MERGE-SORT 第 10 行对 P-MERGE 的调用换成对串行 [MERGE](clrs-2-3.md#b17) 过程的调用，会怎么样呢？我们将这样修改后的伪代码称为 P-NAIVE-MERGE-SORT。

<a id="b4"></a>

设 <em>T</em><sub>1</sub>(<em>n</em>) 为 P-NAIVE-MERGE-SORT 处理含 <em>n</em> 个元素的子数组时的（最坏情况）工作量，其中 <em>n</em> = <em>r</em> −<em>p</em> + 1 是 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素个数，另设 <em>T</em><sub>∞</sub>(<em>n</em>) 为跨度。由于 MERGE 是串行过程，运行时间为 Θ(<em>n</em>)，因此其工作量和跨度均为 Θ(<em>n</em>)。由于 P-NAIVE-MERGE-SORT 的串行投影恰好就是 MERGE-SORT，因此其工作量为 <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。第 5 行和第 7 行的两次递归调用并行运行，故其跨度由以下递归式给出

<a id="b5"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = <em>T</em><sub>∞</sub>(<em>n</em>/2) + Θ(<em>n</em>)<br>= Θ(<em>n</em>),

<a id="b6"></a>

这是由主定理的情形 1 得出的。因此，P-NAIVE-MERGE-SORT 的并行度为 <em>T</em><sub>1</sub>(<em>n</em>)/<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(lg <em>n</em>)，这个并行度并不高。例如，对 100 万个元素排序时，由于 lg 10<sup>6</sup> ≈ 20，使用少数几个处理器或许能获得线性加速，但这种加速效果无法扩展到数十个处理器。

<a id="b7"></a>

显然，P-NAIVE-MERGE-SORT 的并行度瓶颈是 MERGE 过程。根据主定理，如果能在渐近意义下减小归并的跨度，并行归并排序的跨度也会随之减小。看过 MERGE 的伪代码后，你也许会觉得归并天生就是串行的，其实并非如此。我们可以设计一个并行归并算法。目标是在渐近意义下减小并行归并的跨度，但要得到高效的并行算法，还必须保证工作量不超过原有的 Θ(<em>n</em>) 这一界。

<a id="b8"></a>

[图 26.6](clrs-26-3.md#b11) 展示了 P-MERGE 将要使用的分治策略。算法的核心是递归辅助过程 P-MERGE-AUX，它以并行方式把数组 <em>A</em> 的两个有序子数组归并到另一个数组 <em>B</em> 的一个子数组中。具体来说，P-MERGE-AUX 将 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 和 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 归并到子数组 <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] 中，其中 <em>r</em><sub>3</sub> = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1) + (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1) − 1 = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub>) + (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub>) + 1。

<a id="b9"></a>

P-MERGE-AUX 中递归归并算法的关键思想是，以主元 <em>x</em> 为界分别划分 <em>A</em> 的两个有序子数组，使每个子数组的前半部分的所有元素都不大于 <em>x</em>，后半部分的所有元素都不小于 <em>x</em>。这样，该过程就可以对两个子任务并行递归，即归并两段较小的元素和归并两段较大的元素。诀窍在于找到一个主元 <em>x</em>，使递归不至于过于失衡。我们不希望出现 [QUICKSORT](clrs-7-1.md#b5) 中那样的情况，即选取了不好的划分元素，导致渐近效率大幅下降。我们可以像 [RANDOMIZED-QUICKSORT](clrs-7-3.md#b4) 那样，随机选取一个元素作为划分的主元。不过，由于输入子数组已有序，P-MERGE-AUX 可以迅速确定一个总能取得良好效果的主元。

<a id="b10"></a>

具体来说，递归归并算法选取两个输入子数组中较长者的中间元素作为主元 <em>x</em>。不失一般性，可以假设较长的子数组是 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\]，否则只需交换两个子数组的角色。也就是说，<em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\]，其中 <em>q</em><sub>1</sub> = ⌊(<em>p</em><sub>1</sub> + <em>r</em><sub>1</sub>)/2⌋。由于 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 已有序，<em>x</em> 是该子数组元素的一个中位数，即 <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] 中每个元素都不大于 <em>x</em>，<em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] 中每个元素都不小于 <em>x</em>。然后，算法在较短的子数组 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中找到“分割点”<em>q</em><sub>2</sub>，使得 <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub>−1\] 中的所有元素（如果有的话）都不大于 <em>x</em>，<em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中的所有元素（如果有的话）都不小于 <em>x</em>。直观地说，若将 <em>x</em> 插入 <em>A</em>\[<em>q</em><sub>2</sub>−1\] 与 <em>A</em>\[<em>q</em><sub>2</sub>\] 之间，子数组 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 仍然有序（尽管算法实际上并不插入它）。由于 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 已有序，只需对二分查找（见[练习 2.3-6](clrs-2-3.md#b60)）稍作修改，以 <em>x</em> 为查找键，就能在最坏情况下用 Θ(lg <em>n</em>) 时间找到分割点 <em>q</em><sub>2</sub>。我们将在分析中看到，即使 <em>x</em> 对 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 的划分很不理想，即 <em>x</em> 小于或大于该子数组中的所有元素，两次递归归并仍然各自至少处理 1/4 的元素。因此，规模较大的那次递归归并至多处理 3/4 的元素，从而保证经过 Θ(lg <em>n</em>) 次递归调用就能到达递归的基本情形。

<a id="b11"></a>

![Figure 26.6 The idea behind P-MERGE-AUX, which merges two sorted subarrays Ap1 : r1](../../assets/credC3/fig-147-zh.svg)

<a id="b12"></a>

<strong>[图 26.6](clrs-26-3.md#b11)</strong> P-MERGE-AUX 的基本思路。该过程将两个有序子数组 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 和 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 并行归并到子数组 <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] 中。令 <em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\]（黄色）为 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 的一个中位数，并令 <em>q</em><sub>2</sub> 为 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中的一个位置，使得 <em>x</em> 应落在 <em>A</em>\[<em>q</em><sub>2</sub> − 1\] 和 <em>A</em>\[<em>q</em><sub>2</sub>\] 之间。于是，子数组 <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] 和 <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\]（橙色）中的每个元素都不大于 <em>x</em>，子数组 <em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] 和 <em>A</em>\[<em>q</em><sub>2</sub> + 1 : <em>r</em><sub>2</sub>\]（蓝色）中的每个元素都不小于 <em>x</em>。归并时，先计算 <em>x</em> 在 <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] 中应处位置的下标 <em>q</em><sub>3</sub>，把 <em>x</em> 复制到 <em>B</em>\[<em>q</em><sub>3</sub>\] 中，然后递归地把 <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] 与 <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\] 归并到 <em>B</em>\[<em>p</em><sub>3</sub> : <em>q</em><sub>3</sub> − 1\] 中，把 <em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] 与 <em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 归并到 <em>B</em>\[<em>q</em><sub>3</sub> + 1 : <em>r</em><sub>3</sub>\] 中。

<a id="b13"></a>

现在把这些思路写成伪代码。先看串行过程 [FIND-SPLIT-POINT](clrs-26-3.md#b15) (<em>A</em>, <em>p</em>, <em>r</em>, <em>x</em>)，它以一个有序子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 和一个键 <em>x</em> 为输入。该过程返回 <em>A</em>\[<em>p</em> : <em>r</em>\] 的一个分割点，即范围 <em>p</em> ≤ <em>q</em> ≤ <em>r</em> + 1 内的一个下标 <em>q</em>，使得 <em>A</em>\[<em>p</em> : <em>q</em> − 1\] 中的所有元素（如果有的话）都不大于 <em>x</em>，而 <em>A</em>\[<em>q</em> : <em>r</em>\] 中的所有元素（如果有的话）都不小于 <em>x</em>。

<a id="b14"></a>

FIND-SPLIT-POINT 过程使用二分查找来寻找分割点。第 1 行和第 2 行确定查找的下标范围。在 <strong>while</strong> 循环的每次迭代中，第 5 行将查找范围内的中间元素与查找键 <em>x</em> 比较，第 6 行和第 7 行根据测试结果将查找范围缩小到子数组的前一半或后一半。最后，当范围缩小到只剩一个下标时，第 8 行就将这个下标作为分割点返回。

<a id="b15"></a>

```
FIND-SPLIT-POINT (A, p, r, x)
1  low = p   // 查找范围的下界
2  high = r + 1   // 查找范围的上界
3  while low < high   // 是否有多个元素？
4      mid = ⌊(low + high)/2⌋   // 范围的中点
5      if x ≤ A[mid]   // 所求下标是否满足 q ≤ mid？
6          high = mid   // 将查找范围缩小到 A[low : mid]
7      else low = mid + 1   // 将查找范围缩小到 A[mid + 1 : high]
8  return low
```

<a id="b16"></a>

由于 FIND-SPLIT-POINT 不含任何并行计算，它的跨度就是串行运行时间，也就是它的工作量。在大小为 <em>n</em> = <em>r</em> − <em>p</em> + 1 的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 上，<strong>while</strong> 循环每迭代一次，查找范围就减半，这意味着经过 Θ(lg <em>n</em>) 次迭代后循环即告终止。由于每次迭代都只需常数时间，算法的（最坏情况）运行时间为 Θ(lg <em>n</em>)。因此，这个过程的工作量和跨度均为 Θ(lg <em>n</em>)。

<a id="b17"></a>

现在来看并行归并过程 [P-MERGE](clrs-26-3.md#b20) 的伪代码。其中大部分代码用来实现递归过程 P-MERGE-AUX。P-MERGE 本身只是一个“包装”过程，为 P-MERGE-AUX 做准备。它在第 1 行分配一个新数组 <em>B</em>\[<em>p</em> : <em>r</em>\] 来存放 P-MERGE-AUX 的输出。然后在第 2 行调用 P-MERGE-AUX，传入两个待归并子数组的下标，并指定从下标 <em>p</em> 开始将归并结果输出到 <em>B</em>。P-MERGE-AUX 返回后，第 3～4 行将输出 <em>B</em>\[<em>p</em> : <em>r</em>\] 并行复制到子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中，即 P-MERGE-SORT 期望的存放位置。

<a id="b18"></a>

算法中有意思的部分是 P-MERGE-AUX 过程。我们先来了解这个递归并行过程的参数。输入数组 <em>A</em> 和 4 个下标 <em>p</em><sub>1</sub>, <em>r</em><sub>1</sub>, <em>p</em><sub>2</sub>, <em>r</em><sub>2</sub> 指定了待归并的两个子数组 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 和 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\]。数组 <em>B</em> 和下标 <em>p</em><sub>3</sub> 表示归并结果应存放在 <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] 中，其中如前所述，<em>r</em><sub>3</sub> = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub>)+ (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub>)+ 1。伪代码无须使用输出子数组的结束下标 <em>r</em><sub>3</sub>，不过像第 13 行的注释那样给结束下标起个名字，有助于理解。

<a id="b19"></a>

过程首先检查递归的基本情况，并做一些辅助处理以简化后面的伪代码。第 1 行和第 2 行测试两个子数组是否都为空，若是，过程就返回。第 3 行检查第一个子数组的元素个数是否少于第二个子数组。由于第一个子数组的元素个数是 <em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1，第二个子数组的元素个数是 <em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1，测试时省去了两个“+1”。若第一个子数组较小，第 4 行和第 5 行就交换两个子数组的角色，以便在过程余下的部分中，<em>A</em>\[<em>p</em><sub>1</sub>, <em>r</em><sub>1</sub>\] 指的是较大的子数组。

<a id="b20"></a>

```
P-MERGE (A, p, q, r)
1  let B[p : r] be a new array   // 分配临时数组
2  P-MERGE-AUX (A, p, q, q + 1, r, B, p)   // 将 A 中的数据归并到 B 中
3  parallel for i = p to r   // 将 B 并行复制回 A
4      A[i] = B[i]
```

<a id="b21"></a>

```
P-MERGE-AUX (A, p₁, r₁, p₂, r₂, B, p₃)
 1  if p₁ > r₁ and p₂ > r₂   // 两个子数组都为空吗？
 2      return
 3  if r₁ − p₁ < r₂ − p₂   // 第二个子数组更大吗？
 4      exchange p₁ with p₂   // 交换两个子数组的角色
 5      exchange r₁ with r₂
 6  q₁ = ⌊(p₁ + r₁)/2⌋   // A[p₁ : r₁] 的中点
 7  x = A[q₁]   // 以 A[p₁ : r₁] 的中位数为主元 x
 8  q₂ = FIND-SPLIT-POINT (A, p₂, r₂, x)   // 以 x 为界分割 A[p₂ : r₂]
 9  q₃ = p₃ + (q₁ − p₁) + (q₂ − p₂)   // 找出 x 在 B 中应处的位置……
10  B[q₃] = x   // ……将它放到那里
11  // 将 A[p₁ : q₁ − 1] 和 A[p₂ : q₂ − 1] 递归归并到 B[p₃ : q₃ − 1] 中。
12  spawn P-MERGE-AUX (A, p₁, q₁ − 1, p₂, q₂ − 1, B, p₃)
13  // 将 A[q₁ + 1 : r₁] 和 A[q₂ : r₂] 递归归并到 B[q₃ + 1 : r₃] 中。
14  spawn P-MERGE-AUX (A, q₁ + 1, r₁, q₂, r₂, B, q₃ + 1)
15  sync   // 等待派生的子过程结束
```

<a id="b22"></a>

现在到了 P-MERGE-AUX 的核心，即实现并行分治策略。继续逐行阅读伪代码时，不妨再参看[图 26.6](clrs-26-3.md#b11)。

<a id="b23"></a>

先看分解这一步。第 6 行计算 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 的中点下标 <em>q</em><sub>1</sub>，该下标对应这个子数组的一个中位数 <em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\]，用作主元，第 7 行确定 <em>x</em> 本身的值。接着，第 8 行用 FIND-SPLIT-POINT 过程在 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中找出下标 <em>q</em><sub>2</sub>，使 <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\] 中的所有元素都不大于 <em>x</em>，<em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中的所有元素都不小于 <em>x</em>。第 9 行计算将输出子数组 <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] 分成 <em>B</em>\[<em>p</em><sub>3</sub> : <em>q</em><sub>3</sub> − 1\] 和 <em>B</em>\[<em>q</em><sub>3</sub> + 1 : <em>r</em><sub>3</sub>\] 的那个元素的下标 <em>q</em><sub>3</sub>。然后，第 10 行将 <em>x</em> 直接放入 <em>B</em>\[<em>q</em><sub>3</sub>\]，这正是它在输出中应处的位置。

<a id="b24"></a>

接下来是解决这一步，并行递归就发生在这里。第 12 行和第 14 行各派生一个 P-MERGE-AUX 过程，从 <em>A</em> 递归地归并到 <em>B</em> 中，第一个过程归并较小的元素，第二个过程归并较大的元素。第 15 行的 sync 语句确保子问题都在过程返回前完成。

<a id="b25"></a>

无须执行合并这一步，因为 <em>B</em>\[<em>p</em> : <em>r</em>\] 中已经存放了正确的有序输出。

<a id="b26"></a>

### 并行归并的工作量与跨度分析

<a id="b27"></a>

先分析 P-MERGE-AUX 在总共含 <em>n</em> 个元素的两个输入子数组上的最坏情况跨度 <em>T</em><sub>∞</sub>(<em>n</em>)。在最坏情况下，第 8 行对 FIND-SPLIT-POINT 的调用给跨度带来的贡献为 Θ(lg <em>n</em>)。除此之外，在第 12 行和第 14 行的两次递归派生之外，过程至多再做常量的串行工作。

<a id="b28"></a>

由于两个递归派生的过程在逻辑上并行执行，只有其中一个对整体的最坏情况跨度有贡献。前面我们断言，任一次递归调用处理的元素都不会超过 3<em>n</em>/4 个。现在来看看原因。设第 6 行开始执行时两个子数组的大小分别为 <em>n</em><sub>1</sub> = <em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1 和 <em>n</em><sub>2</sub> = <em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1，其中 <em>n</em> = <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub>。也就是说，此时已经在必要时交换了两个子数组的角色，确保 <em>n</em><sub>2</sub> ≤ <em>n</em><sub>1</sub>。由于主元 <em>x</em> 是 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 的一个中位数，一次递归归并在最坏情况下至多涉及 <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] 中的 <em>n</em><sub>1</sub>/2 个元素，但可能涉及 <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] 中的全部 <em>n</em><sub>2</sub> 个元素。因此，对 P-MERGE-AUX 的一次递归调用所涉及的元素个数有如下上界：

<a id="b29"></a>

<em>n</em><sub>1</sub>/2 + <em>n</em><sub>2</sub> = (2<em>n</em><sub>1</sub> + 4<em>n</em><sub>2</sub>)/4 <br> ≤ (3<em>n</em><sub>1</sub> + 3<em>n</em><sub>2</sub>)/4（因为 <em>n</em><sub>2</sub> ≤ <em>n</em><sub>1</sub>）<br> = 3<em>n</em>/4，

<a id="b30"></a>

这就证明了上述断言。

<a id="b31"></a>

因此，P-MERGE-AUX 的最坏情况跨度可以用如下递归式描述：

<a id="b32"></a>

T<sub>∞</sub>(n) = T<sub>∞</sub>(3n/4) + Θ(lg n) :  (26.7)

<a id="b33"></a>

该递归式属于主定理的情况 2，其中 <em>k</em> = 1，故其解为 <em>T</em><sub>∞</sub>(<em>n</em>) = Θ(lg <sup>2</sup> <em>n</em>)。

<a id="b34"></a>

现在验证 P-MERGE-AUX 处理 <em>n</em> 个元素时的工作量 <em>T</em><sub>1</sub>(<em>n</em>) 是线性的。很容易得到下界 Ω(<em>n</em>)，因为 <em>n</em> 个元素中的每一个都要从数组 <em>A</em> 复制到数组 <em>B</em> 中。下面通过推导最坏情况工作量的递归式来证明 <em>T</em><sub>1</sub>(<em>n</em>) = <em>O</em>(<em>n</em>)。第 8 行二分查找的最坏情况代价为 Θ(lg <em>n</em>)，相比递归派生之外的其他工作占主导地位。对于递归派生，注意到尽管第 12 行和第 14 行归并的元素个数可能不同，两个递归派生的过程合计至多归并 <em>n</em> − 1 个元素（因为 <em>x</em> = <em>A</em>\[<em>q</em>\] 不参与归并）。此外，正如分析跨度时看到的，每个递归派生的过程至多处理 3<em>n</em>/4 个元素。因此，得到递归式

<a id="b35"></a>

T<sub>1</sub>(n) = T<sub>1</sub>(αn) + T<sub>1</sub>((1 − α)n) + Θ(lg n),  (26.8)

<a id="b36"></a>

其中 <em>α</em> 的取值范围为 1/4 ≤ <em>α</em> ≤ 3/4。不同的递归调用中，<em>α</em> 的值可以不同。

<a id="b37"></a>

我们用代入法（见[第 4.3 节](clrs-4-3.md)）证明上述递归式 (26.8) 的解为 <em>T</em><sub>1</sub>(<em>n</em>) = <em>O</em>(<em>n</em>)。（也可以使用[第 4.7 节](clrs-4-7.md)的 Akra-Bazzi 方法。）假设对某些正常数 <em>c</em><sub>1</sub> 和 <em>c</em><sub>2</sub>，有 <em>T</em><sub>1</sub>(<em>n</em>) ≤ <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em>。利用第 66～67 页的对数性质，特别是据此推出 lg <em>α</em> + lg(1 − <em>α</em>) = −Θ(1)，代入后得到

<a id="b38"></a>

<em>T</em><sub>1</sub>(<em>n</em>) ≤ (<em>c</em><sub>1</sub><em>αn</em> − <em>c</em><sub>2</sub> lg(<em>αn</em>)) + (<em>c</em><sub>1</sub>(1 − <em>α</em>)<em>n</em> − <em>c</em><sub>2</sub> lg((1 − <em>α</em>)<em>n</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub>(<em>α</em> + (1 − <em>α</em>))<em>n</em> − <em>c</em><sub>2</sub>(lg(<em>αn</em>) + lg((1 − <em>α</em>)<em>n</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub>(lg <em>α</em> + lg <em>n</em> + lg(1 − <em>α</em>) + lg <em>n</em>) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em> − <em>c</em><sub>2</sub>(lg <em>n</em> + lg <em>α</em> + lg(1 − <em>α</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em> − <em>c</em><sub>2</sub>(lg <em>n</em> − Θ(1)) + Θ(lg <em>n</em>) ≤ <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em>，只要把 <em>c</em><sub>2</sub> 取得足够大，使得当 <em>n</em> 充分大时，<em>c</em><sub>2</sub>(lg <em>n</em> − Θ(1)) 项能压过 Θ(lg <em>n</em>) 项即可。此外，还可以把 <em>c</em><sub>1</sub> 取得足够大，以满足递归式中隐含的 Θ(1) 个基本情况，从而完成归纳证明。结合下界 Ω(<em>n</em>) 和上界 <em>O</em>(<em>n</em>)，得到 <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em>)，这与串行归并的工作量在渐近意义上相同。

<a id="b39"></a>

执行 P-MERGE 过程本身的伪代码不会在渐近意义上增加 P-MERGE-AUX 的工作量和跨度。第 3～4 行的 parallel for 循环由于循环控制而具有 Θ(lg <em>n</em>) 的跨度，每次迭代都只需常量时间。因此，P-MERGE-AUX 的跨度 Θ(lg<sup>2</sup><em>n</em>) 占主导地位，故 P-MERGE 的总跨度为 Θ(lg<sup>2</sup><em>n</em>)。parallel for 循环的工作量为 Θ(<em>n</em>)，在渐近意义上与 P-MERGE-AUX 的工作量相同，因此 P-MERGE 的总工作量为 Θ(<em>n</em>)。

<a id="b40"></a>

### 并行归并排序分析

<a id="b41"></a>

最费力的部分已经完成。现在已经确定了 P-MERGE 的工作量和跨度，可以着手分析 P-MERGE-SORT 了。设 <em>T</em><sub>1</sub>(<em>n</em>) 和 <em>T</em><sub>∞</sub>(<em>n</em>) 分别是 P-MERGE-SORT 在含 <em>n</em> 个元素的数组上的工作量和跨度。无论看工作量还是跨度，P-MERGE-SORT 第 10 行调用 P-MERGE 的代价都比第 1～3 行的代价占主导地位。因此，得到递归式

<a id="b42"></a>

<em>T</em><sub>1</sub>(<em>n</em>) = 2<em>T</em><sub>1</sub>(<em>n</em>/2) + Θ(<em>n</em>)

<a id="b43"></a>

这是 P-MERGE-SORT 的工作量的递归式。对于跨度，则得到递归式

<a id="b44"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = <em>T</em><sub>∞</sub>(<em>n</em>/2) + Θ(lg<sup>2</sup> <em>n</em>)

<a id="b45"></a>

由主定理的情况 2，取 <em>k</em> = 0，可得工作量递归式的解为 <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。跨度递归式的解为 <em>T</em><sub>∞</sub> (<em>n</em>) = Θ(lg<sup>3</sup> <em>n</em>)，同样由主定理的情况 2 得出，但此时 <em>k</em> = 2。

<a id="b46"></a>

并行归并使 P-MERGE-SORT 的并行度高于 P-NAIVE-MERGE-SORT。调用串行 MERGE 过程的 P-NAIVE-MERGE-SORT 的并行度只有 Θ(lg <em>n</em>)。对于 P-MERGE-SORT，并行度为

<a id="b47"></a>

<em>T</em><sub>1</sub>(<em>n</em>)/<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)/Θ(lg<sup>3</sup> <em>n</em>)<br>= Θ(<em>n</em>/lg<sup>2</sup> <em>n</em>),

<a id="b48"></a>

无论在理论上还是在实践中，这都要好得多。实践中，良好的实现会通过增大基本情况的粒度来牺牲一些并行度，以减小渐近记号中隐藏的常数。例如，当待排序的元素个数足够小时，可以改用一种高效的串行排序算法，比如快速排序。

<a id="b49"></a>

### 练习

<a id="b50"></a>

<strong>26.3-1</strong> 解释如何增大 P-MERGE 的基本情况的粒度。

<a id="b51"></a>

<strong>26.3-2</strong> 假设归并过程改用[练习 9.3-10](clrs-9-3.md#b45) 的结果，在两个有序子数组的全部元素中找一个中位数，不再像 P-MERGE 那样在较大的子数组中找中位数元素。

<a id="b52"></a>

给出一个利用上述求中位数过程的高效并行归并过程的伪代码。分析你的算法。

<a id="b53"></a>

<strong>26.3-3</strong> 给出一个高效并行算法，像 [PARTITION](clrs-7-1.md#b9) 过程那样围绕主元划分数组。无须原址划分数组。尽可能提高算法的并行度。分析你的算法。（提示：可能需要一个辅助数组，也可能需要多次遍历输入元素。）

<a id="b54"></a>

<strong>26.3-4</strong> 给出 [FFT](clrs-30-2.md#b57) 的并行版本。尽可能提高实现的并行度。分析你的算法。

<a id="b55"></a>

★ 26.3-5 说明如何将[第 9.3 节](clrs-9-3.md)的 SELECT 并行化。尽可能提高实现的并行度。分析你的算法。
