# 本章注记

原版第 909–910 页 · [English](../en/clrs-24-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Ahuja、Magnanti 和 Orlin [\[7\]](clrs-bibliography.md#b6)，Even [\[137\]](clrs-bibliography-101.md#b36)，Lawler [\[276\]](clrs-bibliography-251.md#b25)，Papadimitriou 和 Steiglitz [\[353\]](clrs-bibliography-351.md#b2)，Tarjan [\[429\]](clrs-bibliography-401.md#b28) 以及 Williamson [\[458\]](clrs-bibliography-451.md#b7) 的著作都是学习网络流及相关算法的良好参考资料。Schrijver [\[399\]](clrs-bibliography-351.md#b48) 撰写了一篇饶有趣味的综述，回顾了网络流领域的发展历史。

<a id="b1"></a>

Ford-Fulkerson 方法由 Ford 和 Fulkerson [\[149\]](clrs-bibliography-101.md#b48) 提出。他们开创了对网络流领域许多问题的形式化研究，其中包括最大流问题和二分图匹配问题。Ford-Fulkerson 方法的许多早期实现都用广度优先搜索寻找增广路径。Edmonds 和 Karp [\[132\]](clrs-bibliography-101.md#b31) 以及独立开展研究的 Dinic [\[119\]](clrs-bibliography-101.md#b18) 证明，这种策略可以得到多项式时间算法。使用“阻塞流”这一相关思想也最早由 Dinic [\[119\]](clrs-bibliography-101.md#b18) 提出。

<a id="b2"></a>

Goldberg [\[185\]](clrs-bibliography-151.md#b34) 以及 Goldberg 和 Tarjan [\[188\]](clrs-bibliography-151.md#b37) 提出了一类称为推送重标记算法的算法，其思路与 Ford-Fulkerson 方法不同。推送重标记算法在执行过程中允许源点和汇点以外的顶点违反流量守恒。它采用 Karzonov [\[251\]](clrs-bibliography-251.md#b0) 最先提出的思想，允许存在预流，即流入某个顶点的流量可以大于流出该顶点的流量。这样的顶点称为溢出顶点。最初，从源点出发的每条边上的流量都达到容量上限，因此源点的所有相邻顶点都是溢出顶点。在推送重标记算法中，每个顶点都被赋予一个整数高度。只要一个溢出顶点高于某个相邻顶点，且有一条残量边通向该相邻顶点，就可以向它推送流量。如果从一个溢出顶点出发的所有残量边都通向高度不低于它的相邻顶点，该顶点就可以增加自身的高度。一旦汇点以外的所有顶点都不再溢出，预流就既是合法的流，也是最大流。

<a id="b3"></a>

Goldberg 和 Tarjan [\[188\]](clrs-bibliography-151.md#b37) 给出了一种运行时间为 <em>O</em>(<em>V</em><sup>3</sup>) 的算法，它使用队列维护溢出顶点的集合。他们还给出了一种使用动态树使运行时间达到 <em>O</em>(<em>VE</em> lg(<em>V</em><sup>2</sup>/<em>E</em> + 2)) 的算法。其他一些研究者开发了改进的变体和实现 \[9, 10, 15, 86, 87, 255, 358\]，其中最快的算法由 King、Rao 和 Tarjan [\[255\]](clrs-bibliography-251.md#b4) 提出，运行时间为 <em>O</em>(<em>VE</em> log<sub><em>E</em>/(<em>V</em> lg <em>V</em>)</sub> <em>V</em>)。

<a id="b4"></a>

Goldberg 和 Rao [\[187\]](clrs-bibliography-151.md#b36) 提出的另一种高效最大流算法的运行时间为 <em>O</em> (min{<em>V</em><sup>2/3</sup>, <em>E</em><sup>1/2</sup>} <em>E</em> lg (<em>V</em><sup>2</sup>/<em>E</em> + 2) lg <em>C</em>)，其中 <em>C</em> 为所有边的最大容量。Orlin [\[350\]](clrs-bibliography-301.md#b49) 给出了一种思路相近的算法，运行时间为 <em>O</em>(<em>VE</em> + <em>E</em><sup>31/16</sup> lg<sup>2</sup> <em>V</em>)。将它与 King、Rao 和 Tarjan 的算法结合起来，就得到一个运行时间为 <em>O</em>(<em>VE</em>) 的算法。

<a id="b5"></a>

求解最大流及相关问题的另一种思路是采用连续优化技术，包括电流方法和内点法。这一方向的首次突破来自 Madry [\[308\]](clrs-bibliography-301.md#b7)，他给出了一种求解单位容量最大流和二分图最大匹配问题的 <em>Õ</em>(<em>E</em><sup>10/7</sup>) 时间算法。（<em>Õ</em> 的定义见第 73 页的[思考题 3-6](clrs-3-problems.md#b39)。）这一领域已经发表了一系列关于匹配、最大流和最小费用流的论文。沿这一方向研究得到的迄今最快的最大流算法由 Lee 和 Sidford [\[285\]](clrs-bibliography-251.md#b34) 提出，耗时 Õ(√V E lg<sup>O(1)</sup> C)。如果容量不太大，这个算法比前面提到的 <em>O</em>(<em>VE</em>) 时间算法更快。Liu 和 Sidford [\[303\]](clrs-bibliography-301.md#b2) 提出的另一个算法的运行时间为 <em>Õ</em>(<em>E</em><sup>11/8</sup><em>C</em><sup>1/4</sup>)，其中 <em>C</em> 为所有边中的最大容量。该算法并非多项式时间算法，不过，当容量足够小时，它比前面那些算法都快。

<a id="b6"></a>

在最大流问题的实际应用中，目前推送重标记算法比基于增广路径、连续优化和线性规划的算法更占优势 [\[88\]](clrs-bibliography-51.md#b37)。

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=888) 回忆[第 20.1 节](clrs-20-1.md)，我们用 (<em>u</em>, <em>v</em>).<em>f</em> 表示边 (<em>u</em>, <em>v</em>) 的属性 <em>f</em>，这与表示其他任何对象的属性所用的记号形式相同。
