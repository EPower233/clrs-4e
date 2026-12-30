# 21.2 Kruskal 算法和 Prim 算法

原版第 769–778 页 · [English](../en/clrs-21-2.md) · [目录](../目录.md)

[讲义 · Kruskal](clrs-sup-1-l-21-3.md#b0) · [手册 · Kruskal](clrs-sup-2-l-21-3.md#b0) · [讲义 · Prim](clrs-sup-1-l-21-4.md#b0) · [手册 · Prim](clrs-sup-2-l-21-4.md#b0)

参校 · 中文第 3 版 · 23.2 Kruskal算法和Prim算法 · 第 380 页

<a id="b0"></a>

本节介绍的两个最小生成树算法都将通用方法具体化了。它们各用一条特定规则来确定 GENERIC-MST 第 3 行需要的安全边。在 Kruskal 算法中，集合 <em>A</em> 是一个森林，包含给定图的全部顶点。每次加入 <em>A</em> 的安全边总是图中连接两个不同分量的边中权重最小的一条。在 Prim 算法中，集合 <em>A</em> 构成一棵树。每次加入 <em>A</em> 的安全边总是连接该树与树外某个顶点的边中权重最小的一条。两个算法都假设输入图连通且采用邻接表表示。

<a id="b1"></a>

![Figure 21.4 The execution of Kruskal’s algorithm on the graph from Figure 21.1. Blue ed…](../../assets/credB1/fig-21-4.svg)

<a id="b2"></a>

<strong>[图 21.4](clrs-21-2.md#b1)</strong> Kruskal 算法在[图 21.1](clrs-21.md#b5) 所示的图上的执行过程。蓝色边属于正在逐步构造的森林 <em>A</em>。算法按权重从小到大的顺序考察各条边。红色箭头指向算法每一步正在考察的边。若该边连接森林中两棵不同的树，就将它加入森林，从而把这两棵树合并。

<a id="b3"></a>

### Kruskal 算法

<a id="b4"></a>

Kruskal 算法从连接森林中任意两棵树的所有边中，找出一条权重最小的边 (<em>u</em>, <em>v</em>)，作为加入正在生长的森林的安全边。用 <em>C</em><sub>1</sub> 和 <em>C</em><sub>2</sub> 表示由 (<em>u</em>, <em>v</em>) 连接的两棵树。由于 (<em>u</em>, <em>v</em>) 一定是连接 <em>C</em><sub>1</sub> 与另一棵树的一条轻边，由[推论 21.2](clrs-21-1.md#b28) 可知，(<em>u</em>, <em>v</em>) 是 <em>C</em><sub>1</sub> 的一条安全边。Kruskal 算法是贪心算法，因为它每一步都向森林中加入一条权重尽可能小的边。

<a id="b5"></a>

![Figure 21.4, continued Further steps in the execution of Kruskal’s algorithm.](../../assets/credB1/fig-21-4-cont.svg)

<a id="b6"></a>

[图 21.4](clrs-21-2.md#b1)（续）　Kruskal 算法执行过程的后续步骤。

<a id="b7"></a>

与[第 19.1 节](clrs-19-1.md)中计算连通分量的算法一样，过程 [MST-KRUSKAL](clrs-21-2.md#b9) 使用不相交集合数据结构来维护若干互不相交的元素集合。每个集合包含当前森林中一棵树的所有顶点。操作 FIND-SET(<em>u</em>) 返回包含 <em>u</em> 的集合的代表元素。因此，要判断两个顶点 <em>u</em> 和 <em>v</em> 是否属于同一棵树，只需检查 FIND-SET(<em>u</em>) 是否等于 FIND-SET(<em>v</em>)。Kruskal 算法调用 UNION 过程来合并树。

<a id="b8"></a>

[图 21.4](clrs-21-2.md#b1) 展示了 Kruskal 算法的工作原理。第 1～3 行将集合 <em>A</em> 初始化为空集，并创建 |<em>V</em>| 棵树，每个顶点各自构成一棵树。第 6～9 行的 <strong>for</strong> 循环按权重从小到大的顺序检查各条边。对于每条边 (<em>u</em>, <em>v</em>)，循环检查其端点 <em>u</em> 和 <em>v</em> 是否属于同一棵树。如果是，那么把边 (<em>u</em>, <em>v</em>) 加入森林就会产生环，因此忽略这条边。否则，两个顶点属于不同的树。这时，第 8 行将边 (<em>u</em>, <em>v</em>) 加入 <em>A</em>，第 9 行合并两棵树的顶点集。

<a id="b9"></a>

```
MST-KRUSKAL(G, w)
 1  A = Ø
 2  for each vertex v ∈ G.V
 3      MAKE-SET(v)
 4  create a single list of the edges in G.E
 5  sort the list of edges into monotonically increasing order by weight w
 6  for each edge (u, v) taken from the sorted list in order
 7      if FIND-SET(u) ≠ FIND-SET(v)
 8          A = A ∪ {(u, v)}
 9          UNION(u, v)
10  return A
```

<a id="b10"></a>

Kruskal 算法在图 <em>G</em> = (<em>V</em>, <em>E</em>) 上的运行时间取决于不相交集合数据结构的具体实现。假设使用[第 19.3 节](clrs-19-3.md)中的不相交集合森林实现，并采用按秩合并和路径压缩启发式策略，因为这是已知渐近速度最快的实现。第 1 行初始化集合 <em>A</em> 需要 <em>O</em>(1) 时间，第 4 行将所有边汇集为一个表需要 <em>O</em>(<em>V</em> + <em>E</em>) 时间（由于 <em>G</em> 连通，这就是 <em>O</em>(E)），第 5 行对边排序需要 <em>O</em>(<em>E</em> lg <em>E</em>) 时间。（稍后再计入第 2～3 行的 <strong>for</strong> 循环中 |<em>V</em>| 次 MAKE-SET 操作的代价。）第 6～9 行的 <strong>for</strong> 循环在不相交集合森林上执行 <em>O</em>(<em>E</em>) 次 FIND-SET 和 UNION 操作。加上 |<em>V</em>| 次 MAKE-SET 操作，这些不相交集合操作共需 <em>O</em>((<em>V</em> + <em>E</em>) α(<em>V</em>)) 时间，其中 α 是[第 19.4 节](clrs-19-4.md)定义的增长极慢的函数。由于假设 <em>G</em> 连通，有 |<em>E</em>| ≥ |<em>V</em>| − 1，因此不相交集合操作需要 <em>O</em>(<em>E</em> α(<em>V</em>)) 时间。此外，由于 α(|<em>V</em>|) = <em>O</em>(lg <em>V</em>) = <em>O</em>(lg <em>E</em>)，Kruskal 算法的总运行时间为 <em>O</em>(<em>E</em> lg <em>E</em>)。注意到 |<em>E</em>| &lt; |<em>V</em>|<sup>2</sup>，可得 lg |<em>E</em>| = <em>O</em>(lg <em>V</em>)，因而可将 Kruskal 算法的运行时间重新表述为 <em>O</em>(<em>E</em> lg <em>V</em>)。

<a id="b11"></a>

### Prim 算法

<a id="b12"></a>

与 Kruskal 算法一样，Prim 算法也是[第 21.1 节](clrs-21-1.md)中构造最小生成树的通用方法的一个特例。Prim 算法的运行方式与[第 22.3 节](clrs-22-3.md)将介绍的求图中最短路径的 Dijkstra 算法非常相似。Prim 算法有一个特点，即集合 <em>A</em> 中的边始终构成一棵树。如[图 21.5](clrs-21-2.md#b13) 所示，这棵树从任意选定的根顶点 r 开始生长，直到覆盖 <em>V</em> 中的所有顶点。每一步都向树 A 中加入一条轻边，将 <em>A</em> 与一个孤立顶点连接起来。所谓孤立顶点，是指没有 <em>A</em> 中的边与之关联的顶点。由[推论 21.2](clrs-21-1.md#b28) 可知，按这一规则加入的边都是 <em>A</em> 的安全边。因此，算法终止时，<em>A</em> 中的边构成一棵最小生成树。这种策略是贪心的，因为每一步加入的边都使树的权重增量尽可能小。

<a id="b13"></a>

![Figure 21.5 The execution of Prim’s algorithm on the graph from Figure 21.1. The root v…](../../assets/credB1/fig-21-5.svg)

<a id="b14"></a>

<strong>[图 21.5](clrs-21-2.md#b13)</strong> Prim 算法在[图 21.1](clrs-21.md#b5) 所示图上的执行过程。根顶点为 <em>a</em>。蓝色顶点和边属于正在生长的树，浅褐色顶点尚未加入树中。算法的每一步都由树中的顶点确定图的一个割，然后将一条跨越该割的轻边加入树中。新加入树中的边和顶点用橙色突出显示。例如，在第二步（图 (c)）中，算法可以选择将边 (<em>b</em>, <em>c</em>) 或边 (<em>a</em>, <em>h</em>) 加入树中，因为两者都是跨越该割的轻边。

<a id="b15"></a>

在下面的过程 MST-PRIM 中，算法的输入是连通图 <em>G</em> 以及待构造的最小生成树的根 <em>r</em>。为了高效地选择一条新边加入树 <em>A</em>，算法根据 <em>key</em> 属性维护一个最小优先队列 <em>Q</em>，其中包含所有尚未加入树的顶点。对于每个顶点 <em>v</em>，属性 <em>v</em>.<em>key</em> 是连接 <em>v</em> 与树中某一顶点的所有边的最小权重。按照约定，如果不存在这样的边，则 <em>v</em>.<em>key</em> = ∞。属性 <em>v</em>.π 指明 <em>v</em> 在树中的父结点。算法按下式隐式地维护 GENERIC-MST 中的集合 <em>A</em>

<a id="b16"></a>

$$
A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\}  - Q\} ,\allowbreak
$$

<a id="b17"></a>

其中，我们把 <em>Q</em> 中的顶点看作一个集合。算法终止时，最小优先队列 <em>Q</em> 为空，因而 <em>G</em> 的最小生成树 <em>A</em> 为

<a id="b18"></a>

$$
A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\} \} .
$$

<a id="b19"></a>

```
MST-PRIM(G, w, r)
 1  for each vertex u ∈ G.V
 2      u.key = ∞
 3      u.π = NIL
 4  r.key = 0
 5  Q = Ø
 6  for each vertex u ∈ G.V
 7      INSERT(Q, u)
 8  while Q ≠ Ø
 9      u = EXTRACT-MIN(Q)   // add u to the tree
10      for each vertex  v in G.Adj[u]   // update keys of  u’s non-tree neighbors
11          if v ∈ Q and w(u, v) < v.key
12              v.π = u
13              v.key = w(u, v)
14              DECREASE-KEY(Q, v, w(u, v))
```

<a id="b20"></a>

[图 21.5](clrs-21-2.md#b13) 展示了 Prim 算法的工作原理。第 1～7 行将每个顶点的键设为 ∞（根 <em>r</em> 除外，它的键设为 0，以便首先处理它），将每个顶点的父结点设为 NIL，并将每个顶点插入最小优先队列 <em>Q</em>。算法维护的循环不变式包含以下三个部分。

<a id="b21"></a>

> 在第 8～14 行的 <strong>while</strong> 循环每次迭代之前，

<a id="b22"></a>

$$
1. A = \{ (v,\allowbreak  v.\pi ) : v \in  V - \{ r\}  - Q\} .
$$

<a id="b23"></a>

2\. 已经加入最小生成树的顶点恰好是 <em>V</em> − <em>Q</em> 中的顶点。

<a id="b24"></a>

3\. 对于所有顶点 <em>v</em> ∈ <em>Q</em>，若 <em>v</em>.π ≠ NIL，则 <em>v</em>.<em>key</em> &lt; ∞，且 <em>v</em>.<em>key</em> 是一条轻边 (<em>v</em>, <em>v</em>.π) 的权重，该边连接 <em>v</em> 和某个已加入最小生成树的顶点。

<a id="b25"></a>

第 9 行找出一个顶点 <em>u</em> ∈ <em>Q</em>，它与一条跨越割 (<em>V</em> – <em>Q</em>, <em>Q</em>) 的轻边关联（第一次迭代除外，此时由第 4～7 行可知 <em>u</em> = <em>r</em>）。从集合 <em>Q</em> 中移除 <em>u</em>，就将它加入了树的顶点集 <em>V</em> – <em>Q</em>，从而把边 (<em>u</em>, <em>u</em>.π) 加入 <em>A</em>。第 10～14 行的 <strong>for</strong> 循环更新每个与 <em>u</em> 邻接但尚未加入树的顶点 <em>v</em> 的 <em>key</em> 等属性，从而保持循环不变式的第三部分。每当第 13 行更新 <em>v</em>.<em>key</em> 时，第 14 行就调用 DECREASE-KEY，通知最小优先队列 <em>v</em> 的键已发生变化。

<a id="b26"></a>

Prim 算法的运行时间取决于最小优先队列 <em>Q</em> 的具体实现。可以用二叉最小堆（见[第 6 章](clrs-6.md)）实现 <em>Q</em>，其中要包含在顶点与其对应的堆元素之间进行映射的方法。过程 BUILD-MIN-HEAP 可以在 <em>O</em>(<em>V</em>) 时间内完成第 5～7 行的工作。事实上，连 BUILD-MIN-HEAP 都无须调用。只需把 <em>r</em> 的键放在最小堆的根结点处，由于其他所有键都为 ∞，可以将它们放在最小堆的其他任意位置。<strong>while</strong> 循环的循环体执行 |<em>V</em>| 次，由于每次 EXTRACT-MIN 操作需要 <em>O</em>(lg <em>V</em>) 时间，所有 EXTRACT-MIN 调用共需 <em>O</em>(<em>V</em> lg <em>V</em>) 时间。第 10～14 行的 <strong>for</strong> 循环总共执行 <em>O</em>(<em>E</em>) 次，因为所有邻接表的长度之和为 2 |<em>E</em>|。在 <strong>for</strong> 循环中，若为每个顶点保留一位来指示它是否属于 <em>Q</em>，并在将其从 <em>Q</em> 中移除时更新这一位，那么第 11 行检查顶点是否属于 <em>Q</em> 只需常数时间。第 14 行每次调用 DECREASE-KEY 需要 <em>O</em>(lg <em>V</em>) 时间。因此，Prim 算法的总运行时间为 <em>O</em>(<em>V</em> lg <em>V</em> + <em>E</em> lg <em>V</em>) = <em>O</em>(<em>E</em> lg <em>V</em>)，这与我们实现的 Kruskal 算法的渐近运行时间相同。

<a id="b27"></a>

用斐波那契堆（见第 478 页）实现最小优先队列，可以进一步改进 Prim 算法的渐近运行时间。如果斐波那契堆中有 |<em>V</em>| 个元素，那么一次 EXTRACT-MIN 操作需要 <em>O</em>(lg <em>V</em>) 摊还时间，每次 INSERT 和 DECREASE-KEY 操作只需 <em>O</em>(1) 摊还时间。因此，使用斐波那契堆实现最小优先队列 <em>Q</em>，可以将 Prim 算法的运行时间改进到 <em>O</em>(<em>E</em>+<em>V</em> lg <em>V</em>)。

<a id="b28"></a>

### 练习

<a id="b29"></a>

<strong>21.2-1</strong> 对于同一个输入图 <em>G</em>，Kruskal 算法可能返回不同的生成树，具体取决于对边排序时如何处理权重相同的边。证明对于 <em>G</em> 的每棵最小生成树 <em>T</em>，都存在一种在 Kruskal 算法中对 <em>G</em> 的边排序的方式，使得算法返回 <em>T</em>。

[答案](clrs-sup-3-s-21-2-1.md#b0) · [手册](clrs-sup-2-s-21-2-1.md#b0)

<a id="b30"></a>

<strong>21.2-2</strong> 给出 Prim 算法的一种简单实现，当图 <em>G</em> = (<em>V</em>, <em>E</em>) 用邻接矩阵表示时，其运行时间为 <em>O</em>(<em>V</em><sup>2</sup>)。

[答案](clrs-sup-3-s-21-2-2.md#b0) · [手册](clrs-sup-2-s-21-2-2.md#b0)

<a id="b31"></a>

<strong>21.2-3</strong> 对于满足 |<em>E</em>| = Θ(<em>V</em>) 的稀疏图 <em>G</em> = (<em>V</em>, <em>E</em>)，用斐波那契堆实现的 Prim 算法是否在渐近意义下快于用二叉堆实现的版本？对于满足 |<em>E</em>| = Θ(<em>V</em><sup>2</sup>) 的稠密图，情况又如何？要使斐波那契堆实现在渐近意义下快于二叉堆实现，|<em>E</em>| 和 |<em>V</em>| 的大小必须满足什么关系？

[答案](clrs-sup-3-s-21-2-3.md#b0) · [手册](clrs-sup-2-s-21-2-3.md#b0)

<a id="b32"></a>

<strong>21.2-4</strong> 假设图中所有边的权重都是从 1 到 |<em>V</em>| 的整数。你能使 Kruskal 算法运行得多快？如果边的权重是从 1 到 <em>W</em> 的整数，其中 <em>W</em> 为某个常数，情况又如何？

[答案](clrs-sup-3-s-21-2-4.md#b0) · [手册](clrs-sup-2-s-21-2-4.md#b0)

<a id="b33"></a>

<strong>21.2-5</strong> 假设图中所有边的权重都是从 1 到 |<em>V</em>| 的整数。你能使 Prim 算法运行得多快？如果边的权重是从 1 到 <em>W</em> 的整数，其中 <em>W</em> 为某个常数，情况又如何？

[答案](clrs-sup-3-s-21-2-5.md#b0) · [手册](clrs-sup-2-s-21-2-5.md#b0)

<a id="b34"></a>

<strong>21.2-6</strong> Borden 教授提出了一种计算最小生成树的新分治算法，具体如下。给定图 <em>G</em> = (<em>V</em>, <em>E</em>)，将顶点集 <em>V</em> 划分为两个集合 <em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub>，使 |<em>V</em><sub>1</sub>| 与 |<em>V</em><sub>2</sub>| 至多相差 1。设 <em>E</em><sub>1</sub> 为两个端点都在 <em>V</em><sub>1</sub> 中的边的集合，<em>E</em><sub>2</sub> 为两个端点都在 <em>V</em><sub>2</sub> 中的边的集合。在两个子图 <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub>, <em>E</em><sub>1</sub>) 和 <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub>, <em>E</em><sub>2</sub>) 上分别递归地求解最小生成树问题。最后，从 <em>E</em> 中选择一条跨越割 (<em>V</em><sub>1</sub>, <em>V</em><sub>2</sub>) 的权重最小的边，用它将得到的两棵最小生成树合并为一棵生成树。

[答案](clrs-sup-3-s-21-2-6.md#b0) · [手册](clrs-sup-2-s-21-2-6.md#b0)

<a id="b35"></a>

说明该算法能正确计算 <em>G</em> 的一棵最小生成树，或者给出一个算法失败的例子。

<a id="b36"></a>

★ 21.2-7 假设图中边的权重均匀分布在半开区间 \[0, 1) 上。在 Kruskal 算法和 Prim 算法中，你能让哪一个运行得更快？

[答案](clrs-sup-3-s-21-2-7.md#b0) · [手册](clrs-sup-2-s-21-2-7.md#b0)

<a id="b37"></a>

★ 21.2-8 假设已经求出了图 <em>G</em> 的一棵最小生成树。向 <em>G</em> 中添加一个新顶点及与之关联的边后，你能多快地更新这棵最小生成树？

[答案](clrs-sup-3-s-21-2-8.md#b0) · [手册](clrs-sup-2-s-21-2-8.md#b0)
