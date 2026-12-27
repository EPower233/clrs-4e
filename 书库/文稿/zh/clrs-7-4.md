# 7.4 快速排序分析

原版第 268–276 页 · [English](../en/clrs-7-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 7.4 快速排序分析](../../references/clrs.pdf#page=115)

<a id="b0"></a>

[第 7.2 节](clrs-7-2.md)直观地介绍了快速排序在最坏情况下的行为，并说明了为什么我们预期该算法运行得很快。本节将更严谨地分析快速排序的行为。首先分析最坏情况，这一分析既适用于 QUICKSORT，也适用于 RANDOMIZED-QUICKSORT。最后分析 RANDOMIZED-QUICKSORT 的期望运行时间。

<a id="b1"></a>

### 7.4.1 最坏情况分析

<a id="b2"></a>

在[第 7.2 节](clrs-7-2.md)中我们看到，如果快速排序的每一层递归都产生最坏的划分，运行时间就是 Θ(<em>n</em><sup>2</sup>)。直观上看，这就是该算法的最坏情况运行时间。现在我们来证明这一论断。

<a id="b3"></a>

我们将用代入法（见[第 4.3 节](clrs-4-3.md)）证明快速排序的运行时间为 <em>O</em>(<em>n</em><sup>2</sup>)。设 <em>T</em> (<em>n</em>) 为过程 QUICKSORT 在规模为 <em>n</em> 的输入上的最坏情况运行时间。由于过程 PARTITION 产生两个总规模为 <em>n</em> – 1 的子问题，我们得到递归式

<a id="b4"></a>

T(n) = max {T(q) + T(n − 1 − q) : 0 ≤ q ≤ n − 1} + Θ(n),  (7.1)

<a id="b5"></a>

我们猜测存在某个常数 <em>c</em> &gt; 0，使得 <em>T</em> (<em>n</em>) ≤ <em>cn</em><sup>2</sup>。将这一猜测代入递归式 (7.1)，得到

<a id="b6"></a>

<em>T</em> (<em>n</em>) ≤ max {<em>cq</em><sup>2</sup> + <em>c</em>(<em>n</em> – 1 – <em>q</em>)<sup>2</sup> : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>)<br>= <em>c</em> · max {<em>q</em><sup>2</sup> + (<em>n</em> – 1 – <em>q</em>)<sup>2</sup> : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>).

<a id="b7"></a>

现在集中考察求最大值的部分。对于 <em>q</em> = 0, 1, … , <em>n</em> – 1，有

<a id="b8"></a>

<em>q</em><sup>2</sup> + (<em>n</em> – 1 – <em>q</em>)<sup>2</sup> = <em>q</em><sup>2</sup> + (<em>n</em> – 1)<sup>2</sup> – 2<em>q</em>(<em>n</em> – 1) + <em>q</em><sup>2</sup><br>= (<em>n</em> – 1)<sup>2</sup> + 2<em>q</em>(<em>q</em> – (<em>n</em> – 1))<br>≤ (<em>n</em> – 1)<sup>2</sup>

<a id="b9"></a>

这是因为由 <em>q</em> ≤ <em>n</em> – 1 可知 2<em>q</em>(<em>q</em> – (<em>n</em> – 1)) ≤ 0。因此，参与求最大值的每一项都不超过 (<em>n</em> – 1)<sup>2</sup>。

<a id="b10"></a>

继续分析 <em>T</em> (<em>n</em>)，得到

<a id="b11"></a>

<em>T</em> (<em>n</em>) ≤ <em>c</em>(<em>n</em> – 1)<sup>2</sup> + Θ(<em>n</em>)<br>≤ <em>cn</em><sup>2</sup> – <em>c</em>(2<em>n</em> – 1) + Θ(<em>n</em>)<br>≤ <em>cn</em><sup>2</sup>,

<a id="b12"></a>

这里把常数 <em>c</em> 取得足够大，使 <em>c</em>(2<em>n</em> – 1) 项占优于 Θ(<em>n</em>) 项。因此 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>)。[第 7.2 节](clrs-7-2.md)给出了快速排序耗时 Ω(<em>n</em><sup>2</sup>) 的一种具体情形，即划分极不均衡，达到可能的最大不均衡程度。因此，快速排序的最坏情况运行时间为 Θ(<em>n</em><sup>2</sup>)。

<a id="b13"></a>

### 7.4.2 期望运行时间

<a id="b14"></a>

