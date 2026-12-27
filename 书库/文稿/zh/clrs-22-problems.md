# 思考题

原版第 829–835 页 · [English](../en/clrs-22-problems.md) · [目录](../目录.md)

<a id="b0"></a>

22-1 Yen 对 Bellman-Ford 算法的改进

[答案](clrs-sup-3-s-22-1.md#b0) · [手册](clrs-sup-2-s-22-1.md#b0)

<a id="b1"></a>

Bellman-Ford 算法没有规定每一趟中对边进行松弛的顺序。考虑如下确定顺序的方法。在第一趟开始之前，给输入图 <em>G</em> = (<em>V</em>, <em>E</em>) 的各顶点指定任意一个线性序 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub>。然后将边集 <em>E</em> 划分为 <em>E</em><sub><em>f</em></sub> ∪ <em>E</em><sub><em>b</em></sub>，其中 <em>E</em><sub><em>f</em></sub> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em> : <em>i</em> &lt; <em>j</em>} 且 <em>E</em><sub><em>b</em></sub> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em> : <em>i</em> &gt; <em>j</em>}。（假设 <em>G</em> 不含自环，因此每条边要么属于 <em>E</em><sub><em>f</em></sub>，要么属于 <em>E</em><sub><em>b</em></sub>。）定义 <em>G</em><sub><em>f</em></sub> = (<em>V</em>, <em>E</em><sub><em>f</em></sub>) 和 <em>G</em><sub><em>b</em></sub> = (<em>V</em>, <em>E</em><sub><em>b</em></sub>)。

<a id="b2"></a>

a. 证明 <em>G</em><sub><em>f</em></sub> 无环且有拓扑排序 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub>〉，<em>G</em><sub><em>b</em></sub> 也无环且有拓扑排序 〈<em>v</em><sub>|<em>V</em>|</sub>, <em>v</em><sub>|<em>V</em>|−1</sub>, … , <em>v</em><sub>1</sub>〉。

<a id="b3"></a>

假设 Bellman-Ford 算法的每一趟都按以下方式对边进行松弛。先按 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub> 的顺序访问各顶点，对 <em>E</em><sub><em>f</em></sub> 中从该顶点出发的边进行松弛。然后按 <em>v</em><sub>|<em>V</em>|</sub>, <em>v</em><sub>|<em>V</em>|−1</sub>, …, <em>v</em><sub>1</sub> 的顺序访问各顶点，对 <em>E</em><sub><em>b</em></sub> 中从该顶点出发的边进行松弛。

<a id="b4"></a>

b. 证明，采用这种方案时，如果 <em>G</em> 中不存在从源顶点 <em>s</em> 可达的负权环，那么只需遍历所有边 ⌈|<em>V</em>| / 2⌉ 遍，对所有顶点 <em>v</em> ∈ <em>V</em> 就都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

<a id="b5"></a>

c. 这种方案是否改进了 Bellman-Ford 算法的渐近运行时间？

<a id="b6"></a>

22-2 盒子嵌套

