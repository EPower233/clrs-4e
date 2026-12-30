# 22.2 有向无环图中的单源最短路径

原版第 800–804 页 · [English](../en/clrs-22-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-22-3.md#b0) · [手册](clrs-sup-2-l-22-3.md#b0)

参校 · 中文第 3 版 · 24.2 有向无环图中的单源最短路径问题 · 第 395 页

<a id="b0"></a>

本节对带权有向图再加一条限制，即图中无环。也就是说，我们研究的是带权有向无环图。在有向无环图中，最短路径总是有明确定义的，因为即使存在负权边，也不可能出现负权环。我们将看到，若按照带权有向无环图 <em>G</em> = (<em>V</em>, <em>E</em>) 的顶点的拓扑排序对边进行松弛，就只需 Θ(<em>V</em> + <em>E</em>) 时间便能计算出单源最短路径。

<a id="b1"></a>

算法首先对有向无环图做拓扑排序（见[第 20.4 节](clrs-20-4.md)），从而为顶点确定一个线性序。若图中存在一条从顶点 <em>u</em> 到顶点 <em>v</em> 的路径，那么在拓扑排序中 <em>u</em> 位于 <em>v</em> 之前。过程 DAG-SHORTEST-PATHS 只按拓扑排序的顺序遍历一趟顶点。处理每个顶点时，对从该顶点出发的每条边都进行松弛。[图 22.5](clrs-22-2.md#b11) 展示了该算法的执行过程。

<a id="b2"></a>

```
DAG-SHORTEST-PATHS(G, w, s)
1  topologically sort the vertices of G
2  INITIALIZE-SINGLE-SOURCE(G, s)
3  for each vertex u ∈ G.V, taken in topologically sorted order
4      for each vertex v in G.Adj[u]
5          RELAX(u, v, w)
```

<a id="b3"></a>

下面分析这个算法的运行时间。如[第 20.4 节](clrs-20-4.md)所示，第 1 行的拓扑排序需要 Θ(<em>V</em> + <em>E</em>) 时间。第 2 行调用 INITIALIZE-SINGLE-SOURCE 需要 Θ(<em>V</em>) 时间。第 3～5 行的 <strong>for</strong> 循环对每个顶点迭代一次。总的来看，第 4～5 行的 <strong>for</strong> 循环对每条边恰好松弛一次。（这里使用了聚合分析。）由于内层 <strong>for</strong> 循环的每次迭代需要 Θ(1) 时间，总运行时间为 Θ(<em>V</em> + <em>E</em>)，与图的邻接表表示的规模成线性关系。

<a id="b4"></a>

下面的定理表明，DAG-SHORTEST-PATHS 过程能正确地计算最短路径。

<a id="b5"></a>

> 定理 22.5

<a id="b6"></a>

若带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的源顶点为 <em>s</em> 且图中无环，则 DAG-SHORTEST-PATHS 过程终止时，对所有顶点 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，并且前驱子图 <em>G</em><sub>π</sub> 是一棵最短路径树。

<a id="b7"></a>

证明　首先证明，过程终止时，对所有顶点 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。若从 <em>s</em> 不可达 <em>v</em>，则由无路径性质可知 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>) = ∞。现在，假设从 <em>s</em> 可达 <em>v</em>，因而存在一条最短路径 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub>0</sub> = <em>s</em> 且 <em>v</em><sub><em>k</em></sub> = <em>v</em>。由于 DAG-SHORTEST-PATHS 按拓扑序处理顶点，因此它按 (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>)，…，(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>) 的次序松弛 <em>p</em> 上的各条边。由路径松弛性质可知，过程终止时，对 <em>i</em> = 0, 1，…，<em>k</em> 都有 <em>v</em><sub><em>i</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>)。最后，根据前驱子图性质，<em>G</em><sub>π</sub> 是一棵最短路径树。▪

> 校注　原页将不可达时的距离写成 1。同章的无路径性质规定这个距离为 ∞。

<a id="b8"></a>