我们已经从直观上看出，RANDOMIZED-QUICKSORT 的期望运行时间之所以为 <em>O</em>(<em>n</em> lg <em>n</em>)，是因为只要每层递归中 RANDOMIZED-PARTITION 的划分把任意固定比例的元素分到一侧，递归树的深度就是 Θ(lg <em>n</em>)，且每层的工作量为 <em>O</em>(<em>n</em>)。即使在这些层之间再插入几层最不均衡的划分，总时间仍为 <em>O</em>(<em>n</em> lg <em>n</em>)。为了精确分析 RANDOMIZED-QUICKSORT 的期望运行时间，可以先弄清划分过程如何运作，再据此推导出期望运行时间的 <em>O</em>(<em>n</em> lg <em>n</em>) 上界。结合[第 7.2 节](clrs-7-2.md)得到的最好情况时间界 Θ(<em>n</em> lg <em>n</em>) 和这一期望运行时间上界，可知期望运行时间为 Θ(<em>n</em> lg <em>n</em>)。以下始终假设待排序元素的值互不相同。

<a id="b15"></a>

### 运行时间与比较次数

<a id="b16"></a>

过程 QUICKSORT 和 RANDOMIZED-QUICKSORT 仅在选择主元的方式上有所不同，其他方面完全相同。因此，分析 RANDOMIZED-QUICKSORT 时，可以考察过程 QUICKSORT 和 PARTITION，只需假设主元是从传给 RANDOMIZED-PARTITION 的子数组中随机选取的。首先，我们把 QUICKSORT 的渐近运行时间与元素的比较次数联系起来（所有比较都在 PARTITION 的第 4 行进行），这一分析同样适用于 RANDOMIZED-QUICKSORT。注意，我们统计的是数组元素之间的比较次数，不计下标之间的比较。

<a id="b17"></a>

> 引理 7.1

<a id="b18"></a>

QUICKSORT 在含 <em>n</em> 个元素的数组上的运行时间为 <em>O</em>(<em>n</em> + <em>X</em>)，其中 <em>X</em> 是元素的比较次数。

<a id="b19"></a>

证明　QUICKSORT 的运行时间主要取决于花在 PARTITION 过程上的时间。每次调用 PARTITION 都会选出一个主元，此后的递归过程中，QUICKSORT 和 PARTITION 的输入都不会再包含该主元。因此，在快速排序算法的整个执行过程中，至多调用 <em>n</em> 次 PARTITION。QUICKSORT 每调用一次 PARTITION，还会递归调用自身两次，因此对 QUICKSORT 过程本身的调用至多有 2<em>n</em> 次。

<a id="b20"></a>

每次调用 PARTITION 的耗时为 <em>O</em>(1) 加上一段与第 3～6 行 <strong>for</strong> 循环迭代次数成正比的时间。该 <strong>for</strong> 循环每次迭代都在第 4 行进行一次比较，将主元与数组 <em>A</em> 的另一个元素比较。因此，所有调用中花在 <strong>for</strong> 循环上的总时间与 <em>X</em> 成正比。由于至多调用 <em>n</em> 次 PARTITION，且每次调用在 <strong>for</strong> 循环之外花费的时间为 <em>O</em>(1)，故 PARTITION 在 <strong>for</strong> 循环之外花费的总时间为 <em>O</em>(<em>n</em>)。因此，快速排序的总时间为 <em>O</em>(<em>n</em> + <em>X</em>)。▪

<a id="b21"></a>

因此，分析 RANDOMIZED-QUICKSORT 的目标就是求随机变量 <em>X</em> 的期望值 E\[<em>X</em>\]，其中这个随机变量表示所有 PARTITION 调用中进行的比较的总次数。为此，我们必须弄清快速排序算法何时会比较数组中的两个元素，何时不会。为便于分析，我们按数组 <em>A</em> 中的元素在有序输出中的位置给它们编号，不按它们在输入中的位置编号。也就是说，尽管 <em>A</em> 的元素最初可以按任意顺序排列，我们仍将它们记作 <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, … , <em>z</em><sub><em>n</em></sub>，其中 <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>。这里用严格不等号，是因为我们假设所有元素互不相同。把集合 {<em>z</em><sub><em>i</em></sub>, <em>z</em><sub><em>i</em> + 1</sub>, … , <em>z</em><sub><em>j</em></sub>} 记作 <em>Z</em><sub><em>ij</em></sub>。

<a id="b22"></a>

下一个引理刻画了两个元素在什么条件下会进行比较。

<a id="b23"></a>

> 引理 7.2

<a id="b24"></a>

在含 <em>n</em> 个互不相同的元素 <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub> 的数组上执行 RANDOMIZED-QUICKSORT 时，对于 <em>i</em> &lt; <em>j</em>，元素 <em>z</em><sub><em>i</em></sub> 与元素 <em>z</em><sub><em>j</em></sub> 会进行比较，当且仅当其中一个先于集合 <em>Z</em><sub><em>ij</em></sub> 中的任何其他元素被选作主元。此外，任何两个元素都不会被比较两次。

<a id="b25"></a>

