# 思考题

原版第 757–760 页 · [English](../en/clrs-20-problems.md) · [目录](../目录.md)

<a id="b0"></a>

20-1 用广度优先搜索给边分类

[答案](clrs-sup-3-s-20-1.md#b0) · [手册](clrs-sup-2-s-20-1.md#b0)

<a id="b1"></a>

深度优先森林把图中的边分为树边、回边、前向边和横叉边。也可以用广度优先树将从搜索源点可达的边分成同样的四类。

<a id="b2"></a>

![Figure 20.10 The articulation points, bridges, and biconnected components of a connecte…](../../assets/clrs/i11463.jpg)

<a id="b3"></a>

<strong>[图 20.10](clrs-20-problems.md#b2)</strong> [思考题 20-2](clrs-20-problems.md#b8) 所用的连通无向图的割点、桥和双连通分量。橙色顶点是割点，深蓝色边是桥，浅蓝色区域中的边构成各个双连通分量，图中标出了一种 bcc 编号。

<a id="b4"></a>

a. 证明在无向图的广度优先搜索中，以下性质成立。

<a id="b5"></a>

1\. 既没有回边，也没有前向边。2. 若 (<em>u</em>, <em>v</em>) 为树边，则 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1。3. 若 (<em>u</em>, <em>v</em>) 为横叉边，则 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> 或 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1。

<a id="b6"></a>

b. 证明在有向图的广度优先搜索中，以下性质成立。

<a id="b7"></a>

1\. 没有前向边。2. 若 (<em>u</em>, <em>v</em>) 为树边，则 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + 1。3. 若 (<em>u</em>, <em>v</em>) 为横叉边，则 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + 1。4. 若 (<em>u</em>, <em>v</em>) 为回边，则 0 ≤ <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em>。

<a id="b8"></a>

20-2 割点、桥和双连通分量

<a id="b9"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个连通无向图。<em>G</em> 的割点是删除后会使 <em>G</em> 不再连通的顶点。<em>G</em> 的桥是删除后会使 <em>G</em> 不再连通的边。<em>G</em> 的双连通分量是一个极大边集，其中任意两条边都位于某个共同的简单环上。[图 20.10](clrs-20-problems.md#b2) 说明了这些定义。可以使用深度优先搜索确定割点、桥和双连通分量。设 <em>G</em><sub><em>π</em></sub> = (<em>V</em>, <em>E</em><sub><em>π</em></sub>) 是 <em>G</em> 的一棵深度优先树。

<a id="b10"></a>

a. 证明 <em>G</em><sub><em>π</em></sub> 的根是 <em>G</em> 的割点，当且仅当它在 <em>G</em><sub><em>π</em></sub> 中至少有两个孩子。

<a id="b11"></a>

b. 设 <em>v</em> 是 <em>G</em><sub><em>π</em></sub> 中的一个非根顶点。证明 <em>v</em> 是 <em>G</em> 的割点，当且仅当 <em>v</em> 有一个孩子 <em>s</em>，使得从 <em>s</em> 或 <em>s</em> 的任一后代都没有回边指向 <em>v</em> 的真祖先。

<a id="b12"></a>

c. 令

<a id="b13"></a>

$$
v.\mathit{low}=\min\begin{cases}v.d\,,\\w.d:(u,w)\text{ 是一条后向边，且 }u\text{ 是 }v\text{ 的某个后代}\,.\end{cases}
$$

<a id="b14"></a>

说明如何在 <em>O</em>(<em>E</em>) 时间内计算所有顶点 <em>v</em> ∈ <em>V</em> 的 <em>v</em>.<em>low</em>。

<a id="b15"></a>

d. 说明如何在 <em>O</em>(<em>E</em>) 时间内求出所有割点。

<a id="b16"></a>

e. 证明 <em>G</em> 的一条边是桥，当且仅当它不在 <em>G</em> 的任何简单环上。

<a id="b17"></a>

f. 说明如何在 <em>O</em>(<em>E</em>) 时间内求出 <em>G</em> 的所有桥。

<a id="b18"></a>

g. 证明 <em>G</em> 的各个双连通分量构成了 <em>G</em> 中所有非桥边的一个划分。

<a id="b19"></a>

h. 给出一个运行时间为 <em>O</em>(<em>E</em>) 的算法，给 <em>G</em> 的每条边 <em>e</em> 赋予一个正整数标号 <em>e</em>.bcc，使得 <em>e</em>.bcc = <em>e</em>′.bcc 当且仅当 <em>e</em> 和 <em>e</em>′ 属于同一个双连通分量。

<a id="b20"></a>

20-3 欧拉回路

[答案](clrs-sup-3-s-20-3.md#b0) · [手册](clrs-sup-2-s-20-3.md#b0)

<a id="b21"></a>

强连通有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的欧拉回路是恰好遍历 <em>G</em> 的每条边一次的环，但它可以多次访问一个顶点。

<a id="b22"></a>

a. 证明 <em>G</em> 存在欧拉回路，当且仅当对每个顶点 <em>v</em> ∈ <em>V</em> 都有入度(<em>v</em>) = 出度(<em>v</em>)。

<a id="b23"></a>

b. 描述一个运行时间为 <em>O</em>(<em>E</em>) 的算法，在 <em>G</em> 存在欧拉回路时找出一条欧拉回路。（提示　合并边不相交的环。）

<a id="b24"></a>

20-4 可达性

[答案](clrs-sup-3-s-20-4.md#b0) · [手册](clrs-sup-2-s-20-4.md#b0)

<a id="b25"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图，每个顶点 <em>u</em> ∈ <em>V</em> 都有一个取自集合 {1, 2, … , |<em>V</em>|} 的唯一整数标号 <em>L</em>(<em>u</em>)。对于每个顶点 <em>u</em> ∈ <em>V</em>，令 <em>R</em>(<em>u</em>) = {<em>v</em> ∈ <em>V</em> : <em>u</em> ⇝ <em>v</em>} 为从 <em>u</em> 可达的顶点集合。将 min(<em>u</em>) 定义为 <em>R</em>(<em>u</em>) 中标号最小的顶点，即 min(<em>u</em>) 是满足 <em>L</em>(<em>v</em>) = min {<em>L</em>(<em>w</em>) : <em>w</em> ∈ <em>R</em>(<em>u</em>)} 的顶点 <em>v</em>。给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，对所有顶点 <em>u</em> ∈ <em>V</em> 计算 min(<em>u</em>)。

<a id="b26"></a>

20-5 平面图中顶点的插入与查询

[答案](clrs-sup-3-s-20-5.md#b0) · [手册](clrs-sup-2-s-20-5.md#b0)

<a id="b27"></a>

平面图是可以画在平面上且各条边互不交叉的无向图。欧拉证明了每个平面图都满足 |<em>E</em>| &lt; 3 |<em>V</em>|。

<a id="b28"></a>

考虑平面图 <em>G</em> 上的以下两种操作。

<a id="b29"></a>

- INSERT(<em>G</em>, <em>v</em>, neighbors) 将一个新顶点 <em>v</em> 插入 <em>G</em>，其中 neighbors 是一个可能为空的数组，包含一些已经插入 <em>G</em> 的顶点。当 <em>v</em> 插入时，这些顶点就构成 <em>v</em> 在 <em>G</em> 中的全部邻居。

<a id="b30"></a>

- NEWEST-NEIGHBOR(<em>G</em>, <em>v</em>) 返回顶点 <em>v</em> 的邻居中最近插入 <em>G</em> 的那一个。如果 <em>v</em> 没有邻居，则返回 NIL。

<a id="b31"></a>

设计一种支持这两种操作的数据结构，使 NEWEST-NEIGHBOR 的最坏情况时间为 <em>O</em>(1)，INSERT 的摊还时间为 <em>O</em>(1)。注意，传给 INSERT 的数组 neighbors 的长度可能不同。（提示　使用势函数进行摊还分析。）
