# B.4 图

原版第 1497–1503 页 · [English](../en/clrs-b-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · B.4 图](../../references/clrs.pdf#page=699)

<a id="b0"></a>

本节介绍有向图和无向图两种图。文献中有些定义与这里给出的略有出入，但大多数差异都很小。[第 20.1 节](clrs-20-1.md)说明如何在计算机内存中表示图。

<a id="b1"></a>

有向图（英文简称 digraph）<em>G</em> 是一个二元组 (<em>V</em>, <em>E</em>)，其中 <em>V</em> 是有限集，<em>E</em> 是 <em>V</em> 上的二元关系。集合 <em>V</em> 称为 <em>G</em> 的顶点集，其中的元素称为顶点（英文单数为 vertex，复数为 vertices）。集合 <em>E</em> 称为 <em>G</em> 的边集，其中的元素称为边。[图 B.2](clrs-b-4.md#b3)(a) 画出了顶点集为 {1, 2, 3, 4, 5, 6} 的一个有向图。图中用圆圈表示顶点，箭头表示边。图中可以有自环，即从一个顶点指向自身的边。

<a id="b2"></a>

在无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中，边集 <em>E</em> 由无序顶点对而非有序顶点对组成。也就是说，一条边是一个集合 {<em>u, v</em>}，其中 <em>u, v</em> ∈ <em>V</em> 且 <em>u</em> ≠ <em>v</em>。按照惯例，我们用记号 (<em>u</em>, <em>v</em>) 表示一条边，不用集合记号 {<em>u, v</em>}，并把 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 看作同一条边。无向图不允许有自环，所以每条边都由两个不同的顶点组成。[图 B.2](clrs-b-4.md#b3)(b) 给出了顶点集为 {1, 2, 3, 4, 5, 6} 的一个无向图。

<a id="b3"></a>

![Figure B.2 Directed and undirected graphs. (a) A directed graph G = (V, E), where V = {…](../../assets/clrs/i21406.jpg)

<a id="b4"></a>

[图 B.2](clrs-b-4.md#b3)　有向图和无向图。(a) 有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中 <em>V</em> = {1, 2, 3, 4, 5, 6}，<em>E</em> = {(1, 2), (2, 2), (2, 4), (2, 5), (4, 1), (4, 5), (5, 4), (6, 3)}。边 (2, 2) 是自环。(b) 无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，其中 <em>V</em> = {1, 2, 3, 4, 5, 6}，<em>E</em> = {(1, 2), (1, 5), (2, 5), (3, 6)}。顶点 4 是孤立顶点。(c) 顶点集 {1, 2, 3, 6} 在 (a) 的图中诱导出的子图。

<a id="b5"></a>

有向图和无向图的许多定义相同，不过某些术语在这两种场合的含义略有不同。若 (<em>u</em>, <em>v</em>) 是有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一条边，就说 (<em>u</em>, <em>v</em>) 从顶点 <em>u</em> 发出或离开该顶点，并指向或进入顶点 <em>v</em>。例如，[图 B.2](clrs-b-4.md#b3)(a) 中离开顶点 2 的边有 (2, 2), (2, 4) 和 (2, 5)。进入顶点 2 的边有 (1, 2) 和 (2, 2)。若 (<em>u</em>, <em>v</em>) 是无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一条边，就说 (<em>u</em>, <em>v</em>) 与顶点 <em>u</em> 和 <em>v</em> 关联。在[图 B.2](clrs-b-4.md#b3)(b) 中，与顶点 2 关联的边有 (1, 2) 和 (2, 5)。

<a id="b6"></a>

若 (<em>u</em>, <em>v</em>) 是图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一条边，就称顶点 <em>v</em> 邻接于顶点 <em>u</em>。在无向图中，邻接关系具有对称性。在有向图中，邻接关系未必具有对称性。如果有向图中的 <em>v</em> 邻接于 <em>u</em>，可以记作 <em>u</em> → <em>v</em>。在[图 B.2](clrs-b-4.md#b3) 的 (a) 和 (b) 中，顶点 2 都邻接于顶点 1，因为两个图都包含边 (1, 2)。在[图 B.2](clrs-b-4.md#b3)(a) 中，顶点 1 不邻接于顶点 2，因为不存在边 (2, 1)。

<a id="b7"></a>

无向图中一个顶点的度是与它关联的边数。例如，[图 B.2](clrs-b-4.md#b3)(b) 中顶点 2 的度为 2。度为 0 的顶点称为孤立顶点，例如[图 B.2](clrs-b-4.md#b3)(b) 中的顶点 4。在有向图中，一个顶点的出度是离开它的边数，入度是进入它的边数。有向图中顶点的度等于其入度与出度之和。[图 B.2](clrs-b-4.md#b3)(a) 中顶点 2 的入度为 2，出度为 3，度为 5。

<a id="b8"></a>

在图 <em>G</em> = (<em>V</em>, <em>E</em>) 中，从顶点 <em>u</em> 到顶点 <em>u</em>′ 的一条长度为 <em>k</em> 的路径是一个顶点序列 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>〉，满足 <em>u</em> = <em>v</em><sub>0</sub>, <em>u</em>′ = <em>v</em><sub><em>k</em></sub>，且对 <em>i</em> = 1, 2，…，<em>k</em> 均有 (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) ∈ <em>E</em>。路径的长度是路径所含的边数，比路径中的顶点数少 1。这条路径包含顶点 <em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>，…，<em>v</em><sub><em>k</em></sub> 和边 (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>)，…，(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>)。（从 <em>u</em> 到 <em>u</em> 总有一条长度为 0 的路径。）如果存在一条从 <em>u</em> 到 <em>u</em>′ 的路径 <em>p</em>，就称从 <em>u</em> 经 <em>p</em> 可达 <em>u</em>′，记作 $u\overset{p}{\rightsquigarrow}u'$。如果一条路径上的所有顶点互不相同，就称它为简单路径<sup>4</sup>。在[图 B.2](clrs-b-4.md#b3)(a) 中，路径 〈1, 2, 5, 4〉 是一条长度为 3 的简单路径。路径 〈2, 5, 4, 5〉 则不是简单路径。路径 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 的子路径是其顶点序列的一个连续子序列。也就是说，对于任意 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>k</em>，顶点子序列 〈<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>, … , <em>v</em><sub><em>j</em></sub>〉 是 <em>p</em> 的一条子路径。

<a id="b9"></a>

在有向图中，若 <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub> 且路径 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉 至少包含一条边，该路径就构成一个环。如果 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>，…，<em>v</em><sub><em>k</em></sub> 还互不相同，则此环为简单环。由 <em>k</em> 个顶点组成的环的长度为 <em>k</em>。自环是长度为 1 的环。如果存在整数 <em>j</em>，使得对 <em>i</em> = 0, 1，…，<em>k</em>−1 都有 v′<sub>i</sub> = v<sub>(i+j) mod k</sub>，那么两条路径 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub>0</sub>〉 和 〈v′<sub>0</sub>, v′<sub>1</sub>, v′<sub>2</sub>, …, v′<sub>k−1</sub>, v′<sub>0</sub>〉 构成同一个环。在[图 B.2](clrs-b-4.md#b3)(a) 中，路径 〈1,2,4,1〉 与路径 〈2, 4, 1, 2〉 和 〈4, 1, 2, 4〉 构成同一个环。这是一个简单环，而环 〈1, 2, 4, 5, 4, 1〉 则不是简单环。由边 (2, 2) 构成的环 〈2, 2〉 是一个自环。没有自环的有向图称为简单有向图。在无向图中，若 <em>k</em> &gt; 0, <em>v</em><sub>0</sub> = <em>v</em><sub><em>k</em></sub>，且路径 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, …, <em>v</em><sub><em>k</em></sub>〉 上的所有边都互不相同，该路径就构成一个环。如果 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>，…，<em>v</em><sub><em>k</em></sub> 互不相同，则此环为简单环。例如，[图 B.2](clrs-b-4.md#b3)(b) 中的路径 〈1, 2, 5, 1〉 是一个简单环。没有简单环的图称为无环图。

<a id="b10"></a>

在无向图中，如果从其他所有顶点都可到达任意一个顶点，就称这个图是连通的。无向图的连通分量是顶点在“从某点可达”关系下的等价类。[图 B.2](clrs-b-4.md#b3)(b) 所示的图有三个连通分量，即 {1, 2, 5}, {3, 6} 和 {4}。连通分量 {1, 2, 5} 中的每个顶点都可以从 {1, 2, 5} 中的任意其他顶点到达。无向图若恰好有一个连通分量，就是连通的。连通分量的边是只与该分量中的顶点关联的那些边。换句话说，只有当 <em>u</em> 和 <em>v</em> 都是某个连通分量的顶点时，边 (<em>u</em>, <em>v</em>) 才是该分量的一条边。

<a id="b11"></a>

有向图中若任意两个顶点都相互可达，就称这个图是强连通的。有向图的强连通分量是顶点在“相互可达”关系下的等价类。有向图若只有一个强连通分量，就是强连通的。[图 B.2](clrs-b-4.md#b3)(a) 中的图有三个强连通分量，即 {1, 2, 4, 5}, {3} 和 {6}。{1, 2, 4, 5} 中任意两个顶点都相互可达。顶点 {3, 6} 不构成强连通分量，因为从顶点 3 无法到达顶点 6。

<a id="b12"></a>

若存在双射 <em>f</em> : <em>V</em> → <em>V</em>′ 使得 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 当且仅当 (<em>f</em> (<em>u</em>), <em>f</em> (<em>v</em>)) ∈ <em>E</em>′，就称两个图 <em>G</em> = (<em>V</em>, <em>E</em>) 和 <em>G</em>′ = (<em>V</em>′, <em>E</em>′) 同构。换句话说，若可以重新标记 <em>G</em> 的顶点，使它们成为 <em>G</em>′ 的顶点，同时保持 <em>G</em> 与 <em>G</em>′ 中相应的边，就称 <em>G</em> 与 <em>G</em>′ 同构。[图 B.3](clrs-b-4.md#b17)(a) 给出了一对同构图 <em>G</em> 和 <em>G</em>′，顶点集分别为 <em>V</em> = {1, 2, 3, 4, 5, 6} 和 <em>V</em>′ = {<em>u, v, w, x, y, z</em>}。由 <em>f</em> (1) = <em>u, f</em> (2) = <em>v, f</em> (3) = <em>w, f</em> (4) = <em>x, f</em> (5) = <em>y, f</em> (6) = <em>z</em> 给出的从 <em>V</em> 到 <em>V</em>′ 的映射就是所需的双射。[图 B.3](clrs-b-4.md#b17)(b) 中的两个图不同构。虽然它们都有 5 个顶点和 7 条边，但上面的图有一个度为 4 的顶点，下面的图却没有。

<a id="b13"></a>

若 <em>V</em>′ ⊆ <em>V</em> 且 <em>E</em>′ ⊆ <em>E</em>，则称图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′) 为 <em>G</em> = (<em>V</em>, <em>E</em>) 的子图。给定集合 <em>V</em>′ ⊆ <em>V</em>，<em>V</em>′ 所诱导的 <em>G</em> 的子图是图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，其中

<a id="b14"></a>

<em>E</em>′ = {(<em>u</em>, <em>v</em>) ∈ <em>E</em> : <em>u, v</em> ∈ <em>V</em>′}.

<a id="b15"></a>

[图 B.2](clrs-b-4.md#b3)(a) 中由顶点集 {1, 2, 3, 6} 诱导的子图见[图 B.2](clrs-b-4.md#b3)(c)，它的边集为 {(1, 2), (2, 2), (6, 3)}。

<a id="b16"></a>

给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，<em>G</em> 的有向版本是有向图 <em>G</em>′ = (<em>V</em>, <em>E</em>′)，其中 (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ 当且仅当 (<em>u</em>, <em>v</em>) ∈ <em>E</em>。也就是说，<em>G</em> 中的每条无向边 (<em>u</em>, <em>v</em>) 在有向版本中都变成两条有向边 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>)。给定有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，<em>G</em> 的无向版本是无向图 <em>G</em>′ = (<em>V</em>, <em>E</em>′)，其中 (<em>u</em>, <em>v</em>) ∈ <em>E</em>′ 当且仅当 <em>u</em> ≠ <em>v</em> 且 <em>E</em> 至少包含 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 两条边中的一条。也就是说，无向版本包含的是 <em>G</em> 中“去掉方向”并消除自环后剩下的边。（由于在无向图中 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>) 是同一条边，因此即使有向图同时包含 (<em>u</em>, <em>v</em>) 和 (<em>v</em>, <em>u</em>)，其无向版本中这条边也只出现一次。）在有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中，顶点 <em>u</em> 的邻居是指在 <em>G</em> 的无向版本中与 <em>u</em> 相邻的任意顶点。也就是说，若 <em>u</em> ≠ <em>v</em> 且 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 或 (<em>v</em>, <em>u</em>) ∈ <em>E</em> 两者中至少有一个成立，则 <em>v</em> 是 <em>u</em> 的邻居。在无向图中，若 <em>u</em> 和 <em>v</em> 相邻，则它们互为邻居。

<a id="b17"></a>

![Figure B.3 (a) A pair of isomorphic graphs. The vertices of the top graph are mapped to…](../../assets/clrs/i21433.jpg)

<a id="b18"></a>

[图 B.3](clrs-b-4.md#b17) (a) 一对同构图。上图的顶点通过 <em>f</em> (1) = <em>u, f</em> (2) = <em>v, f</em> (3) = <em>w, f</em> (4) = <em>x, f</em> (5) = <em>y, f</em> (6) = <em>z</em> 映射到下图的顶点。(b) 两个不同构的图。上图有一个度为 4 的顶点，而下图没有。

<a id="b19"></a>

有几类图有专门的名称。完全图是任意一对顶点都相邻的无向图。如果能将 <em>V</em> 划分为两个集合 <em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub>，使得 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 蕴含以下两种情形之一：<em>u</em> ∈ <em>V</em><sub>1</sub> 且 <em>v</em> ∈ <em>V</em><sub>2</sub>，或 <em>u</em> ∈ <em>V</em><sub>2</sub> 且 <em>v</em> ∈ <em>V</em><sub>1</sub>，就称无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 为二分图。也就是说，所有边都连接集合 <em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub> 中各一个顶点。无环无向图称为森林，连通的无环无向图称为（无根）树（见[第 B.5 节](clrs-b-5.md)）。我们常取英文“directed acyclic graph”的首字母，将有向无环图简称为 dag。

<a id="b20"></a>

有时你还会遇到图的两种变体。多重图与无向图类似，但既允许顶点之间有多条边（例如两条不同的边 (<em>u</em>, <em>v</em>) 和 (<em>u</em>, <em>v</em>)），也允许有自环。超图也与无向图类似，但每条超边可以连接任意一个顶点子集，不限于两个顶点。许多为普通有向图和无向图编写的算法经过修改，也能在这些类似于图的结构上运行。

<a id="b21"></a>

将无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的边 <em>e</em> = (<em>u</em>, <em>v</em>) 收缩后，得到图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，其中 <em>V</em>′ = <em>V</em> − {<em>u, v</em>} ∪ {<em>x</em>}，<em>x</em> 是一个新顶点。边集 <em>E</em>′ 由 <em>E</em> 按如下方式得到。先删除边 (<em>u</em>, <em>v</em>)，然后对每个与 <em>u</em> 或 <em>v</em> 相邻的顶点 <em>w</em>，删去 (<em>u</em>, <em>w</em>) 和 (<em>v</em>, <em>w</em>) 中属于 <em>E</em> 的边，再加入新边 (<em>x</em>, <em>w</em>)。实际上，这就把 <em>u</em> 和 <em>v</em> “收缩”成了单个顶点。

<a id="b22"></a>

### 练习

<a id="b23"></a>

<strong>B.4-1</strong> 参加教师聚会的人们互相握手问候，每两位教授握手一次。每位教授都记得自己握了多少次手。聚会结束时，系主任询问每位教授的握手次数，并把这些数加起来。通过证明如下握手引理，说明所得结果为偶数：若 <em>G</em> = (<em>V</em>, <em>E</em>) 是无向图，则

<a id="b24"></a>

$$
\sum_{v\in V}\operatorname{degree}(v)=2\,|E|.
$$

<a id="b25"></a>

<strong>B.4-2</strong> 证明如果有向图或无向图在两个顶点 <em>u</em> 和 <em>v</em> 之间包含一条路径，那么在 <em>u</em> 和 <em>v</em> 之间也包含一条简单路径。证明如果有向图包含一个环，那么它也包含一个简单环。

<a id="b26"></a>

<strong>B.4-3</strong> 证明任意连通无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 都满足 |<em>E</em>| ≥ |<em>V</em> | − 1。

<a id="b27"></a>

<strong>B.4-4</strong> 验证在无向图中，“从……可达”关系是图的顶点上的等价关系。一般而言，有向图顶点上的“从……可达”关系具有等价关系的 3 条性质中的哪几条？

<a id="b28"></a>

<strong>B.4-5</strong> [图 B.2](clrs-b-4.md#b3)(a) 中有向图的无向版本是什么？[图 B.2](clrs-b-4.md#b3)(b) 中无向图的有向版本是什么？

<a id="b29"></a>

<strong>B.4-6</strong> 令超图中的关联关系对应于二分图中的相邻关系，说明如何用二分图表示超图。（提示：令二分图中的一个顶点集对应于超图的顶点，另一个顶点集对应于超边。）
