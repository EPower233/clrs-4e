# 20.2 广度优先搜索

原版第 724–735 页 · [English](../en/clrs-20-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-20-2.md#b0) · [手册](clrs-sup-2-l-20-2.md#b0)

参校 · 中文第 3 版 · 22.2 广度优先搜索 · 第 357 页

<a id="b0"></a>

广度优先搜索是最简单的图搜索算法之一，也是许多重要图算法的原型。Prim 的最小生成树算法（[第 21.2 节](clrs-21-2.md)）和 Dijkstra 的单源最短路径算法（[第 22.3 节](clrs-22-3.md)）都使用了类似于广度优先搜索的思想。

<a id="b1"></a>

给定图 <em>G</em> = (<em>V</em>, <em>E</em>) 和指定的源顶点 <em>s</em>，广度优先搜索系统地探索 <em>G</em> 的各条边，以“发现”从 <em>s</em> 可达的每个顶点。它计算从 <em>s</em> 到每个可达顶点的距离，其中到顶点 <em>v</em> 的距离等于从 <em>s</em> 到 <em>v</em> 所需经过的最少边数。广度优先搜索还生成一棵以 <em>s</em> 为根、包含所有可达顶点的“广度优先树”。对于从 <em>s</em> 可达的任一顶点 <em>v</em>，广度优先树中从 <em>s</em> 到 <em>v</em> 的简单路径对应于 <em>G</em> 中从 <em>s</em> 到 <em>v</em> 的一条最短路径，即所含边数最少的路径。该算法既适用于有向图，也适用于无向图。

<a id="b2"></a>

广度优先搜索之所以得名，是因为它沿着已发现顶点与未发现顶点之间的整个分界面均匀地向外推进搜索前沿。可以把它发现顶点的过程想象成从源顶点向外扩散的一波波波浪。也就是说，算法从 <em>s</em> 出发，先发现 <em>s</em> 的所有邻居，它们的距离均为 1。随后发现距离为 2 的所有顶点，再发现距离为 3 的所有顶点，依此类推，直到发现从 <em>s</em> 可达的每个顶点。

<a id="b3"></a>

为了跟踪一波波顶点，广度优先搜索可以按顶点与源顶点的距离，分别用不同的数组或链表存放各个距离上的顶点。实际做法是只使用一个先进先出队列（见[第 10.1.3 节](clrs-10-1.md#b16)），其中先是一些距离为 <em>k</em> 的顶点，后面还可能跟着一些距离为 <em>k</em> + 1 的顶点。因此，在任一时刻，队列中的顶点都来自相邻的两波。

<a id="b4"></a>

为了跟踪搜索进度，广度优先搜索将每个顶点染成白色、灰色或黑色。最初，所有顶点都是白色的，从源顶点 <em>s</em> 不可达的顶点始终保持白色。搜索过程中第一次遇到从 <em>s</em> 可达的顶点时，就称该顶点被发现，此时它变成灰色，表示它现在位于搜索前沿，即已发现顶点和未发现顶点之间的分界处。队列中存放着所有灰色顶点。最终，一个灰色顶点的所有边都会被探索，它的所有邻居也都会被发现。一旦某个顶点的所有边都已探索完毕，该顶点就落在搜索前沿的后方，颜色也从灰色变为黑色。[<sup>1</sup>](clrs-20-notes.md#b4)

<a id="b5"></a>

广度优先搜索会构造一棵广度优先树，最初树中只有根，即源顶点 <em>s</em>。每当搜索在扫描灰色顶点 <em>u</em> 的邻接表时发现一个白色顶点 <em>v</em>，就把顶点 <em>v</em> 和边 (<em>u</em>, <em>v</em>) 加入树中。我们称 <em>u</em> 是广度优先树中 <em>v</em> 的前驱或父结点。由于从 <em>s</em> 可达的每个顶点至多被发现一次，故从 <em>s</em> 可达的每个顶点都恰有一个父结点。（有一个例外：<em>s</em> 是广度优先树的根，因此没有父结点。）与通常一样，广度优先树中的祖先和后代关系都是相对于根 <em>s</em> 定义的。若 <em>u</em> 位于树中从根 <em>s</em> 到顶点 <em>v</em> 的简单路径上，则 <em>u</em> 是 <em>v</em> 的祖先，<em>v</em> 是 <em>u</em> 的后代。

<a id="b6"></a>

广度优先搜索过程 [BFS](clrs-20-2.md#b15) 假定图 <em>G</em> = (<em>V</em>, <em>E</em>) 采用邻接表表示。它用 <em>Q</em> 表示队列，并为图中每个顶点 <em>v</em> 增设三个属性：

<a id="b7"></a>

- <em>v</em>.<em>color</em> 是 <em>v</em> 的颜色，取值为 WHITE、GRAY 或 BLACK。

<a id="b8"></a>

- <em>v</em>.<em>d</em> 存放算法计算出的从源顶点 <em>s</em> 到 <em>v</em> 的距离。

<a id="b9"></a>

- <em>v</em>.<em>π</em> 是 <em>v</em> 在广度优先树中的前驱。若 <em>v</em> 因为是源顶点或尚未被发现而没有前驱，则 <em>v</em>.<em>π</em> NIL。

> 校注　第二句末的 v.π 和 NIL 之间没有比较符号。对照 BFS 的初始化步骤，此处表示 v.π = NIL。

<a id="b10"></a>

[图 20.3](clrs-20-2.md#b18) 展示了 BFS 在一个无向图上的执行过程。

<a id="b11"></a>

BFS 过程的工作原理如下。第 1～4 行将源顶点 <em>s</em> 以外的每个顶点都染成白色，对其中每个顶点 <em>u</em> 设置 <em>u</em>.<em>d</em> = ∞，并把它们的父结点都设为 NIL。由于源顶点 <em>s</em> 总是第一个被发现的顶点，第 5～7 行把 <em>s</em> 染成灰色，将 <em>s</em>.<em>d</em> 设为 0，并将 <em>s</em> 的前驱设为 NIL。第 8～9 行创建队列 <em>Q</em>，初始时队列中只有源顶点。

<a id="b12"></a>

只要还存在灰色顶点，第 10～18 行的 <strong>while</strong> 循环就会继续迭代。灰色顶点位于搜索前沿，即已经发现但邻接表尚未检查完毕的顶点。这个 <strong>while</strong> 循环维持以下不变式：

<a id="b13"></a>

> 在第 10 行执行测试时，队列 <em>Q</em> 中的顶点恰好构成灰色顶点的集合。

<a id="b14"></a>

虽然我们不会用这个循环不变式来证明正确性，但很容易看出，它在第一次迭代之前成立，且循环的每次迭代都维持这一不变式。在第一次迭代之前，唯一的灰色顶点也是 <em>Q</em> 中唯一的顶点，即源顶点 <em>s</em>。第 11 行确定队列 <em>Q</em> 队头的灰色顶点 <em>u</em>，并将它从 <em>Q</em> 中移除。第 12～17 行的 <strong>for</strong> 循环逐一考察 <em>u</em> 的邻接表中的每个顶点 <em>v</em>。如果 <em>v</em> 是白色的，它就尚未被发现，过程通过执行第 14～17 行来发现它。这几行将顶点 <em>v</em> 染成灰色，把 <em>v</em> 的距离 <em>v</em>.<em>d</em> 设为 <em>u</em>.<em>d</em> + 1，将 <em>u</em> 记为 <em>v</em> 的父结点 <em>v</em>.<em>π</em>，并把 <em>v</em> 放到队列 <em>Q</em> 的队尾。检查完 <em>u</em> 的邻接表中的所有顶点后，过程在第 18 行将 <em>u</em> 染成黑色，表示 <em>u</em> 现在已在搜索前沿的后方。循环不变式得以维持，是因为每当把一个顶点染成灰色（第 14 行）时，也会将它入队（第 17 行），每当一个顶点出队（第 11 行）时，也会将它染成黑色（第 18 行）。

<a id="b15"></a>

```
BFS(G, s)
 1  for each vertex u ∈ G.V – {s}
 2      u.color = WHITE
 3      u.d = ∞
 4      u.π NIL
 5  s.color = GRAY
 6  s.d = 0
 7  s.π NIL
 8  Q = Ø
 9  ENQUEUE(Q, s)
10  while Q ≠ Ø
11      u = DEQUEUE(Q)
12      for each vertex v in G.Adj[u]   // search the neighbors of u
13          if v.color == WHITE   // is v being discovered now?
14              v.color = GRAY
15              v.d = u.d + 1
16              v.π = u
17              ENQUEUEd(Q, v)   // v is now on the frontier
18      u.color = BLACK   // u is now behind the frontier
```

<a id="b16"></a>

广度优先搜索的结果可能取决于第 12 行访问给定顶点的邻居的次序。广度优先树可能随之变化，但算法计算出的距离 <em>d</em> 不会改变。（见[练习 20.2-5](clrs-20-2.md#b70)。）

<a id="b17"></a>

只需做一个简单的修改，就能让 BFS 过程在许多情况下不等队列 <em>Q</em> 变空就终止。由于每个顶点至多被发现一次，并且仅在被发现时才会被赋予有限的 <em>d</em> 值，因此一旦每个顶点的 <em>d</em> 值都有限，算法就可以终止。如果 BFS 记录已发现的顶点数，那么只要队列 <em>Q</em> 为空或者全部 |<em>V</em> | 个顶点都已被发现，就可以终止。

<a id="b18"></a>

![Figure 20.3 The operation of BFS on an undirected graph. Each part shows the graph and …](../../assets/credB1/fig-20-3.svg)

<a id="b19"></a>

<strong>[图 20.3](clrs-20-2.md#b18)</strong> BFS 在一个无向图上的执行过程。各分图展示了第 10～18 行的 <strong>while</strong> 循环每次迭代开始时图和队列 <em>Q</em> 的状态。顶点的距离标在图中各顶点内部以及队列中各顶点下方。棕色区域围住搜索前沿，它由队列中的顶点组成。浅蓝色区域围住搜索前沿后方已经出队的顶点。各分图用橙色突出显示前一次迭代中出队的顶点和新加入广度优先树的边（如果有的话）。蓝色的边属于迄今已构造出的广度优先树。

<a id="b20"></a>

### 分析

<a id="b21"></a>

在证明广度优先搜索的各种性质之前，先来做一件比较容易的事，分析它在输入图 <em>G</em> = (<em>V</em>, <em>E</em>) 上的运行时间。我们采用[第 16.1 节](clrs-16-1.md)介绍的聚合分析。初始化以后，广度优先搜索再也不会把顶点染成白色，因此第 13 行的测试保证每个顶点至多入队一次，从而也至多出队一次。入队和出队操作都只需 <em>O</em>(1) 时间，因此队列操作所用的总时间为 <em>O</em>(<em>V</em>)。由于该过程仅在顶点出队时才扫描它的邻接表，故每个邻接表至多被扫描一次。全部 |<em>V</em> | 个邻接表的长度之和为 Θ(<em>E</em>)，因此扫描邻接表所用的总时间为 <em>O</em>(<em>V</em> + <em>E</em>)。初始化的开销为 <em>O</em>(<em>V</em>)，故 BFS 过程的总运行时间为 <em>O</em>(<em>V</em> + <em>E</em>)。由此可见，广度优先搜索的运行时间与 <em>G</em> 的邻接表表示的规模成线性关系。

<a id="b22"></a>

### 最短路径

<a id="b23"></a>

现在来看为什么广度优先搜索能找到从给定源顶点 <em>s</em> 到图中每个顶点的最短距离。将从 <em>s</em> 到 <em>v</em> 的最短路径距离 δ(<em>s</em>, <em>v</em>) 定义为从顶点 <em>s</em> 到顶点 <em>v</em> 的所有路径中所含边数的最小值。若不存在从 <em>s</em> 到 <em>v</em> 的路径，则 δ(<em>s</em>, <em>v</em>) = ∞。我们称从 <em>s</em> 到 <em>v</em> 的一条长度为 δ(<em>s</em>, <em>v</em>) 的路径为从 <em>s</em> 到 <em>v</em> 的一条最短路径[<sup>2</sup>](clrs-20-notes.md#b5)。在证明广度优先搜索能正确计算最短路径距离之前，先来研究最短路径距离的一个重要性质。

<a id="b24"></a>

> 引理 20.1

<a id="b25"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图或无向图，<em>s</em> ∈ <em>V</em> 是任意顶点。那么，对于任意边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，有

<a id="b26"></a>

$$
δ(s,\allowbreak  v) \le  δ(s,\allowbreak  u) + 1.
$$

<a id="b27"></a>

证明　如果从 <em>s</em> 可达 <em>u</em>，那么也可达 <em>v</em>。在这种情况下，从 <em>s</em> 到 <em>v</em> 的最短路径不可能长于从 <em>s</em> 到 <em>u</em> 的最短路径后再接上边 (<em>u</em>, <em>v</em>) 所得到的路径，因此不等式成立。如果从 <em>s</em> 不可达 <em>u</em>，那么 δ(<em>s</em>, <em>u</em>) = ∞，不等式也成立。▪

<a id="b28"></a>

我们的目标是证明，对于每个顶点 <em>v</em> ∈ <em>V</em>，过程 BFS 都能正确地算出 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。首先证明 <em>v</em>.<em>d</em> 是 δ(<em>s</em>, <em>v</em>) 的上界。

<a id="b29"></a>

> 引理 20.2

<a id="b30"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图或无向图，假设从给定的源顶点 <em>s</em> ∈ <em>V</em> 出发在 <em>G</em> 上运行 BFS。那么，对每个顶点 <em>v</em> ∈ <em>V</em>，BFS 计算出的值 <em>v</em>.<em>d</em> 在任何时刻（包括终止时）都满足 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)。

<a id="b31"></a>

证明　直观上，这个引理是成立的，因为赋给 <em>v</em>.<em>d</em> 的任何有限值都等于从 <em>s</em> 到 <em>v</em> 的某条路径上的边数。形式化证明对 ENQUEUE 操作的次数进行归纳。归纳假设为，对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)。

<a id="b32"></a>

归纳的基本情形是 BFS 第 9 行刚将 <em>s</em> 入队后的状态。此时归纳假设成立，因为 <em>s</em>.<em>d</em> = 0 = δ(<em>s</em>, <em>s</em>)，且对所有 <em>v</em> ∈ <em>V</em> – {<em>s</em>} 都有 <em>v</em>.<em>d</em> = 1 ∞ δ(<em>s</em>, <em>v</em>)。

> 校注　原页将距离关系排成了“1 ∞ δ(s, v)”。在源点刚入队时，其他顶点的距离估计均为无穷大，应按 v.d = ∞ ≥ δ(s, v) 理解。

<a id="b33"></a>

在归纳步骤中，考虑从顶点 <em>u</em> 开始搜索时发现的一个白色顶点 <em>v</em>。由归纳假设可知 <em>u</em>.<em>d</em> ≥ δ(<em>s</em>, <em>u</em>)。由第 15 行的赋值操作和[引理 20.1](clrs-20-2.md#b24) 可得

<a id="b34"></a>

$$
\begin{aligned}v.d &= u.d + 1\\&\ge  δ(s,\allowbreak  u) + 1\\&\ge  δ(s,\allowbreak  v).\end{aligned}
$$

<a id="b35"></a>

接着将顶点 <em>v</em> 入队。由于它同时被着为灰色，而第 14–17 行只对白色顶点执行，所以它绝不会再次入队。因此，<em>v</em>.<em>d</em> 的值不再改变，归纳假设得以保持。▪

<a id="b36"></a>

为了证明 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，首先更精确地说明队列 <em>Q</em> 在 BFS 执行期间如何工作。下面的引理表明，在任意时刻，队列中各顶点的 <em>d</em> 值要么全都相同，要么构成形如 〈<em>k</em>, <em>k</em>, … , <em>k</em>, <em>k</em> + 1, <em>k</em> + 1, … , <em>k</em> + 1〉 的序列，其中 <em>k</em> ≥ 0 是某个整数。

<a id="b37"></a>

> 引理 20.3

<a id="b38"></a>

假设在图 <em>G</em> = (<em>V</em>, <em>E</em>) 上执行 BFS 的过程中，队列 <em>Q</em> 包含顶点 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>r</em></sub>〉，其中 <em>v</em><sub>1</sub> 是 <em>Q</em> 的队头，<em>v</em><sub><em>r</em></sub> 是队尾。那么，<em>v</em><sub><em>r</em></sub>.<em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em> + 1，且对于 <em>i</em> = 1, 2，…，<em>r</em> – 1，都有 <em>v</em><sub><em>i</em></sub>.<em>d</em> ≤ <em>v</em><sub><em>i</em>+1</sub>.<em>d</em>。

<a id="b39"></a>

证明　对队列操作的次数进行归纳。初始时，队列中只含有 <em>s</em>，引理显然成立。

<a id="b40"></a>

在归纳步骤中，必须证明，无论是将一个顶点出队还是将一个顶点入队，引理在操作后都成立。先考察出队操作。队头 <em>v</em><sub>1</sub> 出队时，<em>v</em><sub>2</sub> 成为新队头。（如果队列变空，引理就空真。）根据归纳假设，<em>v</em><sub>1</sub>.<em>d</em> ≤ <em>v</em><sub>2</sub>.<em>d</em>。于是有 <em>v</em><sub><em>r</em></sub>.<em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em>+1 ≤ <em>v</em><sub>2</sub>.<em>d</em> + 1，其余不等式不受影响。因此，以 <em>v</em><sub>2</sub> 为新队头时引理成立。

<a id="b41"></a>

现在考察入队操作。当 BFS 第 17 行把顶点 <em>v</em> 加入含有顶点 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>r</em></sub>〉 的队列时，入队的顶点成为 <em>v</em><sub><em>r</em>+1</sub>。如果 <em>v</em> 入队前队列为空，那么 <em>v</em> 入队后就有 <em>r</em> = 1，引理显然成立。现在假设 <em>v</em> 入队时队列非空。此时，过程最近一次从队列 <em>Q</em> 中移除的顶点是 <em>u</em>，当前正在扫描它的邻接表。就在移除 <em>u</em> 之前，有 <em>u</em> = <em>v</em><sub>1</sub>，且归纳假设成立，因此 <em>u</em>.<em>d</em> ≤ <em>v</em><sub>2</sub>.<em>d</em> 且 <em>v</em><sub><em>r</em></sub>.<em>d</em> ≤ <em>u</em>.<em>d</em> + 1。从队列移除 <em>u</em> 之后，原先的顶点 <em>v</em><sub>2</sub> 成为新队头 <em>v</em><sub>1</sub>，所以现在有 <em>u</em>.<em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em>。因此，<em>v</em><sub><em>r</em>+1</sub>.<em>d</em> = <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1 ≤ <em>v</em><sub>1</sub>.<em>d</em> + 1。由于 <em>v</em><sub><em>r</em></sub>.<em>d</em> ≤ <em>u</em>.<em>d</em> + 1，故 <em>v</em><sub><em>r</em></sub>.<em>d</em> ≤ <em>u</em>.<em>d</em> + 1 = <em>v</em>.<em>d</em> = <em>v</em><sub><em>r</em>+1</sub>.<em>d</em>，其余不等式不受影响。因此，<em>v</em> 入队后引理成立。▪

<a id="b42"></a>

下面的推论说明，按顶点入队的先后顺序看，各顶点入队时的 <em>d</em> 值单调递增。

<a id="b43"></a>

> 推论 20.4

<a id="b44"></a>

假设在执行 BFS 的过程中，顶点 <em>v</em><sub><em>i</em></sub> 和 <em>v</em><sub><em>j</em></sub> 都入队，且 <em>v</em><sub><em>i</em></sub> 先于 <em>v</em><sub><em>j</em></sub> 入队。那么在 <em>v</em><sub><em>j</em></sub> 入队时，有 <em>v</em><sub><em>i</em></sub>.<em>d</em> ≤ <em>v</em><sub><em>j</em></sub>.<em>d</em>。

<a id="b45"></a>

证明　由[引理 20.3](clrs-20-2.md#b37)，以及在 BFS 过程中每个顶点的 <em>d</em> 值至多被赋予一次有限值这一性质，可直接得证。▪

<a id="b46"></a>

现在可以证明，广度优先搜索能够正确地求出最短路径距离。

<a id="b47"></a>

> 定理 20.5（广度优先搜索的正确性）

<a id="b48"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图或无向图，假设从给定的源顶点 <em>s</em> ∈ <em>V</em> 出发在 <em>G</em> 上运行 BFS。那么，在执行过程中，BFS 会发现从源点 <em>s</em> 可达的每个顶点 <em>v</em> ∈ <em>V</em>，且在终止时，对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。此外，对于从 <em>s</em> 可达的任意顶点 <em>v</em> ≠ <em>s</em>，从 <em>s</em> 到 <em>v</em> 的一条最短路径可由从 <em>s</em> 到 <em>v</em>.<em>π</em> 的一条最短路径后接边 (<em>v</em>.<em>π</em>, <em>v</em>) 得到。

<a id="b49"></a>

证明　用反证法，假设某个顶点得到的 <em>d</em> 值不等于它的最短路径距离。在所有这样的顶点中，令 <em>v</em> 为 δ(<em>s</em>, <em>v</em>) 最小的一个顶点。根据[引理 20.2](clrs-20-2.md#b29)，有 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，因此 <em>v</em>.<em>d</em> &gt; δ(<em>s</em>, <em>v</em>)。不可能有 <em>v</em> = <em>s</em>，因为 <em>s</em>.<em>d</em> = 0 且 δ(<em>s</em>, <em>s</em>) = 0。从 <em>s</em> 必定可达顶点 <em>v</em>，否则就会有 δ(<em>s</em>, <em>v</em>) = ∞ ≥ <em>v</em>.<em>d</em>。设 <em>u</em> 是从 <em>s</em> 到 <em>v</em> 的某条最短路径上紧邻 <em>v</em> 的前一个顶点（由于 <em>v</em> ≠ <em>s</em>，顶点 <em>u</em> 必定存在），于是有 δ(<em>s</em>, <em>v</em>) = δ(<em>s</em>, <em>u</em>)+1。由于 δ(<em>s</em>, <em>u</em>) &lt; δ(<em>s</em>, <em>v</em>)，再根据我们选取 <em>v</em> 的方式，有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)。综合这些性质可得

<a id="b50"></a>

$$
v.d > δ(s,\allowbreak  v) = δ(s,\allowbreak  u) + 1 = u.d + 1.\tag{20.1}
$$

<a id="b51"></a>

现在考虑 BFS 在第 11 行选取顶点 <em>u</em> 并将其从 <em>Q</em> 出队的时刻。此时顶点 <em>v</em> 可能是白色、灰色或黑色。下面证明每种情形都与不等式 (20.1) 矛盾。如果 <em>v</em> 是白色的，那么第 15 行会令 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1，与不等式 (20.1) 矛盾。如果 <em>v</em> 是黑色的，那么它已经出队，由[推论 20.4](clrs-20-2.md#b43) 可知 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em>，也与不等式 (20.1) 矛盾。如果 <em>v</em> 是灰色的，那么它是在某个顶点 <em>w</em> 出队时被着为灰色的，该顶点比 <em>u</em> 更早从 <em>Q</em> 中移除，且满足 <em>v</em>.<em>d</em> = <em>w</em>.<em>d</em> + 1。然而，由[推论 20.4](clrs-20-2.md#b43) 可知 <em>w</em>.<em>d</em> ≤ <em>u</em>.<em>d</em>，因此 <em>v</em>.<em>d</em> = <em>w</em>.<em>d</em> + 1 ≤ <em>u</em>.<em>d</em> + 1，这又与不等式 (20.1) 矛盾。

<a id="b52"></a>

由此得出，对于所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。从 <em>s</em> 可达的所有顶点 <em>v</em> 一定都会被发现，否则就会有 ∞ = <em>v</em>.<em>d</em> &gt; δ(<em>s</em>, <em>v</em>)。最后，由第 15–16 行可见，如果 <em>v</em>.<em>π</em> = <em>u</em>，那么 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1。因此，要构造从 <em>s</em> 到 <em>v</em> 的一条最短路径，只需取一条从 <em>s</em> 到 <em>v</em>.<em>π</em> 的最短路径，再沿边 (<em>v</em>.<em>π v</em>) 前进即可。定理得证。▪

<a id="b53"></a>

### 广度优先树

<a id="b54"></a>

[图 20.3](clrs-20-2.md#b18) 中的蓝色边展示了过程 BFS 在搜索图时构建的广度优先树。这棵树与各顶点的 <em>π</em> 属性相对应。更形式化地，对于以 <em>s</em> 为源点的图 <em>G</em> = (<em>V</em>, <em>E</em>)，定义 <em>G</em> 的前驱子图为 <em>G</em><sub><em>π</em></sub> = (<em>V</em><sub><em>π</em></sub>, <em>E</em><sub><em>π</em></sub>)，其中

<a id="b55"></a>

$$
V_{\pi } = \{ v \in  V : v.\pi  \ne  \mathrm{NIL}\}  ∪ \{ s\} \tag{20.2}
$$

<a id="b56"></a>

以及

<a id="b57"></a>

$$
E_{\pi } = \{ (v.\pi ,\allowbreak  v) : v \in  V_{\pi } - \{ s\} \} .\tag{20.3}
$$

<a id="b58"></a>

如果 <em>V</em><sub><em>π</em></sub> 由从 <em>s</em> 可达的顶点组成，并且对所有 <em>v</em> ∈ <em>V</em><sub><em>π</em></sub>，子图 <em>G</em><sub><em>π</em></sub> 中都存在唯一一条从 <em>s</em> 到 <em>v</em> 的简单路径，且它也是 <em>G</em> 中从 <em>s</em> 到 <em>v</em> 的一条最短路径，那么前驱子图 <em>G</em><sub><em>π</em></sub> 就是一棵广度优先树。广度优先树确实是一棵树，因为它连通且 |<em>E</em><sub><em>π</em></sub>| = |<em>V</em><sub><em>π</em></sub>| − 1（见第 1169 页的[定理 B.2](clrs-b-5.md#b4)）。我们将 <em>E</em><sub><em>π</em></sub> 中的边称为树边。

<a id="b59"></a>

下面的引理说明，过程 BFS 产生的前驱子图是一棵广度优先树。

<a id="b60"></a>

> 引理 20.6

<a id="b61"></a>

对有向图或无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 执行过程 BFS，所构造的 <em>π</em> 使得前驱子图 <em>G</em><sub><em>π</em></sub> = (<em>V</em><sub><em>π</em></sub>, <em>E</em><sub><em>π</em></sub>) 是一棵广度优先树。

<a id="b62"></a>

证明　当且仅当 (<em>u</em>, <em>v</em>) = <em>E</em> 且 δ(<em>s</em>, <em>v</em>) &lt; ∞，即从 <em>s</em> 可达 <em>v</em> 时，BFS 的第 16 行才将 <em>v</em>.<em>π</em> = <em>u</em>。因此，<em>V</em><sub><em>π</em></sub> 由 <em>V</em> 中从 <em>s</em> 可达的顶点组成。由于前驱子图 <em>G</em><sub><em>π</em></sub> 构成一棵树，根据[定理 B.2](clrs-b-5.md#b4)，其中从 <em>s</em> 到 <em>V</em><sub><em>π</em></sub> 中每个顶点都存在唯一一条简单路径。归纳地应用[定理 20.5](clrs-20-2.md#b47) 可知，每条这样的路径都是 <em>G</em> 中的一条最短路径。

> 校注　原页写成了 (u, v) = E。这里描述的是一条边属于边集，应读作 (u, v) ∈ E。

<a id="b63"></a>

假设 BFS 已经计算出一棵广度优先树，过程 PRINT-PATH 打印从 <em>s</em> 到 <em>v</em> 的一条最短路径上的各个顶点。由于每次递归调用所处理的路径都少一个顶点，因此该过程的运行时间与打印出的路径上的顶点数成线性关系。

<a id="b64"></a>

```
PRINT-PATH(G, s, v)
1  if v == s
2      print s
3  elseif v.π == NIL
4      print “no path from” s “to” v “exists”
5  else PRINT-PATH(G, s, v.π)
6      print v
```

<a id="b65"></a>

### 练习

<a id="b66"></a>

<strong>20.2-1</strong> 以顶点 3 为源点，在[图 20.2](clrs-20-1.md#b3)(a) 的有向图上运行广度优先搜索，给出所得的 <em>d</em> 值和 <em>π</em> 值。

[答案](clrs-sup-3-s-20-2-1.md#b0) · [手册](clrs-sup-2-s-20-2-1.md#b0)

<a id="b67"></a>

<strong>20.2-2</strong> 以顶点 <em>u</em> 为源点，在[图 20.3](clrs-20-2.md#b18) 的无向图上运行广度优先搜索，给出所得的 <em>d</em> 值和 <em>π</em> 值。假设按字母顺序访问一个顶点的各个邻居。

[答案](clrs-sup-3-s-20-2-2.md#b0) · [手册](clrs-sup-2-s-20-2-2.md#b0)

<a id="b68"></a>

<strong>20.2-3</strong> 论证删去第 18 行后，过程 BFS 产生的结果不变，从而说明只用一个比特来存储每个顶点的颜色就够了。然后说明如何完全省去顶点颜色。

[答案](clrs-sup-3-s-20-2-3.md#b0) · [手册](clrs-sup-2-s-20-2-3.md#b0)

<a id="b69"></a>

<strong>20.2-4</strong> 如果用邻接矩阵表示输入图，并修改算法以处理这种形式的输入，那么 BFS 的运行时间是多少？

[答案](clrs-sup-3-s-20-2-4.md#b0) · [手册](clrs-sup-2-s-20-2-4.md#b0)

<a id="b70"></a>

<strong>20.2-5</strong> 论证广度优先搜索赋给顶点 <em>u</em> 的值 <em>u</em>.<em>d</em> 与各邻接表中顶点出现的次序无关。以[图 20.3](clrs-20-2.md#b18) 为例，说明 BFS 计算出的广度优先树可能取决于邻接表中的排列次序。

[答案](clrs-sup-3-s-20-2-5.md#b0) · [手册](clrs-sup-2-s-20-2-5.md#b0)

<a id="b71"></a>

<strong>20.2-6</strong> 举出一个有向图 <em>G</em> = (<em>V</em>, <em>E</em>)、一个源顶点 <em>s</em> ∈ <em>V</em> 和一个树边集合 <em>E</em><sub><em>π</em></sub> ⊆ <em>E</em>，使得对于每个顶点 <em>v</em> ∈ <em>V</em>，图 (<em>V</em>, <em>E</em><sub><em>π</em></sub>) 中从 <em>s</em> 到 <em>v</em> 的唯一简单路径都是 <em>G</em> 中的一条最短路径，但无论如何排列各邻接表中的顶点，在 <em>G</em> 上运行 BFS 都无法产生边集 <em>E</em><sub><em>π</em></sub>。

[答案](clrs-sup-3-s-20-2-6.md#b0) · [手册](clrs-sup-2-s-20-2-6.md#b0)

<a id="b72"></a>

<strong>20.2-7</strong> 职业摔跤手有两类，一类是“正派”（英语称 faces，是 babyfaces 的简称，意为“好人”），另一类是“反派”（英语称 heels，意为“坏人”）。任意两名职业摔跤手之间可能存在对抗关系，也可能不存在。给定 <em>n</em> 名职业摔跤手的姓名以及一份列出 <em>r</em> 对存在对抗关系的摔跤手的名单。给出一个运行时间为 <em>O</em>(<em>n</em> + <em>r</em>) 的算法，确定能否将一部分摔跤手指定为正派，其余指定为反派，使每一对存在对抗关系的摔跤手都是一正一反。如果可以这样指定，算法应给出一种指定方案。

[答案](clrs-sup-3-s-20-2-7.md#b0) · [手册](clrs-sup-2-s-20-2-7.md#b0)

<a id="b73"></a>

★ 20.2-8 树 <em>T</em> = (<em>V</em>, <em>E</em>) 的直径定义为 max {δ(<em>u</em>, <em>v</em>) : <em>u</em>, <em>v</em> ∈ <em>V</em>}，即树中所有最短路径距离的最大值。给出一个高效算法来计算树的直径，并分析算法的运行时间。

[答案](clrs-sup-3-s-20-2-8.md#b0) · [手册](clrs-sup-2-s-20-2-8.md#b0)
