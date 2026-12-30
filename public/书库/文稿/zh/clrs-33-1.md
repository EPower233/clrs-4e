# 33.1 聚类

原版第 1296–1308 页 · [English](../en/clrs-33-1.md) · [目录](../目录.md)

<a id="b0"></a>

假设你有大量数据点（样本），希望根据它们彼此相似的程度将它们分成若干类。例如，每个数据点可以代表一颗恒星，给出其温度、大小和光谱特征。每个数据点也可以代表一段语音录音。将这些语音片段恰当地分组，或许就能揭示其中有哪些口音。一旦找到了训练数据点的分组方法，就可以把新数据归入适当的组，从而方便识别恒星类型或进行语音识别。

<a id="b1"></a>

这些情况以及其他许多情况都属于聚类的范畴。聚类问题的输入是一组 <em>n</em> 个样本（对象）和一个整数 <em>k</em>，目标是把样本划分为至多 <em>k</em> 个互不相交的簇，使每个簇中的样本彼此相似。聚类问题有若干变体。例如，整数 <em>k</em> 可能并不事先给定，而是由聚类过程本身产生。本节假设 <em>k</em> 已给定。

<a id="b2"></a>

### 特征向量与相似性

<a id="b3"></a>

下面给出聚类问题的形式化定义。输入是一组 <em>n</em> 个样本。所有样本都有相同的一组属性，但各样本的属性值可以不同。例如，[图 33.1](clrs-33-1.md#b10) 所示的聚类问题把 <em>n</em> = 49 个样本（48 个州的首府和哥伦比亚特区）分成 <em>k</em> = 4 个簇。每个样本有两个属性，即首府的纬度和经度。在给定的聚类问题中，每个样本有 <em>d</em> 个属性，样本 <strong>x</strong> 由一个 <em>d</em> 维特征向量指定

<a id="b4"></a>

$$
\mathbf{x} = (x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{d}).
$$

<a id="b5"></a>

这里，对 <em>a</em> = 1, 2，…，<em>d</em>，<em>x</em><sub><em>a</em></sub> 是一个实数，给出样本 <strong>x</strong> 的属性 <em>a</em> 的值。我们称 <strong>x</strong> 为 ℝ<sup><em>d</em></sup> 中代表该样本的点。在[图 33.1](clrs-33-1.md#b10) 的例子中，对每个首府 <strong>x</strong>，<em>x</em><sub>1</sub> 是其纬度，<em>x</em><sub>2</sub> 是其经度。

<a id="b6"></a>

要把相似的点聚在一起，就需要定义相似度。这里我们转而定义它的反面，即点 <strong>x</strong> 与 <strong>y</strong> 的相异度 Δ(<strong>x</strong>, <strong>y</strong>)，其值为两点间欧几里得距离的平方，即

<a id="b7"></a>

$$
\begin{aligned}\Delta(\mathbf x,\mathbf y)&=\lVert\mathbf x-\mathbf y\rVert^2\\&=\sum_{a=1}^d(x_a-y_a)^2.\end{aligned}\tag{33.1}
$$

<a id="b8"></a>

当然，要使 Δ(<strong>x</strong>, <strong>y</strong>) 有明确定义，所有属性值都必须齐全。如果某些属性值缺失，可以直接忽略这个样本，也可以用相应属性的中位数填补缺失值。

<a id="b9"></a>

属性值常常还存在其他“杂乱”之处，因此运行聚类算法之前需要做一些“数据清洗”。例如，不同属性的取值尺度可能相差很大。在[图 33.1](clrs-33-1.md#b10) 的例子中，纬度从 −90 度到 +90 度，经度从 −180 度到 +180 度，因此两个属性的取值范围一个是另一个的 2 倍。可以想象，在其他情形下尺度差异还会更大。如果样本包含学生信息，一个属性可能是平均学分绩点，另一个属性则可能是家庭收入。因此，通常会对属性值做缩放或归一化处理，以免计算相异度时某个属性压倒其他属性。一种做法是用线性变换缩放属性值，使最小值变为 0，最大值变为 1。如果属性取二元值，可能就不必缩放。另一种做法是通过缩放使每个属性的取值均值为 0、方差为 1。有时，对几个相关的属性采用相同的缩放规则是合理的，例如它们都是用相同尺度测量的长度时。

<a id="b10"></a>

![Figure 33.1 The iterations of Lloyd’s procedure when clustering the capitals of the low…](../../assets/clrs/i18828.jpg)

**图中表格**

州首府聚类的误差平方和

| 分图 | 迭代次数 | <em>f</em> |
| --- | --- | --- |
| (a) | 初始 | 3659.13 |
| (b) | 1 | 2129.76 |
| (c) | 2 | 1788.67 |
| (d) | 3 | 1694.64 |
| (e) | 4 | 1661.55 |
| (f) | 5 | 1644.05 |
| (g) | 6 | 1625.42 |
| (h) | 7 | 1565.79 |
| (i) | 8 | 1494.49 |
| (j) | 9 | 1406.74 |
| (k) | 10 | 1395.73 |
| (l) | 11 | 1395.73 |

<a id="b11"></a>

<strong>[图 33.1](clrs-33-1.md#b10)</strong> 用 Lloyd 算法将美国本土相连的 48 个州的首府和哥伦比亚特区分成 <em>k</em> = 4 个簇时的迭代过程。每个首府有两个属性，即纬度和经度。<em>f</em> 的值衡量所有首府到各自簇中心的距离平方和。每次迭代都会减小这一值，直到 <em>f</em> 的值不再改变。(a) 初始的 4 个簇，选取阿肯色州、堪萨斯州、路易斯安那州和田纳西州的首府作为中心。(b)～(k) Lloyd 算法的各次迭代。(l) 第 11 次迭代得到的 <em>f</em> 值与图 (k) 中第 10 次迭代得到的值相同，算法因而终止。

<a id="b12"></a>

此外，相异度的度量方式也有一定的选择余地。并非必须像式 (33.1) 那样采用差的平方和，但这是一种常规选择，而且便于数学处理。在[图 33.1](clrs-33-1.md#b10) 的例子中，可以直接使用首府之间的实际距离来代替式 (33.1)。

<a id="b13"></a>

### 聚类方案

<a id="b14"></a>

定义了相似度（实际上是相异度）之后，我们来看看怎样定义相似点组成的簇。用 <em>S</em> 表示 ℝ<sup><em>d</em></sup> 中给定的 <em>n</em> 个点组成的集合。在某些应用中，这些点未必互异，因而 <em>S</em> 是多重集，而非通常意义上的集合。

<a id="b15"></a>

由于目标是构造 <em>k</em> 个簇，我们把 <em>S</em> 的 k 聚类定义为将 <em>S</em> 分解成由 <em>k</em> 个互不相交的子集（即簇）组成的序列 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉，使得

<a id="b16"></a>

$$
S=S^{(1)}\cup S^{(2)}\cup\cdots\cup S^{(k)}.
$$

<a id="b17"></a>

簇可以为空。例如，当 <em>k</em> &gt; 1 而 <em>S</em> 中所有点的各项属性值都相同时，就可能出现空簇。

<a id="b18"></a>

定义 <em>S</em> 的 <em>k</em> 聚类有多种方式，评价给定 <em>k</em> 聚类的质量也有多种方式。这里只考虑由 <em>k</em> 个中心组成的序列 <em>C</em> 所定义的 <em>S</em> 的 <em>k</em> 聚类，其中中心序列为

<a id="b19"></a>

$$
C = \langle \mathbf{c}^{\mathbf{(1)}},\allowbreak  \mathbf{c}^{\mathbf{(2)}},\allowbreak  \ldots ,\allowbreak  \mathbf{c}^{\mathbf{(k)}}\rangle ,\allowbreak
$$

<a id="b20"></a>

其中，每个中心都是 ℝ<sup><em>d</em></sup> 中的一个点。根据最近中心规则，若其他簇的中心都不比 <em>S</em><sup>(ℓ)</sup> 的中心 <strong>c</strong><sup><strong>(ℓ)</strong></sup> 更靠近 <strong>x</strong>，则可将点 <strong>x</strong> 归入簇 <em>S</em><sup>(ℓ)</sup>。即

<a id="b21"></a>

<strong>x</strong> ∈ <em>S</em><sup>(ℓ)</sup> 的必要条件是 Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(ℓ)</strong></sup>) = min {Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(<em>j</em>)</strong></sup>): 1 ≤ <em>j</em> ≤ <em>k</em>}。

<a id="b22"></a>

中心可以位于任意位置，不一定是 <em>S</em> 中的点。

<a id="b23"></a>

多个中心到同一点的距离可能并列最短，这时必须做出选择，保证每个点恰好属于一个簇。一般而言，可以任意打破平局，但我们需要遵守一条规则。只有当 <strong>x</strong> 到新簇中心的距离严格小于 <strong>x</strong> 到原簇中心的距离时，才改变点 <strong>x</strong> 所属的簇。也就是说，如果当前簇的中心已经是离 <strong>x</strong> 最近的簇中心之一，就不要改变 <strong>x</strong> 所属的簇。

<a id="b24"></a>

于是，k 均值问题可以表述如下。给定由 <em>n</em> 个点组成的集合 <em>S</em> 和正整数 <em>k</em>，求由 <em>k</em> 个中心点组成的序列 <strong><em>C</em></strong> = 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉，使每个点到其最近中心的距离平方之和 <em>f</em>(<em>S</em>, <em>C</em>) 最小，其中

<a id="b25"></a>

$$
\begin{aligned}f(S,C)&=\sum_{\mathbf x\in S}\min\{\Delta(\mathbf x,\mathbf c^{(j)}):1\le j\le k\}\\&=\sum_{\ell=1}^k\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)}).\end{aligned}\tag{33.2}
$$

