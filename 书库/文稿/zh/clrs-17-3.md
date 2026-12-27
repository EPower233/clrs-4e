# 17.3 区间树

原版第 645–652 页 · [English](../en/clrs-17-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 14.3 区间树](../../references/clrs.pdf#page=212)

<a id="b0"></a>

本节介绍如何扩张红黑树，使其支持对区间构成的动态集合的操作。本节假设区间都是闭区间。从概念上讲，将结论推广到开区间和半开区间很直接。（闭区间、开区间和半开区间的定义见第 1157 页。）

<a id="b1"></a>

对于各自占据一段连续时间的事件，用区间表示很方便。例如，可以查询一个时间区间数据库，找出给定时间段内发生了哪些事件。本节的数据结构为维护这样的区间数据库提供了一种高效的方法。

<a id="b2"></a>

表示区间 \[<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>\] 的一种简单方法是使用一个对象 <em>i</em>，其属性为 <em>i</em>.<em>low</em> = <em>t</em><sub>1</sub>（左端点）和 <em>i</em>.<em>high</em> = <em>t</em><sub>2</sub>（右端点）。若 <em>i</em> ∩<em>i</em>′ ≠ ∅，即 <em>i</em>.<em>low</em> ≤ <em>i</em>′.<em>high</em> 且 <em>i</em>′.<em>low</em> ≤ <em>i</em>.<em>high</em>，就称区间 <em>i</em> 和 <em>i</em>′ 重叠。

<a id="b3"></a>

![Figure 17.3 The interval trichotomy for two closed intervals i and i′. (a) If i and i′ …](../../assets/clrs/i9932.jpg)

<a id="b4"></a>

<strong>[图 17.3](clrs-17-3.md#b3)</strong> 两个闭区间 <em>i</em> 和 <em>i</em>′ 的区间三分律。（a）若 <em>i</em> 和 <em>i</em>′ 重叠，则有 4 种情形，每种情形都满足 <em>i</em>.<em>low</em> ≤ <em>i</em>′.<em>high</em> 且 <em>i</em>′.<em>low</em> ≤ <em>i</em>.<em>high</em>。（b）两个区间不重叠，且 <em>i</em>.high <em>&lt;</em> <em>i</em>′.<em>low</em>。（c）两个区间不重叠，且 <em>i</em>′.high <em>&lt;</em> <em>i</em>.<em>low</em>。

<a id="b5"></a>

如[图 17.3](clrs-17-3.md#b3) 所示，任意两个区间 <em>i</em> 和 <em>i</em>′ 都满足区间三分律，即下列 3 条性质中恰有一条成立。

<a id="b6"></a>

a. <em>i</em> 和 <em>i</em>′ 重叠；

<a id="b7"></a>

b. <em>i</em> 位于 <em>i</em>′ 左侧（即 <em>i</em>.<em>high</em> &lt; <em>i</em>′.<em>low</em>）；

<a id="b8"></a>

c. <em>i</em> 位于 <em>i</em>′ 右侧（即 <em>i</em>′.<em>high</em> &lt; <em>i</em>.<em>low</em>）。

<a id="b9"></a>

区间树是一棵维护动态元素集合的红黑树，每个元素 <em>x</em> 都包含一个区间 <em>x</em>.int。区间树支持下列操作。

<a id="b10"></a>

INTERVAL-INSERT(<em>T</em>, <em>x</em>) 将元素 <em>x</em> 加入区间树 <em>T</em>，假设该元素的 int 属性中存有一个区间。

<a id="b11"></a>

INTERVAL-DELETE(<em>T</em>, <em>x</em>) 从区间树 <em>T</em> 中移除元素 <em>x</em>。

<a id="b12"></a>

INTERVAL-SEARCH(<em>T</em>, <em>i</em>) 返回指向区间树 <em>T</em> 中某个元素 <em>x</em> 的指针，使得 <em>x</em>.int 与区间 <em>i</em> 重叠。若集合中不存在这样的元素，则返回指向哨兵 <em>T</em>.<em>nil</em> 的指针。

<a id="b13"></a>

[图 17.4](clrs-17-3.md#b16) 展示了区间树如何表示一个区间集合。我们将按照[第 17.2 节](clrs-17-2.md)的四步法来设计区间树及其上的操作。

<a id="b14"></a>

### 步骤 1 选定基础数据结构

<a id="b15"></a>

以红黑树作为基础数据结构。每个结点 <em>x</em> 都包含一个区间 <em>x</em>.int。<em>x</em> 的键是该区间的左端点 <em>x</em>.int.<em>low</em>。因此，对这一数据结构做中序遍历，就能按左端点的大小顺序列出各个区间。

<a id="b16"></a>

![Figure 17.4 An interval tree. (a) A set of 10 intervals, shown sorted bottom to top by …](../../assets/clrs/i9940.jpg)

<a id="b17"></a>

<strong>[图 17.4](clrs-17-3.md#b16)</strong> 一棵区间树。（a）一组共 10 个区间，按左端点从小到大自下而上排列。（b）表示这些区间的区间树。每个结点 <em>x</em> 都含有一个区间（虚线上方），以及以 <em>x</em> 为根的子树中所有区间端点的最大值（虚线下方）。对该树做中序遍历，就能按左端点的大小顺序列出各结点。

<a id="b18"></a>

### 步骤 2 确定附加信息

<a id="b19"></a>

除了区间本身，每个结点 <em>x</em> 还包含一个值 <em>x</em>.<em>max</em>，它是以 <em>x</em> 为根的子树中存储的全部区间的端点的最大值。

<a id="b20"></a>

### 步骤 3 维护附加信息

<a id="b21"></a>

我们必须验证，在有 <em>n</em> 个结点的区间树上插入和删除都只需 <em>O</em>(lg <em>n</em>) 时间。给定区间 <em>x</em>.int 和结点 <em>x</em> 的孩子的 <em>max</em> 值，很容易在 <em>O</em>(1) 时间内确定 <em>x</em>.<em>max</em>，计算方法如下：

<a id="b22"></a>

<em>x</em>.<em>max</em> = max {<em>x</em>.int.<em>high</em>, <em>x</em>.<em>left</em>.<em>max</em>, <em>x</em>.<em>right</em>.<em>max</em>}。

<a id="b23"></a>

因此，由[定理 17.1](clrs-17-2.md#b13) 可知，插入和删除的运行时间均为 <em>O</em>(lg <em>n</em>)。事实上，利用[练习 17.2-3](clrs-17-2.md#b23) 或 17.3-1 都可以说明如何只用 <em>O</em>(1) 时间就更新旋转后发生变化的全部 <em>max</em> 属性。

<a id="b24"></a>

### 步骤 4 设计新操作

<a id="b25"></a>

唯一的新操作是 INTERVAL-SEARCH(<em>T</em>, <em>i</em>)，它在树 <em>T</em> 中查找一个结点，使其区间与区间 <em>i</em> 重叠。若树中没有与 <em>i</em> 重叠的区间，该过程就返回指向哨兵 <em>T</em>.<em>nil</em> 的指针。

<a id="b26"></a>

```
INTERVAL-SEARCH(T, i)
1  x = T.root
2  while x ≠ T.nil and i does not overlap x.int
3      if x.left ≠ T.nil and x.left.max ≥ i.low
4          x = x.left   // 左子树中有重叠区间，或右子树中没有重叠区间
5      else x = x.right   // 左子树中没有重叠区间
6  return x
```

<a id="b27"></a>

查找与 <em>i</em> 重叠的区间时，从树根开始向下搜索。当找到一个重叠的区间或到达哨兵 <em>T</em>.<em>nil</em> 时，查找终止。由于主循环每次迭代需要 <em>O</em>(1) 时间，且含 <em>n</em> 个结点的红黑树的高度为 <em>O</em>(lg <em>n</em>)，因此 INTERVAL-SEARCH 过程需要 <em>O</em>(lg <em>n</em>) 时间。

<a id="b28"></a>

在分析 INTERVAL-SEARCH 为什么正确之前，先考察它在[图 17.4](clrs-17-3.md#b16) 的区间树上如何工作。我们来查找一个与区间 <em>i</em> = \[22, 25\] 重叠的区间。起初令 <em>x</em> 为根，根中存放的区间 \[16, 21\] 与 <em>i</em> 不重叠。由于 <em>x</em>.<em>left</em>.<em>max</em> = 23 大于 <em>i</em>.<em>low</em> = 22，循环令 <em>x</em> 为根的左孩子继续执行，该结点中存放的区间 \[8, 9\] 也与 <em>i</em> 不重叠。这一次，<em>x</em>.<em>left</em>.<em>max</em> = 10 小于 <em>i</em>.<em>low</em> = 22，于是循环以 <em>x</em> 的右孩子为新的 <em>x</em> 继续执行。由于这个结点中存放的区间 \[15, 23\] 与 <em>i</em> 重叠，过程就返回这个结点。

<a id="b29"></a>

现在试一次不成功的查找，在[图 17.4](clrs-17-3.md#b16) 的区间树中寻找与 <em>i</em> = \[11, 14\] 重叠的区间。同样，起初令 <em>x</em> 为根。由于根中的区间 \[16, 21\] 与 <em>i</em> 不重叠，且 <em>x</em>.<em>left</em>.<em>max</em> = 23 大于 <em>i</em>.<em>low</em> = 11，因此向左走到含区间 \[8, 9\] 的结点。区间 \[8, 9\] 与 <em>i</em> 不重叠，且 <em>x</em>.<em>left</em>.<em>max</em> = 10 小于 <em>i</em>.<em>low</em> = 11，所以向右查找。（左子树中没有区间与 <em>i</em> 重叠。）区间 \[15, 23\] 与 <em>i</em> 不重叠，且所在结点的左孩子是 <em>T</em>.<em>nil</em>，于是再次向右查找，循环终止，INTERVAL-SEARCH 返回哨兵 <em>T</em>.<em>nil</em>。

<a id="b30"></a>

要理解 INTERVAL-SEARCH 为什么正确，必须弄清为什么只考察从根出发的一条路径就足够了。基本思想是，对于任意结点 <em>x</em>，若 <em>x</em>.int 与 <em>i</em> 不重叠，查找总会沿安全的方向继续进行，即只要树中有重叠的区间，就一定能找到一个。下面的定理更精确地表述了这一性质。

<a id="b31"></a>

> 定理 17.2

<a id="b32"></a>

每次执行 INTERVAL-SEARCH(<em>T</em>, <em>i</em>)，要么返回一个区间与 <em>i</em> 重叠的结点，要么返回 <em>T</em>.<em>nil</em>，且此时树 <em>T</em> 中不存在区间与 <em>i</em> 重叠的结点。

<a id="b33"></a>

证明　第 2～5 行的 <strong>while</strong> 循环在 <em>x</em> = <em>T</em>.<em>nil</em> 或 <em>i</em> 与 <em>x</em>.int 重叠时终止。在后一种情况下，返回 <em>x</em> 显然是正确的。因此，我们集中考察前一种情况，即 <strong>while</strong> 循环因 <em>x</em> = <em>T</em>.<em>nil</em> 而终止，此时 INTERVAL-SEARCH 返回的就是这个结点。

<a id="b34"></a>

我们将证明，若过程返回 <em>T</em>.<em>nil</em>，它就没有漏掉 <em>T</em> 中任何与 <em>i</em> 重叠的区间。证明的思路是，只要存在与 <em>i</em> 重叠的区间，无论查找在第 4 行向左走还是在第 5 行向右走，都始终朝着某个包含这种区间的结点前进。具体来说，将证明以下两点。

<a id="b35"></a>

1\. 若查找在第 4 行向左走，则结点 <em>x</em> 的左子树中包含与 <em>i</em> 重叠的区间，或 <em>x</em> 的右子树中不含与 <em>i</em> 重叠的区间。因此，即使 <em>x</em> 的左子树中没有与 <em>i</em> 重叠的区间，向左查找也没有错，因为 <em>x</em> 的右子树中同样没有与 <em>i</em> 重叠的区间。

<a id="b36"></a>

2\. 若查找在第 5 行向右走，则 <em>x</em> 的左子树中不含与 <em>i</em> 重叠的区间。因此，向右查找也没有错。

<a id="b37"></a>

两种情况都要用到区间三分律。先看查找向右走的情形，它的证明更简单。由第 3 行的测试可知，<em>x</em>.<em>left</em> = <em>T</em>.<em>nil</em> 或 <em>x</em>.<em>left</em>.max <em>&lt;</em> <em>i</em>.<em>low</em>。若 <em>x</em>.<em>left</em> = <em>T</em>.<em>nil</em>，则 <em>x</em> 的左子树中没有与 <em>i</em> 重叠的区间，因为其中根本没有区间。现在假设 <em>x</em>.<em>left</em> ≠ <em>T</em>.<em>nil</em>，那么必有 <em>x</em>.<em>left</em>.max <em>&lt;</em> <em>i</em>.<em>low</em>。考虑 <em>x</em> 的左子树中的任意区间 <em>i</em>′。由于 <em>x</em>.<em>left</em>.<em>max</em> 是 <em>x</em> 的左子树中的最大端点，有 <em>i</em>′.<em>high</em> ≤ <em>x</em>.<em>left</em>.<em>max</em>。因此，如[图 17.5](clrs-17-3.md#b40)(a) 所示，

<a id="b38"></a>

<em>i</em>′.<em>high</em> ≤ <em>x</em>.<em>left</em>.<em>max</em><br>&lt; <em>i</em>.<em>low</em>.

<a id="b39"></a>

因此，由区间三分律，区间 <em>i</em> 和 <em>i</em>′ 不重叠，故 <em>x</em> 的左子树中没有与 <em>i</em> 重叠的区间。

<a id="b40"></a>

![Figure 17.5 Intervals in the proof of Theorem 17.2. The value of x.left.max is shown in…](../../assets/clrs/i9949.jpg)

<a id="b41"></a>

<strong>[图 17.5](clrs-17-3.md#b40)</strong> [定理 17.2](clrs-17-3.md#b31) 的证明中涉及的区间。两种情况下都用虚线表示 <em>x</em>.<em>left</em>.<em>max</em> 的值。（a）查找向右走。<em>x</em> 的左子树中的任何区间 <em>i</em>′ 都不可能与 <em>i</em> 重叠。（b）查找向左走。<em>x</em> 的左子树中含有与 <em>i</em> 重叠的区间（图中未画出这种情形），或 <em>x</em> 的左子树中存在区间 <em>i</em>′ 满足 <em>i</em>′.<em>high</em> = <em>x</em>.<em>left</em>.<em>max</em>。由于 <em>i</em> 与 <em>i</em>′ 不重叠，且 <em>i</em>′.<em>low</em> ≤ <em>i</em>″.<em>low</em>，因此它也不与 <em>x</em> 的右子树中的任何区间 <em>i</em>″ 重叠。

<a id="b42"></a>

现在考察查找向左走的情形。若结点 <em>x</em> 的左子树中包含与 <em>i</em> 重叠的区间，就已证毕。因此，假设 <em>x</em> 的左子树中没有任何结点的区间与 <em>i</em> 重叠。需要证明，在这种情况下，<em>x</em> 的右子树中也没有任何结点的区间与 <em>i</em> 重叠，因此向左走不会漏掉 <em>x</em> 的右子树中任何重叠的区间。由第 3 行的测试可知，<em>x</em> 的左子树非空，且 <em>x</em>.<em>left</em>.<em>max</em> ≥ <em>i</em>.<em>low</em>。根据 <em>max</em> 属性的定义，<em>x</em> 的左子树中存在某个区间 <em>i</em>′ 满足

<a id="b43"></a>

<em>i</em>′.<em>high</em> = <em>x</em>.<em>left</em>.<em>max</em><br>≥ <em>i</em>.<em>low</em>,

<a id="b44"></a>

如[图 17.5](clrs-17-3.md#b40)(b) 所示。由于 <em>i</em>′ 在 <em>x</em> 的左子树中，它与 <em>i</em> 不重叠，又因为 <em>i</em>′.<em>high</em> ≥ <em>i</em>.<em>low</em>，由区间三分律可得 <em>i</em>.high <em>&lt;</em> <em>i</em>′.<em>low</em>。现在利用区间树以区间的左端点为键这一性质。因为 <em>i</em>′ 在 <em>x</em> 的左子树中，有 <em>i</em>′.<em>low</em> ≤ <em>x</em>.int.<em>low</em>。再考虑 <em>x</em> 的右子树中的任意区间 <em>i</em>″，有 <em>x</em>.int.<em>low</em> ≤ <em>i</em>″.<em>low</em>。合并这些不等式，得到

<a id="b45"></a>

<em>i</em>.<em>high</em> &lt; <em>i</em>′.<em>low</em> <br> ≤ <em>x</em>.int.<em>low</em> <br> ≤ <em>i</em>″.<em>low</em>。

<a id="b46"></a>

由于 <em>i</em>.high <em>&lt;</em> <em>i</em> ″.<em>low</em>，根据区间三分律可知，<em>i</em> 和 <em>i</em>″ 不重叠。又因为 <em>i</em>″ 是从 <em>x</em> 的右子树中任取的区间，所以 <em>x</em> 的右子树中没有任何结点的区间与 <em>i</em> 重叠。▪

<a id="b47"></a>

因此，INTERVAL-SEARCH 过程是正确的。

<a id="b48"></a>

### 练习

<a id="b49"></a>

<strong>17.3-1</strong> 为作用于区间树结点的 LEFT-ROTATE 编写伪代码，要求在 <em>O</em>(1) 时间内更新所有发生变化的 <em>max</em> 属性。

[答案](clrs-sup-3-s-17-3-1.md#b0) · [手册](clrs-sup-2-s-17-3-1.md#b0)

<a id="b50"></a>

<strong>17.3-2</strong> 描述一个高效算法，给定区间 <em>i</em>，在所有与 <em>i</em> 重叠的区间中返回一个左端点最小的区间。若不存在这样的区间，则返回 <em>T</em>.<em>nil</em>。

[答案](clrs-sup-3-s-17-3-2.md#b0) · [手册](clrs-sup-2-s-17-3-2.md#b0)

<a id="b51"></a>

<strong>17.3-3</strong> 给定区间树 <em>T</em> 和区间 <em>i</em>，说明如何在 <em>O</em>(min {<em>n</em>, <em>k</em> lg <em>n</em>}) 时间内列出 <em>T</em> 中所有与 <em>i</em> 重叠的区间，其中 <em>k</em> 为输出列表中的区间数。（提示：一种简单的方法是执行多次查询，在两次查询之间修改树。另一种稍复杂的方法无需修改树。）

<a id="b52"></a>

<strong>17.3-4</strong> 说明如何修改区间树的各个过程，以支持新操作 INTERVAL-SEARCH-EXACTLY (<em>T</em>, <em>i</em>)，其中 <em>T</em> 是区间树，<em>i</em> 是区间。该操作应返回一个指向 <em>T</em> 中某个结点 <em>x</em> 的指针，使得 <em>x</em>.int.<em>low</em> = <em>i</em>.<em>low</em> 且 <em>x</em>.int.<em>high</em> = <em>i</em>.<em>high</em>。若 <em>T</em> 中不存在这样的结点，则返回 <em>T</em>.<em>nil</em>。在含 <em>n</em> 个结点的区间树上，包括 INTERVAL-SEARCH-EXACTLY 在内的所有操作都应在 <em>O</em>(lg <em>n</em>) 时间内完成。

<a id="b53"></a>

<strong>17.3-5</strong> 说明如何维护一个由数构成的动态集合 <em>Q</em>，使其支持 MIN-GAP 操作，返回 <em>Q</em> 中最接近的两个数之差的绝对值。例如，若 <em>Q</em> = {1, 5, 9, 15, 18, 22}，则 MIN-GAP (<em>Q</em>) 返回 3，因为 15 和 18 是 <em>Q</em> 中最接近的两个数。使 INSERT、DELETE、SEARCH 和 MIN-GAP 操作尽可能高效，并分析它们的运行时间。

[答案](clrs-sup-3-s-17-3-5.md#b0) · [手册](clrs-sup-2-s-17-3-5.md#b0)

<a id="b54"></a>

★ 17.3-6 超大规模集成电路（VLSI）数据库通常将集成电路表示为一个矩形列表。假设每个矩形的边都与坐标轴平行（即分别平行于 <em>x</em> 轴和 <em>y</em> 轴），于是每个矩形可用四个值表示，即最小和最大的 <em>x</em> 坐标以及最小和最大的 <em>y</em> 坐标。给出一个运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>) 的算法，判定按这种方式表示的 <em>n</em> 个矩形中是否有两个矩形重叠。算法不必报告所有相交的矩形对，但若一个矩形完全覆盖另一个矩形，即使二者的边界线不相交，也必须报告存在重叠。（提示：让一条“扫描线”扫过这组矩形。）

[答案](clrs-sup-3-s-17-3-6.md#b0) · [手册](clrs-sup-2-s-17-3-6.md#b0)
