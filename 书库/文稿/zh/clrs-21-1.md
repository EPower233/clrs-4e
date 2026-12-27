# 21.1 逐步构造最小生成树

原版第 764–769 页 · [English](../en/clrs-21-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 23.1 最小生成树的形成](../../references/clrs.pdf#page=376)

<a id="b0"></a>

最小生成树问题的输入是一个带有权重函数 <em>w</em> : <em>E</em> → ℝ 的无向连通图 <em>G</em> = (<em>V</em>, <em>E</em>)。目标是找出 <em>G</em> 的一棵最小生成树。本章考察的两个算法都用贪心法解决这个问题，但应用贪心法的方式有所不同。

<a id="b1"></a>

对页的 GENERIC-MST 过程体现了这一贪心策略，它每次添加一条边，逐步构造最小生成树。这个通用方法管理着一个边集 A，维护如下循环不变式。

<a id="b2"></a>

> 每次迭代之前，<em>A</em> 都是某棵最小生成树的子集。

<a id="b3"></a>

```
GENERIC-MST(G, w)
1  A = Ø
2  while A does not form a spanning tree
3      find an edge (u, v) that is safe for A
4      A = A ∪ {(u, v)}
5  return A
```

<a id="b4"></a>

每一步都确定一条边 (<em>u</em>, <em>v</em>)，过程可以将其加入 <em>A</em> 而不违反这个不变式，也就是说，<em>A</em> ∪ {(<em>u</em>, <em>v</em>)} 也会是某棵最小生成树的子集。我们将这样的边称为 <em>A</em> 的安全边，因为可以放心地将它加入 <em>A</em>，同时保持不变式。

<a id="b5"></a>

这个通用算法按如下方式利用循环不变式。

<a id="b6"></a>

<strong>初始化：</strong> 第 1 行执行完毕后，集合 <em>A</em> 显然满足循环不变式。

<a id="b7"></a>

<strong>保持：</strong> 第 2～4 行的循环只添加安全边，从而保持这一不变式。

<a id="b8"></a>

<strong>终止：</strong> 加入 <em>A</em> 的所有边都属于同一棵最小生成树，且循环至迟在考察完所有边时必定终止。因此，第 5 行返回的集合 <em>A</em> 一定是一棵最小生成树。

<a id="b9"></a>

当然，难点在于如何在第 3 行找到一条安全边。安全边一定存在，因为执行第 3 行时，根据不变式，存在一棵生成树 <em>T</em>，使得 <em>A</em> ⊆ <em>T</em>。在 <strong>while</strong> 循环体内，<em>A</em> 必定是 <em>T</em> 的真子集，因此必定有一条边 (<em>u</em>, <em>v</em>) ∈ <em>T</em>，满足 (<em>u</em>, <em>v</em>) ∉ <em>A</em>，且 (<em>u</em>, <em>v</em>) 对 <em>A</em> 是安全的。

<a id="b10"></a>

本节余下的内容将给出识别安全边的一条规则（[定理 21.1](clrs-21-1.md#b13)）。下一节介绍两个利用这条规则高效寻找安全边的算法。

<a id="b11"></a>

先给出几个定义。无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一个割 (S, <em>V</em> – S) 是对 <em>V</em> 的一个划分。[图 21.2](clrs-21-1.md#b15) 说明了这一概念。若边 (<em>u</em>, <em>v</em>) ∈ <em>E</em> 的一个端点属于 <em>S</em>，另一个端点属于 <em>V</em> – <em>S</em>，就称它横跨割 (<em>S</em>, <em>V</em> – <em>S</em>)。若边集 <em>A</em> 中没有任何一条边横跨某个割，就称该割尊重 <em>A</em>。若一条横跨某个割的边的权重在所有横跨该割的边中最小，就称它为横跨该割的轻边。如果有多条边的权重并列最小，横跨一个割的轻边就可能不止一条。更一般地，若某条边的权重在所有满足给定性质的边中最小，就称它为满足该性质的轻边。

<a id="b12"></a>

下面的定理给出了识别安全边的规则。

<a id="b13"></a>

> 定理 21.1

<a id="b14"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向连通图，<em>E</em> 上定义了实值权重函数 <em>w</em>。设 <em>A</em> 是 <em>E</em> 的一个子集，且包含在 <em>G</em> 的某棵最小生成树中，(<em>S</em>, <em>V</em> – <em>S</em>) 是 <em>G</em> 中尊重 <em>A</em> 的任意一个割，(<em>u</em>, <em>v</em>) 是横跨 (<em>S</em>, <em>V</em> – <em>S</em>) 的一条轻边。那么，边 (<em>u</em>, <em>v</em>) 对 <em>A</em> 是安全的。

<a id="b15"></a>

![Figure 21.2 A cut (S, V – S) of the graph from Figure 21.1. Orange vertices belong to t…](../../assets/credC2/fig-21-2.svg)

<a id="b16"></a>

<strong>[图 21.2](clrs-21-1.md#b15)</strong> [图 21.1](clrs-21.md#b5) 中的图的一个割 (<em>S</em>, <em>V</em> – <em>S</em>)。橙色顶点属于集合 <em>S</em>，浅棕色顶点属于 <em>V</em> – <em>S</em>。横跨该割的边就是连接浅棕色顶点与橙色顶点的边。边 (<em>d</em>, <em>c</em>) 是横跨该割的唯一轻边。蓝色边构成边集的一个子集 <em>A</em>。割 (<em>S</em>, <em>V</em> – <em>S</em>) 尊重 <em>A</em>，因为 <em>A</em> 中没有边横跨该割。

<a id="b17"></a>

证明　设 <em>T</em> 是一棵包含 <em>A</em> 的最小生成树，并假设 <em>T</em> 不含轻边 (<em>u</em>, <em>v</em>)，否则就已证毕。我们将利用剪切粘贴法构造另一棵包含 <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} 的最小生成树 <em>T</em>′，从而证明 (<em>u</em>, <em>v</em>) 是 <em>A</em> 的一条安全边。

<a id="b18"></a>

如[图 21.3](clrs-21-1.md#b24) 所示，边 (<em>u</em>, <em>v</em>) 与 <em>T</em> 中从 <em>u</em> 到 <em>v</em> 的简单路径 p 上的各条边构成一个环。由于 <em>u</em> 和 <em>v</em> 分处割 (<em>S</em>, <em>V</em> – <em>S</em>) 的两侧，<em>T</em> 中至少有一条边既在简单路径 <em>p</em> 上又横跨该割。任取这样一条边 (<em>x</em>, <em>y</em>)。由于该割尊重 <em>A</em>，边 (<em>x</em>, <em>y</em>) 不在 <em>A</em> 中。又由于 (<em>x</em>, <em>y</em>) 位于 <em>T</em> 中从 <em>u</em> 到 <em>v</em> 的唯一简单路径上，删除 (<em>x</em>, <em>y</em>) 会将 <em>T</em> 分成两个连通分量。加入 (<em>u</em>, <em>v</em>) 就能将它们重新连起来，形成一棵新的生成树 <em>T</em>′ = (<em>T</em> – {(<em>x</em>, <em>y</em>)}) ∪ {(<em>u</em>, <em>v</em>)}。

<a id="b19"></a>

接下来证明 <em>T</em>′ 是一棵最小生成树。由于 (<em>u</em>, <em>v</em>) 是横跨 (<em>S</em>, <em>V</em> – <em>S</em>) 的轻边，而 (<em>x</em>, <em>y</em>) 也横跨该割，因此 <em>w</em>(<em>u</em>, <em>v</em>) ≤ <em>w</em>(<em>x</em>, <em>y</em>)。于是，

<a id="b20"></a>

<em>w</em>(<em>T</em>′) = <em>w</em>(<em>T</em>) − <em>w</em>(<em>x</em>, <em>y</em>) + <em>w</em>(<em>u</em>, <em>v</em>)<br>≤ <em>w</em>(<em>T</em>).

<a id="b21"></a>

但 <em>T</em> 是一棵最小生成树，故 <em>w</em>(<em>T</em>) ≤ <em>w</em>(<em>T</em>′)，因此 <em>T</em>′ 也必定是一棵最小生成树。

<a id="b22"></a>

还需证明 (<em>u</em>, <em>v</em>) 确实是 <em>A</em> 的一条安全边。由于 <em>A</em> ⊆ <em>T</em> 且 (<em>x</em>, <em>y</em>) ∉ <em>A</em>，我们有 <em>A</em> ⊆ <em>T</em>′，因而 <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} ⊆ <em>T</em>′。于是，由于 <em>T</em>′ 是一棵最小生成树，(<em>u</em>, <em>v</em>) 对 <em>A</em> 是安全的。▪

<a id="b23"></a>

[定理 21.1](clrs-21-1.md#b13) 有助于我们理解 GENERIC-MST 方法如何在连通图 <em>G</em> = (<em>V</em>, <em>E</em>) 上工作。在该方法的执行过程中，集合 <em>A</em> 始终无环，因为它是某棵最小生成树的子集，而树不可能包含环。在执行过程中的任意时刻，图 <em>G</em><sub><em>A</em></sub> = (<em>V</em>, <em>A</em>) 都是一个森林，<em>G</em><sub><em>A</em></sub> 的每个连通分量都是一棵树。（有些树可能只含一个顶点。例如，在该方法刚开始执行时，<em>A</em> 为空，森林中有 |<em>V</em>| 棵树，每个顶点对应一棵树。）此外，<em>A</em> 的任意一条安全边 (<em>u</em>, <em>v</em>) 都连接着 <em>G</em><sub><em>A</em></sub> 中两个不同的连通分量，因为 <em>A</em> ∪ {(<em>u</em>, <em>v</em>)} 必须无环。

<a id="b24"></a>

![Figure 21.3 The proof of Theorem 21.1. Orange vertices belong to S, and tan vertices be…](../../assets/clrs/i11878.jpg)

<a id="b25"></a>

<strong>[图 21.3](clrs-21-1.md#b24)</strong> [定理 21.1](clrs-21-1.md#b13) 的证明。橙色顶点属于 <em>S</em>，浅棕色顶点属于 <em>V</em> – <em>S</em>。图中只画出了最小生成树 <em>T</em> 中的边以及不在 <em>T</em> 中的边 (<em>u</em>, <em>v</em>)。<em>A</em> 中的边为蓝色，(<em>u</em>, <em>v</em>) 是横跨割 (<em>S</em>, <em>V</em> – <em>S</em>) 的一条轻边。边 (<em>x</em>, <em>y</em>) 是 <em>T</em> 中从 <em>u</em> 到 <em>v</em> 的唯一简单路径 <em>p</em> 上的一条边。要构造一棵包含 (<em>u</em>, <em>v</em>) 的最小生成树 <em>T</em>′，从 <em>T</em> 中删去边 (<em>x</em>, <em>y</em>)，再加入边 (<em>u</em>, <em>v</em>) 即可。

<a id="b26"></a>

GENERIC-MST 的第 2～4 行 <strong>while</strong> 循环共执行 |<em>V</em>| – 1 次，因为每次迭代都能找出一棵最小生成树的 |<em>V</em>| – 1 条边中的一条。起初，<em>A</em> = Ø，<em>G</em><sub><em>A</em></sub> 中有 |<em>V</em>| 棵树，每次迭代都使树的数目减少 1。当森林中只剩下一棵树时，该方法终止。

<a id="b27"></a>

[第 21.2 节](clrs-21-2.md)中的两个算法都用到了[定理 21.1](clrs-21-1.md#b13) 的如下推论。

<a id="b28"></a>

> 推论 21.2

<a id="b29"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向连通图，<em>E</em> 上定义了实值权重函数 <em>w</em>。设 <em>A</em> 是 <em>E</em> 的一个子集，且包含在 <em>G</em> 的某棵最小生成树中，<em>C</em> = (<em>V</em><sub><em>C</em></sub>, <em>E</em><sub><em>C</em></sub>) 是森林 <em>G</em><sub><em>A</em></sub> = (<em>V</em>, <em>A</em>) 中的一个连通分量（一棵树）。若 (<em>u</em>, <em>v</em>) 是连接 <em>C</em> 与 <em>G</em><sub><em>A</em></sub> 中其他某个分量的一条轻边，则 (<em>u</em>, <em>v</em>) 对 <em>A</em> 是安全的。

<a id="b30"></a>

证明　割 (<em>V</em><sub><em>C</em></sub>, <em>V</em> – <em>V</em><sub><em>C</em></sub>) 尊重 <em>A</em>，且 (<em>u</em>, <em>v</em>) 是横跨该割的一条轻边。因此，(<em>u</em>, <em>v</em>) 对 <em>A</em> 是安全的。▪

<a id="b31"></a>

### 练习

<a id="b32"></a>

<strong>21.1-1</strong> 设 (<em>u</em>, <em>v</em>) 是连通图 <em>G</em> 中权重最小的一条边。证明 (<em>u</em>, <em>v</em>) 属于 <em>G</em> 的某棵最小生成树。

[答案](clrs-sup-3-s-21-1-1.md#b0) · [手册](clrs-sup-2-s-21-1-1.md#b0)

<a id="b33"></a>

<strong>21.1-2</strong> Sabatier 教授猜想[定理 21.1](clrs-21-1.md#b13) 的如下逆命题成立。设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个无向连通图，<em>E</em> 上定义了实值权重函数 <em>w</em>。设 <em>A</em> 是 <em>E</em> 的一个子集，且包含在 <em>G</em> 的某棵最小生成树中，(<em>S</em>, <em>V</em> – <em>S</em>) 是 <em>G</em> 中尊重 <em>A</em> 的任意一个割，(<em>u</em>, <em>v</em>) 是 <em>A</em> 的一条横跨 (<em>S</em>, <em>V</em> – <em>S</em>) 的安全边。那么，(<em>u</em>, <em>v</em>) 是横跨该割的一条轻边。举出反例，说明教授的猜想不正确。

[答案](clrs-sup-3-s-21-1-2.md#b0) · [手册](clrs-sup-2-s-21-1-2.md#b0)

<a id="b34"></a>

<strong>21.1-3</strong> 证明如果一条边 (<em>u</em>, <em>v</em>) 包含在某棵最小生成树中，那么它就是横跨该图某个割的轻边。

[答案](clrs-sup-3-s-21-1-3.md#b0) · [手册](clrs-sup-2-s-21-1-3.md#b0)

<a id="b35"></a>

<strong>21.1-4</strong> 举出一个简单的连通图的例子，使得边集 {(<em>u</em>, <em>v</em>)：存在一个割 (<em>S</em>, <em>V</em> – <em>S</em>)，使得 (<em>u</em>, <em>v</em>) 是横跨 (<em>S</em>, <em>V</em> – <em>S</em>) 的一条轻边} 不构成最小生成树。

[答案](clrs-sup-3-s-21-1-4.md#b0) · [手册](clrs-sup-2-s-21-1-4.md#b0)

<a id="b36"></a>

<strong>21.1-5</strong> 设 <em>e</em> 是连通图 <em>G</em> = (<em>V</em>, <em>E</em>) 的某个环上一条权重最大的边。证明 <em>G</em>′ = (<em>V</em>, <em>E</em> – {<em>e</em>}) 有一棵最小生成树也是 <em>G</em> 的最小生成树。也就是说，<em>G</em> 有一棵不含 <em>e</em> 的最小生成树。

[答案](clrs-sup-3-s-21-1-5.md#b0) · [手册](clrs-sup-2-s-21-1-5.md#b0)

<a id="b37"></a>

<strong>21.1-6</strong> 证明若一个图的每个割都恰好有一条轻边横跨它，则该图有唯一的最小生成树。举出反例，说明逆命题不成立。

[答案](clrs-sup-3-s-21-1-6.md#b0) · [手册](clrs-sup-2-s-21-1-6.md#b0)

<a id="b38"></a>

<strong>21.1-7</strong> 论证若一个图的所有边的权重均为正，则任意一个将所有顶点连通且总权重最小的边子集必定是一棵树。举例说明，如果允许某些权重非正，就不能得出同样的结论。

[答案](clrs-sup-3-s-21-1-7.md#b0) · [手册](clrs-sup-2-s-21-1-7.md#b0)

<a id="b39"></a>

<strong>21.1-8</strong> 设 <em>T</em> 是图 <em>G</em> 的一棵最小生成树，<em>L</em> 是将 <em>T</em> 的各条边的权重排序得到的序列。证明对于 <em>G</em> 的任意另一棵最小生成树 <em>T</em>′，<em>L</em> 也是将 <em>T</em>′ 的各条边的权重排序得到的序列。

<a id="b40"></a>

<strong>21.1-9</strong> 设 <em>T</em> 是图 <em>G</em> = (<em>V</em>, <em>E</em>) 的一棵最小生成树，<em>V</em>′ 是 <em>V</em> 的一个子集。设 <em>T</em>′ 是 <em>V</em>′ 在 <em>T</em> 中诱导的子图，<em>G</em>′ 是 <em>V</em>′ 在 <em>G</em> 中诱导的子图。证明若 <em>T</em>′ 连通，则 <em>T</em>′ 是 G′ 的一棵最小生成树。

[答案](clrs-sup-3-s-21-1-9.md#b0) · [手册](clrs-sup-2-s-21-1-9.md#b0)

<a id="b41"></a>

<strong>21.1-10</strong> 给定图 <em>G</em> 及其一棵最小生成树 <em>T</em>，假设 <em>T</em> 中某条边的权重减小了。证明 <em>T</em> 仍为 <em>G</em> 的一棵最小生成树。更形式化地说，设 <em>T</em> 是图 <em>G</em> 的一棵最小生成树，各边的权重由权重函数 <em>w</em> 给出。选定一条边 (<em>x</em>, <em>y</em>) ∈ <em>T</em> 和一个正数 <em>k</em>，将权重函数 <em>w</em>′ 定义为

[答案](clrs-sup-3-s-21-1-10.md#b0) · [手册](clrs-sup-2-s-21-1-10.md#b0)

<a id="b42"></a>

$$
w'(u,v)=\begin{cases}w(u,v)&\text{若 }(u,v)\ne(x,y)\,,\\w(x,y)-k&\text{若 }(u,v)=(x,y)\,.\end{cases}
$$

<a id="b43"></a>

证明当各边的权重由 <em>w</em>′ 给出时，<em>T</em> 是 <em>G</em> 的一棵最小生成树。

<a id="b44"></a>

★ 21.1-11 给定图 <em>G</em> 及其一棵最小生成树 <em>T</em>，假设某条不在 <em>T</em> 中的边的权重减小了。给出一个求修改后的图的最小生成树的算法。