证明　考察算法执行过程中第一次从集合中选出元素 <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> 作为主元的时刻。分 3 种情况讨论。若 <em>x</em> 既不是 <em>z</em><sub><em>i</em></sub> 也不是 <em>z</em><sub><em>j</em></sub>，即 <em>z</em><sub><em>i</em></sub> &lt; <em>x</em> &lt; <em>z</em><sub><em>j</em></sub>，那么此后 <em>z</em><sub><em>i</em></sub> 和 <em>z</em><sub><em>j</em></sub> 绝不会进行比较，因为以 <em>x</em> 为主元进行划分后，两者分居两侧。若 <em>x</em> = <em>z</em><sub><em>i</em></sub>，则 PARTITION 会将 <em>z</em><sub><em>i</em></sub> 与 <em>Z</em><sub><em>ij</em></sub> 中的其他每个元素进行比较。同理，若 <em>x</em> = <em>z</em><sub><em>j</em></sub>，则 PARTITION 会将 <em>z</em><sub><em>j</em></sub> 与 <em>Z</em><sub><em>ij</em></sub> 中的其他每个元素进行比较。因此，<em>z</em><sub><em>i</em></sub> 和 <em>z</em><sub><em>j</em></sub> 会进行比较，当且仅当 <em>Z</em><sub><em>ij</em></sub> 中最先被选作主元的元素为 <em>z</em><sub><em>i</em></sub> 或 <em>z</em><sub><em>j</em></sub>。在后两种情况下，<em>z</em><sub><em>i</em></sub> 和 <em>z</em><sub><em>j</em></sub> 之一被选作主元。由于主元不再参与后续比较，它也就不会再与另一个元素进行比较。▪

<a id="b26"></a>

举例说明这个引理。考虑快速排序的一个输入，它由 1 到 10 这些数以任意顺序排列而成。假设第一个主元是 7。那么，第一次调用 PARTITION 就把其余各数分为 {1, 2, 3, 4, 5, 6} 和 {8, 9, 10} 两个集合。在此过程中，主元 7 与所有其他元素都进行了比较，但第一个集合中的任何数（例如 2）与第二个集合中的任何数（例如 9）现在和以后都不会进行比较。7 和 9 会进行比较，因为 7 是 <em>Z</em><sub>7,9</sub> 中最先被选作主元的元素。相比之下，2 和 9 始终不会进行比较，因为 <em>Z</em><sub>2,9</sub> 中最先被选作主元的元素是 7。

<a id="b27"></a>

下一个引理给出两个元素进行比较的概率。

<a id="b28"></a>

> 引理 7.3

<a id="b29"></a>

考虑在含 <em>n</em> 个互不相同的元素 <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub> 的数组上执行一次过程 RANDOMIZED-QUICKSORT。任给两个元素 <em>z</em><sub><em>i</em></sub> 和 <em>z</em><sub><em>j</em></sub>，其中 <em>i</em> &lt; <em>j</em>，它们进行比较的概率为 2/(<em>j</em> – <em>i</em> + 1)。

<a id="b30"></a>

