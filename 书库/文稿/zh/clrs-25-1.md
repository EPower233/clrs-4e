# 25.1 再论二分图最大匹配

原版第 913–927 页 · [English](../en/clrs-25-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 26.3 最大二分匹配](../../references/clrs.pdf#page=442)

<a id="b0"></a>

[第 24.3 节](clrs-24-3.md)展示了在二分图中寻找最大匹配的一种方法，即求最大流。本节给出一种效率更高的方法，即 Hopcroft-Karp 算法，其运行时间为 O(√V E)。[图 25.1](clrs-25-1.md#b2)(a) 给出了无向二分图中的一个匹配。若某个顶点有关联边属于匹配 <em>M</em>，就称该顶点在 <em>M</em> 下已匹配，否则称为未匹配。极大匹配是不能再加入其他边的匹配 <em>M</em>，换句话说，对任意边 <em>e</em> ∈ <em>E</em> − <em>M</em>，边集 <em>M</em> ∪ {<em>e</em>} 都不再是匹配。最大匹配一定是极大匹配，反之则未必成立。

<a id="b1"></a>

包括 Hopcroft-Karp 算法在内，许多求最大匹配的算法都通过逐步增大匹配的规模来工作。给定无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个匹配 <em>M</em>，M-交替路径是这样一条简单路径，其上的边交替地属于 <em>M</em> 和 <em>E</em> − <em>M</em>。[图 25.1](clrs-25-1.md#b2)(b) 画出了一条 M-增广路径（有时也称为相对于 <em>M</em> 的增广路径），它是一条首尾两条边都属于 <em>E</em> − <em>M</em> 的 <em>M</em>-交替路径。由于一条 <em>M</em>-增广路径中属于 <em>E</em> − <em>M</em> 的边比属于 <em>M</em> 的边多一条，因此它必定由奇数条边组成。

<a id="b2"></a>

![Figure 25.1 A bipartite graph, where V = L ∪ R, L = {l1, l2, … , l7}, and R = {r1, r2, …](../../assets/clrs/i13993.jpg)

<a id="b3"></a>

<strong>[图 25.1](clrs-25-1.md#b2)</strong> 一个二分图，其中 <em>V</em> = <em>L</em> ∪ <em>R</em>, <em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>}，且 <em>R</em> = {<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>, … , <em>r</em><sub>8</sub>}。(a) 蓝色突出显示的是基数为 4 的匹配 <em>M</em>。已匹配顶点为蓝色，未匹配顶点为棕色。(b) 橙色突出显示的五条边组成连接顶点 <em>l</em><sub>6</sub> 和 <em>r</em><sub>8</sub> 的一条 <em>M</em>-增广路径 <em>P</em>。(c) 蓝色突出显示的边集 <em>M</em>′ = <em>M</em> ⊕ <em>P</em> 是一个比 <em>M</em> 多一条边的匹配，使已匹配顶点中又增加了 <em>l</em><sub>6</sub> 和 <em>r</em><sub>8</sub>。该匹配不是最大匹配（见[练习 25.1-1](clrs-25-1.md#b76)）。

<a id="b4"></a>

[图 25.1](clrs-25-1.md#b2)(c) 说明了下面的引理。该引理表明，从匹配 <em>M</em> 中去掉一条 <em>M</em>-增广路径上属于 <em>M</em> 的边，再向 <em>M</em> 中加入这条 <em>M</em>-增广路径上不属于 <em>M</em> 的边，就能得到一个比 <em>M</em> 多一条边的新匹配。由于匹配是边的集合，该引理用到两个集合的对称差这一概念。对称差 <em>X</em> ⊕ <em>Y</em> = (<em>X</em> − <em>Y</em>) ∪ (<em>Y</em> − <em>X</em>) 由属于 <em>X</em> 或 <em>Y</em> 但不同时属于二者的元素组成。也可以把 <em>X</em> ⊕ <em>Y</em> 看作 (<em>X</em> ∪ <em>Y</em>)−(<em>X</em> ∩ <em>Y</em>)。运算符 ⊕ 满足交换律和结合律。此外，对任意集合 <em>X</em>，都有 <em>X</em> ⊕ <em>X</em> = Ø 和 <em>X</em> ⊕ Ø = Ø ⊕ <em>X</em> = <em>X</em>，因此空集是 ⊕ 的单位元。

<a id="b5"></a>

> 引理 25.1

<a id="b6"></a>

设 <em>M</em> 是任意无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个匹配，<em>P</em> 是一条 <em>M</em>-增广路径。则边集 <em>M</em>′ = <em>M</em> ⊕ <em>P</em> 也是 <em>G</em> 中的一个匹配，且 |<em>M</em>′| = |<em>M</em>| + 1。

<a id="b7"></a>

证明　设 <em>P</em> 含有 <em>q</em> 条边，其中 ⌈q/2⌉ 条边属于 <em>E</em> − <em>M</em>，⌊q/2⌋ 条边属于 <em>M</em>。设这 <em>q</em> 条边依次为 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>)，…，(<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>)。由于 <em>P</em> 是一条 <em>M</em>-增广路径，顶点 <em>v</em><sub>1</sub> 和 <em>v</em><sub><em>q</em>+1</sub> 在 <em>M</em> 下未匹配，而 <em>P</em> 上的其余顶点均已匹配。边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>)，…，(<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>) 属于 <em>E</em> − <em>M</em>，边 (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>), (<em>v</em><sub>4</sub>, <em>v</em><sub>5</sub>)，…，(<em>v</em><sub><em>q</em>−1</sub>, <em>v</em><sub><em>q</em></sub>) 属于 <em>M</em>。取对称差 <em>M</em>′ = <em>M</em> ⊕ <em>P</em> 后，这两组边的角色互换，边 (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>)，…，(<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub>) 属于 <em>M</em>′，而 (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>), (<em>v</em><sub>4</sub>, <em>v</em><sub>5</sub>)，…，(<em>v</em><sub><em>q</em>−1</sub>, <em>v</em><sub><em>q</em></sub>) 属于 <em>E</em> − <em>M</em>′。顶点 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>，…，<em>v</em><sub><em>q</em></sub>, <em>v</em><sub><em>q</em>+1</sub> 在 <em>M</em>′ 下均已匹配，新匹配比 <em>M</em> 多一条边，并且从 <em>M</em> 变为 <em>M</em>′ 不会影响 <em>G</em> 中的任何其他顶点或边。因此，<em>M</em>′ 是 <em>G</em> 中的一个匹配，且 |<em>M</em>′| = |<em>M</em>| + 1。▪

<a id="b8"></a>

将匹配 <em>M</em> 与一条 <em>M</em>-增广路径取对称差，能使匹配的规模增加 1。由此，下面的推论表明，将 <em>M</em> 与 <em>k</em> 条顶点互不相交的 <em>M</em>-增广路径的并集取对称差，能使匹配的规模增加 <em>k</em>。

<a id="b9"></a>

> 推论 25.2

<a id="b10"></a>

设 <em>M</em> 是任意无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个匹配，<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub><em>k</em></sub> 是顶点互不相交的 <em>M</em>-增广路径。则边集 <em>M</em>′ = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ … ∪ <em>P</em><sub><em>k</em></sub>) 是 <em>G</em> 中的一个匹配，且 |<em>M</em>′| = |<em>M</em>| + <em>k</em>。

<a id="b11"></a>

证明　由于 <em>M</em>-增广路径 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>，…，<em>P</em><sub><em>k</em></sub> 顶点互不相交，因此有 <em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪⋯∪ <em>P</em><sub><em>k</em></sub> = <em>P</em><sub>1</sub>⊕ <em>P</em><sub>2</sub> ⊕⋯⊕ <em>P</em><sub><em>k</em></sub>。又由于运算符 ⊕ 满足结合律，可得

<a id="b12"></a>

<em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ⊕ <em>P</em><sub>2</sub> ⊕ ⋯ ⊕ <em>P</em><sub><em>k</em></sub>)

<a id="b13"></a>

= (⋯ ((<em>M</em> ⊕ <em>P</em><sub>1</sub>) ⊕ <em>P</em><sub>2</sub>) ⊕ ⋯ ⊕ <em>P</em><sub><em>k</em>−1</sub>) ⊕ <em>P</em><sub><em>k</em></sub>.

<a id="b14"></a>

利用[引理 25.1](clrs-25-1.md#b5)，对 <em>i</em> 做简单的归纳即可证明，<em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>i</em>−1</sub>) 是 <em>G</em> 中含有 |<em>M</em>| + <em>i</em> − 1 条边的匹配，且路径 <em>P</em><sub><em>i</em></sub> 是相对于 <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>i</em>−1</sub>) 的增广路径。每条这样的增广路径都使匹配的规模增加 1，因此 |<em>M</em>′| = |<em>M</em>| + <em>k</em>。▪

<a id="b15"></a>

Hopcroft-Karp 算法从一个匹配逐步得到另一个匹配，在这一过程中，考察两个匹配之间的对称差会很有用。

<a id="b16"></a>

> 引理 25.3

<a id="b17"></a>

设 <em>M</em> 和 <em>M</em><sup>\*</sup> 是图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的两个匹配，考虑图 <em>G</em>′ = (<em>V</em>, <em>E</em>′)，其中 <em>E</em>′ = <em>M</em> ⊕ <em>M</em><sup>\*</sup>。则 <em>G</em>′ 是由简单路径、简单环或孤立顶点等互不相交的部分组成的并。每条这样的简单路径或简单环上的边都交替地属于 <em>M</em> 和 <em>M</em><sup>\*</sup>。若 |<em>M</em><sup>\*</sup>| &gt; |<em>M</em> |，则 <em>G</em>′ 中至少有 |<em>M</em><sup>\*</sup>|−|<em>M</em> | 条顶点互不相交的 <em>M</em>-增广路径。

<a id="b18"></a>

证明　<em>G</em>′ 中的每个顶点的度只能是 0、1 或 2，因为一个顶点至多与 <em>E</em>′ 中的两条边关联，其中至多一条来自 <em>M</em>，至多一条来自 <em>M</em><sup>\*</sup>。因此，<em>G</em>′ 的每个连通分量要么是一个孤立顶点，要么是一个边交替属于 <em>M</em> 和 <em>M</em><sup>\*</sup> 的偶长度简单环，要么是一条边交替属于 <em>M</em> 和 <em>M</em><sup>\*</sup> 的简单路径。由于

<a id="b19"></a>

<em>E</em>′ = <em>M</em> ⊕ <em>M</em><sup>\*</sup>

<a id="b20"></a>

= (<em>M</em> ∪ <em>M</em><sup>\*</sup>) − (<em>M</em> ∩ <em>M</em><sup>\*</sup>)

<a id="b21"></a>

且 |<em>M</em><sup>\*</sup>| &gt; |<em>M</em> |，因此在边集 <em>E</em>′ 中，来自 <em>M</em><sup>\*</sup> 的边必定比来自 <em>M</em> 的边多 |<em>M</em><sup>\*</sup>| − |<em>M</em> | 条。由于 <em>G</em>′ 中每个环都由交替取自 <em>M</em> 和 <em>M</em><sup>\*</sup> 的偶数条边构成，所以每个环中来自 <em>M</em> 的边和来自 <em>M</em><sup>\*</sup> 的边数目相等。因此，来自 <em>M</em><sup>\*</sup> 的边比来自 <em>M</em> 的边多出的 |<em>M</em><sup>\*</sup>| − |<em>M</em> | 条，全都要归因于 <em>G</em>′ 中的简单路径。在每一条来自 <em>M</em> 和 <em>M</em><sup>\*</sup> 的边数不等的路径上，要么首尾两条边都来自 <em>M</em>，此时来自 <em>M</em> 的边比来自 <em>M</em><sup>\*</sup> 的边多一条；要么首尾两条边都来自 <em>M</em><sup>\*</sup>，此时来自 <em>M</em><sup>\*</sup> 的边比来自 <em>M</em> 的边多一条。由于 <em>E</em>′ 中来自 <em>M</em><sup>\*</sup> 的边比来自 <em>M</em> 的边多 |<em>M</em><sup>\*</sup>| − |<em>M</em> | 条，故至少有 |<em>M</em><sup>\*</sup>| − |<em>M</em> | 条路径属于后者，且其中每一条都是 <em>M</em>-增广路径。由于每个顶点至多与 <em>E</em>′ 中的两条边关联，这些路径必定顶点互不相交。▪

<a id="b22"></a>

如果一个算法通过逐步增大匹配的规模来求最大匹配，它如何确定何时停止？下面的推论给出了答案：当不存在增广路径时就停止。

<a id="b23"></a>

> 推论 25.4

<a id="b24"></a>

图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的匹配 <em>M</em> 是最大匹配当且仅当 <em>G</em> 中不存在 <em>M</em>-增广路径。

<a id="b25"></a>

证明　我们分别证明命题两个方向的逆否命题。正向的逆否命题很容易证明。若 <em>G</em> 中存在一条 <em>M</em>-增广路径 <em>P</em>，则由[引理 25.1](clrs-25-1.md#b5) 可知，匹配 <em>M</em> ⊕ <em>P</em> 比 <em>M</em> 多一条边，这说明 <em>M</em> 不可能是最大匹配。

<a id="b26"></a>

为了证明反向的逆否命题，即若 <em>M</em> 不是最大匹配，则 <em>G</em> 中存在一条 <em>M</em>-增广路径，在[引理 25.3](clrs-25-1.md#b16) 中令 <em>M</em><sup>\*</sup> 为一个最大匹配，于是 |<em>M</em><sup>\*</sup>| &gt; |<em>M</em> |。那么，<em>G</em> 中至少有 |<em>M</em><sup>\*</sup>| − |<em>M</em>| &gt; 0 条顶点互不相交的 <em>M</em>-增广路径。▪

<a id="b27"></a>

利用目前掌握的知识，已经可以构造一个运行时间为 <em>O</em>(<em>VE</em>) 的最大匹配算法。最初令匹配 <em>M</em> 为空。然后反复执行以下步骤：从一个未匹配顶点出发，运行广度优先搜索或深度优先搜索的一种变体，沿交替路径搜索，直到找到另一个未匹配顶点。利用所得的 <em>M</em>-增广路径使 <em>M</em> 的规模增加 1。

<a id="b28"></a>

### Hopcroft–Karp 算法

<a id="b29"></a>

Hopcroft-Karp 算法将运行时间缩短为 O(√V E)。过程 HOPCROFT-KARP 以一个无向二分图为输入，利用[推论 25.2](clrs-25-1.md#b9) 反复增大所找到的匹配 <em>M</em> 的规模。一旦没有 <em>M</em> 增广路径，算法就终止，因此由[推论 25.4](clrs-25-1.md#b23) 可知该算法是正确的。还需证明其运行时间确实为 O(√V E)。我们将看到，第 2～5 行的 <strong>repeat</strong> 循环迭代 O(√V) 次，并将了解如何实现第 3 行，使其在每次迭代中的运行时间为 <em>O</em>(<em>E</em>)。

<a id="b30"></a>

```
HOPCROFT-KARP (G)
1  M = Ø
2  repeat
3      let 𝒫 = {P₁, P₂, … , P_{k}} be a maximal set of vertex-disjoint shortest M-augmenting paths
4      M = M ⊕ (P₁ ∪ P₂ ∪ ⋯ ∪ P_{k})
5  until 𝒫 == Ø
6  return M
```

<a id="b31"></a>

先来看看如何在 <em>O</em>(<em>E</em>) 时间内找到一个由顶点互不相交的最短 <em>M</em>-增广路径组成的极大集合。整个过程分三个阶段。第一阶段从无向二分图 <em>G</em> 构造出它的有向版本 <em>G</em><sub><em>M</em></sub>。第二阶段通过广度优先搜索的一种变体，由 <em>G</em><sub><em>M</em></sub> 构造出有向无环图 <em>H</em>。第三阶段在 <em>H</em> 的转置 <em>H</em><sup>T</sup> 上运行深度优先搜索的一种变体，找出一个由顶点互不相交的最短 <em>M</em>-增广路径组成的极大集合。（回顾一下，有向图的转置是将每条边反向后得到的图。由于 <em>H</em> 无环，因此 <em>H</em><sup>T</sup> 也无环。）

<a id="b32"></a>

给定匹配 <em>M</em>，可以把一条 <em>M</em>-增广路径 <em>P</em> 看作从 <em>L</em> 中一个未匹配顶点出发，经过奇数条边，到达 <em>R</em> 中一个未匹配顶点的路径。在 <em>P</em> 上从 <em>L</em> 走向 <em>R</em> 时经过的边必属于 <em>E</em> − <em>M</em>，在 <em>P</em> 上从 <em>R</em> 走向 <em>L</em> 时经过的边必属于 <em>M</em>。因此，第一阶段据此给边定向，构造出有向图 <em>G</em><sub><em>M</em></sub>，即 <em>G</em><sub><em>M</em></sub> = (<em>V</em>, <em>E</em><sub><em>M</em></sub>)，其中

<a id="b33"></a>

![Figure 25.2 (a) The directed graph GM created in the first phase for the undirected bip…](../../assets/credC3/fig-132-zh.svg)

<a id="b34"></a>

[图 25.2](clrs-25-1.md#b33)　(a) 第一阶段根据[图 25.1](clrs-25-1.md#b2)(a) 中的无向二分图 <em>G</em> 和匹配 <em>M</em> 构造的有向图 <em>G</em><sub><em>M</em></sub>。每个顶点旁标出了从 <em>L</em> 中任一未匹配顶点出发到达该顶点的最小广度优先距离。(b) 第二阶段从 <em>G</em><sub><em>M</em></sub> 构造的有向无环图 <em>H</em>。由于到达 <em>R</em> 中未匹配顶点的最小距离为 3，因此距离大于 3 的顶点 <em>l</em><sub>7</sub> 和 <em>r</em><sub>8</sub> 不在 <em>H</em> 中。

<a id="b35"></a>

<em>E</em><sub><em>M</em></sub> = {(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>L</em>, <em>r</em> ∈ <em>R</em>，且 (<em>l</em>, <em>r</em>) ∈ <em>E</em> − <em>M</em>}（从 <em>L</em> 到 <em>R</em> 的边）∪ {(<em>r</em>, <em>l</em>) : <em>r</em> ∈ <em>R</em>, <em>l</em> ∈ <em>L</em>，且 (<em>l</em>, <em>r</em>) ∈ <em>M</em>}（从 <em>R</em> 到 <em>L</em> 的边）。

<a id="b36"></a>

[图 25.2](clrs-25-1.md#b33)(a) 展示了与[图 25.1](clrs-25-1.md#b2)(a) 中的图 <em>G</em> 和匹配 <em>M</em> 对应的图 <em>G</em><sub><em>M</em></sub>。

<a id="b37"></a>

第二阶段构造的有向无环图 <em>H</em> = (<em>V</em><sub><em>H</em></sub>, <em>E</em><sub><em>H</em></sub>) 中，顶点是分层的。[图 25.2](clrs-25-1.md#b33)(b) 给出了与图 (a) 中有向图 <em>G</em><sub><em>M</em></sub> 对应的有向无环图 <em>H</em>。每一层要么只含 <em>L</em> 中的顶点，要么只含 <em>R</em> 中的顶点，两类层交替出现。一个顶点所在的层由在 <em>G</em><sub><em>M</em></sub> 中从 <em>L</em> 的各个未匹配顶点到该顶点的最小广度优先距离确定。<em>L</em> 中的顶点出现在偶数层，<em>R</em> 中的顶点出现在奇数层。用 <em>q</em> 表示 <em>G</em><sub><em>M</em></sub> 中到达 <em>R</em> 的未匹配顶点的最小距离。那么，<em>H</em> 的最后一层包含 <em>R</em> 中距离为 <em>q</em> 的顶点。距离超过 <em>q</em> 的顶点不出现在 <em>V</em><sub><em>H</em></sub> 中。（[图 25.2](clrs-25-1.md#b33)(b) 的图 <em>H</em> 省略了顶点 <em>l</em><sub>7</sub> 和 <em>r</em><sub>8</sub>，因为从 <em>L</em> 中任一未匹配顶点到它们的距离都超过 <em>q</em> = 3。）<em>E</em><sub><em>H</em></sub> 中的边构成 <em>E</em><sub><em>M</em></sub> 的一个子集：

<a id="b38"></a>

$\begin{aligned}E_H={}&\{(l,r)\in E_M:r.d\le q\ \text{且}\ r.d=l.d+1\}\\&{}\cup\{(r,l)\in E_M:l.d\le q\},\end{aligned}$

<a id="b39"></a>

其中，顶点的属性 <em>d</em> 给出在 <em>G</em><sub><em>M</em></sub> 中从 <em>L</em> 的各个未匹配顶点到该顶点的最小广度优先距离。不连接相邻两层的边均从 <em>E</em><sub><em>H</em></sub> 中略去。

<a id="b40"></a>

要确定各顶点的广度优先距离，可以在图 <em>G</em><sub><em>M</em></sub> 上运行广度优先搜索，但要从 <em>L</em> 中所有未匹配顶点同时出发。（在第 556 页的 BFS 过程中，用 <em>L</em> 中所有未匹配顶点构成的集合替换根顶点 <em>s</em>。）这里不需要 BFS 过程计算出的前驱属性 <em>π</em>，因为 <em>H</em> 是有向无环图，未必是树。

<a id="b41"></a>

<em>H</em> 中从第 0 层的某个顶点到第 <em>q</em> 层某个未匹配顶点的每条路径，都对应原二分图 <em>G</em> 中的一条最短 <em>M</em> 增广路径。只需将 <em>H</em> 中的有向边换成相应的无向边即可。此外，<em>G</em> 中每条最短 <em>M</em> 增广路径都出现在 <em>H</em> 中。

<a id="b42"></a>

第 3 阶段找出一个由顶点互不相交的最短 <em>M</em> 增广路径组成的极大集合。如[图 25.3](clrs-25-1.md#b45) 所示，先创建 <em>H</em> 的转置图 <em>H</em><sup>T</sup>。然后，对第 <em>q</em> 层的每个未匹配顶点 <em>r</em>，从 <em>r</em> 开始做深度优先搜索，直到到达第 0 层的某个顶点，或穷尽所有可能的路径仍未到达第 0 层的任何顶点。这种深度优先搜索无须维护发现时间和完成时间，只需记录每次搜索的深度优先树中的前驱属性 <em>π</em>。一旦到达第 0 层的某个顶点，沿前驱回溯就能找出一条 <em>M</em> 增广路径。每个顶点只有在所有搜索中首次被发现时，才会作为出发点进行搜索。若从第 <em>q</em> 层的顶点 <em>r</em> 出发，找不到一条经过尚未发现的顶点并通往第 0 层某个尚未发现的顶点的路径，那么就没有任何包含 <em>r</em> 的 <em>M</em> 增广路径会进入该极大集合。

<a id="b43"></a>

[图 25.3](clrs-25-1.md#b45) 展示了第 3 阶段的结果。第一次深度优先搜索从顶点 <em>r</em><sub>1</sub> 出发，找出了用橙色突出显示的 <em>M</em> 增广路径 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉，并发现了顶点 <em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>, <em>r</em><sub>3</sub> 和 <em>l</em><sub>1</sub>。下一次深度优先搜索从顶点 <em>r</em><sub>4</sub> 出发。搜索先检查边 (<em>r</em><sub>4</sub>, <em>l</em><sub>3</sub>)，但由于 <em>l</em><sub>3</sub> 已经被发现，于是回溯并检查边 (<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>)。从那里继续搜索，找出了用黄色突出显示的 <em>M</em> 增广路径 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉，并发现了顶点 <em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>r</em><sub>7</sub> 和 <em>l</em><sub>6</sub>。从顶点 <em>r</em><sub>6</sub> 出发的深度优先搜索在已被发现的顶点 <em>l</em><sub>3</sub> 和 <em>l</em><sub>5</sub> 处受阻，因而未能找到一条经过尚未发现的顶点到达第 0 层某个顶点的路径。没有从顶点 <em>r</em><sub>5</sub> 出发的深度优先搜索，因为它已匹配，而深度优先搜索从未匹配顶点出发。因此，所找到的顶点互不相交的最短 <em>M</em> 增广路径的极大集合只包含两条 <em>M</em> 增广路径 (〈<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉 和 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉。

<a id="b44"></a>

你也许已经注意到，在这个例子中，由两条顶点互不相交的最短 <em>M</em> 增广路径组成的极大集合并非最大集合。图中有 3 条顶点互不相交的最短 <em>M</em> 增广路径，即 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>2</sub>), (<em>l</em><sub>2</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>)〉, 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>4</sub>)〉 和 〈(<em>r</em><sub>6</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉。这无关紧要，因为算法只要求在 HOPCROFT-KARP 第 3 行找到的顶点互不相交的最短 <em>M</em> 增广路径集合是极大的，无须是最大的。

<a id="b45"></a>

![Figure 25.3 The transpose HT of the dag H created in the third phase. The first depth-f…](../../assets/credC3/fig-133-zh.svg)

<a id="b46"></a>

<strong>[图 25.3](clrs-25-1.md#b45)</strong> 第 3 阶段创建的有向无环图 <em>H</em> 的转置图 <em>H</em><sup>T</sup>。第一次深度优先搜索从顶点 <em>r</em><sub>1</sub> 出发，找出了用橙色突出显示的 <em>M</em> 增广路径 〈(<em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>)〉，并发现了顶点 <em>r</em><sub>1</sub>, <em>l</em><sub>3</sub>, <em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>。第二次深度优先搜索从顶点 <em>r</em><sub>4</sub> 出发，找出了用黄色突出显示的 <em>M</em> 增广路径 〈(<em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>)〉，并发现了顶点 <em>r</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>r</em><sub>7</sub>, <em>l</em><sub>6</sub>。

<a id="b47"></a>

还需证明第 3 行的 3 个阶段总共只需 <em>O</em>(<em>E</em>) 时间。假设在原二分图 <em>G</em> 中，每个顶点至少有一条关联边，因此 |<em>V</em>| = <em>O</em>(<em>E</em>)，进而有 |<em>V</em>| + |<em>E</em>| = <em>O</em>(<em>E</em>)。第 1 阶段只需给 <em>G</em> 中每条边指定方向，就能创建有向图 <em>G</em><sub><em>M</em></sub>，因此 |<em>V</em><sub><em>M</em></sub>| = |<em>V</em>| 且 |<em>E</em><sub><em>M</em></sub> = |<em>E</em>|。第 2 阶段对 <em>G</em><sub><em>M</em></sub> 做广度优先搜索，耗时 <em>O</em>(<em>V</em><sub><em>M</em></sub> + <em>E</em><sub><em>M</em></sub>) = <em>O</em>(<em>E</em><sub><em>M</em></sub>) = <em>O</em>(<em>E</em>)。实际上，一旦广度优先搜索的队列中队首的距离超过到 <em>R</em> 中未匹配顶点的最短距离 <em>q</em>，搜索就可停止。有向无环图 <em>H</em> 满足 |<em>V</em><sub><em>H</em></sub>| ≤ |<em>V</em><sub><em>M</em></sub>| 且 |<em>E</em><sub><em>H</em></sub>| ≤ |<em>E</em><sub><em>M</em></sub>|，因此构造它需要 <em>O</em>(<em>V</em><sub><em>H</em></sub> + <em>E</em><sub><em>H</em></sub>) = <em>O</em>(<em>E</em>) 时间。最后，第 3 阶段从第 <em>q</em> 层的未匹配顶点出发做深度优先搜索。一个顶点一旦被发现，以后就不再从它出发搜索，因此[第 20.3 节](clrs-20-3.md)对深度优先搜索的分析在此仍然适用，所需时间为 <em>O</em>(<em>V</em><sub><em>H</em></sub> + <em>E</em><sub><em>H</em></sub>) = <em>O</em>(<em>E</em>)。所以，3 个阶段总共只需 <em>O</em>(<em>E</em>) 时间。

<a id="b48"></a>

一旦在第 3 行找到了顶点互不相交的最短 <em>M</em> 增广路径的一个极大集合，第 4 行更新匹配只需 <em>O</em>(<em>E</em>) 时间，因为只需遍历这些 <em>M</em> 增广路径上的边，向匹配 <em>M</em> 中添加边或从中删除边即可。因此，第 2～5 行 <strong>repeat</strong> 循环的每次迭代都能在 <em>O</em>(<em>E</em>) 时间内完成。

<a id="b49"></a>

还需证明 <strong>repeat</strong> 循环迭代 O(√V) 次。先给出下面的引理，它表明每次 <strong>repeat</strong> 循环迭代之后，增广路径的长度都会增加。

<a id="b50"></a>

> 引理 25.5

<a id="b51"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向二分图，<em>M</em> 是其一个匹配，<em>q</em> 是最短 <em>M</em> 增广路径的长度。设 𝒫 = {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>k</em></sub>} 是由长度为 <em>q</em> 且顶点互不相交的 <em>M</em> 增广路径组成的一个极大集合。令 <em>M</em>′ = <em>M</em> ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>)，并假设 <em>P</em> 是一条最短 <em>M</em>′ 增广路径。那么 <em>P</em> 包含的边数大于 <em>q</em>。

<a id="b52"></a>

证明　我们分别考虑 <em>P</em> 与 𝒫 中的增广路径没有公共顶点和有公共顶点这两种情况。

<a id="b53"></a>

首先假设 <em>P</em> 与 𝒫 中的增广路径没有公共顶点。那么，<em>P</em> 中所含的匹配边属于 <em>M</em>，却不属于 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, …, <em>P</em><sub><em>k</em></sub> 中的任何一条路径，因此 <em>P</em> 也是一条 <em>M</em> 增广路径。由于 <em>P</em> 与 <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>k</em></sub> 互不相交而本身又是一条 <em>M</em> 增广路径，且 𝒫 是最短 <em>M</em> 增广路径的极大集合，因此 <em>P</em> 必定比 𝒫 中的任意一条增广路径都长，而这些增广路径的长度都是 <em>q</em>。所以，<em>P</em> 包含的边数大于 <em>q</em>。

<a id="b54"></a>

现在假设 <em>P</em> 至少经过 𝒫 中各条 <em>M</em> 增广路径上的一个顶点。由[推论 25.2](clrs-25-1.md#b9)，<em>M</em> ′ 是 <em>G</em> 中的一个匹配，且 |<em>M</em>′| = |<em>M</em>| + <em>k</em>。因为 <em>P</em> 是一条 <em>M</em>′ 增广路径，所以由[引理 25.1](clrs-25-1.md#b5)，<em>M</em>′ ⊕ <em>P</em> 是一个匹配，且 |<em>M</em>′ ⊕ <em>P</em>| = |<em>M</em>′| + 1 = |<em>M</em>| + <em>k</em> + 1。现在令 <em>A</em> = <em>M</em> ⊕ <em>M</em>′ ⊕ <em>P</em>。我们断言 <em>A</em> = (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>。

<a id="b55"></a>

<em>A</em> = <em>M</em> ⊕ <em>M</em>′ ⊕ <em>P</em> = <em>M</em> ⊕ (M ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>)) ⊕ <em>P</em> = (<em>M</em> ⊕ <em>M</em>) ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>（⊕ 的结合律）= Ø ⊕ (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>（对所有 <em>X</em> 都有 <em>X</em> ⊕ <em>X</em> = Ø）= (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>（对所有 <em>X</em> 都有 Ø ⊕ <em>X</em> = <em>X</em>）。

<a id="b56"></a>

在[引理 25.3](clrs-25-1.md#b16) 中取 <em>M</em><sup>\*</sup> = <em>M</em>′ ⊕ <em>P</em>，可知 <em>A</em> 至少包含 |<em>M</em>′ ⊕ <em>P</em>| − |<em>M</em>| = <em>k</em> + 1 条顶点互不相交的 <em>M</em> 增广路径。由于每条这样的 <em>M</em> 增广路径都至少有 <em>q</em> 条边，因此 |<em>A</em>| ≥ (<em>k</em> + 1)<em>q</em> = <em>kq</em> + <em>q</em>。

<a id="b57"></a>

现在我们断言，<em>P</em> 与 𝒫 中的某条 <em>M</em> 增广路径至少有一条公共边。在匹配 <em>M</em>′ 下，𝒫 中每条 <em>M</em> 增广路径上的每个顶点都已匹配。（在 <em>M</em> 下，每条 <em>M</em> 增广路径 <em>P</em><sub><em>i</em></sub> 上只有首尾两个顶点未匹配，而在 <em>M</em> ⊕ <em>P</em><sub><em>i</em></sub> 下，<em>P</em><sub><em>i</em></sub> 上的所有顶点都已匹配。由于 𝒫 中的 <em>M</em> 增广路径顶点互不相交，𝒫 中的其他路径都不会影响 <em>P</em><sub><em>i</em></sub> 上各顶点的匹配状态。也就是说，对任意另一条路径 <em>P</em><sub><em>j</em></sub> ∈ 𝒫，<em>P</em><sub><em>i</em></sub> 上的顶点在 (<em>M</em> ⊕ <em>P</em><sub><em>i</em></sub>) ⊕ <em>P</em><sub><em>j</em></sub> 下已匹配，当且仅当它们在 <em>M</em> ⊕ <em>P</em><sub><em>i</em></sub> 下已匹配。）假设 <em>P</em> 与某条路径 <em>P</em><sub><em>i</em></sub> ∈ 𝒫 有公共顶点 <em>v</em>。顶点 <em>v</em> 不可能是 <em>P</em> 的端点，因为 <em>P</em> 的两个端点在 <em>M</em>′ 下都未匹配。因此，在 <em>P</em> 中有一条与 <em>v</em> 关联的边属于 <em>M</em>′。由于一个匹配中至多有一条边与任一给定顶点关联，这条边必定也属于 <em>P</em><sub><em>i</em></sub>，从而证明了断言。

<a id="b58"></a>

由于 <em>A</em> = (<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>) ⊕ <em>P</em>，且 <em>P</em> 与某条 <em>P</em><sub><em>i</em></sub> ∈ 𝒫 至少有一条公共边，因此 |<em>A</em>| &lt; |<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>| + |<em>P</em>|。于是有

<a id="b59"></a>

<em>kq</em> + <em>q</em> ≤ |<em>A</em>|<br>&lt; |<em>P</em><sub>1</sub> ∪ <em>P</em><sub>2</sub> ∪ ⋯ ∪ <em>P</em><sub><em>k</em></sub>| + |<em>P</em>|<br>= <em>kq</em> + |<em>P</em>|,

<a id="b60"></a>

从而 <em>q</em> &lt; |<em>P</em>|。由此得出，<em>P</em> 包含的边数大于 <em>q</em>。▪

<a id="b61"></a>

下一个引理根据最短增广路径的长度，给出最大匹配的大小的上界。

<a id="b62"></a>

> 引理 25.6

<a id="b63"></a>

设 <em>M</em> 是图 <em>G</em> = (<em>V</em>, <em>E</em>) 中的一个匹配，且 <em>G</em> 中的一条最短 <em>M</em> 增广路径含有 <em>q</em> 条边。那么，<em>G</em> 的最大匹配的大小至多为 |<em>M</em>| + |<em>V</em>|/(<em>q</em> + 1)。

<a id="b64"></a>

证明　设 <em>M</em><sup>\*</sup> 为 <em>G</em> 中的一个最大匹配。由[引理 25.3](clrs-25-1.md#b16) 可知，<em>G</em> 中至少有 |<em>M</em><sup>\*</sup>| − |<em>M</em>| 条顶点互不相交的 <em>M</em> 增广路径。每条路径至少有 <em>q</em> 条边，因而至少有 <em>q</em> + 1 个顶点。由于这些路径的顶点互不相交，因此 (|<em>M</em><sup>\*</sup>|−|<em>M</em>|)(<em>q</em>+1) ≤ |<em>V</em>|，从而 |<em>M</em><sup>\*</sup>| ≤ |<em>M</em>| + |<em>V</em>|/(<em>q</em>+1)。▪

<a id="b65"></a>

最后一个引理给出第 2～5 行 <strong>repeat</strong> 循环迭代次数的界。

<a id="b66"></a>

> 引理 25.7

<a id="b67"></a>

在无向二分图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行过程 HOPCROFT-KARP 时，第 2～5 行的 <strong>repeat</strong> 循环迭代 O(√V) 次。

<a id="b68"></a>

证明　由[引理 25.5](clrs-25-1.md#b50) 可知，第 3 行找到的最短 <em>M</em> 增广路径的长度 <em>q</em> 随迭代次数严格递增。因此，经过 ⌈√|V|⌉ 次迭代后，必有 q ≥ ⌈√|V|⌉。考虑第 4 行首次使用长度至少为 ⌈√|V|⌉ 的 <em>M</em> 增广路径执行完毕后的情形。由于每次迭代都使匹配至少增加一条边，故由[引理 25.6](clrs-25-1.md#b62) 可知，得到最大匹配之前还需迭代的次数至多为

<a id="b69"></a>

$$
\frac{|V|}{\lceil\sqrt{|V|}\rceil+1}<\frac{|V|}{\sqrt{|V|}}=\sqrt{|V|}.
$$

<a id="b70"></a>

因此，循环迭代的总次数小于 2√|V|。▪

<a id="b71"></a>

于是，我们得到 HOPCROFT-KARP 过程运行时间的如下界。

<a id="b72"></a>

> 定理 25.8

<a id="b73"></a>

过程 HOPCROFT-KARP 在无向二分图 <em>G</em> = (<em>V</em>, <em>E</em>) 上的运行时间为 O(√V E)。

<a id="b74"></a>

证明　由[引理 25.7](clrs-25-1.md#b66) 可知，<strong>repeat</strong> 循环迭代 O(√V) 次，而我们已经看到了如何在 <em>O</em>(<em>E</em>) 时间内完成每次迭代。▪

<a id="b75"></a>

### 练习

<a id="b76"></a>

<strong>25.1-1</strong> 使用 Hopcroft-Karp 算法，找出[图 25.1](clrs-25-1.md#b2) 所示的图的一个最大匹配。

<a id="b77"></a>

<strong>25.1-2</strong> <em>M</em> 增广路径与流网络中的增广路径有哪些相似之处？又有何区别？

[答案](clrs-sup-3-s-25-1-2.md#b0) · [手册](clrs-sup-2-s-25-1-2.md#b0)

<a id="b78"></a>

<strong>25.1-3</strong> 在转置图 <em>H</em><sup>T</sup> 中从第 <em>q</em> 层（即首次出现 <em>R</em> 中未匹配顶点的那一层）的未匹配顶点向第 0 层搜索，相比于在有向无环图 <em>H</em> 中从第 0 层向第 <em>q</em> 层搜索，有什么好处？

[答案](clrs-sup-3-s-25-1-3.md#b0) · [手册](clrs-sup-2-s-25-1-3.md#b0)

<a id="b79"></a>

<strong>25.1-4</strong> 说明如何证明 HOPCROFT-KARP 第 2～5 行的 <strong>repeat</strong> 循环迭代次数以 ⌈3√|V|/2⌉ 为上界。

[答案](clrs-sup-3-s-25-1-4.md#b0) · [手册](clrs-sup-2-s-25-1-4.md#b0)

<a id="b80"></a>

★ 25.1-5 完美匹配是使每个顶点都已匹配的匹配。设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向二分图，顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em>，且 |<em>L</em>| = |<em>R</em>|。对任意 <em>X</em> ⊆ <em>V</em>，定义 <em>X</em> 的邻域为 <em>N</em>(<em>X</em>) = {<em>y</em> ∈ <em>V</em> : (<em>x</em>, <em>y</em>) ∈ <em>E</em> 对某个 <em>x</em> ∈ <em>X</em> 成立}，

[答案](clrs-sup-3-s-25-1-5.md#b0) · [手册](clrs-sup-2-s-25-1-5.md#b0)

<a id="b81"></a>

即与 <em>X</em> 中某个元素相邻的顶点的集合。证明 Hall 定理：<em>G</em> 中存在完美匹配，当且仅当对每个子集 <em>A</em> ⊆ <em>L</em> 都有 |<em>A</em>| ≤ |<em>N</em>(<em>A</em>)|。

<a id="b82"></a>

<strong>25.1-6</strong> 在 d 正则图中，每个顶点的度都为 <em>d</em>。若 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个顶点划分为 <em>V</em> = <em>L</em> ∪ <em>R</em> 的二分图，而且是 <em>d</em> 正则图，则 |<em>L</em>| = |<em>R</em>|。用 Hall 定理（见[练习 25.1-5](clrs-25-1.md#b80)）证明每个 <em>d</em> 正则二分图都含有一个完美匹配。再利用这一结果证明，每个 <em>d</em> 正则二分图都含有 <em>d</em> 个互不相交的完美匹配。

[答案](clrs-sup-3-s-25-1-6.md#b0) · [手册](clrs-sup-2-s-25-1-6.md#b0)