这种算法的一个实用场合是在 PERT 图[<sup>2</sup>](clrs-22-notes.md#b6)分析中确定关键路径。一项工程由若干任务组成。每项任务都需要一定的时间，有些任务必须完成后才能开始其他任务。例如，如果工程是建造一栋房屋，那么必须先打好地基才能开始搭建外墙框架，外墙框架完成后才能开始修建屋顶。有些任务必须等到多项其他任务完成后才能开始，例如在墙体框架上安装石膏板之前，必须先完成电气系统和给排水管道的安装。可以用有向无环图为各项任务及其依赖关系建模。边表示任务，边的权重表示完成该任务所需的时间。顶点表示“里程碑”，当进入该顶点的边所代表的所有任务都完成时，就达到了这个里程碑。如果边 (<em>u</em>, <em>v</em>) 进入顶点 <em>v</em>，而边 (<em>v</em>, <em>x</em>) 离开 <em>v</em>，那么任务 (<em>u</em>, <em>v</em>) 必须在任务 (<em>v</em>, <em>x</em>) 开始之前完成。这个有向无环图中的一条路径表示必须按特定顺序执行的一系列任务。关键路径是这个有向无环图中的一条最长路径，对应于执行各种任务序列所需时间中的最大值。 因此，即使尽可能多地并行执行任务，关键路径的权重仍然给出了完成所有任务所需总时间的一个下界。可以用以下两种方法之一找出关键路径：

<a id="b9"></a>

- 将各条边的权重取相反数，再运行 DAG-SHORTEST-PATHS；或者

<a id="b10"></a>

- 运行 DAG-SHORTEST-PATHS，但先将 INITIALIZE-SINGLE-SOURCE 第 2 行中的“∞”替换为“−∞”，并将 RELAX 过程中的“&gt;”替换为“&lt;”。

<a id="b11"></a>

![Figure 22.5 The execution of the algorithm for shortest paths in a directed acyclic gra…](../../assets/credA/i12338.svg)

<a id="b12"></a>

<strong>[图 22.5](clrs-22-2.md#b11)</strong> 求解有向无环图最短路径问题的算法的执行过程。顶点从左到右按拓扑序排列。源顶点为 <em>s</em>。顶点内部标有 <em>d</em> 值，蓝色边表示 π 值。(a) 第 3～5 行的 <strong>for</strong> 循环第一次迭代之前的情形。(b)～(g) 第 3～5 行的 <strong>for</strong> 循环每次迭代之后的情形。蓝色顶点的所有出边都已被松弛。橙色突出显示的顶点是该次迭代中用作 <em>u</em> 的顶点。每条橙色突出显示的边在该次迭代中被松弛时都使某个 <em>d</em> 值发生了变化。图 (g) 给出的值是最终值。

<a id="b13"></a>

### 练习

<a id="b14"></a>

<strong>22.2-1</strong> 以顶点 <em>r</em> 为源，给出在[图 22.5](clrs-22-2.md#b11) 的有向无环图上运行 DAG-SHORTEST-PATHS 的结果。

<a id="b15"></a>

<strong>22.2-2</strong> 假设将 DAG-SHORTEST-PATHS 的第 3 行改为

[答案](clrs-sup-3-s-22-2-2.md#b0) · [手册](clrs-sup-2-s-22-2-2.md#b0)

<a id="b16"></a>

```
3  for the first |V| − 1 vertices, taken in topologically sorted order
```

<a id="b17"></a>

证明该过程仍然正确。

<a id="b18"></a>

<strong>22.2-3</strong> PERT 图的另一种表示方法更像第 574 页[图 20.7](clrs-20-4.md#b8) 中的有向无环图。顶点代表任务，边代表先后次序的约束，即边 (<em>u</em>, <em>v</em>) 表示必须先执行任务 <em>u</em>，才能执行任务 <em>v</em>。此时权重赋给顶点，边没有权重。修改 DAG-SHORTEST-PATHS 过程，使其能在线性时间内找出顶点带权的有向无环图中的一条最长路径。

[答案](clrs-sup-3-s-22-2-3.md#b0) · [手册](clrs-sup-2-s-22-2-3.md#b0)

<a id="b19"></a>

★ 22.2-4 给出一个高效算法，统计有向无环图中路径的总数。计数时应包括所有顶点对之间的所有路径以及所有含 0 条边的路径。分析你的算法。

[答案](clrs-sup-3-s-22-2-4.md#b0) · [手册](clrs-sup-2-s-22-2-4.md#b0)