证明　考察 RANDOMIZED-QUICKSORT 的递归调用树，以及作为每次调用的输入的元素集合。起初，根结点的集合包含 <em>A</em> 中的每个元素，因而包含 <em>Z</em><sub><em>ij</em></sub> 的所有元素。在 RANDOMIZED-QUICKSORT 的各次递归调用中，属于 <em>Z</em><sub><em>ij</em></sub> 的元素始终在一起，直至 PARTITION 选中某个元素 <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> 作为主元。此后，主元 <em>x</em> 不会再出现在任何输入集合中。当 RANDOMIZED-SELECT 第一次从包含 <em>Z</em><sub><em>ij</em></sub> 全部元素的集合中选出主元 <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> 时，由于主元是均匀随机选取的，因此 <em>Z</em><sub><em>ij</em></sub> 中的每个元素都有相同的可能性成为 <em>x</em>。由于 |<em>Z</em><sub><em>ij</em></sub>| = <em>j</em> – <em>i</em> + 1，<em>Z</em><sub><em>ij</em></sub> 中任一给定元素成为 <em>Z</em><sub><em>ij</em></sub> 中首个被选作主元的元素的概率为 1/(<em>j</em> – <em>i</em> + 1)。因此，由[引理 7.2](clrs-7-4.md#b23) 得

<a id="b31"></a>

Pr {<em>z</em><sub><em>i</em></sub> 与 <em>z</em><sub><em>j</em></sub> 进行比较} = Pr {从 <em>Z</em><sub><em>ij</em></sub> 中选出的第一个主元是 <em>z</em><sub><em>i</em></sub> 或 <em>z</em><sub><em>j</em></sub>} = Pr {从 <em>Z</em><sub><em>ij</em></sub> 中选出的第一个主元是 <em>z</em><sub><em>i</em></sub>} + Pr {从 <em>Z</em><sub><em>ij</em></sub> 中选出的第一个主元是 <em>z</em><sub><em>j</em></sub>}

<a id="b32"></a>

= $\frac2{j-i+1}$,

<a id="b33"></a>

其中，由于这两个事件互斥，第一行便可推出第二行。▪

<a id="b34"></a>

现在我们可以完成对随机化快速排序的分析了。

<a id="b35"></a>

> 定理 7.4

<a id="b36"></a>

对于由 <em>n</em> 个互不相同的元素组成的输入，RANDOMIZED-QUICKSORT 的期望运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b37"></a>

证明　分析中要用到指示随机变量（见[第 5.2 节](clrs-5-2.md)）。设这 <em>n</em> 个互不相同的元素为 <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>。对于 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em>，定义指示随机变量 <em>X</em><sub><em>ij</em></sub> = I {<em>z</em><sub><em>i</em></sub> 与 <em>z</em><sub><em>j</em></sub> 进行比较}。由[引理 7.2](clrs-7-4.md#b23) 可知，每对元素至多比较一次，因此可将 <em>X</em> 表示为

<a id="b38"></a>

$$
X=\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\,.
$$

<a id="b39"></a>

对两边取期望，并利用期望的线性性质（第 1192 页的式 (C.24)）和第 130 页的[引理 5.1](clrs-5-2.md#b7)，得到

<a id="b40"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\right]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm E[X_{ij}]&&\text{（由期望的线性性质）}\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{z_i\text{ 与 }z_j\text{ 进行比较}\}&&\text{（由引理 5.1）}\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac2{j-i+1}&&\text{（由引理 7.3）}\,.\end{aligned}
$$

<a id="b41"></a>

利用变量代换 (<em>k</em> = <em>j</em> – <em>i</em>) 和第 1142 页式 (A.9) 给出的调和级数的界，可计算此和式如下

<a id="b42"></a>

$$
\begin{aligned}\mathrm E[X]&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac2{j-i+1}\\&=\sum_{i=1}^{n-1}\sum_{k=1}^{n-i}\frac2{k+1}\\&<\sum_{i=1}^{n-1}\sum_{k=1}^n\frac2k\\&=\sum_{i=1}^{n-1}O(\lg n)\\&=O(n\lg n)\,.\end{aligned}
$$

<a id="b43"></a>

由这个界和[引理 7.1](clrs-7-4.md#b17) 可知，RANDOMIZED-QUICKSORT 的期望运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)（假设元素的值互不相同）。▪

<a id="b44"></a>

### 练习

<a id="b45"></a>

<strong>7.4-1</strong> 证明递归式

<a id="b46"></a>

<em>T</em> (<em>n</em>) = max {<em>T</em> (<em>q</em>) + <em>T</em> (<em>n</em> – <em>q</em> – 1) : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>)

<a id="b47"></a>

的下界为 <em>T</em> (<em>n</em>) = Ω (<em>n</em><sup>2</sup>)。

<a id="b48"></a>

<strong>7.4-2</strong> 证明快速排序的最好情况运行时间为 Ω(<em>n</em> lg <em>n</em>)。

[答案](clrs-sup-3-s-7-4-2.md#b0) · [手册](clrs-sup-2-s-7-4-2.md#b0)

<a id="b49"></a>

<strong>7.4-3</strong> 证明在 <em>q</em> = 0, 1，…，<em>n</em> – 1 中，表达式 <em>q</em><sup>2</sup> + (<em>n</em> – <em>q</em> – 1)<sup>2</sup> 在 <em>q</em> = 0 或 <em>q</em> = <em>n</em> – 1 时取得最大值。

<a id="b50"></a>

<strong>7.4-4</strong> 证明 RANDOMIZED-QUICKSORT 的期望运行时间为 Ω(<em>n</em> lg <em>n</em>)。

<a id="b51"></a>

<strong>7.4-5</strong> 在实践中，加大递归的粒度是缩短快速排序运行时间的常用方法，我们在[思考题 2-1](clrs-2-problems.md#b0) 中也对归并排序采用过这种方法。修改递归的基本情形，当数组的元素少于 <em>k</em> 个时，就用插入排序对子数组进行排序，不再继续递归调用快速排序。说明这种排序算法的随机化版本的期望运行时间为 <em>O</em>(<em>nk</em> + <em>n</em> lg(<em>n</em>/<em>k</em>))。从理论和实践两个角度看，应如何选取 <em>k</em>？

<a id="b52"></a>

★ 7.4-6 考虑对 PARTITION 过程做如下修改。从子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 中随机选出三个元素，以它们的中位数（三个元素中大小居中的值）为主元进行划分。估算所得划分比 <em>α</em> 比 (1–<em>α</em>) 更不均衡的概率，将其表示为 <em>α</em> 在范围 0 &lt; <em>α</em> &lt; 1/2 内的函数。
