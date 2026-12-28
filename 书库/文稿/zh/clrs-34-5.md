# 34.5 NP 完全问题

原版第 1391–1415 页 · [English](../en/clrs-34-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 34.5 NP完全问题 · 第 652 页

<a id="b0"></a>

NP 完全问题出现在许多不同的领域，包括布尔逻辑、图、算术、网络设计、集合与划分、存储与检索、排序与调度、数学规划、代数与数论、游戏与谜题、自动机与语言理论、程序优化、生物学、化学、物理学等。本节将运用归约方法，证明图论和集合划分中的多种问题具有 NP 完全性。

<a id="b1"></a>

![Figure 34.13 The structure of NP-completeness proofs in Sections 34.4 and 34.5. All pro…](../../assets/clrs/i19631.jpg)

<a id="b2"></a>

<strong>[图 34.13](clrs-34-5.md#b1)</strong> [第 34.4 节](clrs-34-4.md)和第 34.5 节中 NP 完全性证明的结构。所有证明最终都从 CIRCUIT-SAT 的 NP 完全性出发，通过归约得到。

<a id="b3"></a>

[图 34.13](clrs-34-5.md#b1) 概述了本节和[第 34.4 节](clrs-34-4.md)中 NP 完全性证明的结构。对图中的每一种语言，我们都从指向它的语言出发，通过归约证明它是 NP 完全的。根结点是 CIRCUIT-SAT，[定理 34.7](clrs-34-3.md#b77) 已经证明它是 NP 完全的。本节最后将回顾各种归约策略。

<a id="b4"></a>

### 34.5.1 团问题

<a id="b5"></a>

无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的团是一个顶点子集 <em>V</em>′ ⊆ <em>V</em>，其中每一对顶点都由 <em>E</em> 中的一条边相连。换句话说，团就是 <em>G</em> 的一个完全子图。团的大小是它所含的顶点数。团问题是一个优化问题，要求在图中找出一个大小最大的团。相应的判定问题只问图中是否存在大小为给定值 <em>k</em> 的团。形式化定义为

<a id="b6"></a>

CLIQUE = {〈<em>G, k</em>〉 : <em>G</em> 是包含大小为 <em>k</em> 的团的图}。

<a id="b7"></a>

要判定有 |<em>V</em>| 个顶点的图 <em>G</em> = (<em>V</em>, <em>E</em>) 是否包含大小为 <em>k</em> 的团，一种朴素的算法是列出 <em>V</em> 的所有 <em>k</em> 元子集，逐一检查它们是否构成团。这个算法的运行时间为 $\Omega(k^2\tbinom{|V|}{k})$，当 <em>k</em> 是常数时，这是多项式时间。不过，一般情况下 <em>k</em> 可能接近 |<em>V</em>|/2，这时算法要运行超多项式时间。事实上，团问题不大可能存在高效算法。

<a id="b8"></a>

> 定理 34.11

<a id="b9"></a>

团问题是 NP 完全的。

<a id="b10"></a>

证明 首先证明 CLIQUE ∈ NP。给定图 <em>G</em> = (<em>V</em>, <em>E</em>)，以团的顶点集 <em>V</em>′ ⊆ <em>V</em> 作为 <em>G</em> 的证书。要在多项式时间内检查 <em>V</em>′ 是否为团，只需对每一对顶点 <em>u, v</em> ∈ <em>V</em>′ 检查边 (<em>u</em>, <em>v</em>) 是否属于 <em>E</em>。

<a id="b11"></a>

接下来证明 3-CNF-SAT ≤<sub>P</sub> CLIQUE，从而说明团问题是 NP 难的。证明中要把 3-CNF-SAT 的实例归约到 CLIQUE 的实例，这也许会让你感到意外，因为表面上看，逻辑公式与图似乎没有多少关系。

<a id="b12"></a>

归约算法从 3-CNF-SAT 的一个实例开始。设 <em>ϕ</em> = <em>C</em><sub>1</sub> ∧ <em>C</em><sub>2</sub> ∧ ⋯ ∧ <em>C</em><sub><em>k</em></sub> 是一个含 <em>k</em> 个子句的 3-CNF 布尔公式。对 <em>r</em> = 1, 2，…，<em>k</em>，每个子句 <em>C</em><sub><em>r</em></sub> 都恰好包含 3 个互异的文字 l<sub>1</sub><sup>r</sup>, l<sub>2</sub><sup>r</sup> 和 l<sub>3</sub><sup>r</sup>。我们将构造一个图 <em>G</em>，使得 <em>ϕ</em> 可满足当且仅当 <em>G</em> 含有一个大小为 <em>k</em> 的团。

<a id="b13"></a>

按以下方法构造无向图 <em>G</em> = (<em>V</em>, <em>E</em>)。对 <em>ϕ</em> 中的每个子句 C<sub>r</sub> = (l<sub>1</sub><sup>r</sup> ∨ l<sub>2</sub><sup>r</sup> ∨ l<sub>3</sub><sup>r</sup>)，将一组 3 个顶点 v<sub>1</sub><sup>r</sup>, v<sub>2</sub><sup>r</sup> 和 v<sub>3</sub><sup>r</sup> 加入 <em>V</em>。若以下两个条件同时成立，就把边 (v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup>) 加入 <em>E</em>：

<a id="b14"></a>

- v<sub>i</sub><sup>r</sup> 和 v<sub>j</sub><sup>s</sup> 属于不同的三元组，即 <em>r</em> ≠ <em>s</em>，并且

<a id="b15"></a>

- 它们对应的文字相容，即 l<sub>i</sub><sup>r</sup> 不是 l<sub>j</sub><sup>s</sup> 的否定。

<a id="b16"></a>

可以在多项式时间内由 <em>ϕ</em> 构造出这个图。举例来说，如果

<a id="b17"></a>

<em>ϕ</em> = (<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>) ∧ (¬<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>) ∧ (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>),

<a id="b18"></a>

那么 <em>G</em> 就是[图 34.14](clrs-34-5.md#b21) 所示的图。

<a id="b19"></a>

必须证明从 <em>ϕ</em> 到 <em>G</em> 的这一变换是一个归约。首先，假设 <em>ϕ</em> 有一组满足赋值。那么每个子句 <em>C</em><sub><em>r</em></sub> 至少含有一个被赋值为 1 的文字 l<sub>i</sub><sup>r</sup>，每个这样的文字都对应一个顶点 v<sub>i</sub><sup>r</sup>。从每个子句中选出一个这样的“真”文字，就得到一个包含 <em>k</em> 个顶点的集合 <em>V</em>′。我们断言 <em>V</em>′ 是一个团。对于任意两个顶点 v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup> ∈ V′，其中 <em>r</em> ≠ <em>s</em>，给定的满足赋值都将它们对应的文字 l<sub>i</sub><sup>r</sup> 和 l<sub>j</sub><sup>s</sup> 映射为 1，因此这两个文字不可能互为否定。于是，根据 <em>G</em> 的构造，边 (v<sub>i</sub><sup>r</sup>, v<sub>j</sub><sup>s</sup>) 属于 <em>E</em>。

<a id="b20"></a>

反过来，假设 <em>G</em> 含有一个大小为 <em>k</em> 的团 <em>V</em>′。由于 <em>G</em> 中没有边连接同一三元组中的顶点，<em>V</em>′ 恰好包含每个三元组中的一个顶点。如果 v<sub>i</sub><sup>r</sup> ∈ V′，就给相应的文字 l<sub>i</sub><sup>r</sup> 赋值 1。由于 <em>G</em> 中没有边连接不相容的文字，不会有一个文字及其否定同时被赋值为 1。每个子句都得到满足，因而 <em>ϕ</em> 也得到满足。（不对应于团中任何顶点的变量可以任意赋值。）▪

<a id="b21"></a>

![Figure 34.14 The graph G derived from the 3-CNF formula ϕ = C1 ∧ C2 ∧ C3, where C1 = (x…](../../assets/clrs/i19656.jpg)

<a id="b22"></a>

<strong>[图 34.14](clrs-34-5.md#b21)</strong> 将 3-CNF-SAT 归约到 CLIQUE 时，由 3-CNF 公式 <em>ϕ</em> = <em>C</em><sub>1</sub> ∧ <em>C</em><sub>2</sub> ∧ <em>C</em><sub>3</sub> 得到的图 <em>G</em>，其中 <em>C</em><sub>1</sub> = (<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>), <em>C</em><sub>2</sub> = (¬<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>)，<em>C</em><sub>3</sub> = (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>)。该公式的一个满足赋值取 <em>x</em><sub>2</sub> = 0, <em>x</em><sub>3</sub> = 1，而 <em>x</em><sub>1</sub> 取 0 或 1 均可。这个赋值以 ¬<em>x</em><sub>2</sub> 满足 <em>C</em><sub>1</sub>，以 <em>x</em><sub>3</sub> 满足 <em>C</em><sub>2</sub> 和 <em>C</em><sub>3</sub>，对应于图中蓝色顶点组成的团。

<a id="b23"></a>

在[图 34.14](clrs-34-5.md#b21) 的例子中，<em>ϕ</em> 的一个满足赋值取 <em>x</em><sub>2</sub> = 0 和 <em>x</em><sub>3</sub> = 1。相应的大小为 <em>k</em> = 3 的团由 3 个顶点组成，它们分别对应于第一子句中的 ¬<em>x</em><sub>2</sub>、第二子句中的 <em>x</em><sub>3</sub> 和第三子句中的 <em>x</em><sub>3</sub>。由于团中既没有对应于 <em>x</em><sub>1</sub> 的顶点，也没有对应于 ¬<em>x</em><sub>1</sub> 的顶点，这个满足赋值可以把 <em>x</em><sub>1</sub> 置为 0 或 1。

<a id="b24"></a>

[定理 34.11](clrs-34-5.md#b8) 的证明把 3-CNF-SAT 的任意实例归约到了 CLIQUE 的一个具有特定结构的实例。你也许会认为，我们只证明了 CLIQUE 在受限的图上是 NP 难的，这些图的顶点必须三个一组，且组内顶点之间没有边。的确，我们仅在这种受限情形下证明了 CLIQUE 是 NP 难的，但这就足以说明 CLIQUE 在一般图上也是 NP 难的。为什么呢？如果有一个能在一般图上求解 CLIQUE 的多项式时间算法，它也能在受限的图上求解 CLIQUE。

<a id="b25"></a>

然而，反过来，把有特殊结构的 3-CNF-SAT 实例归约到一般的 CLIQUE 实例，就不足以证明这一点。为什么呢？我们选作归约起点的 3-CNF-SAT 实例可能都是“容易的”，这样一来，我们就没有把一个 NP 难问题归约到 CLIQUE。

<a id="b26"></a>

另外，归约只用到了 3-CNF-SAT 的实例，没有用到实例的解。若多项式时间归约依赖于预先知道公式 <em>ϕ</em> 是否可满足，证明就错了，因为我们还不知道如何在多项式时间内判定 <em>ϕ</em> 是否可满足。

<a id="b27"></a>

![Figure 34.15 Reducing CLIQUE to VERTEX-COVER. (a) An undirected graph G = (V, E)](../../assets/clrs/i19660.jpg)

<a id="b28"></a>

<strong>[图 34.15](clrs-34-5.md#b27)</strong> 将 CLIQUE 归约到 VERTEX-COVER。(a) 无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，蓝色顶点构成团 <em>V</em>′ = {<em>u, v, x, y</em>}。(b) 归约算法生成的图 <span style="text-decoration:overline"><em>G</em></span>，蓝色顶点构成顶点覆盖 <em>V</em> − <em>V′</em> = {<em>w, z</em>}。

<a id="b29"></a>

### 34.5.2 顶点覆盖问题

<a id="b30"></a>

无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的顶点覆盖是一个子集 <em>V</em>′ ⊆ <em>V</em>，满足若 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，则 <em>u</em> ∈ <em>V</em>′ 或 <em>v</em> ∈ <em>V</em>′（也可以两者都成立）。也就是说，每个顶点都“覆盖”与它关联的边，而 <em>G</em> 的顶点覆盖就是覆盖 <em>E</em> 中所有边的一个顶点集。顶点覆盖的大小是其中的顶点数。例如，[图 34.15](clrs-34-5.md#b27)(b) 中的图有一个大小为 2 的顶点覆盖 {<em>w, z</em>}。

<a id="b31"></a>

顶点覆盖问题要求在给定的图中找出大小最小的顶点覆盖。与这一最优化问题对应的判定问题问的是，一个图是否有大小为给定值 <em>k</em> 的顶点覆盖。用语言来表示，定义

<a id="b32"></a>

VERTEX-COVER = {〈<em>G, k</em>〉：图 <em>G</em> 有大小为 <em>k</em> 的顶点覆盖}。下面的定理说明了这个问题是 NP 完全的。

<a id="b33"></a>

> 定理 34.12

<a id="b34"></a>

顶点覆盖问题是 NP 完全的。

<a id="b35"></a>

证明 首先证明 VERTEX-COVER ∈ NP。给定图 <em>G</em> = (<em>V</em>, <em>E</em>) 和整数 <em>k</em>，证书就是顶点覆盖 <em>V</em>′ ⊆ <em>V</em> 本身。验证算法先确认 |<em>V</em>′| = <em>k</em>，再对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 检查 <em>u</em> ∈ <em>V</em>′ 或 <em>v</em> ∈ <em>V</em>′ 是否成立。很容易在多项式时间内验证这个证书。

<a id="b36"></a>

为了证明顶点覆盖问题是 NP 难的，我们从团问题出发进行归约，证明 CLIQUE ≤<sub>P</sub> VERTEX-COVER。这个归约用到了补图的概念。给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，定义 <em>G</em> 的补图为图 <span style="text-decoration:overline"><em>G</em></span> = (<em>V</em>, <span style="text-decoration:overline"><em>E</em></span>)，其中 <span style="text-decoration:overline"><em>E</em></span> = {(<em>u</em>, <em>v</em>) : <em>u, v</em> ∈ <em>V, u</em> ≠ <em>v</em> 且 (<em>u</em>, <em>v</em>) ∉ <em>E</em>}。换句话说，<span style="text-decoration:overline"><em>G</em></span> 中的边恰好是 <em>G</em> 中没有的那些边。[图 34.15](clrs-34-5.md#b27) 给出了一个图及其补图，并说明了从 CLIQUE 到 VERTEX-COVER 的归约。

<a id="b37"></a>

归约算法以团问题的一个实例 〈<em>G, k</em>〉 为输入，在多项式时间内算出补图 <span style="text-decoration:overline"><em>G</em></span>。归约算法的输出是顶点覆盖问题的实例 〈<span style="text-decoration:overline"><em>G</em></span>, |<em>V</em>| − <em>k</em>〉。为了完成证明，我们要说明这一变换确实是一个归约，即图 <em>G</em> 包含一个大小为 <em>k</em> 的团，当且仅当图 <span style="text-decoration:overline"><em>G</em></span> 有一个大小为 |<em>V</em>| − <em>k</em> 的顶点覆盖。

<a id="b38"></a>

假设 <em>G</em> 包含一个团 <em>V</em>′ ⊆ <em>V</em>，其中 |<em>V</em>′| = <em>k</em>。我们断言 <em>V</em> − <em>V</em>′ 是 <span style="text-decoration:overline"><em>G</em></span> 的一个顶点覆盖。设 (<em>u</em>, <em>v</em>) 是 <span style="text-decoration:overline"><em>E</em></span> 中的任意一条边。于是 (<em>u</em>, <em>v</em>) ∉ <em>E</em>，这意味着 <em>u</em> 和 <em>v</em> 中至少有一个不属于 <em>V</em>′，因为 <em>V</em>′ 中的每对顶点都由 <em>E</em> 中的一条边相连。等价地，<em>u</em> 和 <em>v</em> 中至少有一个属于 <em>V</em> − <em>V</em>′，也就是说，边 (<em>u</em>, <em>v</em>) 被 <em>V</em> − <em>V</em>′ 覆盖。由于 (<em>u</em>, <em>v</em>) 是从 <span style="text-decoration:overline"><em>E</em></span> 中任意选取的，<span style="text-decoration:overline"><em>E</em></span> 中的每条边都被 <em>V</em> −<em>V</em>′ 中的某个顶点覆盖。因此，大小为 |<em>V</em>| − <em>k</em> 的集合 <em>V</em> − <em>V</em>′ 构成 <span style="text-decoration:overline"><em>G</em></span> 的一个顶点覆盖。

<a id="b39"></a>

反过来，假设 <span style="text-decoration:overline"><em>G</em></span> 有一个顶点覆盖 <em>V</em>′ ⊆ <em>V</em>，其中 |<em>V</em>′| = |<em>V</em>| − <em>k</em>。那么对所有 <em>u, v</em> ∈ <em>V</em>，若 (<em>u</em>, <em>v</em>) ∈ <span style="text-decoration:overline"><em>E</em></span>，则 <em>u</em> ∈ <em>V</em>′ 和 <em>v</em> ∈ <em>V</em>′ 中至少有一个成立。这个蕴含式的逆否命题是，对所有 <em>u, v</em> ∈ <em>V</em>，若 <em>u</em> ∉ <em>V</em>′ 且 <em>v</em> ∉ <em>V</em>′，则 (<em>u</em>, <em>v</em>) ∈ <em>E</em>。换句话说，<em>V</em> − <em>V</em>′ 是一个团，大小为 |<em>V</em>|−|<em>V</em>′| = <em>k</em>。▪

<a id="b40"></a>

由于 VERTEX-COVER 是 NP 完全的，我们不指望能找到求最小顶点覆盖的多项式时间算法。不过，[第 35.1 节](clrs-35-1.md)将介绍一个多项式时间“近似算法”，能给出顶点覆盖问题的“近似”解。该算法求出的顶点覆盖的大小至多是最小顶点覆盖大小的两倍。

<a id="b41"></a>

因此，不要仅仅因为一个问题是 NP 完全问题就放弃希望。即使求最优解是 NP 完全问题，你仍有可能设计出多项式时间近似算法，求得接近最优的解。[第 35 章](clrs-35.md)将给出几个求解 NP 完全问题的近似算法。

<a id="b42"></a>

### 34.5.3 哈密顿环问题

<a id="b43"></a>

现在回到[第 34.2 节](clrs-34-2.md)定义的哈密顿环问题。

<a id="b44"></a>

> 定理 34.13

<a id="b45"></a>

哈密顿环问题是 NP 完全问题。

<a id="b46"></a>

![Figure 34.16 The gadget used in reducing the vertex-cover problem to the hamiltonian-cy…](../../assets/credB2/fig-34-16.svg)

<a id="b47"></a>

<strong>[图 34.16](clrs-34-5.md#b46)</strong> 将顶点覆盖问题归约到哈密顿环问题时使用的辅助构件。图 <em>G</em> 的一条边 (<em>u</em>, <em>v</em>) 对应于归约所构造的图 <em>G</em>′ 中的构件 Γ<sub><em>uv</em></sub>。(a) 标出各个顶点的构件。(b)～(d) 假设构件仅通过顶点 \[<em>u, v</em>, 1\], \[<em>u, v</em>, 6\], \[<em>v, u</em>, 1\] 和 \[<em>v, u</em>, 6\] 与 <em>G</em>′ 的其余部分相连，那么穿过构件并经过其中所有顶点的路径就只有用蓝色突出显示的这几种可能。

<a id="b48"></a>

证明　首先证明 HAM-CYCLE ∈ NP。给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>)，证书是构成哈密顿环的 |<em>V</em>| 个顶点组成的序列。验证算法检查 <em>V</em> 中的每个顶点是否在序列中恰好出现一次，以及在序列末尾再添上第一个顶点后，该序列是否构成 <em>G</em> 中的一个环。也就是说，它检查每对相邻顶点之间以及首尾两个顶点之间是否都有边相连。这个证书可以在多项式时间内得到验证。

<a id="b49"></a>

现在证明 VERTEX-COVER ≤<sub>P</sub> HAM-CYCLE，从而说明 HAM-CYCLE 是 NP 完全的。给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 和整数 <em>k</em>，构造一个无向图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，使得它有哈密顿环当且仅当 <em>G</em> 有一个大小为 <em>k</em> 的顶点覆盖。不失一般性，假设 <em>G</em> 不含孤立顶点（即 <em>V</em> 中的每个顶点都至少有一条关联边），且 <em>k</em> ≤ |<em>V</em>|。（若某个孤立顶点属于一个大小为 <em>k</em> 的顶点覆盖，则还存在一个大小为 <em>k</em> − 1 的顶点覆盖。而对任意图，整个集合 <em>V</em> 总是一个顶点覆盖。）

<a id="b50"></a>

在构造中，我们使用一种辅助构件，即图中用来确保某些性质成立的一部分。[图 34.16](clrs-34-5.md#b46)(a) 给出了这里所用的构件。对于每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，构造出的图 <em>G</em>′ 都包含该构件的一个副本，记作 Γ<sub><em>uv</em></sub>。把 Γ<sub><em>uv</em></sub> 中的每个顶点记作 \[<em>u, v, i</em>\] 或 \[<em>v, u, i</em>\]，其中 1 ≤ <em>i</em> ≤ 6，因而每个构件 Γ<sub><em>uv</em></sub> 包含 12 个顶点。构件 Γ<sub><em>uv</em></sub> 还包含[图 34.16](clrs-34-5.md#b46)(a) 所示的 14 条边。

<a id="b51"></a>

除了利用构件的内部结构外，我们还限制构件与所构造的图 <em>G</em>′ 的其余部分之间的连接方式，以此保证所需的性质。具体来说，只有顶点 \[<em>u, v,</em> 1\], \[<em>u, v,</em> 6\], \[<em>v, u,</em> 1\] 和 \[<em>v, u,</em> 6\] 才会与来自 Γ<sub><em>uv</em></sub> 外部的边关联。<em>G</em>′ 的任一哈密顿环都必须按[图 34.16](clrs-34-5.md#b46)(b)～(d) 所示的三种方式之一经过 Γ<sub><em>uv</em></sub> 中的边。若环从顶点 \[<em>u, v,</em> 1\] 进入，就必须从顶点 \[<em>u, v,</em> 6\] 离开，并且它要么访问构件中全部 12 个顶点（[图 34.16](clrs-34-5.md#b46)(b)），要么只访问从 \[<em>u, v,</em> 1\] 到 \[<em>u, v,</em> 6\] 的六个顶点（[图 34.16](clrs-34-5.md#b46)(c)）。后一种情况下，环还必须再次进入该构件，以访问从 \[<em>v, u,</em> 1\] 到 \[<em>v, u,</em> 6\] 的顶点。类似地，若环从顶点 \[<em>v, u,</em> 1\] 进入，就必须从顶点 \[<em>v, u,</em> 6\] 离开，并且它要么访问构件中全部 12 个顶点（[图 34.16](clrs-34-5.md#b46)(d)），要么先访问从 \[<em>v, u,</em> 1\] 到 \[<em>v, u,</em> 6\] 的六个顶点，再次进入后访问从 \[<em>u, v,</em> 1\] 到 \[<em>u, v,</em> 6\] 的顶点（[图 34.16](clrs-34-5.md#b46)(c)）。穿过构件并访问全部 12 个顶点的路径没有其他可能。特别是，不可能构造出两条没有公共顶点的路径，使其中一条连接 \[<em>u, v,</em> 1\] 和 \[<em>v, u,</em> 6\]，另一条连接 \[<em>v, u,</em> 1\] 和 \[<em>u, v,</em> 6\]，且两条路径的并包含构件的所有顶点。

<a id="b52"></a>

除了各构件中的顶点，<em>V</em>′ 中就只有选择顶点 <em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>，…，<em>s</em><sub><em>k</em></sub>。我们将利用 <em>G</em>′ 中与选择顶点关联的边，选出 <em>G</em> 中构成顶点覆盖的 <em>k</em> 个顶点。

<a id="b53"></a>

除了各构件内部的边，<em>E</em>′ 中还包含另外两类边，如[图 34.17](clrs-34-5.md#b59) 所示。第一类边针对每个顶点 <em>u</em> ∈ <em>V</em>，将构件两两连接成一条路径，使其经过 <em>G</em> 中与 <em>u</em> 关联的各条边所对应的全部构件。对每个顶点 <em>u</em> ∈ <em>V</em>，将其相邻顶点任意排成 <em>u</em><sup>(1)</sup>, <em>u</em><sup>(2)</sup>，…，<em>u</em><sup>(degree(<em>u</em>))</sup>，其中 degree(<em>u</em>) 是与 <em>u</em> 相邻的顶点数。为了在 <em>G</em>′ 中构造这样一条经过全部相关构件的路径，若所考虑的顶点为 <em>u</em>, <em>E</em>′ 中就要包含边集 {(\[<em>u</em>, <em>u</em><sup>(<em>i</em>)</sup>, 6\], \[<em>u</em>, <em>u</em><sup>(<em>i</em>+1)</sup>, 1\]) : 1 ≤ <em>i</em> ≤ degree(<em>u</em>) − 1}。例如，在[图 34.17](clrs-34-5.md#b59) 中，我们将与 <em>w</em> 相邻的顶点排成 〈<em>x, y, z</em>〉，因此图 (b) 中的 <em>G</em>′ 包含边 (\[<em>w</em>, <em>x</em>, 6\], \[<em>w, y</em>, 1\]) 和 (\[<em>w</em>, <em>y</em>, 6\], \[<em>w</em>, <em>z</em>, 1\])。与 <em>x</em> 相邻的顶点被排成 〈<em>w, y</em>〉，因此 <em>G</em>′ 包含边 (\[<em>x</em>, <em>w</em>, 6\], \[<em>x</em>, <em>y</em>, 1\])。对于每个顶点 <em>u</em> ∈ <em>V</em>，<em>G</em>′ 中的这些边连成了一条路径，经过 <em>G</em> 中与 <em>u</em> 关联的各条边所对应的全部构件。

<a id="b54"></a>

设置这些边的直观想法是，如果顶点 <em>u</em> ∈ <em>V</em> 属于 <em>G</em> 的顶点覆盖，那么 <em>G</em>′ 中就有一条从 \[<em>u, u</em><sup>(1)</sup>, 1\] 到 \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\] 的路径，“覆盖”与 <em>u</em> 关联的所有边所对应的辅助构件。也就是说，对于每个这样的构件，例如 Γ<sub>u,u<sup>(i)</sup></sub>，路径要么包含全部 12 个顶点（若 <em>u</em> 属于顶点覆盖而 <em>u</em><sup>(<em>i</em>)</sup> 不属于），要么只包含从 \[<em>u, u</em><sup>(<em>i</em>)</sup>, 1\] 到 \[<em>u, u</em><sup>(<em>i</em>)</sup>, 6\] 的 6 个顶点（若 <em>u</em> 和 <em>u</em><sup>(<em>i</em>)</sup> 都属于顶点覆盖）。

<a id="b55"></a>

<em>E</em>′ 中最后一类边将每条这样的路径的首顶点 \[<em>u, u</em><sup>(1)</sup>, 1\] 和末顶点 \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\] 分别与每个选择顶点相连。也就是说，<em>E</em>′ 包含以下各边

<a id="b56"></a>

$\{(s_j,[u,u^{(1)},1]):u\in V\ \text{且}\ 1\le j\le k\}$

<a id="b57"></a>

∪ {(<em>s</em><sub><em>j</em></sub>, \[<em>u, u</em><sup>(degree(<em>u</em>))</sup>, 6\]) : <em>u</em> ∈ <em>V</em> 且 1 ≤ <em>j</em> ≤

<a id="b58"></a>

<em>k</em>}.

<a id="b59"></a>

![Figure 34.17 Reducing an instance of the vertex-cover problem to an instance of the](../../assets/credB2/fig-34-17.svg)

<a id="b60"></a>

<strong>[图 34.17](clrs-34-5.md#b59)</strong> 把顶点覆盖问题的实例归约为哈密顿环问题的实例。(a) 无向图 <em>G</em> 有一个大小为 2 的顶点覆盖，由蓝色顶点 <em>w</em> 和 <em>y</em> 组成。(b) 归约产生的无向图 <em>G</em>′，其中与该顶点覆盖对应的哈密顿环用蓝色突出显示。顶点覆盖 {<em>w, y</em>} 对应于哈密顿环中出现的两条边 (<em>s</em><sub>1</sub>, \[<em>w, x</em>, 1\]) 和 (<em>s</em><sub>2</sub>, \[<em>y, x</em>, 1\])。

<a id="b61"></a>

下面证明 <em>G</em>′ 的规模是 <em>G</em> 的规模的多项式，因而构造 <em>G</em>′ 所需的时间是 <em>G</em> 的规模的多项式。<em>G</em>′ 的顶点由各构件中的顶点和选择顶点组成。每个构件有 12 个顶点，另有 <em>k</em> ≤ |<em>V</em>| 个选择顶点，因此 <em>G</em>′ 中顶点的总数为

<a id="b62"></a>

|<em>V′</em>| = 12 |<em>E</em>| + <em>k</em>

<a id="b63"></a>

> ≤ 12 |<em>E</em>| + |<em>V</em>|

<a id="b64"></a>

个。<em>G</em>′ 的边由构件内部的边、构件之间的边以及连接选择顶点与构件的边组成。每个构件包含 14 条边，所有构件共有 14 |<em>E</em>| 条内部边。对每个顶点 <em>u</em> ∈ <em>V</em>，图 <em>G</em>′ 中都有 degree(<em>u</em>) − 1 条连接构件的边，因此对 <em>V</em> 中所有顶点求和，得出构件之间共有

<a id="b65"></a>

$$
\sum_{u\in V}(\operatorname{degree}(u)-1)=2\,|E|-|V|
$$

<a id="b66"></a>

条边。最后，对于由一个选择顶点和 <em>V</em> 中一个顶点组成的每一对顶点，<em>G</em>′ 中都有两条相应的边，这类边总计 2<em>k</em> |<em>V</em>| 条。因此 <em>G</em>′ 的边数总计为

<a id="b67"></a>

|<em>E′</em>| = (14 |<em>E</em>|) + (2 |<em>E</em>| − |<em>V</em>|) + (2<em>k</em> |<em>V</em>|)

<a id="b68"></a>

> = 16 |<em>E</em>| + (2<em>k</em> − 1) |<em>V</em>|<br>≤ 16 |<em>E</em>| + (2 |<em>V</em>| − 1) |<em>V</em>|.

<a id="b69"></a>

现在来证明从图 <em>G</em> 到 <em>G</em>′ 的变换是一个归约。也就是说，必须证明 <em>G</em> 有一个大小为 <em>k</em> 的顶点覆盖当且仅当 <em>G</em>′ 有一个哈密顿环。

<a id="b70"></a>

假设 <em>G</em> = (<em>V</em>, <em>E</em>) 有一个顶点覆盖 <em>V</em><sup>\*</sup> ⊆ <em>V</em>，其中 |<em>V</em><sup>\*</sup>| = <em>k</em>。令 <em>V</em><sup>\*</sup> = {<em>u</em><sub>1</sub>, <em>u</em><sub>2</sub>, … , <em>u</em><sub><em>k</em></sub>}。如[图 34.17](clrs-34-5.md#b59) 所示，对于每个顶点 <em>u</em><sub><em>j</em></sub> ∈ <em>V</em><sup>\*</sup>，选入以下各边[<sup>11</sup>](clrs-34-notes.md#b13)，便可在 <em>G</em>′ 中构造一个哈密顿环。首先选入边 {(\[u<sub>j</sub>, u<sub>j</sub><sup>(i)</sup>, 6\], \[u<sub>j</sub>, u<sub>j</sub><sup>(i+1)</sup>, 1\]) : 1 ≤ i ≤ degree(u<sub>j</sub>) − 1}，它们把与 <em>u</em><sub><em>j</em></sub> 关联的所有边所对应的辅助构件连起来。再根据每条边是由 <em>V</em><sup>\*</sup> 中的一个顶点还是两个顶点覆盖，按[图 34.16](clrs-34-5.md#b46)(b)～(d) 所示选入这些构件内部的边。哈密顿环还包括以下各边

<a id="b71"></a>

$$
\begin{aligned}&\{(s_j,[u_j,u_j^{(1)},1]):1\le j\le k\}\\&\qquad\cup\{(s_{j+1},[u_j,u_j^{(\operatorname{degree}(u_j))},6]):1\le j\le k-1\}\\&\qquad\cup\{(s_1,[u_k,u_k^{(\operatorname{degree}(u_k))},6])\}.\end{aligned}
$$

<a id="b72"></a>

观察[图 34.17](clrs-34-5.md#b59) 即可验证，这些边构成一个环，其中 <em>u</em><sub>1</sub> = <em>w</em>，<em>u</em><sub>2</sub> = <em>y</em>。环从 <em>s</em><sub>1</sub> 出发，访问与 <em>u</em><sub>1</sub> 关联的各条边所对应的全部构件，然后访问 <em>s</em><sub>2</sub>，再访问与 <em>u</em><sub>2</sub> 关联的各条边所对应的全部构件，依此类推，直到回到 <em>s</em><sub>1</sub>。环对每个构件访问一次或两次，取决于相应的边是被 <em>V</em><sup>\*</sup> 中的一个还是两个顶点覆盖。由于 <em>V</em><sup>\*</sup> 是 <em>G</em> 的一个顶点覆盖，<em>E</em> 中的每条边都与 <em>V</em><sup>\*</sup> 中的某个顶点关联，因此该环会访问 <em>G</em>′ 的每个构件中的每个顶点。因为它还访问了每个选择顶点，所以它是哈密顿环。

<a id="b73"></a>

反过来，假设 <em>G</em>′ = (<em>V</em>′, <em>E</em>′) 含有一个哈密顿环 <em>C</em> ⊆ <em>E</em>′。我们断言集合

<a id="b74"></a>

<math displaystyle="true"><msup><mi>V</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>=</mo><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>u</mi><mo>∈</mo><mi>V</mi><mo>:</mo></math> 存在 <math displaystyle="true"><mn>1</mn><mo>≤</mo><mi>j</mi><mo>≤</mo><mi>k</mi></math> 使得 <math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>s</mi><mi>j</mi></msub><mo>,</mo><mo stretchy="false" lspace="0" rspace="0">[</mo><mi>u</mi><mo>,</mo><msup><mi>u</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo>,</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">]</mo><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>∈</mo><mi>C</mi><mo stretchy="false" lspace="0" rspace="0">}</mo></math>(34.4)

<a id="b75"></a>

是 <em>G</em> 的一个顶点覆盖。

<a id="b76"></a>

首先说明集合 <em>V</em><sup>\*</sup> 的定义是明确的。也就是说，对于每个选择顶点 <em>s</em><sub><em>j</em></sub>，哈密顿环 <em>C</em> 中与它关联的边恰有一条具有 (<em>s</em><sub><em>j</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\]) 的形式，其中 <em>u</em> ∈ <em>V</em> 是某个顶点。为了说明这一点，把哈密顿环 <em>C</em> 划分成若干条极大路径，每条都从某个选择顶点 <em>s</em><sub><em>i</em></sub> 出发，访问一个或多个构件，最后到达某个选择顶点 <em>s</em><sub><em>j</em></sub>，途中不经过其他选择顶点。称每条这样的极大路径为“覆盖路径”。设 <em>P</em> 是这样一条覆盖路径，指定其方向为从 <em>s</em><sub><em>i</em></sub> 到 <em>s</em><sub><em>j</em></sub>。若对于某个顶点 <em>u</em> ∈ <em>V</em>，<em>P</em> 包含边 (<em>s</em><sub><em>i</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\])，就已经说明与 <em>s</em><sub><em>i</em></sub> 关联的边中有一条具有所需的形式。接下来，假设对于某个顶点 <em>v</em> ∈ <em>V</em>，<em>P</em> 包含边 (<em>s</em><sub><em>i</em></sub>, \[<em>v, v</em><sup>(degree(<em>v</em>))</sup>, 6\])。按[图 34.16](clrs-34-5.md#b46) 和[图 34.17](clrs-34-5.md#b59) 的画法，这条路径从构件底部进入，从顶部离开。它可能经过多个构件，但总是从构件底部进入，从顶部离开。与构件顶部顶点关联的边要么通向其他构件的底部，要么通向选择顶点。因此，在经过 <em>P</em> 所访问的一系列构件中的最后一个之后，接下来的边必定通向某个选择顶点 <em>s</em><sub><em>j</em></sub>。于是，<em>P</em> 包含一条形如 (<em>s</em><sub><em>j</em></sub>, \[<em>u</em>, <em>u</em><sup>(1)</sup>, 1\]) 的边，其中 \[<em>u, u</em><sup>(1)</sup>, 1\] 是某个构件顶部的顶点。 要说明与 <em>s</em><sub><em>j</em></sub> 关联的两条边不可能都具有这种形式，只需在上述论证中反转遍历 <em>P</em> 的方向即可。

<a id="b77"></a>

既然已经确定集合 <em>V</em><sup>\*</sup> 有明确定义，接下来看看为什么它是 <em>G</em> 的一个顶点覆盖。我们已经证明，每条覆盖路径都从某个 <em>s</em><sub><em>i</em></sub> 出发，沿与某个顶点 <em>u</em> ∈ <em>V</em> 对应的边 (<em>s</em><sub><em>i</em></sub>, \[<em>u, u</em><sup>(1)</sup>, 1\]) 前进，经过与 <em>E</em> 中所有关联于 <em>u</em> 的边相对应的辅助构件，最后到达某个选择顶点 <em>s</em><sub><em>j</em></sub>。（这个方向与上一段中的方向相反。）把这条覆盖路径记为 <em>P</em><sub><em>u</em></sub>，则由式 (34.4) 可知，顶点覆盖 <em>V</em><sup>\*</sup> 包含 <em>u</em>。<em>P</em><sub><em>u</em></sub> 访问的每个辅助构件必定是某个 <em>v</em> ∈ <em>V</em> 所对应的 Γ<sub><em>uv</em></sub> 或 Γ<sub><em>vu</em></sub>。对于 <em>P</em><sub><em>u</em></sub> 访问的每个辅助构件，其顶点由一条或两条覆盖路径访问。若只有一条覆盖路径访问它们，则在 <em>G</em> 中，边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 由顶点 <em>u</em> 覆盖。若有两条覆盖路径访问该构件，则另一条覆盖路径必为 <em>P</em><sub><em>v</em></sub>，这意味着 <em>v</em> ∈ <em>V</em><sup>\*</sup>，且边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 同时由 <em>u</em> 和 <em>v</em> 覆盖。由于每个辅助构件中的每个顶点都由某条覆盖路径访问，可知 <em>E</em> 中的每条边都由 <em>V</em><sup>\*</sup> 中的某个顶点覆盖。▪

<a id="b78"></a>

### 34.5.4 旅行商问题

<a id="b79"></a>

旅行商问题与哈密顿环问题密切相关。在旅行商问题中，一名旅行商必须访问 <em>n</em> 座城市。我们用一个有 <em>n</em> 个顶点的完全图来为该问题建模。旅行商希望走完一条巡回路线，即一个哈密顿环，恰好访问每座城市一次，最后回到出发的城市。从城市 <em>i</em> 到城市 <em>j</em>，旅行商需要支付非负整数代价 <em>c</em>(<em>i, j</em>)。在该问题的优化版本中，旅行商希望走一条总代价最小的巡回路线，总代价为沿途各条边的代价之和。例如，在[图 34.18](clrs-34-5.md#b80) 中，〈<em>u, w, v, x, u</em>〉 是一条代价最小的巡回路线，代价为 7。相应判定问题的形式语言为

<a id="b80"></a>

![Figure 34.18 An instance of the traveling-salesperson problem. Edges highlighted in blu…](../../assets/credC4/fig-34-18.svg)

<a id="b81"></a>

<strong>[图 34.18](clrs-34-5.md#b80)</strong> 旅行商问题的一个实例。蓝色高亮的边构成一条代价最小的巡回路线，代价为 7。

<a id="b82"></a>

TSP = {〈<em>G, c, k</em>〉: <em>G</em> = (<em>V</em>, <em>E</em>) 是完全图，

<a id="b83"></a>

<em>c</em> 是函数，<em>V</em> × <em>V</em> → ℕ，

<a id="b84"></a>

<em>k</em> ∈ ℕ，且 <em>G</em> 中存在一条代价至多为 <em>k</em> 的旅行商巡回路线}。

<a id="b85"></a>

下面的定理表明，旅行商问题不大可能有快速算法。

<a id="b86"></a>

> 定理 34.14

<a id="b87"></a>

旅行商问题是 NP 完全问题。

<a id="b88"></a>

证明　先证明 TSP ∈ NP。给定一个问题实例，证书为巡回路线上的 <em>n</em> 个顶点构成的序列。验证算法检查序列是否恰好包含每个顶点一次，求出各条边的代价之和，并检查该和是否至多为 <em>k</em>。这一过程显然可以在多项式时间内完成。

<a id="b89"></a>

为了证明 TSP 是 NP 难问题，我们证明 HAM-CYCLE ≤<sub>P</sub> TSP。给定 HAM-CYCLE 的一个实例 <em>G</em> = (<em>V</em>, <em>E</em>)，建立完全图 <em>G</em>′ = (<em>V</em>, <em>E</em>′)，以此构造 TSP 的一个实例。其中，<em>E</em>′ = {(<em>i</em>, <em>j</em>) : <em>i, j</em> ∈ <em>V</em> 且 <em>i</em> ≠ <em>j</em>}，代价函数 <em>c</em> 定义为

<a id="b90"></a>

$$
c(i,j)=\begin{cases}0&\text{若 }(i,j)\in E,\\1&\text{若 }(i,j)\notin E.\end{cases}
$$

<a id="b91"></a>

（由于 <em>G</em> 是无向图，其中没有自环，所以对所有顶点 <em>v</em> ∈ <em>V</em> 都有 <em>c</em>(<em>v, v</em>) = 1。）于是，得到的 TSP 实例为 〈<em>G</em>′, <em>c</em>, 0〉，可以在多项式时间内构造出来。

<a id="b92"></a>

现在证明，图 <em>G</em> 中存在哈密顿环当且仅当图 <em>G</em>′ 中存在代价至多为 0 的巡回路线。假设图 <em>G</em> 中存在哈密顿环 <em>H</em>。<em>H</em> 中的每条边都属于 <em>E</em>，因此在 <em>G</em>′ 中的代价均为 0。于是 <em>H</em> 是 <em>G</em>′ 中一条代价为 0 的巡回路线。反过来，假设图 <em>G</em>′ 中有一条代价至多为 0 的巡回路线 <em>H</em>′。由于 <em>E</em>′ 中各条边的代价只有 0 和 1，巡回路线 <em>H</em>′ 的代价恰好为 0，且沿途每条边的代价都必定为 0。因此，<em>H</em>′ 只包含 <em>E</em> 中的边。由此可知，<em>H</em>′ 是图 <em>G</em> 中的一个哈密顿环。▪

<a id="b93"></a>

### 34.5.5 子集和问题

<a id="b94"></a>

接下来考虑一个算术类的 NP 完全问题。子集和问题的输入是有限的正整数集合 <em>S</em> 和整数目标值 <em>t</em> &gt; 0。该问题问的是，是否存在一个子集 <em>S</em>′ ⊆ <em>S</em>，使其中各元素之和恰好等于 <em>t</em>。例如，若 <em>S</em> = {1, 2, 7, 14, 49, 98, 343, 686, 2409, 2793, 16808, 17206, 117705, 117993} 且 <em>t</em> = 138457，则子集 <em>S</em>′ = {1, 2, 7, 98, 343, 686, 2409, 17206, 117705} 就是一个解。

<a id="b95"></a>

照例把该问题表示为一个语言

<a id="b96"></a>

SUBSET-SUM = {〈<em>S</em>, <em>t</em>〉: 存在子集 <em>S</em>′ ⊆ <em>S</em>，使得 <em>t</em> = Σ<sub><em>s</em>∈<em>S</em>′</sub> <em>S</em>}。

<a id="b97"></a>

与处理任何算术问题一样，务必记住，我们的标准编码假设输入整数用二进制编码。在这一假设下，可以证明子集和问题不大可能有快速算法。

<a id="b98"></a>

> 定理 34.15

<a id="b99"></a>

子集和问题是 NP 完全问题。

<a id="b100"></a>

证明　为证明 SUBSET-SUM ∈ NP，给定问题的一个实例 〈<em>S, t</em>〉，取子集 <em>S</em>′ 为证书。验证算法可以在多项式时间内检查 <em>t</em> = Σ<sub><em>s</em>∈<em>S</em>′</sub> <em>S</em> 是否成立。

<a id="b101"></a>

现在证明 3-CNF-SAT ≤<sub>P</sub> SUBSET-SUM。给定变量为 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub>、子句为 <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>，…，<em>C</em><sub><em>k</em></sub> 的 3-CNF 公式 <em>ϕ</em>，其中每个子句恰含 3 个不同的文字。归约算法构造子集和问题的一个实例 〈<em>S, t</em>〉，使得 <em>ϕ</em> 可满足当且仅当 <em>S</em> 存在一个子集，其元素之和恰好为 <em>t</em>。不失一般性，对公式 <em>ϕ</em> 做两个简化假设。第一，没有任何子句同时包含某个变量及其否定，因为这样的子句在变量的任意赋值下都会自动得到满足。第二，每个变量至少出现在一个子句中，因为对于不出现在任何子句中的变量，赋什么值都无关紧要。

<a id="b102"></a>

归约为每个变量 <em>x</em><sub><em>i</em></sub> 在集合 <em>S</em> 中构造两个数，还为每个子句 <em>C</em><sub><em>j</em></sub> 在 <em>S</em> 中构造两个数。这些数用十进制表示，每个数有 <em>n</em> + <em>k</em> 位，每一位对应一个变量或一个子句。十进制具有我们所需的性质，即能防止低位向高位进位（稍后将看到，其他一些进制也具有这一性质）。

<a id="b103"></a>

<table><thead><tr><th></th><th><span>x<sub>1</sub></span></th><th><span>x<sub>2</sub></span></th><th><span>x<sub>3</sub></span></th><th><span>C<sub>1</sub></span></th><th><span>C<sub>2</sub></span></th><th><span>C<sub>3</sub></span></th><th><span>C<sub>4</sub></span></th></tr></thead><tbody><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v<sub>1</sub> =</span></td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v′<sub>1</sub> =</span></td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v<sub>2</sub> =</span></td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v′<sub>2</sub> =</span></td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>v<sub>3</sub> =</span></td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>v′<sub>3</sub> =</span></td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>1</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>1</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>s<sub>2</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>2</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>3</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><td><span>s′<sub>3</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td><td>0</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s<sub>4</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"><td><span>s′<sub>4</sub> =</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>2</td></tr><tr><td><span>t =</span></td><td>1</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>4</td></tr></tbody></table>

<a id="b104"></a>

<strong>[图 34.19](clrs-34-5.md#b103)</strong> 将 3-CNF-SAT 归约到 SUBSET-SUM。3-CNF 公式为 <em>ϕ</em> = <em>C</em><sub>1</sub>∧<em>C</em><sub>2</sub>∧<em>C</em><sub>3</sub>∧<em>C</em><sub>4</sub>，其中 <em>C</em><sub>1</sub> = (<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨¬<em>x</em><sub>3</sub>), <em>C</em><sub>2</sub> = (¬<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨¬<em>x</em><sub>3</sub>), <em>C</em><sub>3</sub> = (¬<em>x</em><sub>1</sub>∨¬<em>x</em><sub>2</sub>∨<em>x</em><sub>3</sub>)，<em>C</em><sub>4</sub> = (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>3</sub>)。<em>ϕ</em> 的一组满足赋值为 〈<em>x</em><sub>1</sub> = 0, <em>x</em><sub>2</sub> = 0, <em>x</em><sub>3</sub> = 1〉。归约产生的集合 <em>S</em> 由图中所示的十进制数组成，从上到下读作 <em>S</em> = {1001001, 1000110, 100001, 101110, 10011, 11100, 1000, 2000, 100, 200, 10, 20, 1, 2}。目标值 <em>t</em> 为 1114444。蓝色阴影标出了子集 <em>S</em>′ ⊆ <em>S</em>，其中包含与该满足赋值对应的 v′<sub>1</sub>, v′<sub>2</sub> 和 <em>v</em><sub>3</sub>。子集 <em>S</em>′ 还包含松弛变量 <em>s</em><sub>1</sub>, s′<sub>1</sub>, s′<sub>2</sub>, <em>s</em><sub>3</sub>, <em>s</em><sub>4</sub> 和 s′<sub>4</sub>，以使标有 <em>C</em><sub>1</sub> 到 <em>C</em><sub>4</sub> 的各数位都达到目标值 4。

<a id="b105"></a>

如[图 34.19](clrs-34-5.md#b103) 所示，按如下方式构造集合 <em>S</em> 和目标值 <em>t</em>。用一个变量或一个子句标记每个数位。最低的 <em>k</em> 位用子句标记，最高的 <em>n</em> 位用变量标记。

<a id="b106"></a>

- 目标值 <em>t</em> 中，用变量标记的各位都是 1，用子句标记的各位都是 4。

<a id="b107"></a>

- 对于每个变量 <em>x</em><sub><em>i</em></sub>，集合 <em>S</em> 中都有两个整数 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub>。<em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 在标有 <em>x</em><sub><em>i</em></sub> 的数位上都是 1，在其余标有变量的数位上都是 0。如果文字 <em>x</em><sub><em>i</em></sub> 出现在子句 <em>C</em><sub><em>j</em></sub> 中，则 <em>v</em><sub><em>i</em></sub> 在标有 <em>C</em><sub><em>j</em></sub> 的数位上为 1。如果文字 ¬<em>x</em><sub><em>i</em></sub> 出现在子句 <em>C</em><sub><em>j</em></sub> 中，则 v′<sub>i</sub> 在标有 <em>C</em><sub><em>j</em></sub> 的数位上为 1。<em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 在其余标有子句的数位上都是 0。

<a id="b108"></a>

集合 <em>S</em> 中所有的 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 都各不相同。为什么呢？当 <em>ℓ</em> ≠ <em>i</em> 时，<em>v</em><sub><em>ℓ</em></sub> 和 v′<sub>ℓ</sub> 的最高 <em>n</em> 位与 <em>v</em><sub><em>i</em></sub> 或 v′<sub>i</sub> 的最高这些位都不可能完全相同。此外，根据前面为简化问题而做的假设，<em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 的最低 <em>k</em> 位也不可能全都相等。如果 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 相等，那么 <em>x</em><sub><em>i</em></sub> 和 ¬<em>x</em><sub><em>i</em></sub> 就必定出现在完全相同的一组子句中。然而，我们假设没有子句同时包含 <em>x</em><sub><em>i</em></sub> 和 ¬<em>x</em><sub><em>i</em></sub>，并且 <em>x</em><sub><em>i</em></sub> 或 ¬<em>x</em><sub><em>i</em></sub> 至少在某个子句中出现，因此一定存在某个子句 <em>C</em><sub><em>j</em></sub>，使得 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 在相应数位上不同。

<a id="b109"></a>

- 对于每个子句 <em>C</em><sub><em>j</em></sub>，集合 <em>S</em> 中都有两个整数 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub>。<em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 除了标有 <em>C</em><sub><em>j</em></sub> 的数位之外，其余各位都是 0。<em>s</em><sub><em>j</em></sub> 在标有 <em>C</em><sub><em>j</em></sub> 的数位上为 1，s′<sub>j</sub> 在这个数位上为 2。这些整数是“松弛变量”，我们用它们使每个标有子句的数位上的和都达到目标值 4。

<a id="b110"></a>

只要看一下[图 34.19](clrs-34-5.md#b103) 就可以发现，<em>S</em> 中每个 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 的值在集合 <em>S</em> 中都只出现一次。

<a id="b111"></a>

任一数位上各数字之和最大为 6，出现在标有子句的数位上（<em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 中的 3 个 1，再加上 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 中的 1 和 2）。因此，将这些数看作十进制数时，不可能从低位向高位进位。[<sup>12</sup>](clrs-34-notes.md#b14)

<a id="b112"></a>

这个归约可以在多项式时间内完成。集合 <em>S</em> 包含 2<em>n</em> + 2<em>k</em> 个数，每个数有 <em>n</em> + <em>k</em> 位，生成每一位所需的时间是 <em>n</em> + <em>k</em> 的多项式。目标值 <em>t</em> 有 <em>n</em> + <em>k</em> 位，归约算法生成每一位都只需常数时间。

<a id="b113"></a>

现在来证明，3-CNF 公式 <em>ϕ</em> 可满足当且仅当存在一个子集 <em>S</em>′ ⊆ <em>S</em>，其元素之和为 <em>t</em>。首先，假设 <em>ϕ</em> 有一组满足赋值。对 <em>i</em> = 1, 2，…，<em>n</em>，如果这组赋值中 <em>x</em><sub><em>i</em></sub> = 1，就将 <em>v</em><sub><em>i</em></sub> 加入 <em>S</em>′。否则，加入 v′<sub>i</sub>。换句话说，<em>S</em>′ 中选入的 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 恰好对应于满足赋值下取值为 1 的文字。由于对所有 <em>i</em>，<em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 都恰好选入一个，而且所有 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 在标有变量的数位上都是 0，可以看出，对于标有变量的每个数位，<em>S</em>′ 中各数在这一位上的和必为 1，与目标值 <em>t</em> 的相应数位一致。由于每个子句都得到满足，子句中必有某个文字的值为 1。因此，在标有子句的每个数位上，都至少有一个 1 来自 <em>S</em>′ 中的某个 <em>v</em><sub><em>i</em></sub> 或 v′<sub>i</sub>。事实上，每个子句中可以有 1、2 或 3 个文字的值为 1，所以标有各子句的数位上，来自 <em>S</em>′ 中的 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 的数值之和为 1、2 或 3。例如，在[图 34.19](clrs-34-5.md#b103) 中，满足赋值使文字 ¬<em>x</em><sub>1</sub>, ¬<em>x</em><sub>2</sub> 和 <em>x</em><sub>3</sub> 的值为 1。子句 <em>C</em><sub>1</sub> 和 <em>C</em><sub>4</sub> 各恰好包含这些文字中的一个，因此在 <em>C</em><sub>1</sub> 和 <em>C</em><sub>4</sub> 对应的数位上，v′<sub>1</sub>, v′<sub>2</sub> 和 <em>v</em><sub>3</sub> 合计贡献的值均为 1。 子句 <em>C</em><sub>2</sub> 包含这些文字中的两个，v′<sub>1</sub>, v′<sub>2</sub> 和 <em>v</em><sub>3</sub> 在 <em>C</em><sub>2</sub> 对应的数位上合计贡献 2。子句 <em>C</em><sub>3</sub> 包含这 3 个文字，v′<sub>1</sub>, v′<sub>2</sub> 和 <em>v</em><sub>3</sub> 在 <em>C</em><sub>3</sub> 对应的数位上合计贡献 3。为了让标有每个子句 <em>C</em><sub><em>j</em></sub> 的数位都达到目标值 4，将松弛变量集合 {<em>s</em><sub><em>j</em></sub>, s′<sub>j</sub> } 的一个适当的非空子集加入 <em>S</em>′。在[图 34.19](clrs-34-5.md#b103) 中，<em>S</em>′ 包含 <em>s</em><sub>1</sub>, s′<sub>1</sub>, s′<sub>2</sub>, <em>s</em><sub>3</sub>, <em>s</em><sub>4</sub> 和 s′<sub>4</sub>。由于 <em>S</em>′ 中各数相加时每个数位上的和都与目标值相符，且不可能产生进位，因此 <em>S</em>′ 中各数之和为 <em>t</em>。

<a id="b114"></a>

现在假设某个子集 <em>S</em>′ ⊆ <em>S</em> 的元素之和为 <em>t</em>。对每个 <em>i</em> = 1, 2，…，<em>n</em>，子集 <em>S</em>′ 都必须恰好包含 <em>v</em><sub><em>i</em></sub> 和 v′<sub>i</sub> 中的一个，否则标有变量的数位上的和就不会是 1。如果 <em>v</em><sub><em>i</em></sub> ∈ <em>S</em>′，就令 <em>x</em><sub><em>i</em></sub> = 1。否则，v′<sub>i</sub> ∈ S′，令 <em>x</em><sub><em>i</em></sub> = 0。我们断言，对 <em>j</em> = 1, 2，…，<em>k</em>，这组赋值能使每个子句 <em>C</em><sub><em>j</em></sub> 都得到满足。要证明这个断言，注意，松弛变量 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 合计至多贡献 3，所以要使标有 <em>C</em><sub><em>j</em></sub> 的数位上的和达到 4，子集 <em>S</em>′ 中就必须至少有一个 <em>v</em><sub><em>i</em></sub> 或 v′<sub>i</sub> 在标有 <em>C</em><sub><em>j</em></sub> 的数位上为 1。如果 <em>S</em>′ 包含一个在 <em>C</em><sub><em>j</em></sub> 对应的数位上为 1 的 v′<sub>i</sub>，那么文字 <em>x</em><sub><em>i</em></sub> 就出现在子句 <em>C</em><sub><em>j</em></sub> 中。由于 <em>v</em><sub><em>i</em></sub> ∈ <em>S</em>′ 时有 <em>x</em><sub><em>i</em></sub> = 1，子句 <em>C</em><sub><em>j</em></sub> 得到满足。如果 <em>S</em>′ 包含一个在该数位上为 1 的 v′<sub>i</sub>，那么文字 ¬<em>x</em><sub><em>i</em></sub> 就出现在 <em>C</em><sub><em>j</em></sub> 中。由于 v′<sub>i</sub> ∈ <em>S</em>′ 时有 <em>x</em><sub><em>i</em></sub> = 0，子句 <em>C</em><sub><em>j</em></sub> 同样得到满足。因此，<em>ϕ</em> 的所有子句都得到满足，证毕。▪

> 校注　原页把两处“若 S′ 包含……”中的数都印成了 v′ᵢ。根据上文的赋值规则，讨论文字 xᵢ 时应读作 vᵢ，讨论文字 ¬xᵢ 时才是 v′ᵢ。

<a id="b115"></a>

### 34.5.6 归约策略

<a id="b116"></a>

从本节的各个归约可以看出，没有一种策略适用于所有 NP 完全问题。有些归约很直接，例如把哈密顿环问题归约到旅行商问题。另一些归约则复杂得多。下面介绍几点注意事项和一些经常用得上的策略。

<a id="b117"></a>

### 常见误区

<a id="b118"></a>

千万别把归约的方向弄反。举例来说，想要证明问题 <em>Y</em> 是 NP 完全问题时，你可能会找一个已知的 NP 完全问题 <em>X</em>，给出从 <em>Y</em> 到 <em>X</em> 的多项式时间归约。这个方向反了。应该从 <em>X</em> 归约到 <em>Y</em>，这样才能由 <em>Y</em> 的解得到 <em>X</em> 的解。

<a id="b119"></a>

还要记住，单凭把一个已知的 NP 完全问题 <em>X</em> 归约到问题 <em>Y</em>，并不能证明 <em>Y</em> 是 NP 完全问题，只能证明 <em>Y</em> 是 NP 难的。要证明 <em>Y</em> 是 NP 完全问题，还需说明如何在多项式时间内验证 <em>Y</em> 的证书，以证明它属于 NP。

<a id="b120"></a>

### 从一般情形入手，再考虑特殊情形

<a id="b121"></a>

将问题 <em>X</em> 归约到问题 <em>Y</em> 时，总要从问题 <em>X</em> 的任意输入出发。不过，对问题 <em>Y</em> 的输入则可以随意加以限制。例如，把 3-CNF 可满足性问题归约到子集和问题时，归约必须能处理任意输入的 3-CNF 公式，但它产生的子集和问题的输入具有特定结构，即集合中有 2<em>n</em> + 2<em>k</em> 个整数，而且每个整数都按特定方式构造。归约无需生成子集和问题的所有可能输入。关键在于，求解 3-CNF 可满足性问题的一种方法是先将其输入转换为子集和问题的一个输入，再把子集和问题的答案作为 3-CNF 可满足性问题的答案。

<a id="b122"></a>

### 利用归约出发问题的结构

<a id="b123"></a>

选择从哪个问题出发做归约时，你可能会考虑同一领域中的两个问题，其中一个比另一个具有更丰富的结构。例如，从 3-CNF 可满足性问题出发做归约，几乎总比从公式可满足性问题出发容易得多。布尔公式可以任意复杂，而在归约时可以利用 3-CNF 公式的结构。

<a id="b124"></a>

同样，从哈密顿环问题出发做归约通常比从旅行商问题出发更直接，尽管两者十分相似。原因是可以把哈密顿环问题看作以完全图为输入的问题，其中各边的权重只能取 0 或 1，就像邻接矩阵中的元素一样。从这个意义上说，哈密顿环问题比边权不受限制的旅行商问题具有更丰富的结构。

<a id="b125"></a>

### 寻找特殊情形

<a id="b126"></a>

有些 NP 完全问题不过是另一些 NP 完全问题的特例。例如，考虑 0-1 背包问题的判定版本：给定一组 <em>n</em> 件物品，每件物品都有一个重量和一个价值，是否存在一个物品子集，使其总重量至多为给定重量 <em>W</em>，总价值至少为给定价值 <em>V</em>？[练习 34.5-5](clrs-34-5.md#b141) 中的集合划分问题可以看作 0-1 背包问题的特例。令每件物品的价值等于其重量，并将 <em>W</em> 和 <em>V</em> 都设为总重量的一半即可。如果问题 <em>X</em> 是 NP 难的，而且是问题 <em>Y</em> 的特例，那么问题 <em>Y</em> 也必定是 NP 难的。这是因为，问题 <em>Y</em> 的多项式时间解法自然也是问题 <em>X</em> 的多项式时间解法。更直观地说，问题 <em>Y</em> 比问题 <em>X</em> 更一般，因此至少同样难。

<a id="b127"></a>

### 选择合适的归约出发问题

<a id="b128"></a>

通常，一个好策略是选取与待证 NP 完全的问题属于同一领域或至少相关领域的问题作为归约的出发点。例如，前面我们从团问题出发做归约，证明了顶点覆盖问题是 NP 难的，这两个问题都是图问题。随后，我们把顶点覆盖问题归约到哈密顿环问题，又把哈密顿环问题归约到旅行商问题。所有这些问题都以无向图为输入。

<a id="b129"></a>

不过，有时你会发现，从一个领域跨到另一个领域反而更好，例如前面把 3-CNF 可满足性问题归约到团问题或子集和问题时就是如此。做跨领域归约时，3-CNF 可满足性问题往往是一个很好的出发点。

<a id="b130"></a>

在图问题中，如果需要选取图的一部分而无须考虑顺序，顶点覆盖问题往往是个很好的出发点。如果顺序很重要，则可以考虑从哈密顿环问题或哈密顿路径问题（见[练习 34.5-6](clrs-34-5.md#b142)）出发。

<a id="b131"></a>

### 设置高额奖励和惩罚

<a id="b132"></a>

把图 <em>G</em> 上的哈密顿环问题归约到旅行商问题时，所用的策略是鼓励在为旅行商巡回路线选边时，选用 <em>G</em> 中已有的边。归约为这些边赋予很小的权重 0，以达到这一目的。换句话说，我们给使用这些边的做法以丰厚的奖励。

<a id="b133"></a>

另一种做法是，在归约时给 <em>G</em> 中的边赋予有限权重，给不在 <em>G</em> 中的边赋予无穷大的权重，从而对使用不在 <em>G</em> 中的边的做法施以重罚。采用这种方法时，若 <em>G</em> 中每条边的权重为 <em>W</em>，则旅行商巡回路线的目标权重就变为 <em>W</em> · |<em>V</em>|。有时可以把惩罚看成强制满足要求的手段。例如，如果旅行商巡回路线包含一条权重为无穷大的边，就违反了路线中只能出现属于 <em>G</em> 的边这一要求。

<a id="b134"></a>

### 设计辅助构件

<a id="b135"></a>

从顶点覆盖问题到哈密顿环问题的归约用到了[图 34.16](clrs-34-5.md#b46) 所示的辅助构件。这个构件是一个子图，它与所构造的图的其他部分相连，以此限制环恰好访问构件中每个顶点一次的方式。更一般地说，辅助构件是一种强制满足某些性质的组成部分。辅助构件可以很复杂，例如归约到哈密顿环问题时所用的构件。它们也可以很简单，例如，在把 3-CNF 可满足性问题归约到子集和问题时，可以将松弛变量 <em>s</em><sub><em>j</em></sub> 和 s′<sub>j</sub> 看作辅助构件，使每个标有子句的数位都能达到目标值 4。

<a id="b136"></a>

### 练习

<a id="b137"></a>

<strong>34.5-1</strong> 子图同构问题以两个无向图 <em>G</em><sub>1</sub> 和 <em>G</em><sub>2</sub> 为输入，问 <em>G</em><sub>1</sub> 是否与 <em>G</em><sub>2</sub> 的某个子图同构。证明子图同构问题是 NP 完全问题。

<a id="b138"></a>

<strong>34.5-2</strong> 给定 <em>m</em> × <em>n</em> 整数矩阵 <em>A</em> 和 <em>m</em> 维整数向量 <em>b</em>，0-1 整数规划问题问的是，是否存在一个各分量都取自集合 {0, 1} 的 <em>n</em> 维整数向量 <em>x</em>，使得 <em>Ax</em> ≤ <em>b</em>。证明 0-1 整数规划问题是 NP 完全问题。（提示：从 3-CNF-SAT 出发做归约。）

<a id="b139"></a>

<strong>34.5-3</strong> 整数线性规划问题与[练习 34.5-2](clrs-34-5.md#b138) 中的 0-1 整数规划问题类似，只是向量 <em>x</em> 的各分量可取任意整数，不限于 0 或 1。假设 0-1 整数规划问题是 NP 难的，证明整数线性规划问题是 NP 完全问题。

<a id="b140"></a>

<strong>34.5-4</strong> 说明当目标值 <em>t</em> 用一元记数法表示时，如何在多项式时间内求解子集和问题。

<a id="b141"></a>

<strong>34.5-5</strong> 集合划分问题以数的集合 <em>S</em> 为输入，问能否将这些数划分为两个集合 <em>A</em> 和 <span style="text-decoration:overline"><em>A</em></span> = <em>S</em> − <em>A</em>，使得 Σ<sub><em>x</em>∈<em>A</em></sub> <em>x</em> = Σ<sub><em>x</em>∈</sub><span style="text-decoration:overline"><sub><em>A</em></sub></span> <em>x</em>。证明集合划分问题是 NP 完全问题。

<a id="b142"></a>

<strong>34.5-6</strong> 证明哈密顿路径问题是 NP 完全问题。

<a id="b143"></a>

<strong>34.5-7</strong> 最长简单环问题要求在图中找出长度最大的简单环（顶点不重复的环）。给出一个相关的判定问题，并证明该判定问题是 NP 完全问题。

<a id="b144"></a>

<strong>34.5-8</strong> 半数 3-CNF 可满足性问题的输入是一个含 <em>n</em> 个变量和 <em>m</em> 个子句的 3-CNF 公式 <em>ϕ</em>，其中 <em>m</em> 为偶数。问题是，是否存在对 <em>ϕ</em> 的变量的一组真值赋值，使得恰好一半子句的值为 0，另一半子句的值为 1。证明半数 3-CNF 可满足性问题是 NP 完全问题。

<a id="b145"></a>

<strong>34.5-9</strong> 证明 VERTEX-COVER ≤<sub>P</sub> HAM-CYCLE 时，假设作为顶点覆盖问题输入的图 <em>G</em> 没有孤立顶点。说明当 <em>G</em> 有孤立顶点时，证明中的归约可能怎样失效。
