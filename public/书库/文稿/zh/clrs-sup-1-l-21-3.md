# Kruskal 算法

原版第 234–236 页 · [English](../en/clrs-sup-1-l-21-3.md) · [目录](../目录.md)

[教材](clrs-21-2.md#b0)

<a id="b0"></a>

G = (V, E) 是一个连通的无向加权图。w: E → ℝ。

<a id="b1"></a>

- 初始时，每个顶点自成一个分量。

<a id="b2"></a>

- 反复选取一条连接两个分量的轻边（即横跨这两个分量之间的割的轻边），将两个分量合并为一个。

<a id="b3"></a>

- 按权重单调递增的顺序扫描边集。

<a id="b4"></a>

- 使用不相交集合数据结构判断一条边连接的两个顶点是否属于不同分量。

<a id="b5"></a>

```
MST-KRUSKAL(G, w)
  A = ∅
  for each vertex v ∈ G.V
    MAKE-SET(v)
  create a single list of the edges in G.E
  sort the list of edges into nondecreasing order by weight w
  for each edge (u, v) taken from the sorted list in order
    if FIND-SET(u) ≠ FIND-SET(v)
      A = A ∪ {(u, v)}
      UNION(u, v)
  return A
```

<a id="b6"></a>

用上面的例子演示 Kruskal 算法的工作过程：

<a id="b7"></a>

(c, f): 安全　(g, i): 安全　(e, f): 安全　(c, e): 拒绝　(d, h): 安全　(f, h): 安全　(e, d): 拒绝　(b, d): 安全　(d, g): 安全　(b, c): 拒绝　(g, h): 拒绝　(a, b): 安全

<a id="b8"></a>

此时只剩一个分量，因此其余所有边都将被拒绝。

<a id="b9"></a>

> ［可以给 `KRUSKAL` 的主循环添加一个判断，一旦向 A 中加入了 |V | − 1 条边就停止。］

<a id="b10"></a>

得到图中用粗线标出的边。

<a id="b11"></a>

假设先检查 (c, e)，再检查 (e, f)。那么算法就会判定 (c, e) 是安全边，并拒绝 (e, f)。

<a id="b12"></a>

### 分析

<a id="b13"></a>

初始化 A：O(1)。第一个 <strong>for</strong> 循环：|V | 次 `MAKE-SETs`。对 E 排序：O(E lg E)。第二个 <strong>for</strong> 循环：共 O(E) 次 `FIND-SETs` 和 `UNIONs`。

<a id="b14"></a>

- 假设采用[第 19 章](clrs-19.md)介绍过的不相交集合数据结构实现，其中使用按秩合并和路径压缩：

<a id="b15"></a>

$$
O((V + E) \alpha (V)) + O(E \lg  E).
$$

<a id="b16"></a>

- 由于 G 连通，|E| ≥ |V | − 1 ⇒ O(E α(V)) + O(E lg E)。

<a id="b17"></a>

- α(|V |) = O(lg V) = O(lg E).

<a id="b18"></a>

- 因此，总时间为 O(E lg E)。

<a id="b19"></a>

- |E| ≤ |V |<sup>2</sup> ⇒ lg |E| = O(2 lg V) = O(lg V).

<a id="b20"></a>

- 所以，运行时间为 O(E lg V)。（如果边已经排好序，则为 O(E α(V))，接近线性时间。）
