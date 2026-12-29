# 思考题 21-1 解答

原版第 542–544 页 · [English](../en/clrs-sup-2-s-21-1.md) · [目录](../目录.md)

[原题](clrs-21-problems.md#b0)

<a id="b0"></a>

a. 要看出最小生成树是唯一的，只需注意，图连通且所有边的权重互不相同，因此每个割都只有唯一一条轻边横跨它。由[练习 21.1-6](clrs-21-1.md#b37)，最小生成树唯一。

<a id="b1"></a>

为说明次优最小生成树未必唯一，下面给出一个加权无向图，它有唯一一棵权重为 7 的最小生成树，以及两棵权重为 8 的次优最小生成树：

<a id="b2"></a>

![最小生成树与次优生成树](../../assets/supfig/c185-zh.svg)

<a id="b3"></a>

b. 由于任何生成树都恰好有 |V | − 1 条边，任一次优最小生成树都至少有一条边不在最小生成树中。若某棵次优最小生成树恰有一条边（记为 (x, y)）不在最小生成树中，那么它的边集与最小生成树的边集的唯一区别就是，用 (x, y) 替换了最小生成树中的某条边（记为 (u, v)）。在这种情况下，T′ = T − {(u, v)} ∪ {(x, y)}，正是所要证明的结论。

<a id="b4"></a>

因此，只需证明，替换最小生成树中的两条或更多条边不可能得到次优最小生成树。设 T 是 G 的最小生成树，假设存在一棵与 T 相差两条或更多条边的次优最小生成树 T′。T − T′ 中至少有两条边，设 (u, v) 是 T − T′ 中权重最小的边。若将 (u, v) 加入 T′，就会得到一个环 c。这个环包含 T′ − T 中的某条边 (x, y)（否则 T 就包含一个环）。

<a id="b5"></a>

我们断言 w(x, y) &gt; w(u, v)。用反证法证明，假设 w(x, y) &lt; w(u, v)。（回想前面的假设，各边权重互不相同，因此无须考虑 w(x, y) = w(u, v) 的情况。）若将 (x, y) 加入 T，就得到一个环 c′，其中包含 T − T′ 中的某条边 (u′, v′)（否则 T′ 就包含一个环）。因此，边集 T′′ = T − {(u′, v′)} ∪ {(x, y)} 构成一棵生成树，并且必有 w(u′, v′) &lt; w(x, y)，否则 T′′ 就是一棵权重小于 w(T) 的生成树。于是 w(u′, v′) &lt; w(x, y) &lt; w(u, v)，这与选取 (u, v) 为 T − T′ 中权重最小的边矛盾。

<a id="b6"></a>

若将 (u, v) 加入 T′，边 (u, v) 和 (x, y) 就会位于同一个环 c 上，因此边集 T′ − {(x, y)} ∪ {(u, v)} 是一棵生成树，其权重小于 w(T′)。此外，它不同于 T（因为它与 T′ 仅相差一条边）。这样，我们就构造出了一棵权重小于 w(T′) 且不同于 T 的生成树。因此，T′ 并非次优最小生成树。

<a id="b7"></a>

c. 只需从每个顶点 u 出发做一次搜索，并将访问的边限制为生成树 T 中的边，就能在 O(V<sup>2</sup>) 时间内为所有 u, v ∈ V 填好 max\[u, v\]。搜索的种类无关紧要，可以用广度优先搜索、深度优先搜索或其他任意搜索。

<a id="b8"></a>

我们将分别给出广度优先和深度优先两种方法的伪代码。两种方法与[第 20 章](clrs-20.md)伪代码的区别都在于，无须计算 d 或 f 的值，并且直接用表 max 记录在某次搜索中是否访问过一个顶点。具体来说，max\[u, v\] = `NIL` 当且仅当 u = v 或者在从顶点 u 出发的搜索中还未访问过顶点 v。还要注意，由于我们沿无向图的一棵生成树中的边访问顶点，从每个顶点 u 出发的搜索无论采用广度优先还是深度优先，都一定会访问所有顶点。因此，无须像[第 20.3 节](clrs-20-3.md)的 DFS 过程那样“重新启动”搜索。伪代码假设每个顶点的邻接表只包含生成树 T 中的边。

<a id="b9"></a>

广度优先搜索方法如下：

<a id="b10"></a>

```
BFS-FILL-MAX(G, T, w)
  let max be a new table with an entry max[u, v] for each u, v ∈ G.V
  for each vertex u ∈ G.V
    for each vertex v ∈ G.V
      max[u, v] = NIL
    Q = ∅
    ENQUEUE(Q, u)
    while Q ≠ ∅
      x = DEQUEUE(Q)
      for each vertex v in G.Adj[x]
        if max[u, v] == NIL and v ≠ u
          if x == u or w(x, v) > w(max[u, x])
            max[u, v] = (x, v)
          else max[u, v] = max[u, x]
          ENQUEUE(Q, v)
  return max
```

<a id="b11"></a>

深度优先搜索方法如下：

<a id="b12"></a>

```
DFS-FILL-MAX(G, T, w)
  let max be a new table with an entry max[u, v] for each u, v ∈ G.V
  for each vertex u ∈ G.V
    for each vertex v ∈ G.V
      max[u, v] = NIL
    DFS-FILL-MAX-VISIT(G, u, u, max)
  return max
```

<a id="b13"></a>

```
DFS-FILL-MAX-VISIT(G, u, x, max)
  for each vertex v in G.Adj[x]
    if max[u, v] == NIL and v ≠ u
      if x == u or w(x, v) > w(max[u, x])
        max[u, v] = (x, v)
      else max[u, v] = max[u, x]
      DFS-FILL-MAX-VISIT(G, u, v, max)
```

<a id="b14"></a>

无论采用哪种方法，都要填写表 max 的 |V | 行。由于生成树有 |V | − 1 条边，每行需要 O(V) 时间填完。因此，填完整张 max 表的总时间为 O(V<sup>2</sup>)。

<a id="b15"></a>

d. 在 (b) 问中已经证明，只需用某条不属于 T 的边 (u, v) 替换最小生成树 T 中的一条边，就可以找到一棵次优最小生成树。我们知道，若用边 $(u,v)\notin T$ 替换边 (x, y) ∈ T 得到生成树 T′，则 w(T′) = w(T) − w(x, y) + w(u, v)。给定边 (u, v)，使 w(T′) 最小的边 (x, y) ∈ T 就是 T 中 u 和 v 之间的唯一路径上权重最大的边。如果已经根据 T 算出了 (c) 问中的表 max，那么 max\[u, v\] 中存储的正是这条边的标识。我们只需找出一条使 w(u, v) − w(max\[u, v\]) 最小的边 $(u,v)\notin T$。

<a id="b16"></a>

因此，求次优最小生成树的算法如下：

<a id="b17"></a>

1\. 求出最小生成树 T。采用 Prim 算法并用斐波那契堆实现最小优先队列，耗时 O(E + V lg V)。由于 |E| &lt; |V |<sup>2</sup>，运行时间为 O(V<sup>2</sup>)。

<a id="b18"></a>

2\. 给定最小生成树 T，按 (c) 问的方法计算表 max。耗时 O(V<sup>2</sup>)。

<a id="b19"></a>

3\. 找出使 w(u, v) − w(max\[u, v\]) 最小的一条边 $(u,v)\notin T$。耗时 O(E)，即 O(V<sup>2</sup>)。

<a id="b20"></a>

4\. 在第 3 步找到边 (u, v) 后，返回 T′ = T − {max\[u, v\]} ∪ {(u, v)} 作为一棵次优最小生成树。

<a id="b21"></a>

总时间为 O(V<sup>2</sup>)。
