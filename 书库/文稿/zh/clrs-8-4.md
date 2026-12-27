# 8.4 桶排序

原版第 297–301 页 · [English](../en/clrs-8-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 8.4 桶排序](../../references/clrs.pdf#page=126)

<a id="b0"></a>

桶排序假设输入取自均匀分布，其平均情况运行时间为 <em>O</em>(<em>n</em>)。与计数排序一样，桶排序之所以快，是因为它对输入作了某种假设。计数排序假设输入由一个较小范围内的整数组成，而桶排序假设输入由一个随机过程生成，该过程使各元素均匀且独立地分布在区间 \[0, 1) 上。（均匀分布的定义见[第 C.2 节](clrs-c-2.md)。）

<a id="b1"></a>

桶排序将区间 \[0, 1) 划分为 <em>n</em> 个等长的子区间，称为桶，再将 <em>n</em> 个输入数分配到这些桶中。由于输入数独立且均匀地分布在 \[0, 1) 上，我们预期每个桶中不会落入太多的数。要得到输出，只需先对各桶中的数排序，再依次遍历各桶，列出其中的元素。

<a id="b2"></a>

下一页的 BUCKET-SORT 过程假设输入是一个数组 <em>A</em>\[1 : <em>n</em>\]，其中的每个元素 <em>A</em>\[<em>i</em>\] 都满足 0 ≤ <em>A</em>\[<em>i</em>\] &lt; 1。这段代码需要一个由链表（桶）组成的辅助数组 <em>B</em>\[0 : <em>n</em> – 1\]，并假设已有维护这些链表的机制。（[第 10.2 节](clrs-10-2.md)介绍了如何实现链表的基本操作。）[图 8.4](clrs-8-4.md#b3) 展示了桶排序在含 10 个数的输入数组上的执行过程。

<a id="b3"></a>

![Figure 8.4 The operation of BUCKET-SORT for n = 10. (a) The input array A1 : 10. (b) …](../../assets/credA/i4992.svg)

<a id="b4"></a>

<strong>[图 8.4](clrs-8-4.md#b3)</strong> <em>n</em> = 10 时 BUCKET-SORT 的执行过程。（a）输入数组 <em>A</em>\[1 : 10\]。（b）算法第 7 行执行完毕后，由有序链表（桶）组成的数组 <em>B</em>\[0 : 9\]，斜线表示每个桶的末尾。桶 <em>i</em> 存放半开区间 \[<em>i</em>/10, (<em>i</em> + 1)/10) 内的值。依次连接链表 <em>B</em>\[0\], <em>B</em>\[1\], … , <em>B</em>\[9\]，就得到有序输出。

<a id="b5"></a>

```
BUCKET-SORT(A, n)
1  let B[0 : n – 1] be a new array
2  for i = 0 to n – 1
3      make B[i] an empty list
4  for i = 1 to n
5      insert A[i] into list B[⌊n · A[i]⌋]
6  for i = 0 to n – 1
7      sort list B[i] with insertion sort
8  concatenate the lists B[0], B[1], … , B[n – 1] together in order
9  return the concatenated lists
```

<a id="b6"></a>

为了说明算法的正确性，考虑两个元素 <em>A</em>\[<em>i</em>\] 和 <em>A</em>\[<em>j</em>\]。不失一般性，假设 <em>A</em>\[<em>i</em>\] ≤ <em>A</em>\[<em>j</em>\]。由于 ⌊<em>n</em> · <em>A</em>\[<em>i</em>\]⌋ ≤ ⌊<em>n</em> · <em>A</em>\[<em>j</em>\]⌋，元素 <em>A</em>\[<em>i</em>\] 要么与 <em>A</em>\[<em>j</em>\] 进入同一个桶，要么进入下标较小的桶。如果 <em>A</em>\[<em>i</em>\] 和 <em>A</em>\[<em>j</em>\] 进入同一个桶，第 6～7 行的 <strong>for</strong> 循环就会将它们排成正确的顺序。如果 <em>A</em>\[<em>i</em>\] 和 <em>A</em>\[<em>j</em>\] 进入不同的桶，第 8 行就会将它们排成正确的顺序。因此，桶排序是正确的。

<a id="b7"></a>

为了分析运行时间，注意到除第 7 行外，所有行加起来在最坏情况下耗时 <em>O</em>(<em>n</em>)。我们需要分析第 7 行对插入排序的 <em>n</em> 次调用总共花费的时间。

<a id="b8"></a>

为了分析调用插入排序的代价，设随机变量 <em>n</em><sub><em>i</em></sub> 表示放入桶 <em>B</em>\[<em>i</em>\] 的元素个数。由于插入排序的运行时间为二次函数（见[第 2.2 节](clrs-2-2.md)），桶排序的运行时间为

<a id="b9"></a>

$$
T(n)=\Theta(n)+\sum_{i=0}^{n-1}O(n_i^2)\,.\tag{8.1}
$$

<a id="b10"></a>

现在我们计算运行时间的期望值，以此分析桶排序的平均情况运行时间。这里的期望是对输入分布求的。对等式两边取期望，并利用期望的线性性质（第 1192 页的式 (C.24)），得到

<a id="b11"></a>

$$
\begin{aligned}\mathrm E[T(n)]&=\mathrm E\left[\Theta(n)+\sum_{i=0}^{n-1}O(n_i^2)\right]\\&=\Theta(n)+\sum_{i=0}^{n-1}\mathrm E[O(n_i^2)]&&\text{（由期望的线性性质）}\\&=\Theta(n)+\sum_{i=0}^{n-1}O\left(\mathrm E[n_i^2]\right)&&\text{（由第 1193 页的式（C.25））}\,.\end{aligned}\tag{8.2}
$$

<a id="b12"></a>

我们断言

<a id="b13"></a>

E\[n<sub>i</sub><sup>2</sup>\] = 2 − 1/n  (8.3)

<a id="b14"></a>

其中 <em>i</em> = 0, 1，…，<em>n</em> – 1。各个桶 <em>i</em> 的 E\[n<sub>i</sub><sup>2</sup>\] 取值相同并不奇怪，因为输入数组 <em>A</em> 中的每个值落入任一桶的可能性都相同。

<a id="b15"></a>

为证明式 (8.3)，把每个随机变量 <em>n</em><sub><em>i</em></sub> 看作 <em>n</em> 次伯努利试验中的成功次数（见[第 C.4 节](clrs-c-4.md)）。在一次试验中，若元素进入桶 <em>B</em>\[<em>i</em>\]，试验就成功，成功的概率为 <em>p</em> = 1/<em>n</em>，失败的概率为 <em>q</em> = 1 – 1/<em>n</em>。<em>n</em> 次试验中的成功次数 <em>n</em><sub><em>i</em></sub> 服从二项分布。由第 1199～1200 页的式 (C.41) 和式 (C.44)，有 E\[<em>n</em><sub><em>i</em></sub>\] = <em>np</em> = <em>n</em>(1/<em>n</em>) = 1 和 Var\[<em>n</em><sub><em>i</em></sub>\] = npq = 1 – 1/<em>n</em>。由第 1194 页的式 (C.31) 得

<a id="b16"></a>

E\[n<sub>i</sub><sup>2</sup>\] = Var \[<em>n</em><sub><em>i</em></sub>\] + E<sup>2</sup> \[<em>n</em><sub><em>i</em></sub>\] <br> = (1 – 1/<em>n</em>) + 1<sup>2</sup> <br> = 2 – 1/<em>n</em>，

<a id="b17"></a>

这就证明了式 (8.3)。将这一期望值代入式 (8.2)，得到桶排序的平均情况运行时间为 Θ(<em>n</em>) + <em>n</em> · <em>O</em>(2 – 1/<em>n</em>) = Θ(<em>n</em>)。

<a id="b18"></a>

即使输入不服从均匀分布，桶排序也仍有可能在线性时间内完成。由式 (8.1) 可知，只要输入满足各桶大小的平方和与元素总数呈线性关系，桶排序就能在线性时间内完成。

<a id="b19"></a>

### 练习

<a id="b20"></a>

<strong>8.4-1</strong> 仿照[图 8.4](clrs-8-4.md#b3)，图示 BUCKET-SORT 在数组 <em>A</em> = 〈.79, .13, .16, .64, .39, .20, .89, .53, .71, .42〉 上的执行过程。

[答案](clrs-sup-3-s-8-4-1.md#b0) · [手册](clrs-sup-2-s-8-4-1.md#b0)

<a id="b21"></a>

<strong>8.4-2</strong> 解释为什么桶排序的最坏情况运行时间为 Θ(<em>n</em><sup>2</sup>)。对算法做怎样的简单改动，可以在保持平均情况运行时间为线性的同时，将最坏情况运行时间降为 <em>O</em>(<em>n</em> lg <em>n</em>)？

[答案](clrs-sup-3-s-8-4-2.md#b0) · [手册](clrs-sup-2-s-8-4-2.md#b0)

<a id="b22"></a>

<strong>8.4-3</strong> 设随机变量 <em>X</em> 等于抛掷一枚均匀硬币两次时正面朝上的次数。E\[<em>X</em><sup>2</sup>\] 是多少？E<sup>2</sup> \[<em>X</em>\] 又是多少？

[答案](clrs-sup-3-s-8-4-3.md#b0) · [手册](clrs-sup-2-s-8-4-3.md#b0)

<a id="b23"></a>

<strong>8.4-4</strong> 按如下方法填充一个大小为 <em>n</em> &gt; 10 的数组 <em>A</em>。对每个元素 <em>A</em>\[<em>i</em>\]，从 \[0, 1) 中均匀、独立地选取两个随机变量 <em>x</em><sub><em>i</em></sub> 和 <em>y</em><sub><em>i</em></sub>。然后令

<a id="b24"></a>

$$
A[i]=\frac{\lfloor10x_i\rfloor}{10}+\frac{y_i}n\,.
$$

<a id="b25"></a>

修改桶排序，使其能在 <em>O</em>(<em>n</em>) 的期望时间内对数组 <em>A</em> 排序。

<a id="b26"></a>

★ 8.4-5 给定单位圆盘内的 <em>n</em> 个点 <em>p</em><sub><em>i</em></sub> = (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)，对 <em>i</em> = 1, 2，…，<em>n</em>，均有 0 &lt; x<sub>i</sub><sup>2</sup> + y<sub>i</sub><sup>2</sup> ≤ 1。假设这些点均匀分布，即一个点落入圆盘内任一区域的概率与该区域的面积成正比。设计一个平均情况运行时间为 Θ(<em>n</em>) 的算法，将这 <em>n</em> 个点按它们到原点的距离 d<sub>i</sub> = √(x<sub>i</sub><sup>2</sup> + y<sub>i</sub><sup>2</sup>) 排序。（提示：设计 BUCKET-SORT 中各个桶的大小，使其反映出点在单位圆盘内的均匀分布。）

[答案](clrs-sup-3-s-8-4-5.md#b0) · [手册](clrs-sup-2-s-8-4-5.md#b0)

<a id="b27"></a>

★ 8.4-6 随机变量 <em>X</em> 的概率分布函数 <em>P</em>(<em>x</em>) 定义为 <em>P</em>(<em>x</em>) = Pr{<em>X</em> ≤ <em>x</em>}。假设从连续概率分布函数 <em>P</em> 中抽取一列 <em>n</em> 个随机变量 <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>, … , <em>X</em><sub><em>n</em></sub>，该分布函数可在 <em>O</em>(1) 时间内计算（给定 <em>y</em>，可以在 <em>O</em>(1) 时间内求出满足 <em>P</em>(<em>x</em>) = <em>y</em> 的 <em>x</em>）。给出一个算法，在平均情况下用线性时间对这些数排序。
