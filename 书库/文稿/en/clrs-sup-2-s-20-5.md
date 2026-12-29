# Solution to Problem 20-5

Source page 526 · [中文](../zh/clrs-sup-2-s-20-5.md) · [目录](../目录.md)

[Question](clrs-20-problems.md#b26)

<a id="b0"></a>

Use an adjacency list, but augmented to store two additional attributes per vertex: v.number is the order in which vertex v was inserted, starting from 1, and v.newest = max {u.number: (u, v) ∈ E} is the <em>number</em> value of v’s newest neighbor (`NIL` if v has no neighbors).

<a id="b1"></a>

To implement `NEWEST-NEIGHBOR`(G, v), just return v.newest, taking O(1) actual time. To implement `INSERT`(G, v, <em>neighbors</em>), keep a global counter <em>next</em>-<em>number</em> of the number of the next vertex to be inserted, initialized to 1. When inserting a new vertex v, add v to the adjacency lists as usual, set v.number = <em>next</em>-<em>number</em>, increment <em>next</em>-<em>number</em>, set u.newest = v.number for each vertex u in the <em>neighbors</em> array, and set v.newest to the maximum <em>number</em> value of any of the vertices in the <em>neighbors</em> array (or to `NIL` if the <em>neighbors</em> array is empty). If <em>neighbors</em> contains k vertices, then the actual cost of `INSERT` is k + 1: a cost of 1 to insert v, plus a cost of k to update the <em>newest</em> value and query the <em>number</em> value of each vertex in <em>neighbors</em>.

<a id="b2"></a>

To analyze the amortized cost of `INSERT`, use the potential function Φ(G) = 3 |V | − |E|. This value is initially 0, and because |E| &lt; 3 |V |, it can never go negative and is a valid potential function. Let G<sub>i</sub> be the graph after the ith operation. If the ith operation is `NEWEST-NEIGHBOR`, then c<sub>i</sub> = O(1) and G<sub>i</sub> = G<sub>i −1</sub>, so that Φ(G<sub>i</sub>) = Φ(G<sub>i −1</sub>). The amortized cost is then

<a id="b3"></a><a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(G_{i})-\Phi(G_{i-1})\\&= c_{i}\\&= O(1).\end{aligned}
$$

<a id="b6"></a>

If the ith operation is `INSERT` and the <em>neighbor</em> array consists of k vertices, then |E<sub>i</sub>| = |E<sub>i −1</sub>| + k and the amortized cost is

<a id="b7"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(G_i)-\Phi(G_{i-1})\\ &=(k+1)+(3\,|V_i|-|E_i|)-(3\,|V_{i-1}|-|E_{i-1}|)\\ &=(k+1)+(3(|V_{i-1}|+1)-(|E_{i-1}|+k))-(3\,|V_{i-1}|-|E_{i-1}|)\\ &=(k+1)+3-k\end{aligned}
$$

Editorial note. The third row restores the full term subtracted in the preceding row.

> 校注　第三行漏印了旧势能的一部分。顶点数增加 1、边数增加 k，势能变化为 3 − k，摊还代价为 (k + 1) + (3 − k) = 4。

<a id="b8"></a>

$$
= 4.
$$