<a id="b26"></a>

在第二行中，<em>k</em> 聚类 〈<em>S</em><sup>(1)</sup>,<em>S</em><sup>(2)</sup>,…,<em>S</em><sup>(<em>k</em>)</sup>〉 由中心 <strong><em>C</em></strong> 和最近中心规则确定。另一种基于各点之间两两距离的表述见[练习 33.1-1](clrs-33-1.md#b73)。

<a id="b27"></a>

<em>k</em> 均值问题有多项式时间算法吗？很可能没有，因为它是 NP 难问题 [\[310\]](clrs-bibliography-301.md#b9)。正如[第 34 章](clrs-34.md)将要介绍的那样，目前还没有已知的求解 NP 难问题的多项式时间算法，但也没有人证明过这类算法不可能存在。尽管我们还不知道哪种多项式时间算法能在所有聚类方案中找出全局最小值（按式 (33.2) 计算），却可以找出局部最小值。

<a id="b28"></a>

Lloyd [\[304\]](clrs-bibliography-301.md#b3) 提出了一个简单的过程，能找到由 <em>k</em> 个中心组成的序列 <strong><em>C</em></strong>，使 <em>f</em>(<strong><em>S</em></strong>, <strong><em>C</em></strong>) 取得局部最小值。<em>k</em> 均值问题的局部最小值满足两个简单的性质。每个簇都有一个最优中心（定义见下文），且每个点都分配给中心离它最近的簇（若有多个则取其一）。Lloyd 过程能找到满足这两个性质的良好聚类方案，甚至可能是最优方案。这两个性质是最优性的必要条件，但并不充分。

<a id="b29"></a>

### 给定簇的最优中心

<a id="b30"></a>

在 <em>k</em> 均值问题的最优解中，每个中心点都必须是所属簇中各点的质心，即均值。质心是一个 <em>d</em> 维点，它在每一维上的值是该簇中所有点在这一维上的值的平均数（即簇中相应属性值的平均数）。也就是说，若 <strong>c</strong><sup><strong>(ℓ)</strong></sup> 是簇 <em>S</em><sup>(ℓ)</sup> 的质心，则对属性 <em>a</em> = 1, 2，…，<em>d</em>，有

<a id="b31"></a>

$$
c_a^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}x_a.
$$

<a id="b32"></a>

将所有属性合起来，写作

<a id="b33"></a>

$$
\mathbf c^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}\mathbf x.\tag{33.3}
$$

<a id="b34"></a>

> 定理 33.1

<a id="b35"></a>

给定非空簇 <em>S</em><sup>(ℓ)</sup>，其质心（或均值）是使下式达到最小值的簇中心 <strong>c</strong><sup><strong>(ℓ)</strong></sup> ∈ ℝ<sup><em>d</em></sup> 的唯一选择。

<a id="b36"></a>

$$
\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)}).
$$

