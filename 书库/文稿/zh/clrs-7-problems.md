# 思考题

原版第 276–282 页 · [English](../en/clrs-7-problems.md) · [目录](../目录.md)

<a id="b0"></a>

7-1 Hoare 划分的正确性

<a id="b1"></a>

本章给出的 PARTITION 并非最初的划分算法。下面给出由 C. A. R. Hoare 提出的原始划分算法。

<a id="b2"></a>

```
HOARE-PARTITION(A, p, r)
 1  x = A[p]
 2  i = p – 1
 3  j = r + 1
 4  while TRUE
 5      repeat
 6          j = j – 1
 7      until A[j] ≤ x
 8      repeat
 9          i = i + 1
10      until A[i] ≥ x
11      if i < j
12          exchange A[i] with A[j]
13      else return j
```

<a id="b3"></a>

a. 演示 HOARE-PARTITION 在数组 <em>A</em> = 〈13, 19, 9, 5, 12, 8, 7, 4, 11, 2, 6, 21〉 上的执行过程，给出第 4～13 行的 <strong>while</strong> 循环每次迭代之后数组中各元素的值以及下标 <em>i</em> 和 <em>j</em> 的值。

<a id="b4"></a>

b. 当 <em>A</em>\[<em>p</em> : <em>r</em>\] 中所有元素都相等时，[第 7.1 节](clrs-7-1.md)的 PARTITION 过程与 HOARE-PARTITION 有何不同？在快速排序中使用 HOARE-PARTITION 相比使用 PARTITION 有什么实际好处？请举出一点。

<a id="b5"></a>

接下来的三个小题要求你严谨地论证过程 HOARE-PARTITION 的正确性。假设子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 至少包含两个元素，证明下列各项。

<a id="b6"></a>

c. 下标 <em>i</em> 和 <em>j</em> 的取值使得该过程绝不会访问数组 <em>A</em> 中位于子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 之外的元素。

<a id="b7"></a>

d. HOARE-PARTITION 终止时返回的值 <em>j</em> 满足 <em>p</em> ≤ <em>j</em> &lt; <em>r</em>。

<a id="b8"></a>

e. HOARE-PARTITION 终止时，<em>A</em>\[<em>p</em> : <em>j</em>\] 的每个元素都小于或等于 <em>A</em>\[<em>j</em> + 1 : <em>r</em>\] 的任一元素。

<a id="b9"></a>

[第 7.1 节](clrs-7-1.md)的 PARTITION 过程将主元值（原来位于 <em>A</em>\[<em>r</em>\]）与划分得到的两部分分开。过程 HOARE-PARTITION 则总是把主元值（原来位于 <em>A</em>\[<em>p</em>\]）放在划分得到的 <em>A</em>\[<em>p</em> : <em>j</em>\] 和 <em>A</em>\[<em>j</em> + 1 : <em>r</em>\] 这两部分之一中。由于 <em>p</em> ≤ <em>j</em> &lt; <em>r</em>，两部分都非空。

<a id="b10"></a>

f. 改写 QUICKSORT 过程，使其使用 HOARE-PARTITION。

<a id="b11"></a>

7-2 存在相同元素值时的快速排序