[答案](clrs-sup-3-s-22-2.md#b0) · [手册](clrs-sup-2-s-22-2.md#b0)

<a id="b7"></a>

若在集合 {1, 2, … , <em>d</em>} 上存在一个排列 π，使得 <em>x</em><sub>π(1)</sub> &lt; <em>y</em><sub>1</sub>, <em>x</em><sub>π(2)</sub> &lt; <em>y</em><sub>2</sub>，…，<em>x</em><sub>π(<em>d</em>)</sub> &lt; <em>y</em><sub><em>d</em></sub>，就称一个各维尺寸为 (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>d</em></sub>) 的 <em>d</em> 维盒子能嵌套在另一个各维尺寸为 (<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, … , <em>y</em><sub><em>d</em></sub>) 的盒子中。

<a id="b8"></a>

a. 说明嵌套关系具有传递性。

<a id="b9"></a>

b. 描述一种高效的方法，判断一个 <em>d</em> 维盒子能否嵌套在另一个盒子中。

<a id="b10"></a>

c. 给定 <em>n</em> 个 <em>d</em> 维盒子 {<em>B</em><sub>1</sub>, <em>B</em><sub>2</sub>, … , <em>B</em><sub><em>n</em></sub>}。给出一个高效算法，找出最长的盒子序列 〈B<sub>i<sub>1</sub></sub>, B<sub>i<sub>2</sub></sub>, …, B<sub>i<sub>k</sub></sub>〉，使得对 <em>j</em> = 1, 2，…，<em>k</em> − 1，B<sub>i<sub>j</sub></sub> 都能嵌套在 B<sub>i<sub>j+1</sub></sub> 内。用 <em>n</em> 和 <em>d</em> 表示算法的运行时间。

<a id="b11"></a>

22-3 套利

[答案](clrs-sup-3-s-22-3.md#b0) · [手册](clrs-sup-2-s-22-3.md#b0)

<a id="b12"></a>

套利是利用货币汇率之间的差异，将 1 单位的某种货币兑换为超过 1 单位的同种货币。例如，假设 1 美元能兑换 64 印度卢比，1 印度卢比能兑换 1.8 日元，1 日元能兑换 0.009 美元。那么，交易者可以从 1 美元开始，通过兑换货币得到 64 × 1.8 × 0.009 = 1.0368 美元，从而获利 3.68%。

<a id="b13"></a>

假设给定 <em>n</em> 种货币 <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>，…，<em>c</em><sub><em>n</em></sub> 以及一张 <em>n</em> × <em>n</em> 的汇率表 <em>R</em>，其中 1 单位的货币 <em>c</em><sub><em>i</em></sub> 能兑换 <em>R</em>\[<em>i</em>, <em>j</em>\] 单位的货币 <em>c</em><sub><em>j</em></sub>。

<a id="b14"></a>

a. 给出一个高效算法，判定是否存在一个货币序列 〈c<sub>i<sub>1</sub></sub>, c<sub>i<sub>2</sub></sub>, …, c<sub>i<sub>k</sub></sub>〉 满足

<a id="b15"></a>

<em>R</em>\[<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>\] · <em>R</em>\[<em>i</em><sub>2</sub>, <em>i</em><sub>3</sub>\] … <em>R</em>\[<em>i</em><sub><em>k</em>−1</sub>, <em>i</em><sub><em>k</em></sub>\] · <em>R</em>\[<em>i</em><sub><em>k</em></sub>, <em>i</em><sub>1</sub>\] &gt; 1.

<a id="b16"></a>

分析算法的运行时间。

<a id="b17"></a>

b. 给出一个高效算法，若存在这样的序列就将其打印出来。分析算法的运行时间。

<a id="b18"></a>

22-4 Gabow 的单源最短路径缩放算法

[答案](clrs-sup-3-s-22-4.md#b0) · [手册](clrs-sup-2-s-22-4.md#b0)

<a id="b19"></a>

缩放算法在求解问题时，起初只考虑各个相关输入值（如边权重）的最高位，这里假定这些值都是非负整数。然后，算法考察最高两位，以此改进初始解。此后，算法逐步考察越来越多的高位，每次都对解加以改进，直到考察过所有位并算出正确的解。

<a id="b20"></a>

本题研究一种通过缩放边权重来计算单源最短路径的算法。输入是一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其边权重 <em>w</em> 为非负整数。令 <em>W</em> = max {<em>w</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) = <em>E</em>} 为所有边的最大权重。在本题中，你将设计一个运行时间为 <em>O</em>(<em>E</em> lg <em>W</em>) 的算法。假设从源点可以到达所有顶点。

<a id="b21"></a>

缩放算法从最高有效位开始，逐位揭示边权重的二进制表示，直到最低有效位。具体来说，令 <em>k</em> = ⌈lg(<em>W</em> + 1)⌉ 为 <em>W</em> 的二进制表示的位数，对 <em>i</em> = 1, 2，…，<em>k</em>，令 <em>w</em><sub><em>i</em></sub>(<em>u</em>,<em>v</em>) = ⌊<em>w</em>(<em>u</em>,<em>v</em>)/2<sup><em>k</em>–<em>i</em></sup>⌋。也就是说，<em>w</em><sub><em>i</em></sub> (<em>u</em>, <em>v</em>) 是 <em>w</em>(<em>u</em>, <em>v</em>) 经“缩小”后得到的值，由 <em>w</em>(<em>u</em>, <em>v</em>) 的最高 <em>i</em> 位组成。（因此，对所有 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 都有 <em>w</em><sub><em>k</em></sub>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>)。）例如，若 <em>k</em> = 5 且 <em>w</em>(<em>u</em>, <em>v</em>) = 25，其二进制表示为 〈11001〉，则 <em>w</em><sub>3</sub>(<em>u</em>, <em>v</em>) = 〈110〉 = 6。同样取 <em>k</em> = 5，若 <em>w</em>(<em>u</em>, <em>v</em>) = 〈00100〉 = 4，则 <em>w</em><sub>4</sub>(<em>u</em>, <em>v</em>) = 〈0010〉 = 2。把 δ<sub><em>i</em></sub>(<em>u</em>, <em>v</em>) 定义为采用权重函数 <em>w</em><sub><em>i</em></sub> 时从顶点 <em>u</em> 到顶点 <em>v</em> 的最短路径权重，于是对所有 <em>u</em>, <em>v</em> ∈ <em>V</em> 都有 δ<sub><em>k</em></sub>(<em>u</em>, <em>v</em>) = δ(<em>u</em>, <em>v</em>)。给定源顶点 <em>s</em>，缩放算法先对所有 <em>v</em> ∈ <em>V</em> 计算最短路径权重 δ<sub>1</sub>(<em>s</em>, <em>v</em>)，再对所有 <em>v</em> ∈ <em>V</em> 计算 δ<sub>2</sub>(<em>s</em>, <em>v</em>)，依此类推，直到对所有 <em>v</em> ∈ <em>V</em> 算出 δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>)。始终假设 |<em>E</em>| ≥ |<em>V</em>| − 1。你将说明如何在 <em>O</em>(<em>E</em>) 时间内由 δ<sub><em>i</em>−1</sub> 计算 δ<sub><em>i</em></sub>，从而使整个算法所需的时间为 <em>O</em>(<em>kE</em>) = <em>O</em>(<em>E</em> lg <em>W</em>)。

