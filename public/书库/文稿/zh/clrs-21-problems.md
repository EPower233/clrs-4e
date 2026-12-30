# 思考题

原版第 778–783 页 · [English](../en/clrs-21-problems.md) · [目录](../目录.md)

<a id="b0"></a>

21-1 次优最小生成树

[答案](clrs-sup-3-s-21-1.md#b0) · [手册](clrs-sup-2-s-21-1.md#b0)

<a id="b1"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是权重函数为 <em>w</em> : <em>E</em> → ℝ 的连通无向图，并假设 |<em>E</em>| ≥ |<em>V</em>| 且所有边的权重互不相同。

<a id="b2"></a>

次优最小生成树的定义如下。设 𝒯 是 <em>G</em> 的所有生成树构成的集合，<em>T</em> 是 <em>G</em> 的一棵最小生成树。那么，次优最小生成树就是满足 <em>w</em>(<em>T</em>′) = min {<em>w</em>(<em>T</em>″) : <em>T</em>″ ∈ 𝒯 − {<em>T</em>}} 的生成树 <em>T</em>′。

<a id="b3"></a>

a. 证明最小生成树是唯一的，但次优最小生成树未必唯一。

<a id="b4"></a>

b. 设 <em>T</em> 是 <em>G</em> 的最小生成树。证明，<em>G</em> 中存在边 (<em>u</em>, <em>v</em>) ∈ <em>T</em> 和边 (<em>x</em>, <em>y</em>) ∉ <em>T</em>，使得 (<em>T</em> – {(<em>u</em>, <em>v</em>)}) ∪ {(<em>x</em>, <em>y</em>)} 是 <em>G</em> 的一棵次优最小生成树。

<a id="b5"></a>

c. 现在设 <em>T</em> 是 <em>G</em> 的任意一棵生成树，对任意两个顶点 <em>u</em>, <em>v</em> ∈ <em>V</em>，用 <em>max</em>\[<em>u</em>, <em>v</em>\] 表示 <em>T</em> 中 <em>u</em> 和 <em>v</em> 之间唯一的简单路径上的一条权重最大的边。描述一个运行时间为 <em>O</em>(<em>V</em><sup>2</sup>) 的算法，给定 <em>T</em>，对所有 <em>u, v</em> ∈ <em>V</em> 计算 <em>max</em>\[<em>u</em>, <em>v</em>\]。

<a id="b6"></a>

d. 给出一个计算 <em>G</em> 的次优最小生成树的高效算法。

<a id="b7"></a>

21-2 稀疏图中的最小生成树

<a id="b8"></a>

对于非常稀疏的连通图 <em>G</em> = (<em>V</em>, <em>E</em>)，可以在运行 Prim 算法之前对 <em>G</em> 做预处理，减少顶点数，从而在用斐波那契堆实现的 Prim 算法的运行时间 <em>O</em>(<em>E</em> + <em>V</em> lg <em>V</em>) 的基础上进一步改进。具体来说，对每个顶点 <em>u</em>，选出与 <em>u</em> 关联的权重最小的边 (<em>u</em>, <em>v</em>)，把 (<em>u</em>, <em>v</em>) 加入正在构造的最小生成树。然后，收缩所有选中的边（见[第 B.4 节](clrs-b-4.md)）。不必逐条收缩这些边，可以先确定哪些顶点将合并成同一个新顶点，将这些顶点分别归为一组，再根据各条边的两个端点所在的组对边“重新命名”，从而直接构造出逐条收缩这些边后将得到的图。原图中可能有多条边在重新命名后具有相同的名字。这时只产生一条边，其权重取对应的各条原边的权重中的最小值。

<a id="b9"></a>

最初，将正在构造的最小生成树 <em>T</em> 置空，对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，初始化两个属性 (<em>u</em>, <em>v</em>).orig = (<em>u</em>, <em>v</em>) 和 (<em>u</em>, <em>v</em>).<em>c</em> = <em>w</em>(<em>u</em>, <em>v</em>)。用 orig 属性引用初始图中与收缩后的图中的某条边相对应的边。属性 <em>c</em> 存放边的权重，在收缩边的过程中按上面所述的选取边权重的方案更新。[MST-REDUCE](clrs-21-problems.md#b16) 过程以 <em>G</em> 和 <em>T</em> 为输入，返回收缩后的图 <em>G</em>′，其中属性 orig′ 和 <em>c</em>′ 已经更新。该过程还将 <em>G</em> 中的边逐步加入最小生成树 <em>T</em>。

<a id="b10"></a>

a. 设 <em>T</em> 为 MST-REDUCE 返回的边集，<em>A</em> 为调用 MST-PRIM (<em>G</em>′, <em>c</em>′, <em>r</em>) 所构造的图 <em>G</em>′ 的最小生成树，其中 <em>c</em>′ 为 <em>G</em>′.<em>E</em> 中各条边的权重属性，<em>r</em> 为 <em>G</em>′:<em>V</em> 中的任意顶点。证明 <em>T</em> ∪ {(<em>x</em>, <em>y</em>).orig′ : (<em>x</em>, <em>y</em>) ∈ <em>A</em>} 是 <em>G</em> 的一棵最小生成树。

<a id="b11"></a>

b. 说明 |<em>G</em>′.<em>V</em>| ≤ |<em>V</em> | /2。

<a id="b12"></a>

c. 说明如何实现 MST-REDUCE，使其运行时间为 <em>O</em>(<em>E</em>)。（提示：使用简单的数据结构。）

<a id="b13"></a>

d. 假设连续执行 <em>k</em> 轮 MST-REDUCE，将每一轮的输出 <em>G</em>′ 作为下一轮的输入 <em>G</em>，并把选出的边逐步加入 <em>T</em>。说明这 <em>k</em> 轮的总运行时间为 <em>O</em>(<em>kE</em>)。

<a id="b14"></a>

e. 假设像第 (<em>d</em>) 问那样执行 <em>k</em> 轮 MST-REDUCE 后，调用 MST-PRIM (<em>G</em>′, <em>c</em>′, <em>r</em>) 运行 Prim 算法，其中 <em>G</em>′ 及其权重属性 <em>c</em>′ 由最后一轮返回，<em>r</em> 为 <em>G</em>′.<em>V</em> 中任意一个顶点。说明如何选取 <em>k</em>，使总运行时间为 <em>O</em>(<em>E</em> lg lg <em>V</em>)。论证你选取的 <em>k</em> 使总渐近运行时间最小。

<a id="b15"></a>

f. 当 |<em>E</em> | 取哪些值（用 |<em>V</em> | 表示）时，经过预处理的 Prim 算法在渐近意义下优于不经预处理的 Prim 算法？

<a id="b16"></a>

```
MST-REDUCE(G, T)
 1  for each vertex v ∈ G.V
 2      v.mark = FALSE
 3      MAKE-SET(v)
 4  for each vertex u ∈ G.V
 5      if u.mark == FALSE
 6          choose v ∈ G.Adj[u] such that (u, v).c is minimized
 7          UNION(u, v)
 8          T = T ∪ {(u, v).orig}
 9          u.mark = TRUE
10          v.mark = TRUE
11  G′.V = {FIND-SET(v) : v ∈ G.V}
12  G′.E = Ø
13  for each edge (x, y) ∈ G.E
14      u = FIND-SET(x)
15      v = FIND-SET(y)
16      if u ≠ v
17          if (u, v) ∉ G′.E
18              G′.E = G′.E ∪ {(u, v)}
19              (u, v).orig′ = (x, y).orig
20              (u, v).c′ = (x, y).c
21          elseif (x, y).c < (u, v).c′
22              (u, v).orig′ = (x, y).orig
23              (u, v).c′ = (x, y).c
24  construct adjacency lists G′.Adj for G′
25  return G′ and T
```

<a id="b17"></a>

21-3 其他最小生成树算法

[答案](clrs-sup-3-s-21-3.md#b0) · [手册](clrs-sup-2-s-21-3.md#b0)

<a id="b18"></a>

考虑三个算法 [MAYBE-MST-A](clrs-21-problems.md#b21)、[MAYBE-MST-B](clrs-21-problems.md#b22) 和 [MAYBE-MST-C](clrs-21-problems.md#b23)。每个算法都以连通图和权重函数为输入，返回一个边集 <em>T</em>。对于每个算法，证明 <em>T</em> 是一棵最小生成树，或者证明 <em>T</em> 未必是最小生成树。此外，无论各算法是否能算出最小生成树，都要描述它们各自最高效的实现。

<a id="b19"></a>

21-4 瓶颈生成树

<a id="b20"></a>

无向图 <em>G</em> 的瓶颈生成树 <em>T</em> 是 <em>G</em> 的一棵生成树，它的最大边权重在 <em>G</em> 的所有生成树中最小。瓶颈生成树的值就是 <em>T</em> 中权重最大的边的权重。

<a id="b21"></a>

```
MAYBE-MST-A(G, w)
1  sort the edges into monotonically decreasing order of edge weights w
2  T = E
3  for each edge e, taken in monotonically decreasing order by weight
4      if T – {e} is a connected graph
5          T = T – {e}
6  return T
```

<a id="b22"></a>

```
MAYBE-MST-B(G, w)
1  T = Ø
2  for each edge e, taken in arbitrary order
3      if T ∪ {e} has no cycles
4          T = T ∪ {e}
5  return T
```

<a id="b23"></a>

```
MAYBE-MST-C(G, w)
1  T = Ø
2  for each edge e, taken in arbitrary order
3      T = T ∪ {e}
4      if T has a cycle c
5          let e′ be a maximum-weight edge on c
6          T = T – {e′}
7  return T
```

<a id="b24"></a>

a. 说明最小生成树一定是瓶颈生成树。

<a id="b25"></a>

第 (a) 问表明，求瓶颈生成树并不比求最小生成树更难。在余下各问中，你将说明如何在线性时间内找出一棵瓶颈生成树。

<a id="b26"></a>

b. 给出一个线性时间算法，给定图 <em>G</em> 和整数 <em>b</em>，判定瓶颈生成树的值是否至多为 <em>b</em>。

<a id="b27"></a>

c. 将第 (b) 问中的算法用作子程序，设计一个求解瓶颈生成树问题的线性时间算法。（提示：不妨使用一个能收缩一组边的子程序，如[思考题 21-2](clrs-21-problems.md#b7) 中描述的 MST-REDUCE 过程。）