<a id="b37"></a>

证明　我们希望通过选择 <strong>c</strong><sup><strong>(ℓ)</strong></sup> ∈ ℝ<sup><em>d</em></sup>，使下列和式达到最小值

<a id="b38"></a>

$$
\begin{aligned}\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)})&=\sum_{\mathbf x\in S^{(\ell)}}\sum_{a=1}^d(x_a-c_a^{(\ell)})^2\\&=\sum_{a=1}^d\left(\sum_{\mathbf x\in S^{(\ell)}}x_a^2-2\left(\sum_{\mathbf x\in S^{(\ell)}}x_a\right)c_a^{(\ell)}+|S^{(\ell)}|(c_a^{(\ell)})^2\right).\end{aligned}
$$

<a id="b39"></a>

对每个属性 <em>a</em>，求和项都是关于 c<sub>a</sub><sup>(ℓ)</sup> 的凸二次函数。要使这一函数取最小值，对 c<sub>a</sub><sup>(ℓ)</sup> 求导并令导数为 0，得

<a id="b40"></a>

$$
-2\sum_{\mathbf x\in S^{(\ell)}}x_a+2|S^{(\ell)}|c_a^{(\ell)}=0
$$

<a id="b41"></a>

或者，等价地，

<a id="b42"></a>

$$
c_a^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}x_a.
$$