<a id="b22"></a>

a. 假设对所有顶点 <em>v</em> ∈ <em>V</em> 都有 δ(<em>s</em>, <em>v</em>) ≤ |<em>E</em> |。说明如何在 <em>O</em>(<em>E</em>) 时间内对所有 <em>v</em> ∈ <em>V</em> 计算 δ(<em>s</em>, <em>v</em>)。

<a id="b23"></a>

b. 说明如何在 <em>O</em>(<em>E</em>) 时间内对所有 <em>v</em> ∈ <em>V</em> 计算 δ<sub>1</sub>(<em>s</em>, <em>v</em>)。

<a id="b24"></a>

现在集中讨论如何由 δ<sub><em>i</em>−1</sub> 计算 δ<sub>i</sub>。

<a id="b25"></a>

c. 证明，对于 <em>i</em> = 2, 3，…，<em>k</em>，要么 <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = 2<em>w</em><sub><em>i</em>−1</sub>(<em>u</em>, <em>v</em>)，要么 <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = 2<em>w</em><sub><em>i</em>−1</sub>(<em>u</em>, <em>v</em>) + 1。然后证明

<a id="b26"></a>

2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) ≤ δ<sub><em>i</em></sub>(<em>s</em>, <em>v</em>) ≤ 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) + |<em>V</em>| − 1

<a id="b27"></a>

对所有 <em>v</em> ∈ <em>V</em> 都成立。

<a id="b28"></a>

d. 对于 <em>i</em> = 2, 3，…，<em>k</em> 和所有 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，定义

<a id="b29"></a>

<em>ŵ</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) + 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>u</em>) − 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>).

<a id="b30"></a>

证明，对于 <em>i</em> = 2, 3，…，<em>k</em> 和所有 <em>u</em>, <em>v</em> ∈ <em>V</em>，边 (<em>u</em>, <em>v</em>) 经“重新赋权”后的权重 <em>ŵ</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) 是非负整数。

<a id="b31"></a>

e. 现在定义 δ̂<sub>i</sub>(s, v) 为使用权重函数 <em>ŵ</em><sub><em>i</em></sub> 时从 <em>s</em> 到 <em>v</em> 的最短路径权重。证明对 <em>i</em> = 2, 3，…，<em>k</em> 和所有 <em>v</em> ∈ <em>V</em>，都有

<a id="b32"></a>

$$
\delta_i(s,v)=\hat{\delta}_i(s,v)+2\delta_{i-1}(s,v)
$$

<a id="b33"></a>

且 δ̂<sub>i</sub>(s, v) ≤ |E|。

<a id="b34"></a>

f. 说明如何在 <em>O</em>(<em>E</em>) 时间内对所有 <em>v</em> ∈ <em>V</em> 由 δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) 计算 δ<sub><em>i</em></sub>(<em>s</em>, <em>v</em>)。由此得出，可以在 <em>O</em>(<em>E</em> lg <em>W</em>) 时间内对所有 <em>v</em> ∈ <em>V</em> 计算 δ(<em>s</em>, <em>v</em>)。

<a id="b35"></a>

22-5 Karp 的最小平均权重环算法

<a id="b36"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 为有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，并令 <em>n</em> = |<em>V</em> |。对于由 <em>E</em> 中的边构成的环 <em>c</em> = 〈<em>e</em><sub>1</sub>, <em>e</em><sub>2</sub>, … , <em>e</em><sub><em>k</em></sub>〉，定义其平均权重为

<a id="b37"></a>

$$
\mu(c)=\frac1k\sum_{i=1}^k w(e_i).
$$

