# 15.1 活动选择问题

原版第 553–563 页 · [English](../en/clrs-15-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 16.1 活动选择问题 · 第 251 页

<a id="b0"></a>

第一个例子是安排若干相互竞争的活动的问题。这些活动都要求独占同一资源，目标是选出一个包含尽可能多的彼此兼容的活动的集合。设想你负责安排一间会议室的使用。现在有 <em>n</em> 项拟举办的活动希望预订会议室，它们构成集合 <em>S</em> = {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>}，而会议室在同一时刻只能供一项活动使用。每项活动 <em>a</em><sub><em>i</em></sub> 有开始时间 <em>s</em><sub><em>i</em></sub> 和结束时间 <em>f</em><sub><em>i</em></sub>，其中 0 ≤ <em>s</em><sub><em>i</em></sub> &lt; <em>f</em><sub><em>i</em></sub> &lt; ∞。若活动 <em>a</em><sub><em>i</em></sub> 入选，它就占用半开时间区间 \[<em>s</em><sub><em>i</em></sub>, <em>f</em><sub><em>i</em></sub>)。如果区间 \[<em>s</em><sub><em>i</em></sub>, <em>f</em><sub><em>i</em></sub>) 和 \[<em>s</em><sub><em>j</em></sub>, <em>f</em><sub><em>j</em></sub>) 不重叠，就说活动 <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub> 兼容。也就是说，若 <em>s</em><sub><em>i</em></sub> ≥ <em>f</em><sub><em>j</em></sub> 或 <em>s</em><sub><em>j</em></sub> ≥ <em>f</em><sub><em>i</em></sub>，则 <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub> 兼容。（假设工作人员在两项活动之间需要花时间重新布置会议室，那么这段时间已经计入上述区间。）在活动选择问题中，目标是选出一个由彼此兼容的活动构成的最大子集。假定各项活动已按结束时间单调递增的次序排好：

<a id="b1"></a>

f<sub>1</sub> ≤ f<sub>2</sub> ≤ f<sub>3</sub> ≤ ⋯ ≤ f<sub>n−1</sub> ≤ f<sub>n</sub>.  (15.1)

<a id="b2"></a>

（稍后我们将看到这一假设的好处。）例如，考虑[图 15.1](clrs-15-1.md#b4) 中的活动集合。子集 {<em>a</em><sub>3</sub>, <em>a</em><sub>9</sub>, <em>a</em><sub>11</sub>} 中的活动彼此兼容。不过，它不是最大子集，因为子集 {<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>} 更大。事实上，{<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>} 是一个由彼此兼容的活动构成的最大子集，另一个这样的最大子集是 {<em>a</em><sub>2</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>9</sub>, <em>a</em><sub>11</sub>}。

<a id="b3"></a>

下面分几步来看如何解决这个问题。首先探讨一种动态规划解法，在确定用哪些子问题来构造最优解时，需要考虑多种选择。随后我们将发现，只需考虑一种选择，即贪心选择，而且做出贪心选择后就只剩下一个子问题。根据这些观察，我们将设计一个递归的贪心算法来求解活动选择问题。最后，把递归算法转换为迭代算法，就完成了贪心解法的设计。尽管本节所经历的步骤比通常设计贪心算法时略为复杂，但它们说明了贪心算法与动态规划之间的关系。

<a id="b4"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s<sub>i</sub> | 1 | 3 | 0 | 5 | 3 | 5 | 6 | 7 | 8 | 2 | 12 |
| f<sub>i</sub> | 4 | 5 | 6 | 7 | 9 | 9 | 10 | 11 | 12 | 14 | 16 |

<a id="b5"></a>

<strong>[图 15.1](clrs-15-1.md#b4)</strong> 活动集合 {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub>11</sub>}。活动 <em>a</em><sub><em>i</em></sub> 的开始时间为 <em>s</em><sub><em>i</em></sub>，结束时间为 <em>f</em><sub><em>i</em></sub>。

<a id="b6"></a>

### 活动选择问题的最优子结构

<a id="b7"></a>

先来验证活动选择问题具有最优子结构。用 <em>S</em><sub><em>ij</em></sub> 表示开始时间不早于活动 <em>a</em><sub><em>i</em></sub> 的结束时间、结束时间不晚于活动 <em>a</em><sub><em>j</em></sub> 的开始时间的所有活动组成的集合。假设要在 <em>S</em><sub><em>ij</em></sub> 中找出一个由彼此兼容的活动构成的最大集合，并进一步假设 <em>A</em><sub><em>ij</em></sub> 是这样一个最大集合，其中包含某项活动 <em>a</em><sub><em>k</em></sub>。将 <em>a</em><sub><em>k</em></sub> 纳入最优解后，就剩下两个子问题，即在集合 <em>S</em><sub><em>ik</em></sub>（开始时间不早于活动 <em>a</em><sub><em>i</em></sub> 的结束时间且结束时间不晚于活动 <em>a</em><sub><em>k</em></sub> 的开始时间的活动）中寻找彼此兼容的活动，以及在集合 <em>S</em><sub><em>kj</em></sub>（开始时间不早于活动 <em>a</em><sub><em>k</em></sub> 的结束时间且结束时间不晚于活动 <em>a</em><sub><em>j</em></sub> 的开始时间的活动）中寻找彼此兼容的活动。令 <em>A</em><sub><em>ik</em></sub> = <em>A</em><sub><em>ij</em></sub> ∩ <em>S</em><sub><em>ik</em></sub>，<em>A</em><sub><em>kj</em></sub> = <em>A</em><sub><em>ij</em></sub> ∩ <em>S</em><sub><em>kj</em></sub>，则 <em>A</em><sub><em>ik</em></sub> 包含 <em>A</em><sub><em>ij</em></sub> 中结束时间不晚于 <em>a</em><sub><em>k</em></sub> 的开始时间的活动，<em>A</em><sub><em>kj</em></sub> 包含 <em>A</em><sub><em>ij</em></sub> 中开始时间不早于 <em>a</em><sub><em>k</em></sub> 的结束时间的活动。于是有 <em>A</em><sub><em>ij</em></sub> = <em>A</em><sub><em>ik</em></sub> ∪ {<em>a</em><sub><em>k</em></sub>} ∪ <em>A</em><sub><em>kj</em></sub>，因此，<em>S</em><sub><em>ij</em></sub> 中由彼此兼容的活动构成的最大集合 <em>A</em><sub><em>ij</em></sub> 共有 |<em>A</em><sub><em>ij</em></sub> | = |<em>A</em><sub><em>ik</em></sub>| + |<em>A</em><sub><em>kj</em></sub> | + 1 项活动。

<a id="b8"></a>

用惯常的剪切粘贴法可以证明，最优解 <em>A</em><sub><em>ij</em></sub> 也必定包含 <em>S</em><sub><em>ik</em></sub> 和 <em>S</em><sub><em>kj</em></sub> 对应的两个子问题的最优解。如果能在 <em>S</em><sub><em>kj</em></sub> 中找到两两相容的活动组成的集合 A′<sub>kj</sub>，使 |A′<sub>kj</sub>| &gt; |A<sub>kj</sub>| 成立，就可以在 <em>S</em><sub><em>ij</em></sub> 对应的子问题的一个解中，用 A′<sub>kj</sub> 替换 <em>A</em><sub><em>kj</em></sub>。这样就构造出了一个含有 |A<sub>ik</sub>| + |A′<sub>kj</sub>| + 1 &gt; |A<sub>ik</sub>| + |A<sub>kj</sub>| + 1 = |A<sub>ij</sub>| 个两两相容的活动的集合，与 <em>A</em><sub><em>ij</em></sub> 是最优解的假设矛盾。对 <em>S</em><sub><em>ik</em></sub> 中的活动可以作对称的论证。

<a id="b9"></a>

这样刻画最优子结构，提示我们可以用动态规划求解活动选择问题。用 <em>c</em>\[<em>i</em>, <em>j</em>\] 表示集合 <em>S</em><sub><em>ij</em></sub> 的一个最优解的大小。于是，动态规划方法给出如下递归式

<a id="b10"></a>

<em>c</em>\[<em>i</em>, <em>j</em>\] = <em>c</em>\[<em>i</em>, <em>k</em>\] + <em>c</em>\[<em>k</em>, <em>j</em>\] + 1.

<a id="b11"></a>

当然，如果不知道集合 <em>S</em><sub><em>ij</em></sub> 的某个最优解是否包含活动 <em>a</em><sub><em>k</em></sub>，就必须考察 <em>S</em><sub><em>ij</em></sub> 中的所有活动，才能确定该选哪一个。因此有

<a id="b12"></a>

$$
c[i,j]=\begin{cases}0&\text{若 }S_{ij}=\emptyset\,,\\\max\{c[i,k]+c[k,j]+1:a_k\in S_{ij}\}&\text{若 }S_{ij}\ne\emptyset\,.\end{cases}\tag{15.2}
$$

<a id="b13"></a>

接下来，可以设计一个递归算法并对它进行记忆化，也可以自底向上求解，逐步填写各个表项。不过，这样做就忽略了活动选择问题的另一个重要特征，而利用这一特征可以带来很大的好处。

<a id="b14"></a>

### 作出贪心选择

<a id="b15"></a>

如果无须先求解所有子问题，就能选出一个活动加入最优解，会怎样呢？这样或许就不用考虑递归式 (15.2) 中隐含的所有选择。事实上，对于活动选择问题，只需考虑一种选择，即贪心选择。

<a id="b16"></a>

活动选择问题的贪心选择是什么？直觉告诉我们，应选择这样一个活动，使得资源还能供尽可能多的其他活动使用。在最终选出的活动中，总有一个最先结束。因此，直觉告诉我们，应选取 <em>S</em> 中结束时间最早的活动，这样就能让资源供尽可能多的后续活动使用。（如果 <em>S</em> 中有多个活动的结束时间同为最早，就任选其中一个。）换句话说，由于活动已按结束时间单调递增的顺序排好，贪心选择就是活动 <em>a</em><sub>1</sub>。对这个问题做贪心选择时，选择最早结束的活动并非唯一的思路。[练习 15.1-3](clrs-15-1.md#b43) 要求你探索其他可能性。

<a id="b17"></a>

一旦做出贪心选择，就只剩一个子问题需要求解，即找出开始时间不早于 <em>a</em><sub>1</sub> 的结束时间的活动。为什么无须考虑结束时间不晚于 <em>a</em><sub>1</sub> 的开始时间的活动呢？因为 <em>s</em><sub>1</sub> &lt; <em>f</em><sub>1</sub>，且 <em>f</em><sub>1</sub> 是所有活动中最早的结束时间，所以没有任何活动的结束时间会小于或等于 <em>s</em><sub>1</sub>。因此，所有与活动 <em>a</em><sub>1</sub> 兼容的活动，其开始时间都不能早于 <em>a</em><sub>1</sub> 的结束时间。

<a id="b18"></a>

此外，我们已经证明了活动选择问题具有最优子结构。设 <em>S</em><sub><em>k</em></sub> = {<em>a</em><sub><em>i</em></sub> ∈ <em>S</em> : <em>s</em><sub><em>i</em></sub> ≥ <em>f</em><sub><em>k</em></sub>} 为所有开始时间不早于活动 <em>a</em><sub><em>k</em></sub> 的结束时间的活动组成的集合。如果按贪心策略选择活动 <em>a</em><sub>1</sub>，那么唯一待解的子问题就是 <em>S</em><sub>1</sub>。[<sup>1</sup>](clrs-15-notes.md#b4) 由最优子结构可知，如果 <em>a</em><sub>1</sub> 属于某个最优解，那么活动 <em>a</em><sub>1</sub> 与子问题 <em>S</em><sub>1</sub> 的一个最优解中的所有活动就构成了原问题的一个最优解。

<a id="b19"></a>

还有一个关键问题，这种直觉正确吗？贪心选择，即选择最早结束的活动，是否总能成为某个最优解的一部分？下面的定理给出了肯定的回答。

<a id="b20"></a>

> 定理 15.1

<a id="b21"></a>

考虑任意非空子问题 <em>S</em><sub><em>k</em></sub>，设 <em>a</em><sub><em>m</em></sub> 是 <em>S</em><sub><em>k</em></sub> 中结束时间最早的一个活动。那么，<em>S</em><sub><em>k</em></sub> 中至少有一个由相互兼容的活动组成的最大子集包含 <em>a</em><sub><em>m</em></sub>。

<a id="b22"></a>

证明　设 <em>A</em><sub><em>k</em></sub> 是 <em>S</em><sub><em>k</em></sub> 中由两两相容的活动组成的最大子集，<em>a</em><sub><em>j</em></sub> 是 <em>A</em><sub><em>k</em></sub> 中最早结束的活动。若 <em>a</em><sub><em>j</em></sub> = <em>a</em><sub><em>m</em></sub>，证明即告完成，因为已经说明 <em>a</em><sub><em>m</em></sub> 属于 <em>S</em><sub><em>k</em></sub> 中由两两相容的活动组成的某个最大子集。若 <em>a</em><sub><em>j</em></sub> ≠ <em>a</em><sub><em>m</em></sub>，令集合 A′<sub>k</sub> = (A<sub>k</sub> − {a<sub>j</sub>}) ∪ {a<sub>m</sub>}，即在 <em>A</em><sub><em>k</em></sub> 中用 <em>a</em><sub><em>m</em></sub> 替换 <em>a</em><sub><em>j</em></sub>。A′<sub>k</sub> 中的活动相互相容，因为 <em>A</em><sub><em>k</em></sub> 中的活动相互相容，<em>a</em><sub><em>j</em></sub> 是 <em>A</em><sub><em>k</em></sub> 中最早结束的活动，且 <em>f</em><sub><em>m</em></sub> ≤ <em>f</em><sub><em>j</em></sub>。由于 |A′<sub>k</sub>| = |A<sub>k</sub>|，可以断定 A′<sub>k</sub> 是 <em>S</em><sub><em>k</em></sub> 中由两两相容的活动组成的最大子集，并且它包含 <em>a</em><sub><em>m</em></sub>。▪

<a id="b23"></a>

虽然可以用动态规划求解活动选择问题，但[定理 15.1](clrs-15-1.md#b20) 告诉我们，没有必要这样做。可以每次选出最早结束的活动，在剩余活动中只保留与这个活动兼容的活动，重复这一过程，直到没有活动剩下为止。此外，由于总是选择最早结束的活动，所选活动的结束时间必定严格递增。因此，可以按结束时间单调递增的顺序考察各活动，整个过程只需考察每个活动一次。

<a id="b24"></a>

求解活动选择问题的算法无须像填表式动态规划算法那样自底向上进行。它可以自顶向下，先选取一个活动加入正在构造的最优解，再求解一个子问题，即从与所有已选活动都兼容的活动中继续做选择。贪心算法通常采用这种自顶向下的设计，先做选择，再求解子问题。自底向上的方法则先求解子问题，再做选择。

<a id="b25"></a>

### 递归贪心算法

<a id="b26"></a>

既然已经知道可以跳过动态规划方法，直接使用自顶向下的贪心算法，下面就来看一个求解活动选择问题的简单递归过程。过程 [RECURSIVE-ACTIVITY-SELECTOR](clrs-15-1.md#b27) 接收以下参数：用数组 <em>s</em> 和 <em>f</em>[<sup>2</sup>](clrs-15-notes.md#b5) 表示的活动开始时间和结束时间、确定待解子问题 <em>S</em><sub><em>k</em></sub> 的下标 <em>k</em>，以及原问题的规模 <em>n</em>。它返回 <em>S</em><sub><em>k</em></sub> 中由相互兼容的活动组成的一个最大集合。该过程假设输入的 <em>n</em> 个活动已经按式 (15.1) 所示，以结束时间单调递增的顺序排列。否则，可以先用 <em>O</em>(<em>n</em> lg <em>n</em>) 时间将它们按此顺序排好，结束时间相同的活动可任意排序。为了启动算法，添加一个满足 <em>f</em><sub>0</sub> = 0 的虚构活动 <em>a</em><sub>0</sub>，使子问题 <em>S</em><sub>0</sub> 对应整个活动集合 <em>S</em>。求解整个问题的初始调用是 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, 0, <em>n</em>)。

<a id="b27"></a>

```
RECURSIVE-ACTIVITY-SELECTOR (s, f, k, n)
1  m = k + 1
2  while m ≤ n and s[m] < f [k]   // 找出 S_{k} 中最先结束的活动
3      m = m + 1
4  if m ≤ n
5      return {a_{m}} ∪ RECURSIVE-ACTIVITY-SELECTOR (s, f, m, n)
6  else return ∅
```

<a id="b28"></a>

[图 15.2](clrs-15-1.md#b32) 展示了算法如何处理[图 15.1](clrs-15-1.md#b4) 中的活动。在一次给定的递归调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, <em>k</em>, <em>n</em>) 中，第 2～3 行的 <strong>while</strong> 循环寻找 <em>S</em><sub><em>k</em></sub> 中最早结束的活动。循环依次检查 <em>a</em><sub><em>k</em>+1</sub>, <em>a</em><sub><em>k</em>+2</sub>，…，<em>a</em><sub><em>n</em></sub>，直到找到第一个与 <em>a</em><sub><em>k</em></sub> 兼容的活动 <em>a</em><sub><em>m</em></sub>，也就是满足 <em>s</em><sub><em>m</em></sub> ≥ <em>f</em><sub><em>k</em></sub> 的第一个活动。如果循环因找到这样的活动而终止，第 5 行就返回 {<em>a</em><sub><em>m</em></sub>} 与递归调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, <em>m</em>, <em>n</em>) 所返回的 <em>S</em><sub><em>m</em></sub> 的最大相容活动子集的并集。循环也可能因 <em>m</em> &gt; <em>n</em> 而终止，这意味着过程已经检查了 <em>S</em><sub><em>k</em></sub> 中的所有活动，却没有找到与 <em>a</em><sub><em>k</em></sub> 兼容的活动。此时 <em>S</em><sub><em>k</em></sub> = ∅，因此第 6 行返回 ∅。

<a id="b29"></a>

假设各项活动已按结束时间排好序，调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, 0, <em>n</em>) 的运行时间为 Θ(<em>n</em>)。要看出这一点，只需注意，在所有递归调用中，第 2 行的 <strong>while</strong> 循环条件恰好对每个活动检查一次。具体来说，活动 <em>a</em><sub><em>i</em></sub> 是在满足 <em>k</em> &lt; <em>i</em> 的最后一次调用中接受检查的。

<a id="b30"></a>

### 迭代贪心算法

<a id="b31"></a>

可以把这个递归过程转换成迭代过程，因为过程 RECURSIVE-ACTIVITY-SELECTOR 几乎是“尾递归”的（见[思考题 7-5](clrs-7-problems.md#b38)）。它在结束时递归调用自身，随后只做一次求并集操作。将尾递归过程变换为迭代形式通常很简单。事实上，有些程序设计语言的某些编译器能自动完成这一变换。

<a id="b32"></a>

![Figure 15.2 The operation of RECURSIVE-ACTIVITY-SELECTOR on the 11 activities from](../../assets/credB1/fig-15-2-zh.svg)

<a id="b33"></a>

<strong>[图 15.2](clrs-15-1.md#b32)</strong> RECURSIVE-ACTIVITY-SELECTOR 对[图 15.1](clrs-15-1.md#b4) 中 11 个活动的处理过程。各对水平线之间显示一次递归调用所考虑的活动。虚构活动 <em>a</em><sub>0</sub> 在时刻 0 结束，初始调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, 0, 11) 选择活动 <em>a</em><sub>1</sub>。每次递归调用中，已选活动用蓝色表示，正在考察的活动用浅褐色表示。如果一个活动的开始时间早于最近加入的活动的结束时间（两者之间的箭头指向左方），就舍弃该活动。否则（箭头指向正上方或右方），就选取该活动。最后一次递归调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, 11, 11) 返回 ∅。最终选出的活动集合为 {<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>}。

<a id="b34"></a>

过程 GREEDY-ACTIVITY-SELECTOR 是过程 RECURSIVE-ACTIVITY-SELECTOR 的迭代版本。它也假设输入活动按结束时间单调递增的顺序排列。它将选中的活动收集到集合 <em>A</em> 中，并在执行完毕时返回该集合。

<a id="b35"></a>

```
GREEDY-ACTIVITY-SELECTOR (s, f, n)
1  A = {a₁}
2  k = 1
3  for m = 2 to n
4      if s[m] ≥ f [k]   // is a_{m} in S_{k}?
5          A = A ∪ {a_{m}}   // 是，选取该活动
6          k = m   // 然后从那里继续
7  return A
```

<a id="b36"></a>

该过程的工作原理如下。变量 <em>k</em> 是最近一次加入 <em>A</em> 的活动的下标，该活动对应递归版本中的活动 <em>a</em><sub><em>k</em></sub>。由于过程按结束时间单调递增的顺序考察各个活动，<em>f</em><sub><em>k</em></sub> 始终是 <em>A</em> 中所有活动的最晚结束时间。也就是说，

<a id="b37"></a>

f<sub>k</sub> = max {f<sub>i</sub> : a<sub>i</sub> ∈ A}.  (15.3)

<a id="b38"></a>

第 1～2 行选择活动 <em>a</em><sub>1</sub>，将 <em>A</em> 初始化为只包含这个活动的集合，并将 <em>k</em> 初始化为该活动的下标。第 3～6 行的 <strong>for</strong> 循环找出 <em>S</em><sub><em>k</em></sub> 中最早结束的活动。循环依次考察每个活动 <em>a</em><sub><em>m</em></sub>，如果 <em>a</em><sub><em>m</em></sub> 与所有先前已选的活动都兼容，就将其加入 <em>A</em>。这样的活动是 <em>S</em><sub><em>k</em></sub> 中最早结束的活动。根据式 (15.3)，要判断活动 <em>a</em><sub><em>m</em></sub> 是否与当前 <em>A</em> 中的每个活动都兼容，只需在第 4 行检查它的开始时间 <em>s</em><sub><em>m</em></sub> 是否不早于最近加入 <em>A</em> 的活动的结束时间 <em>f</em><sub><em>k</em></sub>。如果活动 <em>a</em><sub><em>m</em></sub> 兼容，第 5～6 行就将活动 <em>a</em><sub><em>m</em></sub> 加入 <em>A</em>，并将 <em>k</em> 设为 <em>m</em>。调用 GREEDY-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>) 返回的集合 <em>A</em> 恰好是初始调用 RECURSIVE-ACTIVITY-SELECTOR(<em>s</em>, <em>f</em>, 0, <em>n</em>) 返回的集合。

<a id="b39"></a>

与递归版本一样，假设各活动最初就已按结束时间排好序，GREEDY-ACTIVITY-SELECTOR 能在 Θ(<em>n</em>) 时间内完成对 <em>n</em> 个活动的调度。

<a id="b40"></a>

### 练习

<a id="b41"></a>

<strong>15.1-1</strong> 根据递归式 (15.2)，给出求解活动选择问题的动态规划算法。要求算法算出上面定义的各个最优解的大小 <em>c</em>\[<em>i</em>, <em>j</em>\]，并给出由相互兼容的活动组成的最大子集。假设输入已按式 (15.1) 排好序。将你的算法的运行时间与 GREEDY-ACTIVITY-SELECTOR 的运行时间进行比较。

[答案](clrs-sup-3-s-15-1-1.md#b0) · [手册](clrs-sup-2-s-15-1-1.md#b0)

<a id="b42"></a>

<strong>15.1-2</strong> 假设你不再总是选择最早结束的活动，而是从与所有先前已选活动都兼容的活动中选择最晚开始的一个。说明这种方法为什么是贪心算法，并证明它能得到最优解。

[答案](clrs-sup-3-s-15-1-2.md#b0) · [手册](clrs-sup-2-s-15-1-2.md#b0)

<a id="b43"></a>

<strong>15.1-3</strong> 对于活动选择问题，并非任何贪心方法都能得到规模最大的两两相容的活动集合。举例说明，从与已选活动相容的活动中选取持续时间最短者的方法行不通。再分别举例说明，以下两种方法也行不通：总是选取与其他剩余活动重叠数最少的相容活动，以及总是选取剩余相容活动中开始时间最早者。

[答案](clrs-sup-3-s-15-1-3.md#b0) · [手册](clrs-sup-2-s-15-1-3.md#b0)

<a id="b44"></a>

<strong>15.1-4</strong> 给定一组活动，要把它们安排到许多间教室中，每项活动都可以在任意一间教室中举行。你希望用尽可能少的教室安排所有活动。给出一个高效的贪心算法，确定每项活动应使用哪间教室。

[答案](clrs-sup-3-s-15-1-4.md#b0) · [手册](clrs-sup-2-s-15-1-4.md#b0)

<a id="b45"></a>

（这个问题也称为区间图着色问题。它可以用区间图建模，图中的顶点表示给定的活动，边连接不相容的活动。给每个顶点着色且使任意两个相邻顶点颜色不同，求所需的最少颜色数，就相当于求安排所有给定活动所需的最少教室数。）

<a id="b46"></a>

<strong>15.1-5</strong> 考虑活动选择问题的一个变体，其中每项活动 <em>a</em><sub><em>i</em></sub> 除了开始时间和结束时间之外，还有价值 <em>v</em><sub><em>i</em></sub>。现在目标由最大化所安排的活动数改为最大化所安排活动的总价值。也就是说，目标是选取相互相容的活动组成的集合 <em>A</em>，使 ∑<sub>a<sub>k</sub>∈A</sub> v<sub>k</sub> 最大。给出求解该问题的一个多项式时间算法。

[答案](clrs-sup-3-s-15-1-5.md#b0) · [手册](clrs-sup-2-s-15-1-5.md#b0)
