# 20.3 深度优先搜索

原版第 736–746 页 · [English](../en/clrs-20-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 22.3 深度优先搜索](../../references/clrs.pdf#page=363)

<a id="b0"></a>

顾名思义，深度优先搜索一有可能就向图的“更深处”搜索。在仍有未探索出边的顶点中，深度优先搜索选取最近发现的顶点 <em>v</em>，探索从它出发的边。一旦 <em>v</em> 的所有出边都已探索过，搜索就会“回溯”，去探索从当初发现 <em>v</em> 的那个顶点出发的边。这个过程一直持续到发现从原始源顶点可达的所有顶点为止。如果仍有未发现的顶点，深度优先搜索就从中选取一个作为新源点，从该源点出发重复搜索。算法反复执行这一整个过程，直到发现所有顶点。<sup>3</sup>

<a id="b1"></a>

与广度优先搜索一样，深度优先搜索在扫描已发现顶点 <em>u</em> 的邻接表时，每当发现一个顶点 <em>v</em>，就将 <em>v</em> 的前驱属性 <em>v</em>.<em>π</em> 设为 <em>u</em>，以记录这一事件。广度优先搜索的前驱子图是一棵树，而深度优先搜索产生的前驱子图可能包含多棵树，因为搜索可能从多个源点反复开始。因此，对深度优先搜索的前驱子图的定义与广度优先搜索稍有不同，它总是包含全部顶点，并且考虑了多个源点的情况。具体地说，深度优先搜索的前驱子图为 <em>G</em><sub><em>π</em></sub> = (<em>V</em>, <em>E</em><sub><em>π</em></sub>)，其中

<a id="b2"></a>

$E_\pi=\{(v.\pi,v):v\in V\ \text{且}\ v.\pi\ne\mathrm{NIL}\}\,.$

<a id="b3"></a>

深度优先搜索的前驱子图构成一个由若干棵深度优先树组成的深度优先森林。<em>E</em><sub><em>π</em></sub> 中的边称为树边。

<a id="b4"></a>

与广度优先搜索一样，深度优先搜索在搜索过程中给顶点着色以标明其状态。每个顶点最初都是白色的，在搜索中被发现时染成灰色，处理完成时，即它的邻接表已全部检查完毕时，染成黑色。这一方法保证每个顶点最终恰好属于一棵深度优先树，因此这些树互不相交。

<a id="b5"></a>

深度优先搜索除了创建深度优先森林外，还给每个顶点加上时间戳。每个顶点 <em>v</em> 有两个时间戳。第一个时间戳 <em>v</em>.<em>d</em> 记录首次发现 <em>v</em>（并将其染成灰色）的时刻，第二个时间戳 <em>v</em>.<em>f</em> 记录搜索完成对 <em>v</em> 的邻接表的检查（并将 <em>v</em> 染成黑色）的时刻。这些时间戳提供了有关图的结构的重要信息，通常有助于分析深度优先搜索的行为。

<a id="b6"></a>

对页的 DFS 过程把发现顶点 <em>u</em> 的时刻记录在属性 <em>u</em>.<em>d</em> 中，把完成顶点 <em>u</em> 的时刻记录在属性 <em>u</em>.<em>f</em> 中。这些时间戳是 1 到 2 |<em>V</em>| 之间的整数，因为 |<em>V</em>| 个顶点中的每一个都对应一个发现事件和一个完成事件。对每个顶点 <em>u</em>，都有

<a id="b7"></a>

u.d &lt; u.f.  (20.4)

<a id="b8"></a>

顶点 <em>u</em> 在时刻 <em>u</em>.<em>d</em> 之前为 WHITE，在时刻 <em>u</em>.<em>d</em> 和 <em>u</em>.<em>f</em> 之间为 GRAY，在此之后为 BLACK。在 DFS 过程中，输入图 <em>G</em> 可以是无向图，也可以是有向图。变量 <em>time</em> 是用于记录时间戳的全局变量。[图 20.4](clrs-20-3.md#b14) 展示了 DFS 在[图 20.2](clrs-20-1.md#b3) 所示的图上的执行过程（不过顶点改用字母而非数字标记）。

<a id="b9"></a>

```
DFS(G)
1  for each vertex u ∈ G.V
2      u.color = WHITE
3      u.π = NIL
4  time = 0
5  for each vertex u ∈ G.V
6      if u.color == WHITE
7          DFS-VISIT(G, u)
```

<a id="b10"></a>

```
DFS-VISIT(G, u)
 1  time = time + 1   // white vertex u has just been discovered
 2  u.d = time
 3  u.color = GRAY
 4  for each vertex v in G.Adj[u]   // explore each edge (u, v)
 5      if v.color == WHITE
 6          v.π = u
 7          DFS-VISIT(G, v)
 8  time = time + 1
 9  u.f = time
10  u.color = BLACK   // blacken u; it is finished
```

<a id="b11"></a>

DFS 过程的工作方式如下。第 1～3 行将所有顶点染成白色，并将它们的 <em>π</em> 属性初始化为 NIL。第 4 行重置全局时间计数器。第 5～7 行依次检查 <em>V</em> 中的每个顶点，每当找到一个白色顶点时，就调用 DFS-VISIT 访问它。每次在第 7 行调用 DFS-VISIT(<em>G</em>, <em>u</em>) 时，顶点 <em>u</em> 就成为深度优先森林中一棵新树的根。当 DFS 返回时，每个顶点 <em>u</em> 都已被赋予一个发现时间 <em>u</em>.<em>d</em> 和一个完成时间 <em>u</em>.<em>f</em>。

<a id="b12"></a>

每次调用 DFS-VISIT(<em>G</em>, <em>u</em>) 时，顶点 <em>u</em> 最初都是白色的。第 1～3 行将全局变量 <em>time</em> 加 1，把 <em>time</em> 的新值记为发现时间 <em>u</em>.<em>d</em>，并将 <em>u</em> 染成灰色。第 4～7 行检查与 <em>u</em> 相邻的每个顶点 <em>v</em>，若 <em>v</em> 为白色，就递归访问它。第 4 行每考察一个顶点 <em>v</em> ∈ Adj\[<em>u</em>\]，深度优先搜索就探索边 (<em>u</em>, <em>v</em>)。最后，等到从 <em>u</em> 出发的每条边都已探索完毕，第 8～10 行将 <em>time</em> 加 1，在 <em>u</em>.<em>f</em> 中记录完成时间，并将 <em>u</em> 染成黑色。

<a id="b13"></a>

深度优先搜索的结果可能取决于 DFS 第 5 行检查各顶点的顺序，以及 DFS-VISIT 第 4 行访问一个顶点的各个邻接点的顺序。访问顺序的差异在实践中通常不会造成问题，因为深度优先搜索的许多应用都可以使用任意一次深度优先搜索的结果。

<a id="b14"></a>

![Figure 20.4 The progress of the depth-first-search algorithm DFS on a directed graph. E…](../../assets/credB1/fig-20-4.svg)

<a id="b15"></a>

<strong>[图 20.4](clrs-20-3.md#b14)</strong> 深度优先搜索算法 DFS 在一个有向图上的执行过程。探索一条边时就对它分类，树边标记为 T，回边标记为 B，前向边标记为 F，横叉边标记为 <em>C</em>。顶点内的时间戳表示发现时间/完成时间。树边用蓝色突出显示。每一步中发现时间或完成时间有变化的顶点以及所探索的边用橙色突出显示。

<a id="b16"></a>

DFS 的运行时间是多少？不计调用 DFS-VISIT 的执行时间，DFS 第 1～3 行和第 5～7 行的循环需要 Θ(<em>V</em>) 时间。与分析广度优先搜索时一样，这里采用聚合分析。每个顶点 <em>v</em> ∈ <em>V</em> 都恰好对应一次 DFS-VISIT 调用，因为调用 DFS-VISIT 时传入的顶点 <em>u</em> 必定是白色的，而 DFS-VISIT 首先就会把顶点 <em>u</em> 染成灰色。在执行一次 DFS-VISIT(<em>G</em>, <em>v</em>) 的过程中，第 4～7 行的循环执行 |Adj\[<em>v</em>\]| 次。由于 Σ<sub><em>v</em>∈<em>V</em></sub> |Adj\[<em>v</em>\]| = Θ(<em>E</em>)，且每个顶点都对应一次 DFS-VISIT 调用，因此执行 DFS-VISIT 第 4～7 行的总代价为 Θ(<em>V</em> + <em>E</em>)。故 DFS 的运行时间为 Θ(<em>V</em> + <em>E</em>)。

<a id="b17"></a>

### 深度优先搜索的性质

<a id="b18"></a>

深度优先搜索能提供有关图的结构的宝贵信息。深度优先搜索最基本的性质或许就是前驱子图 <em>G</em><sub><em>π</em></sub> 确实构成一个森林，因为深度优先树的结构恰好反映了 DFS-VISIT 的递归调用结构。也就是说，<em>u</em> = <em>v</em>.<em>π</em> 当且仅当在搜索 <em>u</em> 的邻接表时调用了 DFS-VISIT(<em>G</em>, <em>v</em>)。此外，在深度优先森林中，顶点 <em>v</em> 是顶点 <em>u</em> 的后代，当且仅当 <em>v</em> 是在 <em>u</em> 为灰色期间被发现的。

<a id="b19"></a>

深度优先搜索的另一个重要性质是发现时间和完成时间具有括号结构。如果 DFS-VISIT 过程在发现顶点 <em>u</em> 时打印一个左括号“(<em>u</em>”，在完成 <em>u</em> 时打印一个右括号“<em>u</em>)”，那么打印出来的表达式就是良构的，即括号的嵌套完全正确。例如，[图 20.5](clrs-20-3.md#b26)(a) 的深度优先搜索对应于[图 20.5](clrs-20-3.md#b26)(b) 所示的括号表达式。下面的定理提供了刻画括号结构的另一种方式。

<a id="b20"></a>

> 定理 20.7（括号定理）

<a id="b21"></a>

对一个图（有向图或无向图）<em>G</em> = (<em>V</em>, <em>E</em>) 做任意一次深度优先搜索，对于任意两个顶点 <em>u</em> 和 <em>v</em>，以下 3 个条件恰有一个成立。

<a id="b22"></a>

- 区间 \[<em>u.d</em>, <em>u.f</em>\] 和 \[<em>v.d</em>, <em>v.f</em>\] 完全不相交，且在深度优先森林中，<em>u</em> 和 <em>v</em> 都不是对方的后代；

<a id="b23"></a>

- 区间 \[<em>u.d</em>, <em>u.f</em>\] 完全包含在区间 \[<em>v.d</em>, <em>v.f</em>\] 中，且在一棵深度优先树中，<em>u</em> 是 <em>v</em> 的后代；

<a id="b24"></a>

- 区间 \[<em>v.d</em>, <em>v.f</em>\] 完全包含在区间 \[<em>u.d</em>, <em>u.f</em>\] 中，且在一棵深度优先树中，<em>v</em> 是 <em>u</em> 的后代。

<a id="b25"></a>

证明　先考虑 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em> 的情况。按 <em>v</em>.<em>d</em> &lt; <em>u</em>.<em>f</em> 是否成立，分两种子情况讨论。在第一种子情况下，<em>v</em>.<em>d</em> &lt; <em>u</em>.<em>f</em>，因而发现 <em>v</em> 时 <em>u</em> 仍为灰色，这意味着 <em>v</em> 是 <em>u</em> 的后代。此外，由于 <em>v</em> 是在 <em>u</em> 之后才被发现的，因此在搜索返回并完成 <em>u</em> 之前，必然已经探索了 <em>v</em> 的所有出边，并完成了该顶点。因此，在这种情况下，区间 \[<em>v.d</em>, <em>v.f</em>\] 完全包含在区间 \[<em>u.d</em>, <em>u.f</em>\] 中。另一种子情况是 <em>u</em>.<em>f</em> &lt; <em>v</em>.<em>d</em>，由不等式 (20.4), <em>u</em>.<em>d</em> &lt; <em>u</em>.<em>f</em> &lt; <em>v</em>.<em>d</em> &lt; <em>v</em>.<em>f</em>，故区间 \[<em>u.d</em>, <em>u.f</em>\] 和 \[<em>v.d</em>, <em>v.f</em>\] 不相交。由于两区间不相交，发现任一顶点时，另一顶点都不处于灰色状态，因此两者都不是对方的后代。

<a id="b26"></a>

![Figure 20.5 Properties of depth-first search. (a) The result of a depth-first search of…](../../assets/credB1/fig-20-5.svg)

<a id="b27"></a>

<strong>[图 20.5](clrs-20-3.md#b26)</strong> 深度优先搜索的性质。（a）对一个有向图进行深度优先搜索的结果。顶点的时间戳和边的类型的标记方法与[图 20.4](clrs-20-3.md#b14) 相同。（b）各顶点的发现时间和完成时间确定的区间对应于图示的括号表达式。每个矩形覆盖相应顶点的发现时间和完成时间所给出的区间。图中只画出了树边。若两个区间重叠，则其中一个嵌套在另一个之内，较小区间对应的顶点是较大区间对应的顶点的后代。（c）重绘 (a) 中的图，使所有树边和前向边都在一棵深度优先树内向下延伸，使所有回边都从后代向上指向祖先。

<a id="b28"></a>

<em>v</em>.<em>d</em> &lt; <em>u</em>.<em>d</em> 的情况与此类似，只需在上述论证中互换 <em>u</em> 和 <em>v</em> 的角色。▪

<a id="b29"></a>

> 推论 20.8（后代区间的嵌套）

<a id="b30"></a>

在图（有向图或无向图）<em>G</em> 的深度优先森林中，顶点 <em>v</em> 是顶点 <em>u</em> 的真后代，当且仅当 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em> &lt; <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>f</em>。

<a id="b31"></a>

证明　由[定理 20.7](clrs-20-3.md#b20) 直接得出。▪

<a id="b32"></a>

下一个定理给出了另一种重要的刻画，用来判断在深度优先森林中，一个顶点在什么条件下是另一个顶点的后代。

<a id="b33"></a>

> 定理 20.9（白色路径定理）

<a id="b34"></a>

在图（有向图或无向图）<em>G</em> = (<em>V</em>, <em>E</em>) 的深度优先森林中，顶点 <em>v</em> 是顶点 <em>u</em> 的后代，当且仅当在搜索发现 <em>u</em> 的时刻 <em>u</em>.<em>d</em>，存在一条从 <em>u</em> 到 <em>v</em> 且完全由白色顶点组成的路径。

<a id="b35"></a>

证明　⇒　若 <em>v</em> = <em>u</em>，则从 <em>u</em> 到 <em>v</em> 的路径上只有顶点 <em>u</em>。在给 <em>u</em>.<em>d</em> 赋值时，该顶点仍为白色。现在假设在深度优先森林中，<em>v</em> 是 <em>u</em> 的真后代。由[推论 20.8](clrs-20-3.md#b29) 可知 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em>，所以在时刻 <em>u</em>.<em>d</em>，<em>v</em> 为白色。由于 <em>v</em> 可以是 <em>u</em> 的任意后代，因此在时刻 <em>u</em>.<em>d</em>，深度优先森林中从 <em>u</em> 到 <em>v</em> 的唯一简单路径上的所有顶点都是白色的。

<a id="b36"></a>

⇐　假设在时刻 <em>u</em>.<em>d</em>，存在一条从 <em>u</em> 到 <em>v</em> 且所有顶点均为白色的路径，但 <em>v</em> 在深度优先树中没有成为 <em>u</em> 的后代。不失一般性，假设这条路径上除 <em>v</em> 外的所有顶点都成为 <em>u</em> 的后代。（否则，就取路径上没有成为 <em>u</em> 的后代且离 <em>u</em> 最近的顶点作为 <em>v</em>。）设 <em>w</em> 是该路径上 <em>v</em> 的前驱，则 <em>w</em> 是 <em>u</em> 的后代（实际上 <em>w</em> 和 <em>u</em> 可能是同一顶点）。根据[推论 20.8](clrs-20-3.md#b29)，有 <em>w</em>.<em>f</em> ≤ <em>u</em>.<em>f</em>。由于 <em>v</em> 必定在发现 <em>u</em> 之后、完成 <em>w</em> 之前被发现，因此 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em> &lt; <em>w</em>.<em>f</em> ≤ <em>u</em>.<em>f</em>。由[定理 20.7](clrs-20-3.md#b20) 可知，区间 \[<em>v.d</em>, <em>v.f</em>\] 完全包含在区间 \[<em>u.d</em>, <em>u.f</em>\] 中。于是又由[推论 20.8](clrs-20-3.md#b29) 得出，<em>v</em> 必定是 <em>u</em> 的后代。▪

<a id="b37"></a>

### 边的分类

<a id="b38"></a>

在深度优先搜索过程中对边进行分类，可以获得有关图的重要信息。例如，[第 20.4 节](clrs-20-4.md)将说明，一个有向图无环，当且仅当深度优先搜索不产生任何“回边”（[引理 20.11](clrs-20-4.md#b6)）。

<a id="b39"></a>

对图 <em>G</em> 做深度优先搜索得到的深度优先森林 <em>G</em><sub><em>π</em></sub> 中可以涉及 4 类边。1. 树边是深度优先森林 <em>G</em><sub><em>π</em></sub> 中的边。如果顶点 <em>v</em> 是在探索边 (<em>u</em>, <em>v</em>) 时首次被发现的，则边 (<em>u</em>, <em>v</em>) 为树边。

<a id="b40"></a>

2\. 回边是深度优先树中从顶点 <em>u</em> 指向其祖先 <em>v</em> 的边 (<em>u</em>, <em>v</em>)。有向图中可能出现的自环也归为回边。

<a id="b41"></a>

3\. 前向边是深度优先树中从顶点 <em>u</em> 指向其真后代 <em>v</em> 的非树边 (<em>u</em>, <em>v</em>)。

<a id="b42"></a>

4\. 横叉边是其余所有的边。它们可以连接同一棵深度优先树中互无祖先关系的两个顶点，也可以连接不同深度优先树中的顶点。

<a id="b43"></a>

在[图 20.4](clrs-20-3.md#b14) 和[图 20.5](clrs-20-3.md#b26) 中，边上的标记指明了边的类型。[图 20.5](clrs-20-3.md#b26)(c) 还展示了如何重画[图 20.5](clrs-20-3.md#b26)(a) 中的图，使所有树边和前向边都沿深度优先树向下，所有回边都向上。任何图都可以用这种方式重画。

<a id="b44"></a>

DFS 算法掌握的信息足以让它在遇到某些边时就确定其类型。关键在于，首次探索一条边 (<em>u</em>, <em>v</em>) 时，顶点 <em>v</em> 的颜色能反映出这条边的一些信息。

<a id="b45"></a>

1\. WHITE 表示树边，

<a id="b46"></a>

2\. GRAY 表示回边，

<a id="b47"></a>

3\. BLACK 表示前向边或横叉边。

<a id="b48"></a>

第一种情况由算法的定义立即可知。对于第二种情况，注意灰色顶点总是构成一条沿后代关系延伸的线性链，对应于当前尚未返回的各次 DFS-VISIT 调用构成的栈。灰色顶点的个数等于最近发现的顶点在深度优先森林中的深度加 1。深度优先搜索总是从深度最大的灰色顶点出发进行探索，因此一条到达其他灰色顶点的边必定到达了一个祖先。第三种情况涵盖了剩余的可能性。[练习 20.3-5](clrs-20-3.md#b62) 要求你证明，对于这样的边 (<em>u</em>, <em>v</em>)，若 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em>，它就是前向边，若 <em>u</em>.<em>d</em> &gt; <em>v</em>.<em>d</em>，它就是横叉边。

<a id="b49"></a>

根据下面的定理，在无向图的深度优先搜索中，绝不会出现前向边和横叉边。

<a id="b50"></a>

> 定理 20.10

<a id="b51"></a>

在无向图 <em>G</em> 的深度优先搜索中，<em>G</em> 的每条边要么是树边，要么是回边。

<a id="b52"></a>

证明　设 (<em>u</em>, <em>v</em>) 为 <em>G</em> 的任意一条边，不失一般性，假设 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em>。那么，由于 <em>v</em> 在 u 的邻接表中，在 <em>u</em> 为灰色期间，搜索必须先发现并完成对 <em>v</em> 的访问，才能完成对 <em>u</em> 的访问。若搜索首次探索边 (<em>u</em>, <em>v</em>) 时的方向为从 <em>u</em> 到 <em>v</em>，则在此之前 <em>v</em> 一直未被发现（为白色），否则搜索早已沿从 <em>v</em> 到 <em>u</em> 的方向探索过这条边。因此，(<em>u</em>, <em>v</em>) 成为树边。如果搜索首次探索 (<em>u</em>, <em>v</em>) 时的方向为从 <em>v</em> 到 <em>u</em>，那么 (<em>u</em>, <em>v</em>) 就是一条回边，因为必定存在一条由树边组成的从 <em>u</em> 到 <em>v</em> 的路径。▪

<a id="b53"></a>

由于在无向图中 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 实际上是同一条边，[定理 20.10](clrs-20-3.md#b50) 的证明告诉了我们如何对这条边分类。从一个顶点（必定为灰色）开始搜索时，如果相邻顶点为白色，那么这条边是树边，否则就是回边。

<a id="b54"></a>

接下来两节将应用上述关于深度优先搜索的定理。

<a id="b55"></a>

![Figure 20.6 A directed graph for use in Exercises 20.3-2 and 20.5-2.](../../assets/clrs/i11412.jpg)

<a id="b56"></a>

<strong>[图 20.6](clrs-20-3.md#b55)</strong> 供[练习 20.3-2](clrs-20-3.md#b59) 和[练习 20.5-2](clrs-20-5.md#b31) 使用的有向图。

<a id="b57"></a>

### 练习

<a id="b58"></a>

<strong>20.3-1</strong> 画一张 3 行 3 列的表，行和列的标号均为 WHITE、GRAY 和 BLACK。在每个单元格 (<em>i</em>, <em>j</em>) 中指出，在有向图的深度优先搜索过程中，是否可能在某一时刻存在一条从颜色为 <em>i</em> 的顶点指向颜色为 <em>j</em> 的顶点的边。对于每种可能存在的边，指出它可能属于哪些类型。再为无向图的深度优先搜索画一张这样的表。

[答案](clrs-sup-3-s-20-3-1.md#b0) · [手册](clrs-sup-2-s-20-3-1.md#b0)

<a id="b59"></a>

<strong>20.3-2</strong> 展示深度优先搜索在[图 20.6](clrs-20-3.md#b55) 所示图上的执行过程。假设 DFS 过程第 5～7 行的 <strong>for</strong> 循环按字母顺序考察各顶点，且每个邻接表也按字母顺序排列。给出每个顶点的发现时间和完成时间，并指出每条边的类型。

[答案](clrs-sup-3-s-20-3-2.md#b0) · [手册](clrs-sup-2-s-20-3-2.md#b0)

<a id="b60"></a>

<strong>20.3-3</strong> 给出[图 20.4](clrs-20-3.md#b14) 中深度优先搜索的括号结构。

[答案](clrs-sup-3-s-20-3-3.md#b0) · [手册](clrs-sup-2-s-20-3-3.md#b0)

<a id="b61"></a>

<strong>20.3-4</strong> 说明去掉 DFS-VISIT 的第 10 行后，DFS 过程仍产生相同的结果，从而证明每个顶点只用一位就足以存储其颜色。

[答案](clrs-sup-3-s-20-3-4.md#b0) · [手册](clrs-sup-2-s-20-3-4.md#b0)

<a id="b62"></a>

<strong>20.3-5</strong> 证明在有向图中，边 (<em>u</em>, <em>v</em>) 满足以下结论。

[答案](clrs-sup-3-s-20-3-5.md#b0) · [手册](clrs-sup-2-s-20-3-5.md#b0)

<a id="b63"></a>

a. 它是树边或前向边，当且仅当 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em> &lt; <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>f</em>。

<a id="b64"></a>

b. 它是回边，当且仅当 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> &lt; <em>u</em>.<em>f</em> ≤ <em>v</em>.<em>f</em>。

<a id="b65"></a>

c. 它是横叉边，当且仅当 <em>v</em>.<em>d</em> &lt; <em>v</em>.<em>f</em> &lt; <em>u</em>.<em>d</em> &lt; <em>u</em>.<em>f</em>。

<a id="b66"></a>

<strong>20.3-6</strong> 改写过程 DFS，用栈消除递归。

[答案](clrs-sup-3-s-20-3-6.md#b0) · [手册](clrs-sup-2-s-20-3-6.md#b0)

<a id="b67"></a>

<strong>20.3-7</strong> 给出下述猜想的一个反例。如果有向图 <em>G</em> 中存在一条从 <em>u</em> 到 <em>v</em> 的路径，并且在对 <em>G</em> 的一次深度优先搜索中有 <em>u</em>.<em>d</em> &lt; <em>v</em>.<em>d</em>，那么在生成的深度优先森林中，<em>v</em> 是 <em>u</em> 的后代。

[答案](clrs-sup-3-s-20-3-7.md#b0) · [手册](clrs-sup-2-s-20-3-7.md#b0)

<a id="b68"></a>

<strong>20.3-8</strong> 给出下述猜想的一个反例。如果有向图 <em>G</em> 中存在一条从 <em>u</em> 到 <em>v</em> 的路径，那么任何一次深度优先搜索都必定得到 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>f</em>。

[答案](clrs-sup-3-s-20-3-8.md#b0) · [手册](clrs-sup-2-s-20-3-8.md#b0)

<a id="b69"></a>

<strong>20.3-9</strong> 修改深度优先搜索的伪代码，使其打印出有向图 <em>G</em> 中的每条边及其类型。如果 <em>G</em> 是无向图，说明还需要做哪些修改（如果需要的话）。

[答案](clrs-sup-3-s-20-3-9.md#b0) · [手册](clrs-sup-2-s-20-3-9.md#b0)

<a id="b70"></a>

<strong>20.3-10</strong> 解释为什么有向图中的顶点 <em>u</em> 即使最终位于一棵只包含 <em>u</em> 的深度优先树中，<em>u</em> 在 <em>G</em> 中仍然可能既有入边又有出边。

[答案](clrs-sup-3-s-20-3-10.md#b0) · [手册](clrs-sup-2-s-20-3-10.md#b0)

<a id="b71"></a>

<strong>20.3-11</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 为连通无向图。给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，在 <em>G</em> 中求出一条路径，使其沿两个方向各恰好经过 <em>E</em> 中的每条边一次。假如你有大量的一分硬币，说明如何找到走出迷宫的路。

[答案](clrs-sup-3-s-20-3-11.md#b0) · [手册](clrs-sup-2-s-20-3-11.md#b0)

<a id="b72"></a>

<strong>20.3-12</strong> 说明如何对无向图 <em>G</em> 进行深度优先搜索以识别 <em>G</em> 的连通分量，使得深度优先森林中树的棵数等于 <em>G</em> 的连通分量数。更确切地说，说明如何修改深度优先搜索，使其给每个顶点 <em>v</em> 赋予一个介于 1 和 <em>k</em> 之间的整数标号 <em>v</em>.<em>cc</em>，其中 <em>k</em> 是 <em>G</em> 的连通分量数，且 <em>u</em>.<em>cc</em> = <em>v</em>.<em>cc</em> 当且仅当 <em>u</em> 和 <em>v</em> 属于同一个连通分量。

[答案](clrs-sup-3-s-20-3-12.md#b0) · [手册](clrs-sup-2-s-20-3-12.md#b0)

<a id="b73"></a>

★ 20.3-13 如果对所有顶点 <em>u</em>, <em>v</em> ∈ <em>V</em>，只要 <em>u</em> ⇝ <em>v</em> 就有 <em>G</em> 中至多存在一条从 <em>u</em> 到 <em>v</em> 的简单路径，则称有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 是单连通的。给出一个高效算法，判断有向图是否单连通。

[答案](clrs-sup-3-s-20-3-13.md#b0) · [手册](clrs-sup-2-s-20-3-13.md#b0)
