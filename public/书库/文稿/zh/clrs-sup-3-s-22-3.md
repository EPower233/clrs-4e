# 思考题 22-3 解答

原版第 333–334 页 · [English](../en/clrs-sup-3-s-22-3.md) · [目录](../目录.md)

[原题](clrs-22-problems.md#b11)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

a. 可以在适当的带权有向图 G = (V, E) 上使用 Bellman–Ford 算法。图的构造方法如下。每种货币对应 V 中的一个顶点，每对货币 c<sub>i</sub> 和 c<sub>j</sub> 对应两条有向边 (v<sub>i</sub>, v<sub>j</sub>) 和 (v<sub>j</sub>, v<sub>i</sub>)。（因此，|V | = n 且 |E| = n(n − 1)。）

<a id="b2"></a>

我们要找一个环 ⟨i<sub>1</sub>, i<sub>2</sub>, i<sub>3</sub>, …, i<sub>k</sub>, i<sub>1</sub>⟩，使得

<a id="b3"></a>

$$
R[i_{1},\allowbreak  i_{2}] \cdot  R[i_{2},\allowbreak  i_{3}] \cdots  R[i_{k -1},\allowbreak  i_{k}] \cdot  R[i_{k},\allowbreak  i_{1}] > 1.
$$

<a id="b4"></a>

对这个不等式的两边取对数，得到

<a id="b5"></a>

$$
\lg  R[i_{1},\allowbreak  i_{2}] + \lg  R[i_{2},\allowbreak  i_{3}] + \cdots  + \lg  R[i_{k -1},\allowbreak  i_{k}] + \lg  R[i_{k},\allowbreak  i_{1}] > 0.
$$

<a id="b6"></a>

两边取负，得到

<a id="b7"></a>

$$
\begin{aligned}&(-\lg R[i_{1},i_{2}])+(-\lg R[i_{2},i_{3}])+\cdots\\&+(-\lg R[i_{k-1},i_{k}])+(-\lg R[i_{k},i_{1}])<0,\end{aligned}
$$

<a id="b8"></a>

因此，要判断以这些值为边权时 G 中是否存在负权环。

<a id="b9"></a>

要判断 G 中是否存在负权环，可以添加一个额外的顶点 v<sub>0</sub>，并对所有 v<sub>i</sub> ∈ V 添加权重为 0 的边 (v<sub>0</sub>, v<sub>i</sub>)。然后从 v<sub>0</sub> 出发运行 `BELLMAN-FORD`，根据 `BELLMAN-FORD` 返回的布尔值作答（若不存在负权环，返回 `TRUE`，若存在负权环，返回 `FALSE`）。也就是说，对 `BELLMAN-FORD` 返回的布尔值取反即可。

<a id="b10"></a>

这种方法之所以正确，是因为添加新顶点 v<sub>0</sub> 以及从 v<sub>0</sub> 到所有其他顶点的权重为 0 的边，不可能引入任何新的环，却能保证从 v<sub>0</sub> 可以到达所有负权环。

<a id="b11"></a>

创建含有 Θ(n<sup>2</sup>) 条边的 G 需要 Θ(n<sup>2</sup>) 时间。随后运行 `BELLMAN-FORD` 需要 O(n<sup>3</sup>) 时间。因此，总时间为 O(n<sup>3</sup>)。

<a id="b12"></a>

判断是否存在负权环的另一种方法是先构造 G，无须添加 v<sub>0</sub> 以及与它关联的边，然后运行任意一种求所有顶点对最短路径的算法。若所得最短路径距离矩阵的对角线上有任何负值，就存在负权环。

<a id="b13"></a>

b. 注意，本小题的解答也适用于[练习 22.1-7](clrs-22-1.md#b35)。

<a id="b14"></a>

假设已经运行 `BELLMAN-FORD` 求解了 (a)，现在只需找出一个负权环上的各个顶点。具体做法如下。再遍历一遍所有边。找到满足 u.d + w(u, v) &lt; v.d 的边 (u, v) 时，就知道顶点 v 要么在一个负权环上，要么从某个负权环可达。从 v 出发沿 π 值回溯，记录已访问的顶点，直到到达先前访问过的某个顶点 x，就能找到负权环上的一个顶点。然后从 x 出发沿 π 值回溯，直到回到 x。其间所有顶点连同 x 就构成一个负权环。可以使用[第 20.2 节](clrs-20-2.md)中 `PRINT-PATH` 过程给出的递归方法，但在回到顶点 x 时就停止。

<a id="b15"></a>

运行 `BELLMAN-FORD` 需要 O(n<sup>3</sup>) 时间，检查所有边需要 O(m) 时间，输出环上的顶点需要 O(n) 时间，总共耗时 O(n<sup>3</sup>)。
