# 20.4 拓扑排序

原版第 747–750 页 · [English](../en/clrs-20-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 22.4 拓扑排序](../../references/clrs.pdf#page=369)

<a id="b0"></a>

本节说明如何用深度优先搜索对有向无环图（有时简称为 dag）进行拓扑排序。有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个拓扑排序是它的所有顶点的一种线性次序，满足若 <em>G</em> 中有一条边 (<em>u</em>, <em>v</em>)，则在该次序中 <em>u</em> 出现在 <em>v</em> 之前。拓扑排序只对无环的有向图有定义。有向图一旦包含环，就不可能存在这样的线性次序。可以把图的拓扑排序想象成将其顶点排列在一条水平线上，使所有有向边都从左指向右。因此，拓扑排序与第二部分研究的通常意义上的“排序”有所不同。

<a id="b1"></a>

许多应用使用有向无环图来表示事件之间的先后关系。[图 20.7](clrs-20-4.md#b8) 给出了 Bumstead 教授早晨穿衣服时遇到的一个例子。有些衣物必须先于另一些衣物穿上（例如先穿袜子再穿鞋），另一些衣物则可以按任意顺序穿上（例如袜子和裤子）。[图 20.7](clrs-20-4.md#b8)(a) 的有向无环图中，有向边 (<em>u</em>, <em>v</em>) 表示必须先穿上衣物 <em>u</em>，再穿上衣物 <em>v</em>。因此，这个有向无环图的一个拓扑排序就给出了一种可行的穿衣顺序。[图 20.7](clrs-20-4.md#b8)(b) 展示了拓扑排序后的有向无环图，各顶点沿一条水平线排列，所有有向边都从左指向右。

<a id="b2"></a>

过程 TOPOLOGICAL-SORT 对有向无环图进行拓扑排序。[图 20.7](clrs-20-4.md#b8)(b) 展示了经过拓扑排序的顶点如何按完成时间的逆序排列。

<a id="b3"></a>

```
TOPOLOGICAL-SORT(G)
1  call DFS(G) to compute finish times v.f for each vertex v
2  as each vertex is finished, insert it onto the front of a linked list
3  return the linked list of vertices
```

<a id="b4"></a>

过程 TOPOLOGICAL-SORT 的运行时间为 Θ(<em>V</em> + <em>E</em>)，因为深度优先搜索需要 Θ(<em>V</em> + <em>E</em>) 时间，而将 |<em>V</em>| 个顶点逐个插入链表头部，每个顶点只需 <em>O</em>(1) 时间。

<a id="b5"></a>

为了证明这个极其简单而高效的算法的正确性，我们先给出以下刻画有向无环图的关键引理。

<a id="b6"></a>

> 引理 20.11

<a id="b7"></a>

有向图 <em>G</em> 无环，当且仅当对 <em>G</em> 进行深度优先搜索时不产生回边。

<a id="b8"></a>

![Figure 20.7 (a) Professor Bumstead topologically sorts his clothing when getting dresse…](../../assets/clrs/i11429.jpg)

<a id="b9"></a>

[图 20.7](clrs-20-4.md#b8)　(a) Bumstead 教授穿衣时对衣物进行拓扑排序。每条有向边 (<em>u</em>, <em>v</em>) 表示必须先穿上衣物 <em>u</em>，再穿上衣物 <em>v</em>。每个顶点旁都标出了深度优先搜索得到的发现时间和完成时间。(b) 同一个图经过拓扑排序的结果，各顶点按完成时间递减的顺序从左到右排列。所有有向边都从左指向右。

<a id="b10"></a>

证明　⇒　假设深度优先搜索产生一条回边 (<em>u</em>, <em>v</em>)。那么在深度优先森林中，顶点 <em>v</em> 是顶点 <em>u</em> 的祖先。因此，<em>G</em> 中存在一条从 <em>v</em> 到 <em>u</em> 的路径，加上回边 (<em>u</em>, <em>v</em>) 就构成一个环。

<a id="b11"></a>

⇐　假设 <em>G</em> 中含有一个环 <em>c</em>。我们来证明对 <em>G</em> 进行深度优先搜索会产生一条回边。设 <em>v</em> 是 <em>c</em> 中第一个被发现的顶点，(<em>u</em>, <em>v</em>) 是 <em>c</em> 中紧接在该顶点之前的边。在时刻 <em>v</em>.<em>d</em>，环 c 上的顶点形成了一条从 <em>v</em> 到 <em>u</em> 的白色顶点路径。由白色路径定理可知，在深度优先森林中，顶点 <em>u</em> 成为 <em>v</em> 的后代。因此，(<em>u</em>, <em>v</em>) 是一条回边。▪

<a id="b12"></a>

> 定理 20.12

<a id="b13"></a>

TOPOLOGICAL-SORT 产生输入的有向无环图的一个拓扑排序。

<a id="b14"></a>

证明　假设在给定的有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行 DFS，以确定各顶点的完成时间。只需证明对任意两个不同的顶点 <em>u</em>, <em>v</em> ∈ <em>V</em>，如果 <em>G</em> 中有一条从 <em>u</em> 到 <em>v</em> 的边，则 <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>f</em>。考虑 DFS(<em>G</em>) 探索的任意一条边 (<em>u</em>, <em>v</em>)。探索这条边时，<em>v</em> 不可能是灰色的，否则 <em>v</em> 就是 <em>u</em> 的祖先，(<em>u</em>, <em>v</em>) 就是一条回边，这与[引理 20.11](clrs-20-4.md#b6) 矛盾。因此，<em>v</em> 必定是白色或黑色的。如果 <em>v</em> 为白色，它就会成为 <em>u</em> 的后代，因而 <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>f</em>。如果 <em>v</em> 为黑色，则对它的访问已经完成，因而 <em>v</em>.<em>f</em> 已经赋值。由于搜索还在从 <em>u</em> 出发进行探索，尚未给 <em>u</em>.<em>f</em> 赋予时间戳，因此最终赋给 <em>u</em>.<em>f</em> 的时间戳大于 <em>v</em>.<em>f</em>。所以，对于有向无环图中的任意边 (<em>u</em>, <em>v</em>)，都有 <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>f</em>，定理得证。▪

<a id="b15"></a>

![Figure 20.8 A dag for topological sorting.](../../assets/credC2/fig-20-8.svg)

<a id="b16"></a>

<strong>[图 20.8](clrs-20-4.md#b15)</strong> 用于拓扑排序的有向无环图。

<a id="b17"></a>

### 练习

<a id="b18"></a>

<strong>20.4-1</strong> 给出 TOPOLOGICAL-SORT 在[图 20.8](clrs-20-4.md#b15) 所示有向无环图上运行所产生的顶点次序。假设 DFS 过程第 5～7 行的 <strong>for</strong> 循环按字母顺序考察各顶点，且每个邻接表也按字母顺序排列。

[答案](clrs-sup-3-s-20-4-1.md#b0) · [手册](clrs-sup-2-s-20-4-1.md#b0)

<a id="b19"></a>

<strong>20.4-2</strong> 给出一个线性时间算法，给定一个有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 和两个顶点 <em>a</em>, <em>b</em> ∈ <em>V</em>，返回 <em>G</em> 中从 <em>a</em> 到 <em>b</em> 的简单路径条数。例如，在[图 20.8](clrs-20-4.md#b15) 的有向无环图中，从顶点 <em>p</em> 出发到下述顶点的简单路径恰有四条，终点及各条路径为 <em>v</em>: 〈<em>p</em>, <em>o</em>, <em>v</em>〉, 〈<em>p</em>, <em>o</em>, <em>r</em>, <em>y</em>, <em>v</em>〉, 〈<em>p</em>, <em>o</em>, <em>s</em>, <em>r</em>, <em>y</em>, <em>v</em>〉 和 〈<em>p</em>, <em>s</em>, <em>r</em>, <em>y</em>, <em>v</em>〉。你的算法只需计算简单路径的条数，无须列出这些路径。

[答案](clrs-sup-3-s-20-4-2.md#b0) · [手册](clrs-sup-2-s-20-4-2.md#b0)

<a id="b20"></a>

<strong>20.4-3</strong> 给出一个算法，判断无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中是否含有简单环。算法的运行时间应为 <em>O</em>(<em>V</em>)，与 |<em>E</em>| 无关。

[答案](clrs-sup-3-s-20-4-3.md#b0) · [手册](clrs-sup-2-s-20-4-3.md#b0)

<a id="b21"></a>

<strong>20.4-4</strong> 证明或否证下列命题：若有向图 <em>G</em> 含有环，则 TOPOLOGICAL-SORT (<em>G</em>) 产生的顶点次序能使与该次序不一致的“坏”边数最少。

[答案](clrs-sup-3-s-20-4-4.md#b0) · [手册](clrs-sup-2-s-20-4-4.md#b0)

<a id="b22"></a>

<strong>20.4-5</strong> 对有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 做拓扑排序的另一种方法是反复找出一个入度为 0 的顶点，输出该顶点，再将它及其所有出边从图中移除。说明如何实现这一思路，使其运行时间为 <em>O</em>(<em>V</em> + <em>E</em>)。若 <em>G</em> 含有环，这个算法会怎样？

[答案](clrs-sup-3-s-20-4-5.md#b0) · [手册](clrs-sup-2-s-20-4-5.md#b0)
