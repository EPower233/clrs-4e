# 22 单源最短路径

原版第 785–794 页 · [English](../en/clrs-22.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-22-1.md#b0) · [手册](clrs-sup-2-l-22-1.md#b0)

参校 · 中文第 3 版 · 第24章 单源最短路径 · 第 388 页

<a id="b0"></a>

假设你要沿尽可能短的路线从纽约州的奥申赛德驾车前往加利福尼亚州的奥申赛德。你的 GPS 导航仪中存有全美公路网的信息，包括每对相邻交叉路口之间的道路距离。GPS 导航仪如何确定这条最短路线呢？一种可行的方法是枚举从纽约州奥申赛德到加利福尼亚州奥申赛德的所有路线，分别把每条路线上的各段距离相加，再选出最短的路线。然而，即使排除包含环的路线，GPS 导航仪仍需检查极其庞大的候选路线集合，其中绝大多数路线根本不值得考虑。例如，途经佛罗里达州迈阿密的路线就不是一个好选择，因为走迈阿密要绕行几百英里。

<a id="b1"></a>

本章和[第 23 章](clrs-23.md)将说明如何高效地解决这类问题。最短路径问题的输入是一个带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，以及一个将边映射到实数权重的权重函数 <em>w</em> : <em>E</em> → ℝ。路径 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 的权重 <em>w</em>(<em>p</em>) 是构成这条路径的所有边的权重之和：

<a id="b2"></a>

$$
w(p)=\sum_{i=1}^k w(v_{i-1},v_i)\,.
$$

<a id="b3"></a>

我们将从 <em>u</em> 到 <em>v</em> 的最短路径权重 δ(<em>u</em>, <em>v</em>) 定义为

<a id="b4"></a>

$$
\delta(u,v)=\begin{cases}\min\{w(p):u\overset{p}{\leadsto}v\}&\text{若有从 }u\text{ 到 }v\text{ 的路径}\,,\\\infty&\text{其他情况}\,.\end{cases}
$$

<a id="b5"></a>

于是，从顶点 <em>u</em> 到顶点 <em>v</em> 的一条最短路径就定义为权重满足 <em>w</em>(<em>p</em>) = δ(<em>u</em>, <em>v</em>) 的任意一条路径 <em>p</em>。

<a id="b6"></a>

在从纽约州奥申赛德前往加利福尼亚州奥申赛德的例子中，GPS 导航仪用图来表示公路网。顶点表示交叉路口，边表示路口之间的路段，边的权重表示道路距离。目标是找到从纽约州奥申赛德的某个指定路口（例如布劳尔大道与斯基尔曼大道交叉口）到加利福尼亚州奥申赛德的某个指定路口（例如托皮卡街与南霍恩街交叉口）的一条最短路径。

<a id="b7"></a>

边的权重也可以表示距离以外的度量，如时间、费用、罚金、损失，或任何其他可以沿路径线性累加且希望使之最小的量。

<a id="b8"></a>

[第 20.2 节](clrs-20-2.md)的广度优先搜索算法是一种适用于无权图的最短路径算法，无权图即每条边的权重均为 1 的图。由于广度优先搜索中的许多概念也会出现在带权图最短路径的研究中，继续阅读之前不妨复习一下[第 20.2 节](clrs-20-2.md)。

<a id="b9"></a>

### 问题变体

<a id="b10"></a>

本章着重讨论单源最短路径问题，即给定图 <em>G</em> = (<em>V</em>, <em>E</em>)，求从指定源顶点 <em>s</em> ∈ <em>V</em> 到每个顶点 <em>v</em> ∈ <em>V</em> 的一条最短路径。求解单源问题的算法还能解决许多其他问题，包括以下几种变形。

<a id="b11"></a>

单目的地最短路径问题　求从每个顶点 <em>v</em> 到指定目的顶点 <em>t</em> 的一条最短路径。将图中每条边的方向反转，就可以将这个问题归约为单源问题。

<a id="b12"></a>

单对顶点最短路径问题。给定顶点 <em>u</em> 和 <em>v</em>，找出从 <em>u</em> 到 <em>v</em> 的一条最短路径。求解以顶点 <em>u</em> 为源点的单源最短路径问题，也就解决了这个问题。此外，求解这个问题的所有已知算法的最坏情况渐近运行时间都与最好的单源算法相同。

<a id="b13"></a>

所有顶点对之间的最短路径问题。对于每一对顶点 <em>u</em> 和 <em>v</em>，找出从 <em>u</em> 到 <em>v</em> 的一条最短路径。虽然从每个顶点出发各运行一次单源算法就能解决这个问题，但通常还有更快的办法。此外，这个问题的结构本身也很有意思。[第 23 章](clrs-23.md)将详细讨论所有顶点对之间的最短路径问题。

<a id="b14"></a>

### 最短路径的最优子结构

<a id="b15"></a>

最短路径算法通常依赖于这样一个性质，即两个顶点之间的一条最短路径内部还包含其他最短路径。（[第 24 章](clrs-24.md)的 Edmonds-Karp 最大流算法也依赖于这个性质。）回忆一下，最优子结构是判断一个问题是否可能适用动态规划（[第 14 章](clrs-14.md)）和贪心法（[第 15 章](clrs-15.md)）的关键标志之一。[第 22.3 节](clrs-22-3.md)将要介绍的 Dijkstra 算法是一个贪心算法，而求每一对顶点之间的最短路径的 Floyd-Warshall 算法（见[第 23.2 节](clrs-23-2.md)）则是一个动态规划算法。下面的引理更精确地表述了最短路径的最优子结构性质。

<a id="b16"></a>

> 引理 22.1（最短路径的子路径也是最短路径）

<a id="b17"></a>

给定带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其权重函数为 <em>w</em> : <em>E</em> → ℝ。设 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 是从顶点 <em>v</em><sub>0</sub> 到顶点 <em>v</em><sub><em>k</em></sub> 的一条最短路径。对于满足 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>k</em> 的任意 <em>i</em> 和 <em>j</em>，令 <em>p</em><sub><em>ij</em></sub> = 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 为 <em>p</em> 上从顶点 <em>v</em><sub><em>i</em></sub> 到顶点 <em>v</em><sub><em>j</em></sub> 的子路径。那么，<em>p</em><sub><em>ij</em></sub> 是从 <em>v</em><sub><em>i</em></sub> 到 <em>v</em><sub><em>j</em></sub> 的一条最短路径。

<a id="b18"></a>

证明 将路径 <em>p</em> 分解为 $v_0\overset{p_{0i}}{\leadsto}v_i\overset{p_{ij}}{\leadsto}v_j\overset{p_{jk}}{\leadsto}v_k$，因而 <em>w</em>(<em>p</em>) = <em>w</em>(<em>p</em><sub>0<em>i</em></sub>) + <em>w</em>(<em>p</em><sub><em>ij</em></sub>) + <em>w</em>(<em>p</em><sub><em>jk</em></sub>)。现在，假设存在一条从 <em>v</em><sub><em>i</em></sub> 到 <em>v</em><sub><em>j</em></sub> 的路径 p′<sub>ij</sub>，其权重满足 w(p′<sub>ij</sub>) &lt; w(p<sub>ij</sub>)。那么，$v_0\overset{p_{0i}}{\leadsto}v_i\overset{p'_{ij}}{\leadsto}v_j\overset{p_{jk}}{\leadsto}v_k$ 就是一条从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的路径，其权重 w(p<sub>0i</sub>) + w(p′<sub>ij</sub>) + w(p<sub>jk</sub>) 小于 <em>w</em>(<em>p</em>)，这与 <em>p</em> 是从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的一条最短路径的假设矛盾。▪

<a id="b19"></a>

### 负权边

<a id="b20"></a>

单源最短路径问题的某些实例中可能含有负权边。如果图 <em>G</em> = (<em>V</em>, <em>E</em>) 中没有从源点 <em>s</em> 可达的负权环，那么对所有 <em>v</em> ∈ <em>V</em>，即使最短路径权重 δ(<em>s</em>, <em>v</em>) 为负值，它仍有明确定义。然而，如果图中存在从 <em>s</em> 可达的负权环，最短路径权重就不再有良好定义。从 <em>s</em> 到该环上某个顶点的任何路径都不可能是最短路径，因为总可以先沿着所谓的“最短”路径走，再绕负权环一周，得到一条权重更小的路径。如果从 <em>s</em> 到 <em>v</em> 的某条路径上存在负权环，就定义 δ(<em>s</em>, <em>v</em>) = −∞。

<a id="b21"></a>

[图 22.1](clrs-22.md#b22) 展示了负权重和负权环对最短路径权重的影响。由于从 <em>s</em> 到 <em>a</em> 只有一条路径（即路径 〈<em>s</em>, <em>a</em>〉），因此 δ(<em>s</em>, <em>a</em>) = <em>w</em>(<em>s</em>, <em>a</em>) = 3。同理，从 <em>s</em> 到 <em>b</em> 也只有一条路径，所以 δ(<em>s</em>, <em>b</em>) = <em>w</em>(<em>s</em>, <em>a</em>) + <em>w</em>(<em>a</em>, <em>b</em>) = 3 + (−4) = −1。从 <em>s</em> 出发有无穷多条路径到达 <em>c</em>: 〈<em>s</em>, <em>c</em>〉, 〈<em>s</em>, <em>c</em>, <em>d</em>, <em>c</em>〉, 〈<em>s</em>, <em>c</em>, <em>d</em>, <em>c</em>, <em>d</em>, <em>c</em>〉，等等。由于环 〈<em>c</em>, <em>d</em>, <em>c</em>〉 的权重为 6 + (−3) = 3 &gt; 0，从 <em>s</em> 到 <em>c</em> 的最短路径为 〈<em>s</em>, <em>c</em>〉，权重为 δ(<em>s</em>, <em>c</em>) = <em>w</em>(<em>s</em>, <em>c</em>) = 5，而从 <em>s</em> 到 <em>d</em> 的最短路径为 〈<em>s</em>, <em>c</em>, <em>d</em>〉，权重为 δ(<em>s</em>, <em>d</em>) = <em>w</em>(<em>s</em>, <em>c</em>) + <em>w</em>(<em>c</em>, <em>d</em>) = 11。类似地，从 <em>s</em> 出发有无穷多条路径到达 <em>e</em>: 〈<em>s</em>, <em>e</em>〉, 〈<em>s</em>, <em>e</em>, <em>f</em>, <em>e</em>〉, 〈<em>s</em>, <em>e</em>, <em>f</em>, <em>e</em>, <em>f</em>, <em>e</em>〉，等等。然而，由于环 〈<em>e</em>, <em>f</em>, <em>e</em>〉 的权重为 3 + (−6) = −3 &lt; 0，从 <em>s</em> 到 <em>e</em> 不存在最短路径。沿负权环 〈<em>e</em>, <em>f</em>, <em>e</em>〉 绕任意多周，就能找到从 <em>s</em> 到 <em>e</em> 的权重为负且绝对值任意大的路径，因此 δ(<em>s</em>, <em>e</em>) = −∞。类似地，δ(<em>s</em>, <em>f</em>) = −∞。由于从 <em>f</em> 可达 <em>g</em>，因此也能找到从 <em>s</em> 到 <em>g</em> 的权重为负且绝对值任意大的路径，故 δ(<em>s</em>, <em>g</em>) = −∞。顶点 <em>h</em>, <em>i</em> 和 <em>j</em> 也构成一个负权环。不过，从 <em>s</em> 不可达这些顶点，因此 δ(<em>s</em>, <em>h</em>) = δ(<em>s</em>, <em>i</em>) = δ(<em>s</em>, <em>j</em>) = ∞。

<a id="b22"></a>

![Figure 22.1 Negative edge weights in a directed graph. The shortest-path weight from so…](../../assets/credA/i12277.svg)

<a id="b23"></a>

<strong>[图 22.1](clrs-22.md#b22)</strong> 有向图中的负边权。每个顶点中标出了从源点 <em>s</em> 到该顶点的最短路径权重。由于顶点 <em>e</em> 和 <em>f</em> 构成了一个从 <em>s</em> 可达的负权环，它们的最短路径权重都为 −∞。由于从一个最短路径权重为 −∞ 的顶点可达顶点 <em>g</em>，因此它的最短路径权重也为 −∞。对于 <em>h</em>, <em>i</em> 和 <em>j</em> 这样的顶点，从 <em>s</em> 不可达它们，因此尽管它们位于一个负权环上，其最短路径权重仍为 ∞。

<a id="b24"></a>

有些最短路径算法，如 Dijkstra 算法，假设输入图中所有边的权重都非负，道路网就是这种情形。另一些算法，如 Bellman-Ford 算法，允许输入图中存在负权边，只要没有从源点可达的负权环，就能给出正确答案。通常，如果存在这样的负权环，算法能够检测并报告它的存在。

<a id="b25"></a>

### 环

<a id="b26"></a>

最短路径可以包含环吗？正如刚才看到的，它不能包含负权环。它也不能包含正权环，因为从路径上去掉正权环，就能得到一条源点和终点相同、权重更小的路径。也就是说，如果 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 是一条路径，<em>c</em> = 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 是这条路径上的一个正权环（因此 <em>v</em><sub><em>i</em></sub> = <em>v</em><sub><em>j</em></sub> 且 <em>w</em>(<em>c</em>) &gt; 0），那么路径 <em>p</em>′ = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em>+1</sub>, <em>v</em><sub><em>j</em>+2</sub>, … , <em>v</em><sub><em>k</em></sub>〉 的权重为 <em>w</em>(<em>p</em>′) = <em>w</em>(<em>p</em>) − <em>w</em>(<em>c</em>) &lt; <em>w</em>(<em>p</em>)，所以 <em>p</em> 不可能是从 <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的一条最短路径。

<a id="b27"></a>

这样一来，只剩下零权环了。从任意路径中去掉一个零权环，都能得到另一条权重相同的路径。因此，如果从源顶点 <em>s</em> 到目标顶点 <em>v</em> 的某条最短路径含有零权环，那么从 <em>s</em> 到 <em>v</em> 就有另一条不含该环的最短路径。只要最短路径上还存在零权环，就可以反复将其去掉，直到得到一条无环的最短路径。因此，不失一般性，假定最短路径都不含环，即都是简单路径。由于图 <em>G</em> = (<em>V</em>, <em>E</em>) 中任意一条无环路径至多包含 |<em>V</em>| 个不同的顶点，因此也至多包含 |<em>V</em>| − 1 条边。于是，假设任意一条最短路径至多包含 |<em>V</em>| − 1 条边。

<a id="b28"></a>

### 最短路径的表示

<a id="b29"></a>

通常，仅仅计算最短路径权重是不够的。大多数最短路径应用还需要知道最短路径上有哪些顶点。例如，如果 GPS 只告诉你到目的地的距离，却不告诉你怎么走，那它就没多大用处。我们用类似于[第 20.2 节](clrs-20-2.md)中表示广度优先树的方式来表示最短路径。给定图 <em>G</em> = (<em>V</em>, <em>E</em>)，为每个顶点 <em>v</em> ∈ <em>V</em> 维护一个前驱 <em>v</em>.π，它要么是另一个顶点，要么是 NIL。本章的最短路径算法设置各顶点的 π 属性，使得从顶点 <em>v</em> 开始沿前驱链回溯时，恰好逆向走过从 <em>s</em> 到 <em>v</em> 的一条最短路径。因此，给定满足 <em>v</em>.π ≠ NIL 的顶点 <em>v</em>，[第 20.2 节](clrs-20-2.md)的过程 PRINT-PATH(<em>G</em>, <em>s</em>, <em>v</em>) 就能打印出从 <em>s</em> 到 <em>v</em> 的一条最短路径。

<a id="b30"></a>

不过，在最短路径算法的执行过程中，π 值未必指示最短路径。对于单源最短路径，由 π 值诱导出的前驱子图 <em>G</em><sub>π</sub> = (<em>V</em><sub>π</sub>, <em>E</em><sub>π</sub>) 的定义与第 561 页式 (20.2) 和式 (20.3) 中对广度优先搜索所给出的定义相同，即

<a id="b31"></a>

$$
V_{\pi } = \{ v \in  V : v.\pi  \ne  \mathrm{NIL}\}  ∪ \{ s\} ,\allowbreak
$$

<a id="b32"></a>

$$
E_{\pi } = \{ (v.\pi ,\allowbreak  v) \in  E : v \in  V_{\pi } - \{ s\} \} .
$$

<a id="b33"></a>

我们将证明，本章算法产生的 π 值具有如下性质。算法终止时，<em>G</em><sub>π</sub> 是一棵“最短路径树”。粗略地说，这是一棵有根树，对于从 s 可达的每个顶点，树中都包含从源点 <em>s</em> 到该顶点的一条最短路径。最短路径树与[第 20.2 节](clrs-20-2.md)中的广度优先树类似，只是其中从源点出发的最短路径按边的权重来定义，而非按边的条数来定义。准确地说，设 <em>G</em> = (<em>V</em>, <em>E</em>) 是权重函数为 <em>w</em> : <em>E</em> → ℝ 的带权有向图，假设 <em>G</em> 中没有从源顶点 <em>s</em> ∈ <em>V</em> 可达的负权环，从而最短路径有明确定义。以 <em>s</em> 为根的最短路径树是一个有向子图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，其中 <em>V</em>′ ⊆ <em>V</em> 且 <em>E</em>′ ⊆ <em>E</em>，并满足

<a id="b34"></a>

1\. <em>V</em>′ 是 <em>G</em> 中从 <em>s</em> 可达的顶点集合。

<a id="b35"></a>

2\. <em>G</em>′ 构成一棵以 <em>s</em> 为根的有根树。

<a id="b36"></a>

3\. 对所有 <em>v</em> ∈ <em>V</em>′，<em>G</em>′ 中从 <em>s</em> 到 <em>v</em> 的唯一简单路径都是 <em>G</em> 中从 <em>s</em> 到 <em>v</em> 的一条最短路径。

<a id="b37"></a>

![Figure 22.2 (a) A weighted, directed graph with shortest-path weights from source s. (b…](../../assets/credC2/fig-22-2.svg)

<a id="b38"></a>

[图 22.2](clrs-22.md#b37) (a) 一个带权有向图，标出了从源点 <em>s</em> 出发的最短路径权重。(b) 蓝色边构成一棵以源点 <em>s</em> 为根的最短路径树。(c) 另一棵具有相同根的最短路径树。

<a id="b39"></a>

最短路径未必唯一，最短路径树也未必唯一。例如，[图 22.2](clrs-22.md#b37) 给出了一个带权有向图以及两棵具有相同根的最短路径树。

<a id="b40"></a>

### 松弛

<a id="b41"></a>

本章的算法都使用松弛技术。对于每个顶点 <em>v</em> ∈ <em>V</em>，单源最短路径算法维护一个属性 <em>v</em>.<em>d</em>，它是从源点 <em>s</em> 到 <em>v</em> 的最短路径权重的上界。我们称 <em>v</em>.<em>d</em> 为最短路径估计值。要初始化最短路径估计值和前驱，需调用运行时间为 Θ(<em>V</em>) 的过程 INITIALIZE-SINGLE-SOURCE。初始化后，<em>v</em>.π = NIL 适用于所有 <em>v</em> ∈ <em>V</em>, <em>s</em>.<em>d</em> = 0，且对 <em>v</em> ∈ <em>V</em> − {<em>s</em>} 有 <em>v</em>.<em>d</em> = ∞。

<a id="b42"></a>

```
INITIALIZE-SINGLE-SOURCE(G, s)
1  for each vertex v ∈ G.V
2      v.d = ∞
3      v.π = NIL
4  s.d = 0
```

<a id="b43"></a>

对边 (<em>u</em>, <em>v</em>) 进行松弛，就是检查经过顶点 <em>u</em> 是否能改进迄今找到的到达顶点 <em>v</em> 的最短路径，如果能，就更新 <em>v</em>.<em>d</em> 和 <em>v</em>.π。一次松弛操作可能会减小最短路径估计值 <em>v</em>.<em>d</em>，并更新 <em>v</em> 的前驱属性 <em>v</em>.π。[RELAX](clrs-22.md#b46) 过程在 <em>O</em>(1) 时间内对边 (<em>u</em>, <em>v</em>) 执行一次松弛操作。[图 22.3](clrs-22.md#b44) 给出了对边进行松弛的两个例子，一个例子中最短路径估计值减小，另一个例子中估计值没有变化。

<a id="b44"></a>

![Figure 22.3 Relaxing an edge (u, v) with weight w(u, v) = 2. The shortest-path estimate…](../../assets/credC2/fig-22-3.svg)

<a id="b45"></a>

<strong>[图 22.3](clrs-22.md#b44)</strong> 对权重为 <em>w</em>(<em>u</em>, <em>v</em>) = 2 的边 (<em>u</em>, <em>v</em>) 进行松弛。每个顶点内标有该顶点的最短路径估计值。(a) 由于松弛前 <em>v</em>.<em>d</em> &gt; <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，因此 <em>v</em>.<em>d</em> 的值减小。(b) 由于对边进行松弛之前已有 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，因此松弛操作使 <em>v</em>.<em>d</em> 保持不变。

<a id="b46"></a>

```
RELAX(u, v, w)
1  if v.d > u.d + w(u, v)
2      v.d = u.d + w(u, v)
3      v.π = u
```

<a id="b47"></a>

本章的每个算法都先调用 INITIALIZE-SINGLE-SOURCE，然后反复对边进行松弛。[<sup>1</sup>](clrs-22-notes.md#b5) 此外，松弛是改变最短路径估计值和前驱的唯一途径。本章各算法的差别在于对每条边进行松弛的次数和对各条边进行松弛的顺序。Dijkstra 算法和有向无环图的最短路径算法都对每条边恰好松弛一次。Bellman-Ford 算法则对每条边松弛 |<em>V</em>| − 1 次。

<a id="b48"></a>

### 最短路径与松弛操作的性质

<a id="b49"></a>

为了证明本章各算法的正确性，我们将利用最短路径和松弛操作的若干性质。这里先列出这些性质，[第 22.5 节](clrs-22-5.md)再给出形式化证明。为便于查阅，这里列出的每条性质都附有[第 22.5 节](clrs-22-5.md)中相应的引理编号或推论编号。最后五条性质涉及最短路径估计值或前驱子图，隐含地假设图已经通过调用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 完成初始化，且最短路径估计值和前驱子图只能通过一系列松弛操作来改变。

<a id="b50"></a>

三角不等式（[引理 22.10](clrs-22-5.md#b3)）　对任意边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，都有 δ(<em>s</em>, <em>v</em>) ≤ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>)。

<a id="b51"></a>

上界性质（[引理 22.11](clrs-22-5.md#b10)）　对所有顶点 <em>v</em> ∈ <em>V</em>，始终有 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，且一旦 <em>v</em>.<em>d</em> 达到 δ(<em>s</em>, <em>v</em>)，就不再改变。

<a id="b52"></a>

无路径性质（[推论 22.12](clrs-22-5.md#b18)）　若不存在从 <em>s</em> 到 <em>v</em> 的路径，则始终有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>) = ∞。

<a id="b53"></a>

收敛性质（[引理 22.14](clrs-22-5.md#b24)）　对某些 <em>u</em>, <em>v</em> ∈ <em>V</em>，若 <em>s</em> ⇝ <em>u</em> → <em>v</em> 是 <em>G</em> 中的一条最短路径，并且在对边 (<em>u</em>, <em>v</em>) 进行松弛之前的某个时刻有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)，则松弛之后始终有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

<a id="b54"></a>

路径松弛性质（[引理 22.15](clrs-22-5.md#b29)）　若 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 是从 <em>s</em> = <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的一条最短路径，且按 (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>) 的顺序对 <em>p</em> 的各条边进行松弛，则 <em>v</em><sub><em>k</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>)。无论还执行了哪些其他松弛操作，即使它们与 <em>p</em> 上各边的松弛操作交错进行，这条性质也成立。

<a id="b55"></a>

前驱子图性质（[引理 22.17](clrs-22-5.md#b56)）　一旦对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，前驱子图就是一棵以 <em>s</em> 为根的最短路径树。

<a id="b56"></a>

### 本章提纲

<a id="b57"></a>

[第 22.1 节](clrs-22-1.md)介绍 Bellman-Ford 算法，它能解决边权重可以为负的一般情形下的单源最短路径问题。Bellman-Ford 算法极为简单，还有一个优点，就是能检测是否存在从源点可达的负权环。[第 22.2 节](clrs-22-2.md)给出一个线性时间算法，用于计算有向无环图中的单源最短路径。[第 22.3 节](clrs-22-3.md)介绍 Dijkstra 算法，其运行时间比 Bellman-Ford 算法短，但要求边权重非负。[第 22.4 节](clrs-22-4.md)说明如何利用 Bellman-Ford 算法求解线性规划的一个特例。最后，[第 22.5 节](clrs-22-5.md)证明上述最短路径与松弛操作的各条性质。

<a id="b58"></a>

本章要对无穷大做算术运算，因此需要对算术表达式中出现 ∞ 或 −∞ 的情形做一些约定。我们假设，对任意实数 <em>a</em> ≠ −∞，都有 <em>a</em> + ∞ = ∞ + <em>a</em> = ∞。此外，为使证明在存在负权环时仍然成立，还假设对任意实数 <em>a</em> ≠ ∞ 都有 <em>a</em> + (−∞) = (−∞) + <em>a</em> = −∞。

<a id="b59"></a>

本章的所有算法都假设有向图 <em>G</em> 采用邻接表表示。此外，每条边的权重都随边一起存储，这样，各算法在遍历邻接表时，只需 <em>O</em>(1) 时间就能找到一条边的权重。
