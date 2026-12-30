# 7.1 快速排序的过程

原版第 256–261 页 · [English](../en/clrs-7-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-7-2.md#b0) · [手册](clrs-sup-2-l-7-2.md#b0)

参校 · 中文第 3 版 · 7.1 快速排序的描述 · 第 109 页

<a id="b0"></a>

与归并排序一样，快速排序也采用了[第 2.3.1 节](clrs-2-3.md#b2)介绍的分治法。用分治法对子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 排序分为以下 3 步。

<a id="b1"></a>

分解。将数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 划分（重排）为两个可能为空的子数组 <em>A</em>\[<em>p</em> : <em>q</em> – 1\]（低端）和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]（高端），使低端的每个元素都小于或等于主元 <em>A</em>\[<em>q</em>\]，而主元又小于或等于高端的每个元素。在划分过程中，还要计算出主元的下标 <em>q</em>。

<a id="b2"></a>

解决。递归调用快速排序，分别对子数组 <em>A</em>\[<em>p</em> : <em>q</em> – 1\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 排序。

<a id="b3"></a>

合并。什么也不用做！两个子数组都已有序，无须再做任何合并工作。<em>A</em>\[<em>p</em> : <em>q</em> – 1\] 中的所有元素已有序，且都小于或等于 <em>A</em>\[<em>q</em>\]，<em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 中的所有元素也已有序，且都大于或等于主元 <em>A</em>\[<em>q</em>\]。于是整个子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 必然有序！

<a id="b4"></a>

过程 QUICKSORT 实现了快速排序。要对整个含 <em>n</em> 个元素的数组 <em>A</em>\[1 : <em>n</em>\] 排序，初始调用为 QUICKSORT(<em>A</em>, 1, <em>n</em>)。

<a id="b5"></a>

```
QUICKSORT(A, p, r)
1  if p < r
2      // 围绕主元划分子数组，主元最终位于 A[q]。
3      q = PARTITION(A, p, r)
4      QUICKSORT(A, p, q – 1)   // 递归地对较小的一侧排序
5      QUICKSORT(A, q + 1, r)   // 递归地对较大的一侧排序
```

<a id="b6"></a>

### 划分数组

<a id="b7"></a>

算法的关键是 [PARTITION](clrs-7-1.md#b9) 过程。它原址重排子数组 <em>A</em>\[<em>p</em> : <em>r</em>\]，返回划分后两部分之间分界点的下标。

<a id="b8"></a>

[图 7.1](clrs-7-1.md#b18) 展示了 PARTITION 在含 8 个元素的数组上的执行过程。PARTITION 总是选择元素 <em>x</em> = <em>A</em>\[<em>r</em>\] 作为主元。在过程执行期间，每个元素恰好属于 4 个区域中的一个，其中有些区域可能为空。在第 3～6 行 <strong>for</strong> 循环的每次迭代开始时，这些区域满足[图 7.2](clrs-7-1.md#b21) 所示的若干性质。我们把这些性质表述为如下循环不变式。

<a id="b9"></a>

```
PARTITION(A, p, r)
1  x = A[r]   // 主元
2  i = p – 1   // 较小一侧的最大下标
3  for j = p to r – 1   // 处理主元以外的每个元素
4      if A[j] ≤ x   // 这个元素属于较小的一侧吗？
5          i = i + 1   // 较小一侧新增位置的下标
6          exchange A[i] with A[j]   // 将这个元素放到那里
7  exchange A[i + 1] with A[r]   // 将主元放在紧邻较小一侧的右边
8  return i + 1   // 主元的新下标
```

<a id="b10"></a>

> 在第 3～6 行循环的每次迭代开始时，对任意数组下标 <em>k</em>，以下条件成立。

<a id="b11"></a>

1\. 若 <em>p</em> ≤ <em>k</em> ≤ <em>i</em>，则 <em>A</em>\[<em>k</em>\] ≤ <em>x</em>（[图 7.2](clrs-7-1.md#b21) 中的浅棕色区域）；

<a id="b12"></a>

2\. 若 <em>i</em> + 1 ≤ <em>k</em> ≤ <em>j</em> – 1，则 <em>A</em>\[<em>k</em>\] &gt; <em>x</em>（蓝色区域）；

<a id="b13"></a>

3\. 若 <em>k</em> = <em>r</em>，则 <em>A</em>\[<em>k</em>\] = <em>x</em>（黄色区域）。

<a id="b14"></a>

我们需要证明，首次迭代前此循环不变式成立，每次迭代都保持该不变式，循环会终止，并且在循环终止时可由该不变式推出算法的正确性。

<a id="b15"></a>

<strong>初始化：</strong> 首次迭代前，<em>i</em> = <em>p</em> – 1 且 <em>j</em> = <em>p</em>。由于从 <em>p</em> 到 <em>i</em> 以及从 <em>i</em> + 1 到 <em>j</em> – 1 这两个下标范围内都没有任何值，循环不变式的前两个条件自然成立。第 1 行的赋值使第 3 个条件成立。

<a id="b16"></a>

<strong>保持：</strong> 如[图 7.3](clrs-7-1.md#b23) 所示，根据第 4 行的测试结果，分两种情况讨论。[图 7.3](clrs-7-1.md#b23)(a) 展示了 <em>A</em>\[<em>j</em>\] &gt; <em>x</em> 时的情况，这时循环只做一件事，即将 <em>j</em> 加 1。将 <em>j</em> 加 1 后，<em>A</em>\[<em>j</em> – 1\] 满足第二个条件，其余各项均保持不变。[图 7.3](clrs-7-1.md#b23)(b) 展示了 <em>A</em>\[<em>j</em>\] ≤ <em>x</em> 时的情况，这时循环将 <em>i</em> 加 1，交换 <em>A</em>\[<em>i</em>\] 和 <em>A</em>\[<em>j</em>\]，然后将 <em>j</em> 加 1。交换之后，<em>A</em>\[<em>i</em>\] ≤ <em>x</em>，条件 1 得到满足。同样，还有 <em>A</em>\[<em>j</em> – 1\] &gt; <em>x</em>，因为根据循环不变式，换到 <em>A</em>\[<em>j</em> – 1\] 中的元素大于 <em>x</em>。

<a id="b17"></a>

<strong>终止：</strong> 循环恰好迭代 <em>r</em> – <em>p</em> 次，因此一定会终止，终止时 <em>j</em> = <em>r</em>。此时，尚未检查的子数组 <em>A</em>\[<em>j</em> : <em>r</em> – 1\] 为空，数组中的每一项都属于循环不变式所描述的其余三个集合之一。于是，数组中的值被划分为三个集合，即小于或等于 <em>x</em> 的值构成的集合（低端）、大于 <em>x</em> 的值构成的集合（高端），以及只含 <em>x</em> 的单元素集合（主元）。

<a id="b18"></a>

<table><tbody><tr><td></td><th scope="col"><i>i</i></th><th scope="col"><i>p,j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(a)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(b)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(c)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(d)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(e)</th><td></td><td>2</td><td>1</td><td>7</td><td>8</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(f)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(g)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(h)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(i)</th><td></td><td>2</td><td>1</td><td>3</td><td>4</td><td>7</td><td>5</td><td>6</td><td>8</td></tr></tbody></table>

<a id="b19"></a>

<strong>[图 7.1](clrs-7-1.md#b18)</strong> PARTITION 在一个示例数组上的执行过程。数组元素 <em>A</em>\[<em>r</em>\] 成为主元 <em>x</em>。浅棕色的数组元素都属于划分的低端，其值不超过 <em>x</em>。蓝色元素属于高端，其值大于 <em>x</em>。白色元素尚未划归任何一端，黄色元素是主元 <em>x</em>。(a) 初始数组和变量的初值。此时还没有元素被划归任何一端。(b) 值 2 “与自身交换”，被划归低端。(c)–(d) 值 8 和 7 被划归高端。(e) 交换值 1 和 8，低端扩大。(f) 交换值 3 和 7，低端扩大。(g)–(h) 划分的高端扩大，将 5 和 6 包含在内，循环终止。(i) 第 7 行通过交换将主元置于划分的两端之间，第 8 行返回主元的新下标。

<a id="b20"></a>

PARTITION 的最后两行完成收尾工作，先将主元与最靠左的大于 <em>x</em> 的元素交换，把主元移到划分后数组中的正确位置，然后返回主元的新下标。此时 PARTITION 的输出满足分解步骤的要求。事实上，它还满足一个稍强的条件，即执行 QUICKSORT 的第 3 行后，<em>A</em>\[<em>q</em>\] 严格小于 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 中的每个元素。

<a id="b21"></a>

![Figure 7.2 The four regions maintained by the procedure PARTITION on a subarray Ap : r…](../../assets/credA/i4524-zh.svg)

<a id="b22"></a>

<strong>[图 7.2](clrs-7-1.md#b21)</strong> 过程 PARTITION 在子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中维护的四个区域。<em>A</em>\[<em>p</em> : <em>i</em>\] 中的浅棕色值都小于或等于 <em>x</em>，<em>A</em>\[<em>i</em> + 1 : <em>j</em> – 1\] 中的蓝色值都大于 <em>x</em>，<em>A</em>\[<em>j</em> : <em>r</em> – 1\] 中的白色值与 <em>x</em> 的大小关系尚不清楚，且 <em>A</em>\[<em>r</em>\] = <em>x</em>。

<a id="b23"></a>

![Figure 7.3 The two cases for one iteration of procedure PARTITION. (a) If Aj > x, the…](../../assets/credA/i4525.svg)

<a id="b24"></a>

<strong>[图 7.3](clrs-7-1.md#b23)</strong> 过程 PARTITION 一次迭代的两种情况。(a) 若 <em>A</em>\[<em>j</em>\] &gt; <em>x</em>，则只将 <em>j</em> 加 1，循环不变式得以保持。(b) 若 <em>A</em>\[<em>j</em>\] ≤ <em>x</em>，则将下标 <em>i</em> 加 1，交换 <em>A</em>\[<em>i</em>\] 和 <em>A</em>\[<em>j</em>\]，再将 <em>j</em> 加 1。循环不变式同样得以保持。

<a id="b25"></a>

[练习 7.1-3](clrs-7-1.md#b29) 要求你证明，在含有 <em>n</em> = <em>r</em> – <em>p</em> + 1 个元素的子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 上，PARTITION 的运行时间为 Θ(<em>n</em>)。

<a id="b26"></a>

### 练习

<a id="b27"></a>

<strong>7.1-1</strong> 仿照[图 7.1](clrs-7-1.md#b18)，图示 PARTITION 在数组 <em>A</em> = 〈13, 19, 9, 5, 12, 8, 7, 4, 21, 2, 6, 11〉 上的执行过程。

<a id="b28"></a>

<strong>7.1-2</strong> 当子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中所有元素的值都相同时，PARTITION 返回的 <em>q</em> 值是多少？修改 PARTITION，使得当子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中所有元素的值都相同时，<em>q</em> = ⌊(<em>p</em> + <em>r</em>)/2⌋。

[答案](clrs-sup-3-s-7-1-2.md#b0) · [手册](clrs-sup-2-s-7-1-2.md#b0)

<a id="b29"></a>

<strong>7.1-3</strong> 简要论证 PARTITION 在大小为 <em>n</em> 的子数组上的运行时间为 Θ(<em>n</em>)。

[答案](clrs-sup-3-s-7-1-3.md#b0) · [手册](clrs-sup-2-s-7-1-3.md#b0)

<a id="b30"></a>

<strong>7.1-4</strong> 修改 QUICKSORT，使其按单调递减顺序排序。

[答案](clrs-sup-3-s-7-1-4.md#b0) · [手册](clrs-sup-2-s-7-1-4.md#b0)
