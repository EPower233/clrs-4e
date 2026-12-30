# 思考题

原版第 332–336 页 · [English](../en/clrs-9-problems.md) · [目录](../目录.md)

<a id="b0"></a>

9-1 按序列出最大的 i 个数

[答案](clrs-sup-3-s-9-1.md#b0) · [手册](clrs-sup-2-s-9-1.md#b0)

<a id="b1"></a>

给定一个包含 <em>n</em> 个数的集合，希望用基于比较的算法找出最大的 <em>i</em> 个数并按序列出。对下面每种方法，描述能以渐近最优的最坏情况运行时间实现它的算法，并用 <em>n</em> 和 <em>i</em> 分析这些算法的运行时间。

<a id="b2"></a>

a. 对这些数排序，再列出最大的 <em>i</em> 个数。

<a id="b3"></a>

b. 用这些数建立一个最大优先队列，再调用 <em>i</em> 次 EXTRACT-MAX。

<a id="b4"></a>

c. 用求顺序统计量的算法找出第 <em>i</em> 大的数，以该数为主元进行划分，再对最大的 <em>i</em> 个数排序。

<a id="b5"></a>

9-2 随机化选择的变体

[答案](clrs-sup-3-s-9-2.md#b0) · [手册](clrs-sup-2-s-9-2.md#b0)

<a id="b6"></a>

Mendel 教授提议去掉判断 <em>i</em> 与 <em>k</em> 是否相等的步骤，以简化 RANDOMIZED-SELECT。简化后的过程为 SIMPLER-RANDOMIZED-SELECT。

<a id="b7"></a>

```
SIMPLER-RANDOMIZED-SELECT(A, p, r, i)
1  if p == r
2      return A[p]   // 由 1 ≤ i ≤ r – p + 1 可知 i = 1
3  q = RANDOMIZED-PARTITION(A, p, r)
4  k = q – p + 1
5  if i ≤ k
6      return SIMPLER-RANDOMIZED-SELECT(A, p, q, i)
7  else return SIMPLER-RANDOMIZED-SELECT(A, q + 1, r, i – k)
```

<a id="b8"></a>

a. 论证在最坏情况下，SIMPLER-RANDOMIZED-SELECT 永远不会终止。

<a id="b9"></a>

b. 证明 SIMPLER-RANDOMIZED-SELECT 的期望运行时间仍为 <em>O</em>(<em>n</em>)。

<a id="b10"></a>

9-3 加权中位数

[答案](clrs-sup-3-s-9-3.md#b0) · [手册](clrs-sup-2-s-9-3.md#b0)

<a id="b11"></a>

考虑 <em>n</em> 个元素 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub>，其对应的正权重为 <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>，…，<em>w</em><sub><em>n</em></sub>，且 ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub> = 1。加权（下）中位数是满足下列条件的元素 <em>x</em><sub><em>k</em></sub>：

<a id="b12"></a>

$$
\sum_{x_i<x_k}w_i<\frac12
$$

<a id="b13"></a>

以及

<a id="b14"></a>

$$
\sum_{x_i>x_k}w_i\le\frac12\,.
$$

<a id="b15"></a>

例如，考虑下列元素 <em>x</em><sub><em>i</em></sub> 和权重 <em>w</em><sub><em>i</em></sub>：

<a id="b16"></a>

| <em>i</em> | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>x</em><sub><em>i</em></sub> | 3 | 8 | 2 | 5 | 4 | 1 | 6 |
| <em>w</em><sub><em>i</em></sub> | 0.12 | 0.35 | 0.025 | 0.08 | 0.15 | 0.075 | 0.2 |

<a id="b17"></a>

对于这些元素，中位数是 <em>x</em><sub>5</sub> = 4，加权中位数却是 <em>x</em><sub>7</sub> = 6。要理解为什么加权中位数是 <em>x</em><sub>7</sub>，注意到小于 <em>x</em><sub>7</sub> 的元素有 <em>x</em><sub>1</sub>, <em>x</em><sub>3</sub>, <em>x</em><sub>4</sub>, <em>x</em><sub>5</sub> 和 <em>x</em><sub>6</sub>，其权重之和 <em>w</em><sub>1</sub> + <em>w</em><sub>3</sub> + <em>w</em><sub>4</sub> + <em>w</em><sub>5</sub> + <em>w</em><sub>6</sub> = 0.45，小于 1/2。此外，只有元素 <em>x</em><sub>2</sub> 大于 <em>x</em><sub>7</sub>，且 <em>w</em><sub>2</sub> = 0.35，不大于 1/2。

<a id="b18"></a>

a. 论证当对每个 <em>i</em> = 1, 2, … , <em>n</em> 都有 <em>w</em><sub><em>i</em></sub> = 1/<em>n</em> 时，<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> 的中位数就是这些 <em>x</em><sub><em>i</em></sub> 的加权中位数。

<a id="b19"></a>

b. 说明如何利用排序，在最坏情况下用 <em>O</em>(<em>n</em> lg <em>n</em>) 时间计算 <em>n</em> 个元素的加权中位数。

<a id="b20"></a>

c. 说明如何利用线性时间的中位数算法（如[第 9.3 节](clrs-9-3.md)的 SELECT），在最坏情况下用 Θ(<em>n</em>) 时间计算加权中位数。

<a id="b21"></a>

邮局选址问题定义如下。输入是 <em>n</em> 个点 <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>，…，<em>p</em><sub><em>n</em></sub> 及其对应的权重 <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>，…，<em>w</em><sub><em>n</em></sub>。问题的解是使和式 ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub> d(p, p<sub>i</sub>) 最小的点 <em>p</em>（不一定是输入点之一），其中 <em>d</em>(<em>a</em>, <em>b</em>) 表示点 <em>a</em> 和 <em>b</em> 之间的距离。

<a id="b22"></a>

d. 论证加权中位数是一维邮局选址问题的一个最优解。在这个问题中，点就是实数，点 <em>a</em> 和点 <em>b</em> 之间的距离为 <em>d</em>(<em>a</em>, <em>b</em>) = |<em>a</em> – <em>b</em>|。

<a id="b23"></a>

e. 求二维邮局选址问题的最优解。在这个问题中，点用坐标对 (<em>x</em>, <em>y</em>) 表示，点 <em>a</em> = (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>) 和点 <em>b</em> = (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>) 之间的距离是曼哈顿距离 <em>d</em>(<em>a</em>, <em>b</em>) = |<em>x</em><sub>1</sub> – <em>x</em><sub>2</sub>| + |<em>y</em><sub>1</sub> – <em>y</em><sub>2</sub>|。

<a id="b24"></a>

9-4 值较小的顺序统计量

[答案](clrs-sup-3-s-9-4.md#b0) · [手册](clrs-sup-2-s-9-4.md#b0)

<a id="b25"></a>

用 <em>S</em>(<em>n</em>) 表示 SELECT 从 <em>n</em> 个数中选出第 <em>i</em> 个顺序统计量时在最坏情况下所做的比较次数。尽管 <em>S</em>(<em>n</em>) = Θ(<em>n</em>)，但 Θ 记号中隐含的常数相当大。当 <em>i</em> 相对于 <em>n</em> 较小时，有一种算法将 SELECT 用作子程序，却能在最坏情况下减少比较次数。

<a id="b26"></a>

a. 描述一种算法，经 <em>U</em><sub><em>i</em></sub>(<em>n</em>) 次比较就能找出 <em>n</em> 个元素中第 <em>i</em> 小的元素，其中

<a id="b27"></a>

$$
U_i(n)=\begin{cases}S(n)&\text{若 }i\ge \frac{n}{2}\,,\\\left\lfloor \frac{n}{2}\right\rfloor+U_i\left(\left\lceil \frac{n}{2}\right\rceil\right)+S(2i)&\text{其他情况}\,.\end{cases}
$$

<a id="b28"></a>

（提示：先进行 ⌊<em>n</em>/2⌋ 次互不相交的两两比较，再对由每对中较小的元素组成的集合递归求解。）

<a id="b29"></a>

b. 证明若 <em>i</em> &lt; <em>n</em>/2，则 <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(<em>S</em>(2<em>i</em>) lg(<em>n</em>/<em>i</em>))。

<a id="b30"></a>

c. 证明若 <em>i</em> 是小于 <em>n</em>/2 的常数，则 <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(lg <em>n</em>)。

<a id="b31"></a>

d. 证明当 <em>k</em> ≥ 2 时，若 <em>i</em> = <em>n</em>/<em>k</em>，则 <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(<em>S</em>(2<em>n</em>/<em>k</em>) lg <em>k</em>)。

<a id="b32"></a>

9-5 随机化选择的另一种分析方法

[答案](clrs-sup-3-s-9-5.md#b0) · [手册](clrs-sup-2-s-9-5.md#b0)

<a id="b33"></a>

本题将仿照[第 7.4.2 节](clrs-7-4.md#b13)分析 RANDOMIZED-QUICKSORT 的方法，使用指示随机变量来分析过程 RANDOMIZED-SELECT。

<a id="b34"></a>

与分析快速排序时一样，我们假设所有元素互不相同，并将输入数组 <em>A</em> 的元素重新命名为 <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>，…，<em>z</em><sub><em>n</em></sub>，其中 <em>z</em><sub><em>i</em></sub> 是第 <em>i</em> 小的元素。这样，调用 RANDOMIZED-SELECT(<em>A</em>, 1, <em>n</em>, <em>i</em>) 就会返回 <em>z</em><sub><em>i</em></sub>。

<a id="b35"></a>

对于 1 ≤ <em>j</em> &lt; <em>k</em> ≤ <em>n</em>，令

<a id="b36"></a>

<em>X</em><sub><em>ijk</em></sub> = I {算法在查找 <em>z</em><sub><em>i</em></sub> 的过程中曾对 <em>z</em><sub><em>j</em></sub> 和 <em>z</em><sub><em>k</em></sub> 进行比较}。

<a id="b37"></a>

a. 给出 E \[<em>X</em><sub><em>ijk</em></sub>\] 的精确表达式。（提示：表达式的值可能随 <em>i</em>, <em>j</em> 和 <em>k</em> 的取值而异。）

<a id="b38"></a>

b. 用 <em>X</em><sub><em>i</em></sub> 表示查找 <em>z</em><sub><em>i</em></sub> 时数组 <em>A</em> 的元素之间进行比较的总次数。证明

<a id="b39"></a>

$$
\mathrm E[X_i]\le2\left(\sum_{j=1}^i\sum_{k=i}^n\frac1{k-j+1}+\sum_{k=i+1}^n\frac{k-i-1}{k-i+1}+\sum_{j=1}^{i-2}\frac{i-j-1}{i-j+1}\right)\,.
$$

<a id="b40"></a>

c. 证明 E \[<em>X</em><sub><em>i</em></sub>\] ≤ 4<em>n</em>。

<a id="b41"></a>

d. 由此得出结论，假设数组 <em>A</em> 中的所有元素互不相同，则 RANDOMIZED-SELECT 的期望运行时间为 <em>O</em>(<em>n</em>)。

<a id="b42"></a>

9-6 每组 3 个元素的选择算法

<a id="b43"></a>

[练习 9.3-1](clrs-9-3.md#b34) 要求证明，如果将元素按每组 7 个分组，SELECT 算法仍能在线性时间内运行。本题考察每组 3 个的情形。

<a id="b44"></a>

a. 证明将元素分组时，只要每组的大小为大于 3 的任意奇常数，SELECT 就能在线性时间内运行。

<a id="b45"></a>

b. 证明若将元素按每组 3 个分组，则 SELECT 的运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b46"></a>

由于 (b) 中的界只是一个上界，我们还不知道每组 3 个的策略实际上能否在 <em>O</em>(<em>n</em>) 时间内运行。不过，对中间那组中位数再次采用每组 3 个的分组方法，就能选出一个保证运行时间为 <em>O</em>(<em>n</em>) 的主元。[SELECT3](clrs-9-notes.md#b1) 算法从含 <em>n</em> &gt; 1 个互不相同元素的输入数组中找出第 <em>i</em> 小的元素。

<a id="b47"></a>

c. 用自然语言描述 SELECT3 算法的工作原理，并配上一幅或多幅合适的示意图。

<a id="b48"></a>

d. 证明 SELECT3 在最坏情况下的运行时间为 <em>O</em>(<em>n</em>)。
