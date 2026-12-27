# 35.1 顶点覆盖问题

原版第 1426–1430 页 · [English](../en/clrs-35-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 35.1 顶点覆盖问题](../../references/clrs.pdf#page=666)

<a id="b0"></a>

[第 34.5.2 节](clrs-34-5.md#b29)定义了顶点覆盖问题，并证明了它是 NP 完全问题。回顾一下，无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的顶点覆盖是一个子集 <em>V</em>′ ⊆ <em>V</em>，满足以下条件，即若 (<em>u</em>, <em>v</em>) 是 <em>G</em> 的一条边，则 <em>u</em> ∈ <em>V</em>′ 或 <em>v</em> ∈ <em>V</em>′（或二者均成立）。顶点覆盖的大小是其中的顶点数。

<a id="b1"></a>

顶点覆盖问题要求在给定的无向图中找出一个大小最小的顶点覆盖。我们称这样的顶点覆盖为最优顶点覆盖。该问题是一个 NP 完全判定问题的优化版本。

<a id="b2"></a>

尽管目前还没有人知道如何在多项式时间内找出图 <em>G</em> 的最优顶点覆盖，却有高效的算法能找出接近最优的顶点覆盖。对页给出的近似算法 APPROX-VERTEX-COVER 以无向图 <em>G</em> 为输入，返回一个顶点覆盖，并能保证其大小不超过最优顶点覆盖大小的两倍。

<a id="b3"></a>

[图 35.1](clrs-35-1.md#b16) 以一个图为例说明 APPROX-VERTEX-COVER 的运行过程。变量 <em>C</em> 保存正在构造的顶点覆盖。第 1 行把 <em>C</em> 初始化为空集。第 2 行把 <em>E</em>′ 设为图的边集 <em>G</em>.<em>E</em> 的一个副本。第 3～6 行的 <strong>while</strong> 循环反复从 <em>E</em>′ 中选取一条边 (<em>u</em>, <em>v</em>)，把它的端点 <em>u</em> 和 <em>v</em> 加入 <em>C</em>，并删除 <em>E</em>′ 中被 <em>u</em> 或 <em>v</em> 覆盖的所有边。最后，第 7 行返回顶点覆盖 <em>C</em>。采用邻接表表示 <em>E</em>′ 时，该算法的运行时间为 <em>O</em>(<em>V</em> + <em>E</em>)。

<a id="b4"></a>

```
APPROX-VERTEX-COVER (G)
1  C = Ø
2  E′ = G.E
3  while E′ ≠ Ø
4      let (u, v) be an arbitrary edge of E′
5      C = C ∪ {u, v}
6      remove from E′ edge (u, v) and every edge incident on either u or v
7  return C
```

<a id="b5"></a>

> 定理 35.1

<a id="b6"></a>

APPROX-VERTEX-COVER 是一个多项式时间 2 近似算法。

<a id="b7"></a>

证明　我们已经说明 APPROX-VERTEX-COVER 在多项式时间内运行。

<a id="b8"></a>

APPROX-VERTEX-COVER 返回的顶点集合 <em>C</em> 是一个顶点覆盖，因为算法会一直循环，直到 <em>G</em>.<em>E</em> 中的每条边都被 <em>C</em> 中的某个顶点覆盖。

<a id="b9"></a>

为了说明 APPROX-VERTEX-COVER 返回的顶点覆盖的大小至多是最优顶点覆盖大小的两倍，用 <em>A</em> 表示 APPROX-VERTEX-COVER 第 4 行选出的边的集合。为了覆盖 <em>A</em> 中的边，任何顶点覆盖，特别是最优顶点覆盖 <em>C</em><sup>\*</sup>，都必须包含 <em>A</em> 中每条边的至少一个端点。<em>A</em> 中任意两条边都没有公共端点，因为一旦第 4 行选中一条边，第 6 行就会从 <em>E</em>′ 中删除与其端点关联的其他所有边。因此，<em>A</em> 中不会有两条边被 <em>C</em><sup>\*</sup> 中的同一个顶点覆盖。也就是说，<em>C</em><sup>\*</sup> 中的每个顶点至多覆盖 <em>A</em> 中的一条边，由此得到最优顶点覆盖大小的下界

<a id="b10"></a>

|C<sup>\*</sup>| ≥ |A|  (35.2)

<a id="b11"></a>

第 4 行每次执行时，所选边的两个端点都还不在 <em>C</em> 中，由此得到返回的顶点覆盖大小的上界（实际上恰好达到该上界）

<a id="b12"></a>

|C| = 2 |A|.  (35.3)

<a id="b13"></a>

结合式 (35.2) 和式 (35.3)，得到

<a id="b14"></a>

$\begin{aligned}|C|&=2|A|\\&\le 2|C^*|,\end{aligned}$

<a id="b15"></a>

定理得证。▪

<a id="b16"></a>

![Figure 35.1 The operation of APPROX-VERTEX-COVER. (a) The input graph G, which has 7](../../assets/clrs/i20317.jpg)

<a id="b17"></a>

<strong>[图 35.1](clrs-35-1.md#b16)</strong> APPROX-VERTEX-COVER 的运行过程。(a) 输入图 <em>G</em> 有 7 个顶点和 8 条边。(b) 突出显示的边 (<em>b</em>, <em>c</em>) 是 APPROX-VERTEX-COVER 选中的第一条边。将蓝色顶点 <em>b</em> 和 <em>c</em> 加入集合 <em>C</em>，该集合保存着正在构造的顶点覆盖。删除虚线表示的边 (<em>a</em>, <em>b</em>), (<em>c</em>, <em>e</em>) 和 (<em>c</em>, <em>d</em>)，因为它们现在已被 <em>C</em> 中的某个顶点覆盖。(c) 选中边 (<em>e</em>, <em>f</em>)，将顶点 <em>e</em> 和 <em>f</em> 加入 <em>C</em>。(d) 选中边 (<em>d</em>, <em>g</em>)，将顶点 <em>d</em> 和 <em>g</em> 加入 <em>C</em>。(e) 集合 <em>C</em> 是 APPROX-VERTEX-COVER 得到的顶点覆盖，含有六个顶点 <em>b, c, d, e, f, g</em>。(f) 该问题的最优顶点覆盖只含三个顶点，即 <em>b</em>, <em>d</em> 和 <em>e</em>。

<a id="b18"></a>

我们来回顾一下这个证明。起初你可能会想，既然连最优顶点覆盖的大小都不知道，怎么可能证明 APPROX-VERTEX-COVER 返回的顶点覆盖的大小至多是最优顶点覆盖大小的两倍呢？其实无须知道最优顶点覆盖的确切大小，只需找出其大小的一个下界。[练习 35.1-2](clrs-35-1.md#b21) 要求你证明，APPROX-VERTEX-COVER 第 4 行选取的边集 <em>A</em> 实际上是图 <em>G</em> 的一个极大匹配。（若向一个匹配中再加入任意一条边都会使两条边共用端点，就称这个匹配为极大匹配。）正如[定理 35.1](clrs-35-1.md#b5) 的证明中所述，极大匹配的大小是最优顶点覆盖大小的一个下界。算法返回的顶点覆盖的大小至多是极大匹配 <em>A</em> 大小的两倍。把返回解的大小与这个下界联系起来，就得到了近似比。在后面几节中我们还会使用这种方法。

<a id="b19"></a>

### 练习

<a id="b20"></a>

<strong>35.1-1</strong> 举出一个图的例子，使得 APPROX-VERTEX-COVER 总是得到非最优解。

[答案](clrs-sup-3-s-35-1-1.md#b0) · [手册](clrs-sup-2-s-35-1-1.md#b0)

<a id="b21"></a>

<strong>35.1-2</strong> 证明 APPROX-VERTEX-COVER 第 4 行选出的边集构成图 <em>G</em> 的一个极大匹配。

[答案](clrs-sup-3-s-35-1-2.md#b0) · [手册](clrs-sup-2-s-35-1-2.md#b0)

<a id="b22"></a>

★ 35.1-3 考虑以下求解顶点覆盖问题的启发式方法。反复选取一个度最大的顶点，并删除与它关联的所有边。举例说明这种启发式方法不能保证近似比为 2。（提示　试试一个二分图，左侧各顶点的度都相同，右侧各顶点的度则有差异。）

<a id="b23"></a>

<strong>35.1-4</strong> 给出一个高效的贪心算法，在线性时间内求出一棵树的最优顶点覆盖。

<a id="b24"></a>

<strong>35.1-5</strong> 第 1084 页[定理 34.12](clrs-34-5.md#b33) 的证明说明了顶点覆盖问题与 NP 完全的团问题在以下意义上互补，即最优顶点覆盖是补图中最大团的补集。这种关系是否意味着团问题存在近似比为常数的多项式时间近似算法？请说明理由。
