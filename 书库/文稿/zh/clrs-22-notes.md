# 本章注记

原版第 835–837 页 · [English](../en/clrs-22-notes.md) · [目录](../目录.md)

<a id="b0"></a>

最短路径问题有着悠久的历史，Schrijver [\[400\]](clrs-bibliography-351.md#b49) 在一篇文章中对此作了精彩的介绍。他将反复执行边松弛这一基本思想归功于 Ford [\[148\]](clrs-bibliography-101.md#b47)。Dijkstra 算法 [\[116\]](clrs-bibliography-101.md#b15) 发表于 1959 年，但当时没有提到优先队列。Bellman-Ford 算法以 Bellman [\[45\]](clrs-bibliography.md#b44) 和 Ford [\[149\]](clrs-bibliography-101.md#b48) 各自提出的算法为基础。同一算法也被归功于 Moore [\[334\]](clrs-bibliography-301.md#b33)。Bellman 描述了最短路径与差分约束之间的关系。Lawler [\[276\]](clrs-bibliography-251.md#b25) 介绍了求解有向无环图最短路径问题的线性时间算法，他认为该算法早已在同行间流传。

<a id="b1"></a>

当边权重为较小的非负整数时，可以使用要求键为整数的最小优先队列，并利用 Dijkstra 算法中历次调用 EXTRACT-MIN 所返回的值构成单调递增序列这一性质，得到更高效的算法。对于边权重非负的图，Ahuja、Mehlhorn、Orlin 和 Tarjan [\[8\]](clrs-bibliography.md#b7) 给出了一个运行时间为 O(E + V√(lg W)) 的算法，其中 <em>W</em> 是图中边权重的最大值。最好的界分别由 Thorup [\[436\]](clrs-bibliography-401.md#b35) 和 Raman [\[375\]](clrs-bibliography-351.md#b24) 给出，前者的算法运行时间为 <em>O</em>(<em>E</em> lg lg <em>V</em>)，后者的为 <em>O</em>(<em>E</em> + <em>V</em> min {(lg <em>V</em>)<sup>1/3+ε</sup>, (lg <em>W</em>)<sup>1/4+ε</sup>})。这两个算法的空间用量都依赖于底层机器的字长。尽管所用空间可能无法用输入规模来界定，但利用随机化散列，可以将空间用量降到与输入规模呈线性关系。

<a id="b2"></a>

对于整数权重的无向图，Thorup [\[435\]](clrs-bibliography-401.md#b34) 给出了一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的单源最短路径算法。与上一段提到的算法不同，历次调用 EXTRACT-MIN 返回的值并不构成单调递增序列，因此这个算法不是 Dijkstra 算法的一种实现。Pettie 和 Ramachandran [\[357\]](clrs-bibliography-351.md#b6) 去掉了无向图上权重必须为整数的限制。他们的算法先进行预处理，再针对指定的源顶点进行查询。预处理需要 <em>O</em>(MST(<em>V</em>, <em>E</em>) + min {<em>V</em> lg <em>V</em>, <em>V</em> lg lg r}) 时间，其中 MST(<em>V</em>, <em>E</em>) 是计算一棵最小生成树所需的时间，<em>r</em> 是最大边权重与最小边权重之比。预处理后，每次查询需要 O(E lg α̂(E, V)) 时间，其中 α̂(E, V) 是 Ackermann 函数的反函数。（关于 Ackermann 函数及其反函数的简要讨论，见[第 19 章](clrs-19.md)的本章注记。）

<a id="b3"></a>

对于含负权边的图，Gabow 和 Tarjan [\[167\]](clrs-bibliography-151.md#b16) 的一个算法的运行时间为 O(√V E lg(VW))，Goldberg [\[186\]](clrs-bibliography-151.md#b35) 的一个算法的运行时间为 O(√V E lg W)，其中 <em>W</em> = max {|<em>w</em>(<em>u</em>, <em>v</em>)| : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}。采用连续优化和电流的方法也取得了一些进展。Cohen 等人 [\[98\]](clrs-bibliography-51.md#b47) 给出了一个这样的方法，它是随机化算法，期望运行时间为 <em>Õ</em>(<em>E</em><sup>10/7</sup> lg <em>W</em>)（<em>Õ</em> 记号的定义见第 73 页的[思考题 3-6](clrs-3-problems.md#b39)）。还有一种基于快速矩阵乘法的伪多项式时间算法。Sankowski [\[394\]](clrs-bibliography-351.md#b43) 以及 Yuster 和 Zwick [\[465\]](clrs-bibliography-451.md#b14) 设计了一种运行时间为 <em>Õ</em>(<em>W V</em><sup>ω</sup>) 的最短路径算法，这里假定两个 <em>n</em> × <em>n</em> 矩阵可以在 <em>O</em>(<em>n</em><sup>ω</sup>) 时间内相乘。对 <em>W</em> 较小的稠密图，这个算法比前面提到的算法都快。

<a id="b4"></a>

Cherkassky、Goldberg 和 Radzik [\[89\]](clrs-bibliography-51.md#b38) 进行了大量实验，比较各种最短路径算法。最短路径算法广泛用于实时导航和路线规划。这些算法通常以 Dijkstra 算法为基础，采用许多巧妙的思想，能够在不到一秒的时间内，在拥有数百万个顶点和数百万条边的网络上算出最短路径。Bast 等人 [\[36\]](clrs-bibliography.md#b35) 综述了其中许多进展。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=792) 用“松弛”一词来指收紧上界的操作，似乎有些奇怪。这一用法有其历史渊源。一次松弛操作的结果可以看作是放松了约束 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)。根据三角不等式（第 633 页的[引理 22.10](clrs-22-5.md#b3)），若 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>) 且 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，就必须满足这一约束。也就是说，若 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，就没有满足该约束的“压力”了，因而约束得到了“松弛”。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=801) “PERT”是“计划评审技术”英文名称的首字母缩写。
