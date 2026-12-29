# 23 所有顶点对之间的最短路径

原版第 838–841 页 · [English](../en/clrs-23.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-23-1.md#b0) · [手册](clrs-sup-2-l-23-1.md#b0)

参校 · 中文第 3 版 · 第25章 所有结点对的最短路径问题 · 第 413 页

<a id="b0"></a>

本章转向求解图中所有顶点对之间的最短路径问题。这个问题的一个经典应用是为公路地图册计算一张列出每对城市之间距离的表。这个例子或许很经典，却并非真正需要求所有顶点对之间的最短路径。毕竟，用图为公路地图建模时，每个路口对应一个顶点，每段连接路口的道路对应一条边。地图册中的城际距离表可能只列出 100 个城市之间的距离，而美国约有 300,000 个由信号灯控制的路口，[<sup>1</sup>](clrs-23-notes.md#b7) 无信号灯控制的路口还要多得多。

<a id="b1"></a>

求所有顶点对之间的最短路径的一个真正应用是确定网络的直径，即所有最短路径中最长的一条的长度。如果用有向图为通信网络建模，用边的权重表示消息通过一条通信链路所需的时间，那么直径就给出了消息在网络中可能需要的最长传输时间。

<a id="b2"></a>

与[第 22 章](clrs-22.md)一样，输入是一个加权有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，权重函数 <em>w</em> : <em>E</em> → ℝ 将各条边映射到实数权重。现在的目标是，对于每一对顶点 <em>u, v</em> ∈ <em>V</em>，找出从 <em>u</em> 到 <em>v</em> 的一条最短（权重最小）路径，其中路径的权重是组成该路径的各条边的权重之和。对于所有顶点对之间的最短路径问题，输出通常采用表格形式，其中第 <em>u</em> 行第 <em>v</em> 列的表项是从 <em>u</em> 到 <em>v</em> 的最短路径的权重。

<a id="b3"></a>

要求解所有顶点对之间的最短路径问题，可以运行 |<em>V</em>| 次单源最短路径算法，每次以一个不同的顶点为源点。如果所有边的权重都非负，就可以使用 Dijkstra 算法。若用线性数组实现最小优先队列，运行时间为 <em>O</em>(<em>V</em><sup>3</sup> + <em>VE</em>)，即 <em>O</em>(<em>V</em><sup>3</sup>)。若用二叉最小堆实现最小优先队列，运行时间为 <em>O</em>(<em>V</em>(<em>V</em> + <em>E</em>) lg <em>V</em>)。如果 |<em>E</em>| = Ω(<em>V</em>)，运行时间就变为 <em>O</em>(<em>VE</em> lg <em>V</em>)，在图稀疏时比 <em>O</em>(<em>V</em><sup>3</sup>) 更快。还可以用斐波那契堆实现最小优先队列，得到的运行时间为 <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>)。

<a id="b4"></a>

如果图中包含负权边，Dijkstra 算法就不再适用，但可以从每个顶点出发各运行一次较慢的 Bellman-Ford 算法。所得运行时间为 <em>O</em>(<em>V</em><sup>2</sup><em>E</em>)，在稠密图上就是 <em>O</em>(<em>V</em><sup>4</sup>)。本章将说明如何保证得到好得多的渐近运行时间，还将研究所有顶点对之间的最短路径问题与矩阵乘法的关系。

<a id="b5"></a>

单源算法假设图采用邻接表表示，本章的大多数算法则用邻接矩阵表示图。（[第 23.3 节](clrs-23-3.md)中适用于稀疏图的 Johnson 算法采用邻接表。）为方便起见，假设顶点编号为 1，2，…，|<em>V</em>|，于是输入为一个 <em>n</em> × <em>n</em> 矩阵 <em>W</em> = (<em>w</em><sub><em>ij</em></sub>)，它表示含 <em>n</em> 个顶点的有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中各条边的权重，其中

<a id="b6"></a>

$$
w_{ij}=\begin{cases}0&\text{若 }i=j,\\\text{有向边 }(i,j)\text{ 的权重}&\text{若 }i\ne j\text{ 且 }(i,j)\in E,\\\infty&\text{若 }i\ne j\text{ 且 }(i,j)\notin E.\end{cases}\tag{23.1}
$$

<a id="b7"></a>

图中可以包含负权边，但我们暂时假设输入图不含负权环。

<a id="b8"></a>

本章介绍的每种求所有顶点对之间最短路径的算法都以表格形式输出一个 <em>n</em> × <em>n</em> 矩阵。与[第 22 章](clrs-22.md)一样，输出矩阵的第 (<em>i</em>, <em>j</em>) 个表项包含 δ(<em>i</em>, j)，即从顶点 i 到顶点 <em>j</em> 的最短路径权重。

<a id="b9"></a>

所有顶点对之间的最短路径问题的完整解既包括最短路径权重，也包括一个前驱矩阵 Π = (π<sub><em>ij</em></sub>)。若 <em>i</em> = <em>j</em>，或不存在从 <em>i</em> 到 <em>j</em> 的路径，则 π<sub><em>ij</em></sub> 为 NIL，否则 π<sub><em>ij</em></sub> 为 <em>j</em> 在从 <em>i</em> 出发的某条最短路径上的前驱。正如[第 22 章](clrs-22.md)中的前驱子图 <em>G</em><sub>π</sub> 是给定源顶点的一棵最短路径树，矩阵 Π 的第 <em>i</em> 行所诱导的子图也应是一棵以 <em>i</em> 为根的最短路径树。对于每个顶点 <em>i</em> ∈ <em>V</em>，图 <em>G</em> 关于 <em>i</em> 的前驱子图为 <em>G</em><sub>π,<em>i</em></sub> = (<em>V</em><sub>π,<em>i</em></sub>, <em>E</em><sub>π,<em>i</em></sub>)，其中

<a id="b10"></a>

$$
V_{\pi ,\allowbreak i} = \{ j \in  V : \pi _{ij} \ne  \mathrm{NIL}\}  ∪ \{ i\} ,\allowbreak
$$



$$
E_{\pi ,\allowbreak i} = \{ (\pi _{ij},\allowbreak  j) : j \in  V_{\pi ,\allowbreak i} - \{ i\} \} .
$$

<a id="b11"></a>

如果 <em>G</em><sub>π,<em>i</em></sub> 是一棵最短路径树，那么 [PRINT-ALL-PAIRS-SHORTEST-PATH](clrs-23.md#b13) 就能打印出从顶点 <em>i</em> 到顶点 <em>j</em> 的一条最短路径。该过程由[第 20 章](clrs-20.md)中的过程 PRINT-PATH 修改而来。

<a id="b12"></a>

为了突出本章中求所有顶点对之间最短路径的算法的基本特点，我们不会像[第 22 章](clrs-22.md)讨论前驱子图那样，详尽地讨论前驱矩阵的计算方法及其性质。有些练习涉及这方面的基础知识。

<a id="b13"></a>

```
PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)
1  if i == j
2      print i
3  elseif π_{ij} == NIL
4      print “no path from” i “to” j “exists”
5  else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_{ij})
6      print j
```

<a id="b14"></a>

### 本章提纲

<a id="b15"></a>

[第 23.1 节](clrs-23-1.md)介绍一种基于矩阵乘法的动态规划算法，用来求解所有顶点对之间的最短路径问题。“反复平方”技术使运行时间达到 Θ(<em>V</em><sup>3</sup> lg <em>V</em>)。[第 23.2 节](clrs-23-2.md)给出另一种动态规划算法，即 Floyd-Warshall 算法，其运行时间为 Θ(<em>V</em><sup>3</sup>)。[第 23.2 节](clrs-23-2.md)还讨论与所有顶点对之间的最短路径问题相关的另一个问题，即求有向图的传递闭包。最后，[第 23.3 节](clrs-23-3.md)介绍 Johnson 算法，它在 <em>O</em>(<em>V</em><sup>2</sup> lg <em>V</em> + <em>VE</em>) 时间内求解所有顶点对之间的最短路径问题，很适合处理大型稀疏图。

<a id="b16"></a>

在继续讨论之前，需要对邻接矩阵表示法做一些约定。首先，通常假设输入图 <em>G</em> = (<em>V</em>, <em>E</em>) 有 <em>n</em> 个顶点，即 <em>n</em> = |<em>V</em>|。其次，约定用大写字母表示矩阵，如 <em>W</em>, <em>L</em> 或 <em>D</em>，用带下标的小写字母表示矩阵中的各个元素，如 <em>w</em><sub><em>ij</em></sub>, <em>l</em><sub><em>ij</em></sub> 或 <em>d</em><sub><em>ij</em></sub>。最后，有些矩阵带有加括号的上标，如 L<sup>(r)</sup> = (l<sub>ij</sub><sup>(r)</sup>) 或 D<sup>(r)</sup> = (d<sub>ij</sub><sup>(r)</sup>)，用来表示迭代次数。
