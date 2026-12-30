# 思考题 20-5 解答

原版第 304 页 · [English](../en/clrs-sup-3-s-20-5.md) · [目录](../目录.md)

[原题](clrs-20-problems.md#b26)

<a id="b0"></a>

使用邻接表，但为每个顶点增加两个属性。v.number 表示从 1 开始计数时顶点 v 的插入次序，v.newest = max {u.number: (u, v) ∈ E} 表示 v 最新邻接顶点的 number 值（若 v 没有邻接顶点，则为 `NIL`）。

<a id="b1"></a>

要实现 `NEWEST-NEIGHBOR`(G, v)，只需返回 v.newest，实际耗时 O(1)。要实现 `INSERT`(G, v, neighbors)，维护一个全局计数器 next-number，记录下一个待插入顶点的编号，初值为 1。插入新顶点 v 时，照常将 v 加入邻接表，置 v.number = next-number，将 next-number 加 1，对数组 neighbors 中的每个顶点 u 置 u.newest = v.number，并将 v.newest 设为数组 neighbors 中所有顶点的 number 值的最大值（若数组 neighbors 为空，则设为 `NIL`）。若 neighbors 含有 k 个顶点，则 `INSERT` 的实际代价为 k + 1，其中插入 v 的代价为 1，更新 neighbors 中各顶点的 newest 值并查询其 number 值的代价为 k。

<a id="b2"></a>

为分析 `INSERT` 的摊还代价，采用势函数 Φ(G) = 3 |V | − |E|。其初值为 0，且由于 |E| &lt; 3 |V |，它永远不会为负，因而是有效的势函数。设 G<sub>i</sub> 为第 i 次操作后的图。若第 i 次操作为 `NEWEST-NEIGHBOR`，则 c<sub>i</sub> = O(1) 且 G<sub>i</sub> = G<sub>i −1</sub>，从而 Φ(G<sub>i</sub>) = Φ(G<sub>i −1</sub>)。此时摊还代价为

<a id="b3"></a><a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(G_{i})-\Phi(G_{i-1})\\&= c_{i}\\&= O(1).\end{aligned}
$$

<a id="b6"></a>

若第 i 次操作为 `INSERT`，且邻接顶点数组包含 k 个顶点，则 |E<sub>i</sub>| = |E<sub>i −1</sub>| + k，摊还代价为

<a id="b7"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(G_i)-\Phi(G_{i-1})\\ &=(k+1)+(3\,|V_i|-|E_i|)-(3\,|V_{i-1}|-|E_{i-1}|)\\ &=(k+1)+(3(|V_{i-1}|+1)-(|E_{i-1}|+k))-(3\,|V_{i-1}|-|E_{i-1}|)\\ &=(k+1)+3-k\end{aligned}
$$

校注　第三行按上一行补齐了被减去的势函数项。

> 校注　第三行漏印了旧势能的一部分。顶点数增加 1、边数增加 k，势能变化为 3 − k，摊还代价为 (k + 1) + (3 − k) = 4。

<a id="b8"></a>

$$
= 4.
$$