[答案](clrs-sup-3-s-7-2.md#b0) · [手册](clrs-sup-2-s-7-2.md#b0)

<a id="b12"></a>

[第 7.4.2 节](clrs-7-4.md#b13)对随机化快速排序期望运行时间的分析假设所有元素的值互不相同。本题考察有相同元素值时的情况。

<a id="b13"></a>

a. 假设所有元素的值都相等。此时，随机化快速排序的运行时间是多少？

<a id="b14"></a>

b. PARTITION 过程返回一个下标 <em>q</em>，使得 <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 中的每个元素都小于或等于 <em>A</em>\[<em>q</em>\]，而 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 中的每个元素都大于 <em>A</em>\[<em>q</em>\]。修改 PARTITION 过程，得到过程 PARTITION′ (<em>A</em>, <em>p</em>, <em>r</em>)，它重新排列 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的元素并返回两个下标 <em>q</em> 和 <em>t</em>，其中 <em>p</em> ≤ <em>q</em> ≤ <em>t</em> ≤ <em>r</em>，且满足以下条件

<a id="b15"></a>

- <em>A</em>\[<em>q</em> : <em>t</em>\] 中的所有元素都相等，

<a id="b16"></a>

- <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 中的每个元素都小于 <em>A</em>\[<em>q</em>\]，并且

<a id="b17"></a>

- <em>A</em>\[<em>t</em> + 1 : <em>r</em>\] 中的每个元素都大于 <em>A</em>\[<em>q</em>\]。

<a id="b18"></a>

与 PARTITION 一样，你的 PARTITION′ 过程所需的时间应为 Θ(<em>r</em> – <em>p</em>)。

<a id="b19"></a>

c. 修改过程 RANDOMIZED-PARTITION，使其调用 PARTITION′，并将新过程命名为 RANDOMIZED-PARTITION′。然后修改 QUICKSORT 过程，得到过程 QUICKSORT′ (<em>A</em>, <em>p</em>, <em>r</em>)，使其调用 RANDOMIZED-PARTITION′，且只对尚不能确定其中元素都相等的部分进行递归。

<a id="b20"></a>

d. 采用 QUICKSORT′，调整[第 7.4.2 节](clrs-7-4.md#b13)的分析，去掉所有元素互不相同的假设。

<a id="b21"></a>

7-3 快速排序的另一种分析方法

[答案](clrs-sup-3-s-7-3.md#b0) · [手册](clrs-sup-2-s-7-3.md#b0)

<a id="b22"></a>

分析随机化快速排序运行时间的另一种方法是将注意力从比较次数转向每次递归调用 RANDOMIZED-QUICKSORT 的期望运行时间。与[第 7.4.2 节](clrs-7-4.md#b13)的分析一样，假设各元素的值互不相同。

<a id="b23"></a>

a. 说明对于给定的大小为 <em>n</em> 的数组，任一特定元素被选为主元的概率都是 1/<em>n</em>。利用这个概率，定义指示随机变量 <em>X</em><sub><em>i</em></sub> = I {第 <em>i</em> 小的元素被选为主元}。E \[<em>X</em><sub><em>i</em></sub>\] 是多少？

<a id="b24"></a>

b. 设随机变量 <em>T</em> (<em>n</em>) 表示快速排序在大小为 <em>n</em> 的数组上的运行时间。说明下式成立

<a id="b25"></a>

$$
\mathrm E[T(n)]=\mathrm E\left[\sum_{q=1}^n X_q\left(T(q-1)+T(n-q)+\Theta(n)\right)\right]\,.\tag{7.2}
$$

<a id="b26"></a>

c. 说明如何将式 (7.2) 改写为

<a id="b27"></a>

$$
\mathrm E[T(n)]=\frac2n\sum_{q=1}^{n-1}\mathrm E[T(q)]+\Theta(n)\,.\tag{7.3}
$$

<a id="b28"></a>

d. 证明下式

<a id="b29"></a>

$$
\sum_{q=1}^{n-1}q\lg q\le\frac{n^2}2\lg n-\frac{n^2}8\tag{7.4}
$$

<a id="b30"></a>

在 <em>n</em> ≥ 2 时成立。（提示：将求和分成两部分，一部分对 <em>q</em> = 1, 2，…，⌈<em>n</em>/2⌉ – 1 求和，另一部分对 <em>q</em> = ⌈<em>n</em>/2⌉，…，<em>n</em> – 1 求和。）

<a id="b31"></a>

e. 利用式 (7.4) 给出的界，证明式 (7.3) 中递归式的解为 E \[<em>T</em> (<em>n</em>)\] = <em>O</em>(<em>n</em> lg <em>n</em>)。（提示：用代入法证明，存在正常数 <em>a</em>，使得对充分大的 <em>n</em>，有 E \[<em>T</em> (<em>n</em>)\] ≤ an lg <em>n</em>。）

<a id="b32"></a>

7-4 三傻排序

[答案](clrs-sup-3-s-7-4.md#b0) · [手册](clrs-sup-2-s-7-4.md#b0)

<a id="b33"></a>

Howard、Fine 和 Howard 三位教授提出了一种貌似简单的排序算法。为了向三位教授致敬，这种算法被命名为[三傻排序](clrs-7-problems.md#b37)。

<a id="b34"></a>

a. 说明调用 STOOGE-SORT(<em>A</em>, 1, <em>n</em>) 能将数组 <em>A</em>\[1 : <em>n</em>\] 正确排序。

<a id="b35"></a>

b. 给出 STOOGE-SORT 最坏情况运行时间的递归式，并用 Θ 记号给出最坏情况运行时间的渐近紧确界。

<a id="b36"></a>

c. 将 STOOGE-SORT 的最坏情况运行时间与插入排序、归并排序、堆排序和快速排序的最坏情况运行时间进行比较。这几位教授有资格获得终身教职吗？

<a id="b37"></a>

```
STOOGE-SORT(A, p, r)
1  if A[p] > A[r]
2      exchange A[p] with A[r]
3  if p + 1 < r
4      k = ⌊(r – p + 1)/3⌋   // 向下取整
5      STOOGE-SORT(A,  p, r – k)   // 前三分之二
6      STOOGE-SORT(A,  p + k, r)   // 后三分之二
7      STOOGE-SORT(A,  p, r – k)   // 再处理前三分之二
```

<a id="b38"></a>

7-5 快速排序的栈深度

[答案](clrs-sup-3-s-7-5.md#b0) · [手册](clrs-sup-2-s-7-5.md#b0)

<a id="b39"></a>

[第 7.1 节](clrs-7-1.md)的 QUICKSORT 过程递归调用自身两次。QUICKSORT 调用 PARTITION 后，先递归地对主元左侧的子数组排序，再递归地对右侧的子数组排序。实际上，QUICKSORT 中的第二次递归调用可以省去，改用迭代控制结构即可。这种变换技术称为尾递归消除，优秀的编译器能自动完成这种变换。对 QUICKSORT 应用尾递归消除，就得到过程 TRE-QUICKSORT。

<a id="b40"></a>

```
TRE-QUICKSORT(A, p, r)
1  while p < r
2      // 划分，然后对较小的一侧排序。
3      q = PARTITION(A, p, r)
4      TRE-QUICKSORT(A, p, q – 1)
5      p = q + 1
```

<a id="b41"></a>

a. 说明 TRE-QUICKSORT(<em>A</em>, 1, <em>n</em>) 能将数组 <em>A</em>\[1 : <em>n</em>\] 正确排序。

<a id="b42"></a>

编译器通常利用栈来执行递归过程，栈中保存着每次递归调用的相关信息，包括参数值。最近一次调用的信息位于栈顶，初始调用的信息位于栈底。调用过程时，将该次调用的信息压入栈中，过程终止时，再将这些信息弹出。由于我们假设数组参数用指针表示，栈中每次过程调用的信息需要 <em>O</em>(1) 的栈空间。栈深度是整个计算过程中任一时刻所用栈空间的最大值。

<a id="b43"></a>

b. 描述一种情形，使 TRE-QUICKSORT 在含 <em>n</em> 个元素的输入数组上的栈深度为 Θ(<em>n</em>)。

<a id="b44"></a>

c. 修改 TRE-QUICKSORT，使最坏情况下的栈深度为 Θ(lg <em>n</em>)，同时保持算法的期望运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b45"></a>

7-6 三数取中划分

<a id="b46"></a>

改进过程 RANDOMIZED-QUICKSORT 的一种方法是更仔细地选择用于划分的主元，不再简单地从子数组中随机选取一个元素。常用的做法是三数取中法，即从子数组中随机选出 3 个元素，以它们的中位数（大小居中的元素）作为主元。（见[练习 7.4-6](clrs-7-4.md#b52)。）在本题中，假设输入子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中的 <em>n</em> 个元素互不相同，且 <em>n</em> ≥ 3。将 <em>A</em>\[<em>p</em> : <em>r</em>\] 排序后的结果记为 <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>，…，<em>z</em><sub><em>n</em></sub>。用三数取中法选择主元 <em>x</em>，定义 <em>p</em><sub><em>i</em></sub> = Pr {<em>x</em> = <em>z</em><sub><em>i</em></sub>}。

<a id="b47"></a>

a. 对于 <em>i</em> = 2, 3，…，<em>n</em> – 1，给出 <em>p</em><sub><em>i</em></sub> 关于 <em>n</em> 和 <em>i</em> 的精确公式。（注意 <em>p</em><sub>1</sub> = <em>p</em><sub><em>n</em></sub> = 0。）

<a id="b48"></a>

b. 与通常的实现相比，三数取中法将选中 <em>A</em>\[<em>p</em> : <em>r</em>\] 的中位数 <em>x</em> = <em>z</em><sub>⌊(<em>n</em> + 1)/2⌋</sub> 作为主元的概率提高了多少？假设 <em>n</em> → ∞，给出这两个概率之比的极限。

<a id="b49"></a>

c. 假设我们把选中满足 <em>n</em>/3 ≤ <em>i</em> ≤ 2<em>n</em>/3 的 <em>x</em> = <em>z</em><sub><em>i</em></sub> 作为主元的划分定义为“好”划分。与通常的实现相比，三数取中法将得到好划分的概率提高了多少？（提示：用积分近似求和。）

<a id="b50"></a>

d. 说明在快速排序的 Ω(<em>n</em> lg <em>n</em>) 运行时间中，三数取中法只影响常数因子。

<a id="b51"></a>

7-7 区间的模糊排序

<a id="b52"></a>

考虑这样一个排序问题。你不知道各个数的确切值，只知道每个数在实数轴上所属的一个区间。也就是说，给定 <em>n</em> 个形如 \[<em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>\] 的闭区间，其中 <em>a</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>i</em></sub>。目标是对这些区间做模糊排序，即给出区间的一个排列 〈<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>, … , <em>i</em><sub><em>n</em></sub>〉，使得对 <em>j</em> = 1, 2，…，<em>n</em>，存在 c<sub>j</sub> ∈ \[a<sub>i<sub>j</sub></sub>, b<sub>i<sub>j</sub></sub>\]，满足 <em>c</em><sub>1</sub> ≤ <em>c</em><sub>2</sub> ≤ ⋯ ≤ <em>c</em><sub><em>n</em></sub>。

<a id="b53"></a>

a. 设计一个随机化算法，对 <em>n</em> 个区间进行模糊排序。你的算法在整体结构上应与对左端点（即 <em>a</em><sub><em>i</em></sub> 的值）进行快速排序的算法相同，但应利用区间之间的重叠来缩短运行时间。（区间重叠越多，模糊排序问题就越容易。只要存在重叠，你的算法就应充分利用它。）

<a id="b54"></a>

b. 说明你的算法在一般情况下的期望运行时间为 Θ(<em>n</em> lg <em>n</em>)，但在所有区间都重叠时（即存在某个值 <em>x</em>，使得对所有 <em>i</em> 都有 <em>x</em> ∈ \[<em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>\]），期望运行时间为 Θ(<em>n</em>)。你的算法不应显式检查是否出现了这种情形，其性能应随重叠程度的增加而自然提高。
