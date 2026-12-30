# 练习 21.2-8 解答

原版第 540–541 页 · [English](../en/clrs-sup-2-s-21-2-8.md) · [目录](../目录.md)

[原题](clrs-21-2.md#b37)

<a id="b0"></a>

先给出下面的引理。

<a id="b1"></a>

#### 引理

<a id="b2"></a>

设 T 是 G = (V, E) 的一棵最小生成树，考虑一个以 G 为子图的图 G′ = (V′, E′)，即 V ⊆ V′ 且 E ⊆ E′。设 $\overline{T}=E-T$ 为 G 中不属于 T 的边组成的集合。那么，G′ 存在一棵不含 $\overline{T}$ 中任何边的最小生成树。

<a id="b3"></a>

证明　由[练习 21.2-1](clrs-21-2.md#b29)，存在一种对 E 中各边排序的方法，使得在 G 上运行 Kruskal 算法时能得到最小生成树 T。我们将证明，在 G′ 上运行 Kruskal 算法会得到一棵不含 $\overline{T}$ 中任何边的最小生成树 T′。假设在 G 和 G′ 上运行 Kruskal 算法时，考察 E 中各边的相对顺序相同。先给出并证明以下断言。

<a id="b4"></a>

#### 断言

<a id="b5"></a>

对于任意一对顶点 u, v ∈ V，若在 G 上运行 Kruskal 算法时，考察某条边 (x, y) ∈ E 后这两个顶点属于同一集合，则在 G′ 上运行 Kruskal 算法时，考察完 (x, y) 后它们也属于同一集合。

<a id="b6"></a>

断言的证明　将 E 中的边按权重非递减的顺序排列为 ⟨(x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>), …, (x<sub>k</sub>, y<sub>k</sub>)⟩，其中 k = |E|。无论在 G 还是在 G′ 上运行 Kruskal 算法，这个序列都给出了考察 E 中各边的顺序。我们采用归纳法，归纳假设是，若在 G 上运行 Kruskal 算法时，考察边 (x<sub>i</sub>, y<sub>i</sub>) 后 u 和 v 属于同一集合，则在 G′ 上运行 Kruskal 算法时，考察同一条边后它们也属于同一集合。对 i 进行归纳。

<a id="b7"></a>

基本情况：i = 0。此时在 G 上运行的 Kruskal 算法尚未考察任何边，所以各个顶点都属于不同的集合。归纳假设显然成立。

<a id="b8"></a>

<strong>归纳步骤：</strong> 假设在 G 上运行 Kruskal 算法时，考察完边 ⟨(x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>), …, (x<sub>i −1</sub>, y<sub>i −1</sub>)⟩ 后属于同一集合的任意顶点，在 G′ 上运行 Kruskal 算法考察完相同的边后也属于同一集合。在 G′ 上运行 Kruskal 算法时，考察完 (x<sub>i −1</sub>, y<sub>i −1</sub>) 之后、考察 (x<sub>i</sub>, y<sub>i</sub>) 之前，算法可能还会考察 E′ −E 中的一些边。E′ −E 中的边可能引起 `UNION` 操作，但集合绝不会被拆分。因此，在 G′ 上运行 Kruskal 算法时，考察完 (x<sub>i −1</sub>, y<sub>i −1</sub>) 后属于同一集合的任意顶点，到考察 (x<sub>i</sub>, y<sub>i</sub>) 时仍在同一集合中。

<a id="b9"></a>

在 G 上运行 Kruskal 算法时，考察 (x<sub>i</sub>, y<sub>i</sub>) 时可能发现 x<sub>i</sub> 和 y<sub>i</sub> 在同一集合中，也可能发现它们不在同一集合中。

<a id="b10"></a>

- 若在 G 上运行 Kruskal 算法时发现 x<sub>i</sub> 和 y<sub>i</sub> 在同一集合中，就不会执行 `UNION` 操作。各顶点集合保持不变，因此考察完 (x<sub>i</sub>, y<sub>i</sub>) 后归纳假设仍然成立。

<a id="b11"></a>

- 若在 G 上运行 Kruskal 算法时发现 x<sub>i</sub> 和 y<sub>i</sub> 在不同集合中，就会执行操作 `UNION`(x<sub>i</sub>, y<sub>i</sub>)。在 G′ 上运行 Kruskal 算法时，可能发现 x<sub>i</sub> 和 y<sub>i</sub> 在同一集合中，也可能发现它们不在同一集合中。根据归纳假设，考察边 (x<sub>i</sub>, y<sub>i</sub>) 时，在 G 上运行 Kruskal 算法时与 x<sub>i</sub> 同属一个集合的所有顶点，在 G′ 上运行 Kruskal 算法时也都与 x<sub>i</sub> 同属一个集合，对 y<sub>i</sub> 也同样如此。无论在 G′ 上运行 Kruskal 算法时是否发现 x<sub>i</sub> 和 y<sub>i</sub> 已经在同一集合中，考察完 (x<sub>i</sub>, y<sub>i</sub>) 后，它们所在的集合都已合为一个。因此，考察完 (x<sub>i</sub>, y<sub>i</sub>) 后，归纳假设仍然成立。（断言证毕）∎

<a id="b12"></a>

有了这个断言，假设某条边 $(u,v)\in\overline{T}$ 被加入 T′。这意味着在 G 上运行 Kruskal 算法时，发现 u 和 v 位于同一集合中（因为 $(u,v)\in\overline{T}$），而在 G′ 上运行 Kruskal 算法时，发现 u 和 v 位于不同集合中（因为 (u, v) 被加入 T′）。这与上述断言矛盾，因此 $\overline{T}$ 中没有任何边被加入 T′。这样，通过在 G 和 G′ 上运行 Kruskal 算法，就证明了 G′ 存在一棵不含 $\overline{T}$ 中任何边的最小生成树。（引理证毕）∎

<a id="b13"></a>

该引理的用法如下。设在图 G = (V, E) 中加入一个新顶点及其关联边后得到的图为 G′ = (V′, E′)。假设已知 G 的一棵最小生成树 T。为求出 G′ 的一棵最小生成树，先构造图 G′′ = (V′, E′′)，其中 E′′ 由 T 的边和 E′ − E 中的边（即加到 G 上而得到 G′ 的那些边）组成，再求出 G′′ 的一棵最小生成树 T′。根据引理，G′ 存在一棵不包含 E − T 中任何边的最小生成树。换言之，G′ 有一棵最小生成树只包含 T 和 E′ − E 中的边，而这两部分边恰好组成集合 E′′。因此，G′′ 的最小生成树 T′ 也是 G′ 的最小生成树。

<a id="b14"></a>

尽管引理的证明用到了 Kruskal 算法，求 T′ 时并不一定要用这个算法。我们可以任选一种方法求最小生成树。这里采用 Prim 算法，用斐波那契堆实现最小优先队列。由于 |V′| = |V | + 1 且 |E′′| ≤ 2 |V | − 1（E′′ 包含 T 的 |V | − 1 条边和 E′ − E 中至多 |V | 条边），构造 G′′ 需要 O(V) 时间，用斐波那契堆实现最小优先队列的 Prim 算法需要 O(E′′ + V′ lg V′) = O(V lg V) 时间。因此，给定 G 的一棵最小生成树，就能在 O(V lg V) 时间内算出 G′ 的一棵最小生成树。