<a id="b38"></a>

令 μ<sup>\*</sup> = min {μ(<em>c</em>) : <em>c</em> 是 <em>G</em> 中的有向环}。称满足 μ(<em>c</em>) = μ<sup>\*</sup> 的环 <em>c</em> 为最小平均权重环。本题探讨一种计算 μ<sup>\*</sup> 的高效算法。

<a id="b39"></a>

不失一般性，假设从源顶点 <em>s</em> ∈ <em>V</em> 可以到达每个顶点 <em>v</em> ∈ <em>V</em>。用 δ(<em>s</em>, <em>v</em>) 表示从 <em>s</em> 到 <em>v</em> 的一条最短路径的权重，用 δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) 表示从 <em>s</em> 到 <em>v</em> 且恰有 k 条边的路径中最短者的权重。若从 <em>s</em> 到 <em>v</em> 不存在恰有 <em>k</em> 条边的路径，则 δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) = ∞。

<a id="b40"></a>

a. 证明，若 μ<sup>\*</sup> = 0，则 <em>G</em> 中不存在负权环，且对所有顶点 <em>v</em> ∈ <em>V</em> 都有 δ(<em>s</em>, <em>v</em>) = min {δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) : 0 ≤ <em>k</em> ≤ <em>n</em> − 1}。

<a id="b41"></a>

b. 证明，若 μ<sup>\*</sup> = 0，则

<a id="b42"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\}\ge0
$$

<a id="b43"></a>

对所有顶点 <em>v</em> ∈ <em>V</em> 都成立。（提示：利用第 (a) 问的两条性质。）

<a id="b44"></a>

c. 设 <em>c</em> 是权重为 0 的环，<em>u</em> 和 <em>v</em> 是 <em>c</em> 上任意两个顶点。假设 μ<sup>\*</sup> = 0，且沿该环从 <em>u</em> 到 <em>v</em> 的简单路径的权重为 <em>x</em>。证明 δ(<em>s</em>, <em>v</em>) = δ(<em>s</em>, <em>u</em>) + <em>x</em>。（提示：沿该环从 <em>v</em> 到 <em>u</em> 的简单路径的权重为 −<em>x</em>。）

<a id="b45"></a>

d. 证明，若 μ<sup>\*</sup> = 0，则每个最小平均权重环上都存在一个顶点 <em>v</em>，使得

<a id="b46"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\}=0.
$$

<a id="b47"></a>

（提示：给定一条到达最小平均权重环上任意顶点的最短路径，说明如何沿环延伸这条路径，使其成为到达环上下一个顶点的最短路径。）

<a id="b48"></a>

e. 证明，若 μ<sup>\*</sup> = 0，则下式的最小值

<a id="b49"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\},
$$

<a id="b50"></a>

在遍取所有顶点 <em>v</em> ∈ <em>V</em> 时等于 0。

<a id="b51"></a>

f. 证明，若给 <em>G</em> 中每条边的权重都加上常数 <em>t</em>，则 μ<sup>\*</sup> 增加 <em>t</em>。利用这一事实证明，μ<sup>\*</sup> 等于下式的最小值

<a id="b52"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\},
$$

<a id="b53"></a>

其中取值范围为所有顶点 <em>v</em> ∈ <em>V</em>。

<a id="b54"></a>

g. 给出一个在 <em>O</em>(<em>VE</em>) 时间内计算 μ<sup>\*</sup> 的算法。

<a id="b55"></a>

22-6 双调最短路径

[答案](clrs-sup-3-s-22-6.md#b0) · [手册](clrs-sup-2-s-22-6.md#b0)

<a id="b56"></a>

若一个序列先单调递增再单调递减，或者经过循环移位后先单调递增再单调递减，就称该序列是双调的。例如，序列 〈1, 4, 6, 8, 3, −2〉, 〈9, 2, −4, −10, −5〉 和 〈1, 2, 3, 4〉 都是双调的，但 〈1, 3, 12, 4, 2, 10〉 不是双调的。（关于双调欧几里得旅行商问题，见第 407 页的[思考题 14-3](clrs-14-problems.md#b5)。）

<a id="b57"></a>

假设给定一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其权重函数为 <em>w</em> : <em>E</em> → ℝ，所有边的权重互不相同。你希望求出从源顶点 <em>s</em> 出发的单源最短路径。此外，你还知道一条信息：对每个顶点 <em>v</em> ∈ <em>V</em>，沿从 <em>s</em> 到 <em>v</em> 的任一最短路径依次取各条边的权重，所得序列都是双调序列。

<a id="b58"></a>

给出你能想到的求解这一问题的最高效算法，并分析其运行时间。
