# 本章注记

原版第 866–868 页 · [English](../en/clrs-23-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Lawler [\[276\]](clrs-bibliography-251.md#b25) 对所有顶点对之间的最短路径问题作了很好的讨论。他认为矩阵乘法算法早已在同行间流传。Floyd-Warshall 算法由 Floyd [\[144\]](clrs-bibliography-101.md#b43) 提出，其依据是 Warshall [\[450\]](clrs-bibliography-401.md#b49) 关于如何计算布尔矩阵传递闭包的一个定理。Johnson 算法取自文献 [\[238\]](clrs-bibliography-201.md#b37)。

<a id="b1"></a>

多位研究者提出了利用矩阵乘法计算最短路径的改进算法。Fredman [\[153\]](clrs-bibliography-151.md#b2) 说明了如何通过对边权重之和进行 <em>O</em>(<em>V</em><sup>5/2</sup>) 次比较来求解所有顶点对之间的最短路径问题，并得到一个运行时间为 $O\!\left(V^3\left(\frac{\lg\lg V}{\lg V}\right)^{1/3}\right)$ 的算法，略优于 Floyd-Warshall 算法的运行时间。这个界已得到多次改进，目前最快的算法由 Williams [\[457\]](clrs-bibliography-451.md#b6) 提出，运行时间为 O(V<sup>3</sup>/2<sup>Ω(lg<sup>1/2</sup> V)</sup>)。

> 校注　第四版英文底本把指数 1/3 排在一个斜杠右上方，括号缺失。参照第三版中译本第 25 章注记（第 413 页），这里将指数作用于整个对数之比。

<a id="b2"></a>

另一条研究路线是将快速矩阵乘法算法（见[第 4 章](clrs-4.md)的章注）应用于所有顶点对之间的最短路径问题。设 <em>O</em>(<em>n</em><sup>ω</sup>) 表示两个 <em>n</em> × <em>n</em> 矩阵相乘的最快算法的运行时间。Galil 和 Margalit \[170, 171\] 以及 Seidel [\[403\]](clrs-bibliography-401.md#b2) 设计了一些算法，能在 (<em>V</em><sup>ω</sup><em>p</em>(<em>V</em>)) 时间内求解无向无权图中所有顶点对之间的最短路径问题，其中 <em>p</em>(<em>n</em>) 表示一个以 <em>n</em> 的多对数函数为上界的特定函数。在稠密图上，这些算法比执行 |<em>V</em> | 次广度优先搜索所需的 <em>O</em>(<em>VE</em>) 时间更快。多位研究者推广了这些结果，给出了求解边权重为范围 {1, 2, … , <em>W</em>} 内整数的无向图中所有顶点对之间的最短路径问题的算法。其中渐近最快的算法由 Shoshan 和 Zwick [\[410\]](clrs-bibliography-401.md#b9) 提出，运行时间为 <em>O</em>(<em>W V</em><sup>ω</sup><em>p</em>(<em>V W</em>))。对于有向图，迄今最好的算法由 Zwick [\[467\]](clrs-bibliography-451.md#b16) 给出，运行时间为 $\widetilde{O}\bigl(W^{1/(4-\omega)}\allowbreak V^{2+1/(4-\omega)}\bigr)$。

<a id="b3"></a>

Karger、Koller 和 Phillips [\[244\]](clrs-bibliography-201.md#b43) 以及独立开展研究的 McGeoch [\[320\]](clrs-bibliography-301.md#b19) 给出了一个依赖于 <em>E</em><sup>\*</sup> 的时间界，后者是 <em>E</em> 中出现在某条最短路径上的所有边构成的集合。给定边权重非负的图，他们的算法在 <em>O</em>(<em>VE</em><sup>\*</sup> + <em>V</em><sup>2</sup> lg <em>V</em>) 时间内运行，且当 |<em>E</em><sup>\*</sup>| = <em>o</em>(<em>E</em>) 时，优于将 Dijkstra 算法运行 |<em>V</em> | 次的做法。Pettie [\[355\]](clrs-bibliography-351.md#b4) 使用基于分量层次结构的方法，将运行时间降至 <em>O</em>(<em>VE</em> + <em>V</em><sup>2</sup> lg lg <em>V</em>)，Hagerup [\[205\]](clrs-bibliography-201.md#b4) 也达到了同样的运行时间。

<a id="b4"></a>

Baswana、Hariharan 和 Sen [\[37\]](clrs-bibliography.md#b36) 研究了用来维护所有顶点对之间的最短路径和传递闭包信息的减量算法，这类算法允许交错执行一系列删边操作和查询。当路径存在时，对于任意 <em>c</em> &gt; 0，他们的随机化传递闭包算法都有 1/<em>n</em><sup><em>c</em></sup> 的概率未能报告这条路径。

<a id="b5"></a>

查询时间以高概率为 <em>O</em>(1)。对于传递闭包，每次更新的摊还时间为 <em>O</em>(<em>V</em><sup>4/3</sup> lg<sup>1/3</sup><em>V</em>)。相比之下，[思考题 23-1](clrs-23-problems.md#b0) 考虑插入边的情形，要求给出一种增量算法。对于所有顶点对之间的最短路径问题，更新时间取决于查询的内容。如果查询只要求给出最短路径权重，则每次更新的摊还时间为 <em>O</em>(<em>V</em><sup>3</sup>/<em>E</em> lg<sup>2</sup><em>V</em>)。如果要报告实际的最短路径，摊还更新时间为 min {O(V<sup>3/2</sup>√(lg V)), O(V<sup>3</sup>/E lg<sup>2</sup> V)}。Demetrescu 和 Italiano [\[111\]](clrs-bibliography-101.md#b10) 说明了当边既可插入又可删除时如何处理更新和查询操作，前提是边权重的取值范围有界。

<a id="b6"></a>

Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 定义了一种称为“闭半环”的代数结构，它为求解有向图中的路径问题提供了一个通用框架。Floyd-Warshall 算法和[第 23.2 节](clrs-23-2.md)中的传递闭包算法都是基于闭半环的全顶点对算法的具体实例。Maggs 和 Plotkin [\[309\]](clrs-bibliography-301.md#b8) 说明了如何利用闭半环求最小生成树。

<a id="b7"></a>

> [<sup>1</sup>](clrs-23.md#b0) 据美国交通部联邦公路管理局引用的一份报告称，“一条合理的经验法则是，每 1,000 人设置一个有交通信号灯的交叉路口。”

<a id="b8"></a>

> [<sup>2</sup>](clrs-23-1.md#b25) 代数半环含有两种运算，满足交换律且单位元为 <em>I</em><sub>⊕</sub> 的运算 ⊕，以及单位元为 <em>I</em><sub>⊕</sub> 的运算 ⊕。其中 ⊕ 对 ⊕ 满足左右分配律，并且对所有 <em>x</em> 都有 <em>I</em><sub>⊕</sub>⊕<em>x</em> = <em>x</em>⊕<em>I</em><sub>⊕</sub> = <em>I</em><sub>⊕</sub>。标准矩阵乘法（如 MATRIX-MULTIPLY 中所用的乘法）采用的半环中，+ 充当 ⊕, ⊕ 充当 ⊕, 0 充当 <em>I</em><sub>⊕</sub>，1 充当 <em>I</em><sub>⊕</sub>。过程 EXTEND-SHORTEST-PATHS 使用另一个称为热带半环的半环，其中 min 充当 ⊕, + 充当 ⊕, ∞ 充当 <em>I</em><sub>⊕</sub>，0 充当 <em>I</em><sub>⊕</sub>。

> 校注　原页将两种运算都印成了 ⊕。若分别记作 ⊕ 和 ⊗，则 ⊗ 对 ⊕ 满足左右分配律，且 ⊕ 的单位元 e 满足 e ⊗ x = x ⊗ e = e。标准矩阵乘法的两种运算分别是 + 和 ×，单位元分别为 0 和 1。热带半环的两种运算分别是 min 和 +，单位元分别为 ∞ 和 0。
