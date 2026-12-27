# 20.5 强连通分量

原版第 750–757 页 · [English](../en/clrs-20-5.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 22.5 强连通分量](../../references/clrs.pdf#page=371)

<a id="b0"></a>

现在考虑深度优先搜索的一个经典应用，即将有向图分解为强连通分量。本节将说明如何通过两次深度优先搜索完成这一分解。许多处理有向图的算法都从这样的分解开始。把图分解为各个强连通分量后，这些算法在每个分量上分别运行，然后根据分量之间的连接结构将各个解组合起来。

<a id="b1"></a>

回顾[附录 B](clrs-b.md)，有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个强连通分量是满足以下条件的极大顶点集合 <em>C</em> ⊆ <em>V</em>：对于每一对顶点 <em>u</em>, <em>v</em> ∈ <em>C</em>，均有 <em>u</em> ⇝ <em>v</em> 和 <em>v</em> ⇝ <em>u</em>，即顶点 <em>u</em> 和 <em>v</em> 相互可达。[图 20.9](clrs-20-5.md#b5) 给出了一个例子。

<a id="b2"></a>

求有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的强连通分量的算法要用到 <em>G</em> 的转置。[练习 20.1-3](clrs-20-1.md#b21) 中将其定义为图 <em>G</em><sup>T</sup> = (<em>V</em>, <em>E</em><sup>T</sup>)，其中 <em>E</em><sup>T</sup> = {(<em>u</em>, <em>v</em>) : (<em>v</em>, <em>u</em>) ∈ <em>E</em>}。也就是说，<em>E</em><sup>T</sup> 由 <em>G</em> 中的边反向后组成。给定 <em>G</em> 的邻接表表示，构造 <em>G</em><sup>T</sup> 所需的时间为 Θ(<em>V</em> + <em>E</em>)。图 <em>G</em> 和 <em>G</em><sup>T</sup> 的强连通分量完全相同，因为 <em>u</em> 和 <em>v</em> 在 <em>G</em> 中相互可达当且仅当它们在 <em>G</em><sup>T</sup> 中相互可达。[图 20.9](clrs-20-5.md#b5)(b) 给出了[图 20.9](clrs-20-5.md#b5)(a) 中所示图的转置，两幅图中都用蓝色阴影标出了强连通分量。

<a id="b3"></a>

下一页的线性时间（即 Θ(<em>V</em> + <em>E</em>) 时间）过程 STRONGLY-CONNECTED-COMPONENTS 通过执行两次深度优先搜索来计算有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的强连通分量，一次在 <em>G</em> 上执行，另一次在 <em>G</em><sup>T</sup> 上执行。

<a id="b4"></a>

这一算法的思路来自分量图 <em>G</em><sup>SCC</sup> = (<em>V</em><sup>SCC</sup>, <em>E</em><sup>SCC</sup>) 的一个关键性质。分量图的定义如下。假设 <em>G</em> 的强连通分量为 <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>，…，<em>C</em><sub><em>k</em></sub>。顶点集 <em>V</em><sup>SCC</sup> 为 {<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>}，其中每个顶点 <em>v</em><sub><em>i</em></sub> 对应于 <em>G</em> 的一个强连通分量 <em>C</em><sub><em>i</em></sub>。若存在 <em>x</em> ∈ <em>C</em><sub><em>i</em></sub> 和 <em>y</em> ∈ <em>C</em><sub><em>j</em></sub>，使得 <em>G</em> 中有一条有向边 (<em>x</em>, <em>y</em>)，则分量图中有一条边 (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em><sup>SCC</sup>。换个角度来看，在 <em>G</em> 的每个强连通分量内，收缩两个端点均在该分量内的所有边，使得每个分量只剩一个顶点，得到的图就是 <em>G</em><sup>SCC</sup>。[图 20.9](clrs-20-5.md#b5)(c) 展示了[图 20.9](clrs-20-5.md#b5)(a) 所示图的分量图。

<a id="b5"></a>

![Figure 20.9 (a) A directed graph G. Each region shaded light blue is a strongly connect…](../../assets/clrs/i11448.jpg)

<a id="b6"></a>

[图 20.9](clrs-20-5.md#b5)　(a) 有向图 <em>G</em>。每个浅蓝色阴影区域都是 <em>G</em> 的一个强连通分量。每个顶点都标出了它在一次深度优先搜索中的发现时间和完成时间，树边用深蓝色表示。(b) 图 <em>G</em><sup>T</sup> 是 <em>G</em> 的转置，图中画出了 STRONGLY-CONNECTED-COMPONENTS 第 3 行计算得到的深度优先森林，树边用深蓝色表示。每个强连通分量对应一棵深度优先树。橙色顶点 <em>b</em>, <em>c</em>, <em>g</em> 和 <em>h</em> 是对 <em>G</em><sup>T</sup> 做深度优先搜索所生成的各棵深度优先树的根。(c) 在 <em>G</em> 的每个强连通分量内收缩所有边，使每个分量只剩一个顶点，从而得到无环的分量图 <em>G</em><sup>SCC</sup>。

<a id="b7"></a>

```
STRONGLY-CONNECTED-COMPONENTS(G)
1  call DFS(G) to compute finish times u.f for each vertex u
2  create G^{T}
3  call DFS(G^{T}), but in the main loop of DFS, consider the vertices in order of decreasing u.f (as computed in line 1)
4  output the vertices of each tree in the depth-first forest formed in line 3 as a separate strongly connected component
```

<a id="b8"></a>

下面的引理给出一个关键性质，即分量图无环。我们将看到，算法利用这一性质，在第二次深度优先搜索中按第一次深度优先搜索算出的完成时间的递减次序考察顶点，从而按拓扑序访问分量图的各个顶点。

<a id="b9"></a>

> 引理 20.13

<a id="b10"></a>

设 <em>C</em> 和 <em>C</em>′ 是有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中两个不同的强连通分量，<em>u</em>, <em>v</em> ∈ <em>C</em>，<em>u</em>′, <em>v</em>′ ∈ <em>C</em>′，并假设 <em>G</em> 中存在路径 <em>u</em> ⇝ <em>u</em>′。那么 <em>G</em> 中不可能还存在路径 <em>v</em>′ ⇝ <em>v</em>。

<a id="b11"></a>

证明　若 <em>G</em> 中存在路径 <em>v</em>′ ⇝ <em>v</em>，则其中存在路径 <em>u</em> ⇝ <em>u</em>′ ⇝ <em>v</em>′ 和 <em>v</em>′ ⇝ <em>v</em> ⇝ <em>u</em>。于是 <em>u</em> 和 <em>v</em>′ 相互可达，这与 <em>C</em> 和 <em>C</em>′ 是不同的强连通分量这一假设矛盾。▪

<a id="b12"></a>

由于过程 STRONGLY-CONNECTED-COMPONENTS 执行两次深度优先搜索，因此会产生两组不同的发现时间和完成时间。本节所说的发现时间和完成时间始终指第 1 行第一次调用 DFS 时计算得到的时间。

<a id="b13"></a>

发现时间和完成时间的记号可推广到顶点集合。对于顶点子集 <em>U</em>，<em>d</em>(<em>U</em>) 和 <em>f</em>(<em>U</em>) 分别表示其中所有顶点的最早发现时间和最晚完成时间，记作 <em>U</em>: <em>d</em>(<em>U</em>) = min {<em>u.d</em> : <em>u</em> ∈ <em>U</em>} 和 <em>f</em>(<em>U</em>) = max {<em>u.f</em> : <em>u</em> ∈ <em>U</em>}。

<a id="b14"></a>

下面的引理及其推论给出了强连通分量与第一次深度优先搜索中的完成时间之间的一个关键性质。

<a id="b15"></a>

> 引理 20.14

<a id="b16"></a>

设 <em>C</em> 和 <em>C</em>′ 是有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中两个不同的强连通分量。假设有一条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，其中 <em>u</em> ∈ <em>C</em>′ 且 <em>v</em> ∈ <em>C</em>。那么 <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>)。

<a id="b17"></a>

证明　根据第一次深度优先搜索中最先被发现的顶点属于强连通分量 <em>C</em> 还是 <em>C</em>′，分两种情况讨论。

<a id="b18"></a>

若 <em>d</em>(<em>C</em>′) &lt; <em>d</em>(<em>C</em>)，设 x 是 <em>C</em>′ 中第一个被发现的顶点。在时刻 <em>x</em>.<em>d</em>，<em>C</em> 和 <em>C</em>′ 中的所有顶点都是白色的。这时，<em>G</em> 中存在从 <em>x</em> 到 <em>C</em>′ 中每个顶点的全白路径。由于 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，因此对任意顶点 <em>w</em> ∈ <em>C</em>，在时刻 <em>x</em>.<em>d</em>，<em>G</em> 中也存在一条从 <em>x</em> 到 <em>w</em> 的全白路径，即 <em>x</em> ⇝ <em>u</em> → <em>v</em> ⇝ <em>w</em>。根据白色路径定理，<em>C</em> 和 <em>C</em>′ 中的所有顶点都成为深度优先树中 <em>x</em> 的后代。由[推论 20.8](clrs-20-3.md#b29) 可知，<em>x</em> 的完成时间在它的所有后代中最晚，所以 <em>x</em>.<em>f</em> = <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>)。

<a id="b19"></a>

否则，<em>d</em>(<em>C</em>′) &gt; <em>d</em>(<em>C</em>)。设 y 是 <em>C</em> 中第一个被发现的顶点，于是 <em>y</em>.<em>d</em> = <em>d</em>(<em>C</em>)。在时刻 <em>y</em>.<em>d</em>，<em>C</em> 中的所有顶点都是白色的，且 <em>G</em> 中存在从 <em>y</em> 到 <em>C</em> 中每个顶点的全白路径。根据白色路径定理，<em>C</em> 中的所有顶点都成为深度优先树中 <em>y</em> 的后代，且由[推论 20.8](clrs-20-3.md#b29) 可知 <em>y</em>.<em>f</em> = <em>f</em>(<em>C</em>)。由于 <em>d</em>(<em>C</em>′) &gt; <em>d</em>(<em>C</em>) = <em>y</em>.<em>d</em>，因此在时刻 <em>y</em>.<em>d</em>，<em>C</em>′ 中的所有顶点都是白色的。由于存在从 <em>C</em>′ 到 <em>C</em> 的边 (<em>u</em>, <em>v</em>)，由[引理 20.13](clrs-20-5.md#b9) 可知，不可能存在从 <em>C</em> 到 <em>C</em>′ 的路径。因此，从 <em>y</em> 无法到达 <em>C</em>′ 中的任何顶点。于是，在时刻 <em>y</em>.<em>f</em>，<em>C</em>′ 中的所有顶点仍为白色。所以，对任意顶点 <em>w</em> ∈ <em>C</em>′，有 <em>w</em>.<em>f</em> &gt; <em>y</em>.<em>f</em>，由此可得 <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>)。▪

<a id="b20"></a>

> 推论 20.15

<a id="b21"></a>

设 <em>C</em> 和 <em>C</em>′ 是有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中两个不同的强连通分量，并假设 <em>f</em>(<em>C</em>) &gt; <em>f</em>(<em>C</em>′)。那么，<em>E</em><sup>T</sup> 中不存在满足 <em>u</em> = <em>C</em>′ 且 <em>v</em> ∈ <em>C</em> 的边 (<em>v</em>, <em>u</em>)。

> 校注　前提中的 u = C′ 是底本印文。结合后面的 v ∈ C 和分量的定义，这里应为 u ∈ C′。

<a id="b22"></a>

证明　[引理 20.14](clrs-20-5.md#b15) 的逆否命题表明，若 <em>f</em>(<em>C</em>′) &lt; <em>f</em>(<em>C</em>)，则不存在满足 <em>u</em> ∈ <em>C</em>′ 且 <em>v</em> ∈ <em>C</em> 的边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>。由于 <em>G</em> 和 <em>G</em><sup>T</sup> 的强连通分量相同，若不存在这样的边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，则也不存在满足 <em>u</em> ∈ <em>C</em>′ 且 <em>v</em> ∈ <em>C</em> 的边 (<em>v</em>, <em>u</em>) ∈ <em>E</em><sup>T</sup>。▪

<a id="b23"></a>

[推论 20.15](clrs-20-5.md#b20) 是理解强连通分量算法为何正确的关键。下面考察在 <em>G</em><sup>T</sup> 上进行第二次深度优先搜索时会发生什么。搜索从第一次深度优先搜索中完成时间最大的顶点 <em>x</em> 开始。该顶点属于某个强连通分量 <em>C</em>，由于 <em>x</em>.<em>f</em> 最大，因此 <em>f</em>(<em>C</em>) 在所有强连通分量的完成时间中最大。从 <em>x</em> 开始搜索时，会访问 <em>C</em> 中的所有顶点。由[推论 20.15](clrs-20-5.md#b20) 可知，<em>G</em><sup>T</sup> 中不存在从 <em>C</em> 到其他任何强连通分量的边，因此从 <em>x</em> 开始的搜索绝不会访问其他分量中的顶点。所以，以 <em>x</em> 为根的树恰好包含 <em>C</em> 中的所有顶点。访问完 <em>C</em> 中的所有顶点后，第二次深度优先搜索从另一个强连通分量 <em>C</em>′ 中选取一个顶点作为新根，该分量的完成时间 <em>f</em>(<em>C</em>′) 在除 <em>C</em> 以外的所有分量中最大。搜索同样会访问 <em>C</em>′ 中的所有顶点。不过，根据[推论 20.15](clrs-20-5.md#b20)，<em>G</em><sup>T</sup> 中如果有从 <em>C</em>′ 到其他分量的边，那么这些边必定都指向第二次深度优先搜索已经访问过的 <em>C</em>。 一般地，当第 3 行对 <em>G</em><sup>T</sup> 的深度优先搜索访问任一强连通分量时，从该分量引出的任何边都必定通向搜索已经访问过的分量。因此，每棵深度优先树恰好对应一个强连通分量。下面的定理将这一论证形式化。

<a id="b24"></a>

> 定理 20.16

<a id="b25"></a>

STRONGLY-CONNECTED-COMPONENTS 过程能正确地计算出输入有向图 <em>G</em> 的强连通分量。

<a id="b26"></a>

证明　对第 3 行在 <em>G</em><sup>T</sup> 上做深度优先搜索时找到的深度优先树的棵数用归纳法，证明每棵树的顶点都构成一个强连通分量。归纳假设是，第 3 行生成的前 <em>k</em> 棵树各自构成一个强连通分量。归纳的基本情形 <em>k</em> = 0 显然成立。

<a id="b27"></a>

在归纳步骤中，假设第 3 行产生的前 <em>k</em> 棵深度优先树各自都是一个强连通分量，接下来考察产生的第 (<em>k</em> + 1) 棵树。设这棵树的根是顶点 <em>u</em>，且 <em>u</em> 属于强连通分量 <em>C</em>。根据第 3 行深度优先搜索选择根的方式，对于除 <em>C</em> 以外尚未访问的任意强连通分量 <em>C</em>′，都有 <em>u</em>.<em>f</em> = <em>f</em>(<em>C</em>) &gt; <em>f</em>(<em>C</em>′)。根据归纳假设，当搜索访问 <em>u</em> 时，<em>C</em> 的所有其他顶点都是白色的。因此，由白色路径定理可知，<em>C</em> 的所有其他顶点在深度优先树中都是 <em>u</em> 的后代。此外，根据归纳假设和[推论 20.15](clrs-20-5.md#b20)，<em>G</em><sup>T</sup> 中所有离开 <em>C</em> 的边都必定指向已经访问过的强连通分量。因此，在对 <em>G</em><sup>T</sup> 进行深度优先搜索的过程中，除 <em>C</em> 以外的任何强连通分量中都不会有顶点成为 <em>u</em> 的后代。<em>G</em><sup>T</sup> 中以 <em>u</em> 为根的深度优先树的顶点恰好构成一个强连通分量。至此完成了归纳步骤，证明完毕。▪

<a id="b28"></a>

还可以从另一个角度来看第二次深度优先搜索的执行过程。考虑 <em>G</em><sup>T</sup> 的分量图 (<em>G</em><sup>T</sup>)<sup>SCC</sup>。如果将第二次深度优先搜索访问的每个强连通分量映射为 (<em>G</em><sup>T</sup>)<sup>SCC</sup> 的一个顶点，那么第二次深度优先搜索就是按某个拓扑序的逆序访问 (<em>G</em><sup>T</sup>)<sup>SCC</sup> 的顶点。将 (<em>G</em><sup>T</sup>)<sup>SCC</sup> 的各条边反向，就得到图 ((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup>。由于 ((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup> = <em>G</em><sup>SCC</sup>（见[练习 20.5-4](clrs-20-5.md#b33)），第二次深度优先搜索按拓扑序访问 <em>G</em><sup>SCC</sup> 的各个顶点。

<a id="b29"></a>

### 练习

<a id="b30"></a>

<strong>20.5-1</strong> 若向图中添加一条新边，图中强连通分量的数目可能发生怎样的变化？

[答案](clrs-sup-3-s-20-5-1.md#b0) · [手册](clrs-sup-2-s-20-5-1.md#b0)

<a id="b31"></a>

<strong>20.5-2</strong> 展示过程 STRONGLY-CONNECTED-COMPONENTS 在[图 20.6](clrs-20-3.md#b55) 所示的图上的执行过程。具体来说，给出第 1 行算出的完成时间和第 3 行产生的森林。假设 DFS 第 5–7 行的循环按字母顺序考察各顶点，且各邻接表也按字母顺序排列。

[答案](clrs-sup-3-s-20-5-2.md#b0) · [手册](clrs-sup-2-s-20-5-2.md#b0)

<a id="b32"></a>

<strong>20.5-3</strong> 培根教授改写了求强连通分量的算法，在第二次深度优先搜索中使用原图而非转置图，并按完成时间递增的顺序扫描各顶点。修改后的算法总能得到正确结果吗？

[答案](clrs-sup-3-s-20-5-3.md#b0) · [手册](clrs-sup-2-s-20-5-3.md#b0)

<a id="b33"></a>

<strong>20.5-4</strong> 证明对于任意有向图 <em>G</em>，<em>G</em><sup>T</sup> 的分量图的转置与 <em>G</em> 的分量图相同。也就是说，((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup> = <em>G</em><sup>SCC</sup>。

[答案](clrs-sup-3-s-20-5-4.md#b0) · [手册](clrs-sup-2-s-20-5-4.md#b0)

<a id="b34"></a>

<strong>20.5-5</strong> 给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，计算有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的分量图。确保算法生成的分量图中任意两个顶点之间至多有一条边。

[答案](clrs-sup-3-s-20-5-5.md#b0) · [手册](clrs-sup-2-s-20-5-5.md#b0)

<a id="b35"></a>

<strong>20.5-6</strong> 给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，给定有向图 <em>G</em> = (<em>V</em>, <em>E</em>)，构造另一个图 <em>G</em>′ = (<em>V</em>, <em>E</em>′)，使得 <em>G</em> 与 <em>G</em>′ 的强连通分量相同，<em>G</em>′ 与 <em>G</em> 的分量图相同，且 |<em>E</em>′| 尽可能小。

[答案](clrs-sup-3-s-20-5-6.md#b0) · [手册](clrs-sup-2-s-20-5-6.md#b0)

<a id="b36"></a>

<strong>20.5-7</strong> 如果对于任意一对顶点 <em>u</em>, <em>v</em> ∈ <em>V</em>，都有 <em>u</em> ⇝ <em>v</em> 或 <em>v</em> ⇝ <em>u</em>，则称有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 是半连通的。给出一个高效算法，判断 <em>G</em> 是否半连通。证明你的算法是正确的，并分析其运行时间。

[答案](clrs-sup-3-s-20-5-7.md#b0) · [手册](clrs-sup-2-s-20-5-7.md#b0)

<a id="b37"></a>

<strong>20.5-8</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向图，<em>l</em> : <em>V</em> → ℝ 是一个为每个顶点赋予实数标号 <em>l</em> 的函数。对于顶点 <em>s</em>, <em>t</em> ∈ <em>V</em>，定义

[答案](clrs-sup-3-s-20-5-8.md#b0) · [手册](clrs-sup-2-s-20-5-8.md#b0)

<a id="b38"></a>

$$
\Delta l(s,t)=\begin{cases}l(t)-l(s)&\text{若 }G\text{ 中有从 }s\text{ 到 }t\text{ 的路径}\,,\\-\infty&\text{其他情况}\,.\end{cases}
$$

<a id="b39"></a>

给出一个运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的算法，找出顶点 <em>s</em> 和 <em>t</em>，使 Δ<em>l</em>(<em>s</em>, <em>t</em>) 在所有顶点对中达到最大值。（提示　利用[练习 20.5-5](clrs-20-5.md#b34)。）