<a id="b43"></a>

只有当 c<sub>a</sub><sup>(ℓ)</sup> 的每个坐标都是所有 <strong>x</strong> ∈ <em>S</em><sup>(ℓ)</sup> 的对应坐标的平均值时，才取得最小值。因此，当 <strong>c</strong><sup><strong>(ℓ)</strong></sup> 是各点 <strong>x</strong> 的质心时，就取得了整体最小值，如式 (33.3) 所示。▪

<a id="b44"></a>

### 给定中心的最优聚类

<a id="b45"></a>

下面的定理表明，在各个中心给定时，最近中心规则能为 <em>k</em> 均值问题给出最优的簇划分。该规则将每个点 <strong>x</strong> 分配给中心离 <strong>x</strong> 最近的簇之一。

<a id="b46"></a>

> 定理 33.2

<a id="b47"></a>

给定由 <em>n</em> 个点组成的集合 <em>S</em> 和由 <em>k</em> 个中心组成的序列 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉，聚类方案 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 使下式达到最小值

<a id="b48"></a>

$$
\sum_{\ell=1}^k\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)})\tag{33.4}
$$

<a id="b49"></a>

当且仅当它把每个点 <strong>x</strong> ∈ <em>S</em> 分配给使 Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(ℓ)</strong></sup>) 达到最小值的簇 <em>S</em><sup>(ℓ)</sup>。

<a id="b50"></a>

证明　证明很直接。每个点 <strong>x</strong> ∈ <em>S</em> 对和式 (33.4) 恰好贡献一项，而把 <strong>x</strong> 放入中心离它最近的簇中，就能使 <strong>x</strong> 所贡献的这一项最小。▪

<a id="b51"></a>

### Lloyd 算法

<a id="b52"></a>

Lloyd 过程只需反复执行两项操作，直到结果收敛。先根据最近中心规则把各点分配到簇中，再重新计算各簇的质心作为簇中心。Lloyd 过程如下。

<a id="b53"></a>

<strong>输入：</strong> ℝ<sup><em>d</em></sup> 中的一个点集 <em>S</em> 和一个正整数 <em>k</em>。

<a id="b54"></a>

<strong>输出：</strong> <em>S</em> 的一个 <em>k</em> 聚类 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 及其中心序列 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉。

<a id="b55"></a>

