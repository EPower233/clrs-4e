# 强连通分量

原版第 493–497 页 · [English](../en/clrs-sup-2-l-20-5.md) · [目录](../目录.md)

[教材](clrs-20-5.md#b0)

<a id="b0"></a>

给定有向图 G = (V, E)。

<a id="b1"></a>

G 的一个强连通分量（SCC）是满足以下条件的极大顶点集 C ⊆ V，即对任意 u, v ∈ C，都有 u ⇝ v 且 v ⇝ u。

<a id="b2"></a>

#### 例

<a id="b3"></a>

> \[暂不展示发现时间和完成时间。\]

<a id="b4"></a>

![Diagram from Strongly connected components](../../assets/supfig/c093.svg)

<a id="b5"></a>

算法用到 G<sup>T</sup> = G 的转置图。

<a id="b6"></a>

- G<sup>T</sup> = (V, E<sup>T</sup>), E<sup>T</sup> = {(u, v): (v, u) ∈ E}.

<a id="b7"></a>

- 将 G 中所有边的方向反过来，就得到 G<sup>T</sup>。

<a id="b8"></a>

如果用邻接表表示图，可以在 Θ(V + E) 时间内构造出 G<sup>T</sup>。

<a id="b9"></a>

#### 观察

<a id="b10"></a>

G 与 G<sup>T</sup> 有相同的强连通分量。（u 和 v 在 G 中相互可达，当且仅当它们在 G<sup>T</sup> 中相互可达。）

<a id="b11"></a>

### 分量图

<a id="b12"></a>

- G<sup>SCC</sup> = (V<sup>SCC</sup>, E<sup>SCC</sup>).

<a id="b13"></a>

- G 中的每个强连通分量在 V<sup>SCC</sup> 中各对应一个顶点。

<a id="b14"></a>

- 如果 G 中对应的两个强连通分量之间有一条边，则 E<sup>SCC</sup> 中就有相应的边。

<a id="b15"></a>

在我们的例子中，

<a id="b16"></a>

![Diagram from Strongly connected components](../../assets/supfig/c094.svg)

<a id="b17"></a>

#### 引理

<a id="b18"></a>

G<sup>SCC</sup> 是有向无环图。更形式化地说，设 C 和 C′ 是 G 中两个不同的强连通分量，u, v ∈ C，u′, v′ ∈ C′，并且 G 中有路径 u ⇝ u′。那么 G 中不可能还有路径 v′ ⇝ v。

<a id="b19"></a>

证明　假设 G 中有路径 v′ ⇝ v。那么 G 中就有路径 u ⇝ u′ ⇝ v′ 和 v′ ⇝ v ⇝ u。因此，u 与 v′ 相互可达，不可能分属不同的强连通分量。（引理证毕）∎

<a id="b20"></a>

```
SCC(G)
  call DFS(G) to compute finish times u.f for each vertex u
  create G^{T}
  call DFS(G^{T}), but in the main loop, consider vertices in order of decreasing u.f
    (as computed in first DFS)
  output the vertices in each tree of the depth-first forest formed in second DFS
    as a separate SCC
```

<a id="b21"></a>

例

<a id="b22"></a>

1\. 在 G 上进行深度优先搜索（DFS）。\[现在展示 G 中各顶点的发现时间和完成时间。\]

<a id="b23"></a>

2\. G<sup>T</sup>.

<a id="b24"></a>

3\. 在 G<sup>T</sup> 上进行 DFS。\[发现时间和完成时间取自第一次在 G 上进行的 DFS。在 G<sup>T</sup> 上进行第二次 DFS 时得到的根用粗线勾边，树边也用粗线绘制。\]

<a id="b25"></a>

![Diagram from Strongly connected components](../../assets/supfig/c095.svg)

<a id="b26"></a>

时间为 Θ(V + E)。

<a id="b27"></a>

这样做怎么会有效呢？

<a id="b28"></a>

#### 思路

<a id="b29"></a>

第二次 DFS 按第一次 DFS 中完成时间递减的顺序考察顶点，因而按拓扑排序的次序访问分量图中的顶点。

<a id="b30"></a>

为了证明算法的正确性，先说明 2 个记号问题。

<a id="b31"></a>

- 下面将讨论 u.d 和 u.f。它们始终指第一次 DFS 中的时间。

<a id="b32"></a>

- 将 d 和 f 的记号扩展到顶点集 U ⊆ V 上。

<a id="b33"></a>

- d(U) = min {u.d: u ∈ U}（U 中最早的发现时间）

<a id="b34"></a>

- f(U) = max {u.f: u ∈ U}（U 中最晚的完成时间）

<a id="b35"></a>

#### 引理

<a id="b36"></a>

设 C 和 C′ 是 G = (V, E) 中两个不同的强连通分量。假设存在一条边 (u, v) ∈ E，满足 u ∈ C 且 v ∈ C′。

<a id="b37"></a>

![Diagram from Strongly connected components](../../assets/supfig/c096.svg)

<a id="b38"></a>

则 f(C) &gt; f(C′)。

<a id="b39"></a>

证明　根据第一次 DFS 中最先发现的顶点属于这两个强连通分量中的哪一个，分两种情况讨论。

<a id="b40"></a>

- 若 d(C) &lt; d(C′)，令 x 为 C 中最先被发现的顶点。在时刻 x.d，C 和 C′ 中的所有顶点都是白色的。因此，从 x 到 C 和 C′ 中的每个顶点都有一条由白色顶点组成的路径。

<a id="b41"></a>

根据白色路径定理，C 和 C′ 中的所有顶点在深度优先树中都是 x 的后代。

<a id="b42"></a>

由括号定理可得 x.f = f(C) &gt; f(C′)。

<a id="b43"></a>

- 若 d(C) &gt; d(C′)，令 y 为 C′ 中最先被发现的顶点。在时刻 y.d，C′ 中的所有顶点都是白色的，且从 y 出发，有白色路径通向以下分量中的每个顶点，即 C′ ⇒ C′ 中的所有顶点都成为 y 的后代。同样有 y.f = f(C′)。

<a id="b44"></a>

在时刻 y.d，C 中的所有顶点都是白色的。

<a id="b45"></a>

由前面的引理可知，既然有边 (u, v)，就不可能有从 C′ 到 C 的路径。

<a id="b46"></a>

所以，从 y 出发无法到达 C 中的任何顶点。

<a id="b47"></a>

因此，在时刻 y.f，C 中的所有顶点仍是白色的。

<a id="b48"></a>

于是，对所有 w ∈ C 都有 w.f &gt; y.f，这就意味着 f(C) &gt; f(C′)。（引理证毕）∎

<a id="b49"></a>

#### 推论

<a id="b50"></a>

设 C 和 C′ 是 G = (V, E) 中两个不同的强连通分量。假设有一条边 (u, v) ∈ E<sup>T</sup>，其中 u ∈ C，v ∈ C′。那么 f(C) &lt; f(C′)。

<a id="b51"></a>

证明　(u, v) ∈ E<sup>T</sup> ⇒ (v, u) ∈ E。由于 G 和 G<sup>T</sup> 的强连通分量相同，故 f(C′) &gt; f(C)。（推论证毕）∎

<a id="b52"></a>

#### 推论

<a id="b53"></a>

设 C 和 C′ 是 G = (V, E) 中两个不同的强连通分量，且 f(C) &gt; f(C′)。那么在 G<sup>T</sup> 中不可能有从 C 到 C′ 的边。

<a id="b54"></a>

证明　这就是上一条推论的逆否命题。∎

<a id="b55"></a>

现在可以直观地理解求强连通分量的过程为什么有效了。

<a id="b56"></a>

在 G<sup>T</sup> 上进行的第二次 DFS 从使 f(C) 达到最大的强连通分量 C 开始。搜索从某个顶点 x ∈ C 出发，访问 C 中的所有顶点。根据推论，由于对所有 C′ ≠ C 都有 f(C) &gt; f(C′)，因此 G<sup>T</sup> 中没有从 C 到 C′ 的边。

<a id="b57"></a>

因此，第二次 DFS 此时只访问 C 中的顶点。

<a id="b58"></a>

这意味着，以 x 为根的深度优先树包含的恰好是 C 中的全部顶点。

<a id="b59"></a>

第二次 DFS 接下来选择的根位于强连通分量 C′ 中。在除 C 以外的所有强连通分量中，f(C′) 最大。DFS 会访问 C′ 中的所有顶点，而从 C′ 出发的边只通向已经访问过的 C。

<a id="b60"></a>

因此，树边只会通向 C′ 中的顶点。

<a id="b61"></a>

这一过程继续下去。

<a id="b62"></a>

从第二次 DFS 选出的每个根出发，只能到达以下两类顶点。

<a id="b63"></a>

- 与根在同一个强连通分量中的顶点。会得到通向这些顶点的树边。

<a id="b64"></a>

- 在第二次 DFS 中已经访问过的强连通分量中的顶点。不会得到通向这些顶点的树边。

<a id="b65"></a>

访问 (G<sup>T</sup>)<sup>SCC</sup> 中各顶点的次序是拓扑排序的逆序。

<a id="b66"></a>

> \[书中给出了形式化证明。\]
