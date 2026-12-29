# 练习 19.1-2 解答

原版第 471 页 · [English](../en/clrs-sup-2-s-19-1-2.md) · [目录](../目录.md)

[原题](clrs-19-1.md#b18)

<a id="b0"></a>

用 m 表示边数（即 m = |E|）。对于 k = 0, 1, 2, …, m，定义 E<sub>k</sub> 为 `CONNECTED-COMPONENTS` 第 3–5 行的 <strong>for</strong> 循环中第 1 次到第 k 次迭代所考察的边的集合，其中 E<sub>0</sub> = ∅，并定义 G<sub>k</sub> = (V, E<sub>k</sub>)。采用以下循环不变式。

<a id="b1"></a>

### 循环不变式

<a id="b2"></a>

第 3–5 行的 <strong>for</strong> 循环迭代 k 次后，顶点 x 和 y 在 G<sub>k</sub> 中属于同一个连通分量，当且仅当它们属于同一个集合。

<a id="b3"></a>

<strong>初始化：</strong> 初始时，G<sub>0</sub> 没有边，所以每个顶点自成一个连通分量，并且每个顶点也各自构成一个单元素集合。

<a id="b4"></a>

<strong>保持：</strong> 在 <strong>for</strong> 循环第 k 次迭代之前，顶点 x 和 y 在 G<sub>k −1</sub> 中属于同一个连通分量，当且仅当它们属于同一个集合。由于向 G<sub>k −1</sub> 中添加一条边得到 G<sub>k</sub> 不可能使原来连通的顶点断开，因此若 x 和 y 在 G<sub>k −1</sub> 中属于同一个连通分量，它们在 G<sub>k</sub> 中就仍属于同一个连通分量，也仍在同一个集合中。

<a id="b5"></a>

现在假设 x 和 y 在 G<sub>k −1</sub> 中不属于同一个连通分量。根据循环不变式，迭代 k − 1 次后，它们不在同一个集合中。在第 k 次迭代中，如果 u 属于 x 所在的连通分量，v 属于 y 所在的连通分量，或二者的归属相反，那么 G<sub>k</sub> 中存在一条路径 x ⇝ u → v ⇝ y，因此 x 和 y 在 G<sub>k</sub> 中属于同一个连通分量，第 5 行将 x 和 y 放入同一个集合中。如果 u 不属于 x 所在的连通分量，或 v 不属于 y 所在的连通分量，交换对应关系后也是如此，那么向 G<sub>k −1</sub> 添加边 (u, v) 要么不改变连通分量（若 u 和 v 在 G<sub>k −1</sub> 中本来就属于同一个连通分量），要么 (u, v) 连接的两个分量中至少有一个既不是 x 所在的分量，也不是 y 所在的分量。因此，x 和 y 在 G<sub>k</sub> 中仍属于不同的连通分量，第 5 行的 `UNION` 操作也不会合并包含 x 和 y 的两个集合。

<a id="b6"></a>

<strong>终止：</strong> <strong>for</strong> 循环只迭代 m 次，因此会终止。终止时，E<sub>m</sub> = E，所以 x 和 y 在 G<sub>m</sub> = G 中属于同一个连通分量，当且仅当它们属于同一个集合。