1\. 初始化中心。从 <em>S</em> 中独立地随机选取 <em>k</em> 个点，生成由 <em>k</em> 个中心组成的初始序列 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉。（若这些点不一定互异，见[练习 33.1-3](clrs-33-1.md#b76)。）开始时将所有点都分配给簇 <em>S</em><sup>(1)</sup>。

<a id="b56"></a>

2\. 将各点分配到簇中。用最近中心规则定义聚类方案 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉。即将每个点 <strong>x</strong> ∈ <em>S</em> 分配给中心离它最近的一个簇 <em>S</em><sup>(ℓ)</sup>（若有并列则任意选取，但只有当新簇中心比原簇中心严格更靠近 <strong>x</strong> 时，才改变点 <strong>x</strong> 的归属）。

<a id="b57"></a>

3\. 若无变化则停止。若步骤 2 未改变任何点所属的簇，则停止并返回聚类方案 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 及相应的中心 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉。否则转到步骤 4。

<a id="b58"></a>

4\. 以质心为新的聚类中心。对 ℓ = 1, 2，…，<em>k</em>，计算 <em>S</em><sup>(ℓ)</sup> 中各点的质心，作为簇 <em>S</em><sup>(ℓ)</sup> 的中心 <strong>c</strong><sup><strong>(ℓ)</strong></sup>。（若 <em>S</em><sup>(ℓ)</sup> 为空，则令 <strong>c</strong><sup><strong>(ℓ)</strong></sup> 为零向量。）然后转到步骤 2。

<a id="b59"></a>

返回的簇中有些可能为空，尤其是在许多输入点彼此重合的情况下。

<a id="b60"></a>

Lloyd 过程总会终止。由[定理 33.1](clrs-33-1.md#b34) 可知，重新计算每个簇的质心作为簇中心不会增大 <em>f</em>(<em>S</em>, <em>C</em>)。Lloyd 过程保证，只有在将某个点重新分配给另一个簇能使 <em>f</em>(<em>S</em>, <em>C</em>) 严格减小时，才会这样做。因此，除最后一次迭代外，Lloyd 过程每次迭代都必定使 <em>f</em>(<em>S</em>, <em>C</em>) 严格减小。由于 <em>S</em> 只有有限种可能的 <em>k</em> 聚类方案（至多 <em>k</em><sup><em>n</em></sup> 种），所以过程必定终止。此外，一旦 Lloyd 过程的某次迭代未能使 <em>f</em> 减小，继续迭代也不会有任何变化，此时过程就可以停在这个局部最优的分配方案上。

<a id="b61"></a>

如果 Lloyd 过程确实需要迭代 <em>k</em><sup><em>n</em></sup> 次，它就没有实用价值了。在实践中，有时只要最近一次迭代中 <em>f</em>(<em>S</em>, <em>C</em>) 的下降百分比低于预设阈值，就可以终止过程。由于 Lloyd 过程只能保证找到局部最优的聚类方案，一种寻找良好聚类方案的办法是多次运行 Lloyd 过程，每次随机选取不同的初始中心，最后取最好的结果。

<a id="b62"></a>

Lloyd 过程的运行时间与迭代次数 <em>T</em> 成正比。在一次迭代中，根据最近中心规则将各点分配到簇中需要 <em>O</em>(dkn) 时间，重新计算各簇的新中心需要 <em>O</em>(<em>dn</em>) 时间（因为每个点只属于一个簇）。因此，<em>k</em> 均值过程的总运行时间为 <em>O</em>(Tdkn)。

<a id="b63"></a>

Lloyd 算法体现了许多机器学习算法的共同思路。

<a id="b64"></a>

- 第一步，用合适的参数序列 <em>θ</em> 定义一个假设空间，使每个 <em>θ</em> 都对应一个特定的假设 <em>h</em><sub><em>θ</em></sub>。（对于 <em>k</em> 均值问题，<em>θ</em> 是一个 <em>dk</em> 维向量，等价于 <em>C</em>，包含 <em>k</em> 个簇各自的 <em>d</em> 维中心。假设 <em>h</em><sub><em>θ</em></sub> 是每个数据点 <strong>x</strong> 都应归入中心离 <strong>x</strong> 最近的某个簇。）

<a id="b65"></a>

- 第二步，定义一个度量 <em>f</em>(<em>E</em>, <em>θ</em>)，描述假设 <em>h</em><sub><em>θ</em></sub> 与给定训练数据 <em>E</em> 的不吻合程度。<em>f</em>(<em>E</em>, <em>θ</em>) 的值越小越好，（局部）最优解使 <em>f</em>(<em>E</em>, <em>θ</em>) 取得（局部）最小值。（对于 <em>k</em> 均值问题，<em>f</em>(<em>E</em>, <em>θ</em>) 就是 <em>f</em>(<em>S</em>, <em>C</em>)。）

<a id="b66"></a>

- 第三步，给定训练数据集 <em>E</em>，采用合适的优化过程，找到使 <em>f</em>(<em>E</em>, <em>θ</em><sup>\*</sup>) 至少在局部达到最小值的 <em>θ</em><sup>\*</sup>。（对于 <em>k</em> 均值问题，<em>θ</em><sup>\*</sup> 的这个值就是 Lloyd 算法返回的由 <em>k</em> 个中心点组成的序列 <em>C</em>。）

<a id="b67"></a>

- 返回 <em>θ</em><sup>\*</sup> 作为答案。

<a id="b68"></a>

在这一框架中，可以看到优化成为机器学习的一种强有力的工具。以这种方式运用优化方法很灵活。例如，可以在待最小化的函数中加入正则化项，以惩罚那些“过于复杂”且对训练数据“过拟合”的假设。（正则化是一个复杂的课题，这里不再深入讨论。）

<a id="b69"></a>

### 示例

<a id="b70"></a>

[图 33.1](clrs-33-1.md#b10) 用 <em>n</em> = 49 座城市演示了 Lloyd 过程，包括美国 48 个州的首府和哥伦比亚特区。每座城市用 <em>d</em> = 2 个维度表示，即纬度和经度。图 (a) 的初始聚类方案随意选取了阿肯色州、堪萨斯州、路易斯安那州和田纳西州的首府作为初始簇中心。随着过程不断迭代，函数 <em>f</em> 的值逐步减小，直到图 (l) 所示的第 11 次迭代，它的值与图 (k) 所示的第 10 次迭代相同。此时 Lloyd 过程终止，所得各簇如图 (l) 所示。

<a id="b71"></a>

如[图 33.2](clrs-33-1.md#b78) 所示，Lloyd 过程还可用于“矢量量化”。这里的目标是减少表示一张照片所需的不同颜色的数目，从而大幅压缩照片（尽管是有损压缩）。图 (a) 是一张宽 700 像素、高 500 像素的原始照片，每个像素用 24 位（三个字节）编码一个三元组，分别表示红、绿、蓝（RGB）三原色的强度。图 (b)–(e) 展示了用 Lloyd 过程压缩图片的结果。每个像素原有 2<sup>24</sup> 个可能取值，压缩后分别只剩 <em>k</em> = 4, <em>k</em> = 16, <em>k</em> = 64 或 <em>k</em> = 256 个可能取值，这 <em>k</em> 个值就是各个簇的中心。这样，每个像素分别只需 2、4、6 或 8 位即可表示，而原始照片每个像素需要 24 位。压缩后的图像附有一张称为“调色板”的辅助表，存放 <em>k</em> 个 24 位的簇中心。照片解压缩时，利用这张表将每个像素值映射到相应的 24 位簇中心。

<a id="b72"></a>

### 练习

<a id="b73"></a>

<strong>33.1-1</strong> 证明式 (33.2) 中的目标函数 <em>f</em>(<em>S</em>, <em>C</em>) 也可以写成

<a id="b74"></a>

$$
f(S,C)=\sum_{\ell=1}^k\frac1{2|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}\sum_{\mathbf y\in S^{(\ell)}:\mathbf x\ne\mathbf y}\Delta(\mathbf x,\mathbf y).
$$

<a id="b75"></a>

<strong>33.1-2</strong> 在平面上给出一个有 <em>n</em> = 4 个点和 <em>k</em> = 2 个簇的例子，使得 Lloyd 过程的一次迭代未能改善 <em>f</em>(<em>S</em>, <em>C</em>)，但所得的 <em>k</em> 聚类方案并非最优。

<a id="b76"></a>

<strong>33.1-3</strong> 当 Lloyd 过程的输入中包含许多重复点时，可以采用不同的初始化过程。描述一种随机选取若干个中心的方法，使选出的互不相同的中心尽可能多。（提示：见[练习 5.3-5](clrs-5-3.md#b38)。）

<a id="b77"></a>

<strong>33.1-4</strong> 说明当只有一个属性 (<em>d</em> = 1) 时，如何在多项式时间内找到最优的 <em>k</em> 聚类方案。

<a id="b78"></a>

![Figure 33.2 Using Lloyd’s procedure for vector quantization to compress a photo by usin…](../../assets/clrs/i18864.jpg)

**图中表格**

颜色量化结果

| 分图 | <em>k</em> | <em>f</em> | 迭代次数 |
| --- | --- | --- | --- |
| (b) | 4 | 1.29 × 10<sup>9</sup> | 31 |
| (c) | 16 | 3.31 × 10<sup>8</sup> | 36 |
| (d) | 64 | 5.50 × 10<sup>7</sup> | 59 |
| (e) | 256 | 1.52 × 10<sup>7</sup> | 104 |

<a id="b79"></a>

<strong>[图 33.2](clrs-33-1.md#b78)</strong> 利用 Lloyd 过程进行向量量化，通过减少颜色种数来压缩照片。(a) 原始照片有 350,000 个像素 (700 × 500)，每个像素是一个 24 位的 RGB（红、绿、蓝）三元组，每个分量占 8 位。这些像素（颜色）就是要聚类的“点”。由于有重复的点，实际上只有 79,083 种不同的颜色（少于 2<sup>24</sup> 种）。压缩后只用 <em>k</em> 种不同的颜色，表示每个像素所需的位数就从 24 位降至 ⌈lg <em>k</em>⌉ 位。用一张“调色板”将这些值映射回 24 位 RGB 值（簇中心）。(b)～(e) 同一张照片分别使用 <em>k</em> = 4, 16, 64 和 256 种颜色的效果。（照片由 pixabay.com 的 standuppaddle 提供。）
