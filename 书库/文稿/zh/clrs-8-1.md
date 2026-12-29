# 8.1 排序的下界

原版第 284–288 页 · [English](../en/clrs-8-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-8-2.md#b0) · [手册](clrs-sup-2-l-8-2.md#b0)

参校 · 中文第 3 版 · 8.1 排序算法的下界 · 第 121 页

<a id="b0"></a>

比较排序只能通过元素之间的比较来获取输入序列 〈<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>〉 的次序信息。也就是说，给定两个元素 <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub>，算法通过检验 <em>a</em><sub><em>i</em></sub> &lt; <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> = <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≥ <em>a</em><sub><em>j</em></sub> 或 <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub> 中的某一个关系来确定二者的相对次序。算法不能查看元素的值，也不能以任何其他方式获得元素的次序信息。

<a id="b1"></a>

由于要证明的是下界，本节不失一般性地假定所有输入元素都互不相同。毕竟，对元素互异的情况成立的下界，也适用于不限定元素是否互异的情况。因此，形如 <em>a</em><sub><em>i</em></sub> = <em>a</em><sub><em>j</em></sub> 的比较毫无用处，我们可以假设算法不进行判定两个元素是否恰好相等的比较。此外，<em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≥ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub> 和 <em>a</em><sub><em>i</em></sub> &lt; <em>a</em><sub><em>j</em></sub> 这几种比较能提供完全相同的关于 <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub> 相对次序的信息，因而彼此等价。所以，我们假定所有比较的形式均为 <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>。

<a id="b2"></a>

![Figure 8.1 The decision tree for insertion sort operating on three elements. An interna…](../../assets/credA/i4945.svg)

<a id="b3"></a>

<strong>[图 8.1](clrs-8-1.md#b2)</strong> 对 3 个元素执行插入排序的决策树。标有 <em>i</em> : <em>j</em> 的内部结点（蓝色）表示对 <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub> 进行比较。标有排列 〈<em>π</em>(1), <em>π</em>(2), … , <em>π</em>(<em>n</em>)〉 的叶结点表示次序 <em>a</em><sub><em>π</em>(1)</sub> ≤ <em>a</em><sub><em>π</em>(2)</sub> ≤ ⋯ ≤ <em>a</em><sub><em>π</em>(<em>n</em>)</sub>。突出显示的路径表示对输入序列 〈<em>a</em><sub>1</sub> = 6, <em>a</em><sub>2</sub> = 8, <em>a</em><sub>3</sub> = 5〉 进行排序时所做的决策。从标有 1:2 的根结点向左走，表明 <em>a</em><sub>1</sub> ≤ <em>a</em><sub>2</sub>。从标有 2:3 的结点向右走，表明 <em>a</em><sub>2</sub> &gt; <em>a</em><sub>3</sub>。从标有 1:3 的结点向右走，表明 <em>a</em><sub>1</sub> &gt; <em>a</em><sub>3</sub>。因此，我们得到次序 <em>a</em><sub>3</sub> ≤ <em>a</em><sub>1</sub> ≤ <em>a</em><sub>2</sub>，正如标有 〈3, 1, 2〉 的叶结点所示。由于 3 个输入元素共有 3! = 6 种可能的排列，因此决策树至少要有 6 个叶结点。

<a id="b4"></a>

### 决策树模型

<a id="b5"></a>

我们可以用决策树来抽象地描述比较排序。决策树是一棵严格二叉树（每个结点要么是叶结点，要么有两个孩子），它表示某个特定排序算法处理给定规模的输入时在元素之间所做的比较。算法的控制流程、数据移动及其他所有方面均忽略不计。[图 8.1](clrs-8-1.md#b2) 给出了[第 2.1 节](clrs-2-1.md)中的插入排序算法处理含 3 个元素的输入序列时所对应的决策树。

<a id="b6"></a>

决策树的每个内部结点都标有 <em>i</em> : <em>j</em>，其中 <em>i</em> 和 <em>j</em> 的取值范围为 1 ≤ <em>i</em>, <em>j</em> ≤ <em>n</em>，<em>n</em> 是输入序列中的元素个数。我们还给每个叶结点标上一个排列 〈<em>π</em>(1), <em>π</em>(2), … , <em>π</em>(<em>n</em>)〉。（有关排列的背景知识见[第 C.1 节](clrs-c-1.md)。）内部结点和叶结点中的下标始终指数组元素在排序算法开始执行时的原始位置。比较排序算法的一次执行，对应于沿决策树中一条从根向下到达某个叶结点的简单路径行进。每个内部结点表示一次比较 <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>。若得知 <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>，则由左子树决定后续的比较，若 <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub>，则由右子树决定后续的比较。到达叶结点时，排序算法就确定了次序 <em>a</em><sub><em>π</em>(1)</sub> ≤ <em>a</em><sub><em>π</em>(2)</sub> ≤ ⋯ ≤ <em>a</em><sub><em>π</em>(<em>n</em>)</sub>。由于任何正确的排序算法都必须能够产生输入的每一种排列，因此，比较排序要想正确，<em>n</em> 个元素的 <em>n</em>! 种排列中的每一种都必须至少出现在决策树的一个叶结点上。此外，对于这些叶结点中的每一个，都必须能从根出发，沿一条与比较排序的某次实际执行相对应的路径向下到达它。（我们称这样的叶结点为“可达的”。）因此，我们只考虑每种排列都出现在某个可达叶结点上的决策树。

<a id="b7"></a>

### 最坏情况下的下界

<a id="b8"></a>

从决策树的根到各个可达叶结点的简单路径中，最长路径的长度表示相应排序算法在最坏情况下执行的比较次数。因而，给定比较排序算法的最坏情况比较次数等于其决策树的高度。于是，对于每种排列都出现在某个可达叶结点上的所有决策树，它们的高度下界也就是任何比较排序算法的运行时间下界。下面的定理给出了这样一个下界。

<a id="b9"></a>

> 定理 8.1

<a id="b10"></a>

任何比较排序算法在最坏情况下都需要进行 Ω(<em>n</em> lg <em>n</em>) 次比较。

<a id="b11"></a>

证明　由前面的讨论可知，只需确定这样一棵决策树的高度，其中每种排列都至少对应一个可达叶结点。考虑一种对 <em>n</em> 个元素进行比较排序的算法，其决策树高度为 <em>h</em>，有 <em>l</em> 个可达叶结点。因为输入的 <em>n</em>! 种排列中的每一种都对应一个或多个叶结点，所以有 <em>n</em>! ≤ <em>l</em>。又因为高度为 <em>h</em> 的二叉树至多有 2<sup><em>h</em></sup> 个叶结点，所以有

<a id="b12"></a>

$$
n! \le  l \le  2^{h},\allowbreak
$$

<a id="b13"></a>

两边取对数，得到

<a id="b14"></a>

<em>h</em> ≥ lg(<em>n</em>!)（因为函数 lg 单调递增）= Ω (<em>n</em> lg <em>n</em>)（由第 67 页的式 (3.28) 得出）。▪

<a id="b15"></a>

> 推论 8.2

<a id="b16"></a>

堆排序和归并排序都是渐近最优的比较排序算法。

<a id="b17"></a>

证明　堆排序和归并排序的运行时间上界 <em>O</em>(<em>n</em> lg <em>n</em>) 与[定理 8.1](clrs-8-1.md#b9) 给出的最坏情况下界 Ω(<em>n</em> lg <em>n</em>) 相匹配。▪

<a id="b18"></a>

### 练习

<a id="b19"></a>

<strong>8.1-1</strong> 在比较排序的决策树中，叶结点的深度最小可能是多少？

<a id="b20"></a>

<strong>8.1-2</strong> 不使用斯特林近似公式，求 lg(<em>n</em>!) 的渐近紧确界。请改用 [A.2 节](clrs-a-2.md)的技术计算求和式 ∑<sub>k=1</sub><sup>n</sup> lg k。

[答案](clrs-sup-3-s-8-1-2.md#b0) · [手册](clrs-sup-2-s-8-1-2.md#b0)

<a id="b21"></a>

<strong>8.1-3</strong> 证明，不存在这样的比较排序算法，能对长度为 <em>n</em> 的 <em>n</em>! 种输入中的至少一半在线性时间内完成排序。如果把比例改为长度为 <em>n</em> 的输入的 1/<em>n</em>，结论如何？如果比例是 1/2<sup><em>n</em></sup> 呢？

[答案](clrs-sup-3-s-8-1-3.md#b0) · [手册](clrs-sup-2-s-8-1-3.md#b0)

<a id="b22"></a>

<strong>8.1-4</strong> 给定一个含 <em>n</em> 个元素的输入序列，事先已知该序列在以下意义上已部分排好序。对于每个满足 <em>i</em> mod 4 = 0 的位置 <em>i</em>，最初位于该位置的元素要么已经处于正确位置，要么与正确位置相差一位。例如，你知道最初位于位置 12 的元素在排序后应处于位置 11、12 或 13。对于其余元素，也就是位于满足 <em>i</em> mod 4 ≠ 0 的位置 <em>i</em> 的元素，你事先一无所知。证明，在这种情况下，基于比较的排序仍有 Ω(<em>n</em> lg <em>n</em>) 这一下界。

[答案](clrs-sup-3-s-8-1-4.md#b0) · [手册](clrs-sup-2-s-8-1-4.md#b0)
