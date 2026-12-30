# Prim 算法

原版第 532–533 页 · [English](../en/clrs-sup-2-l-21-4.md) · [目录](../目录.md)

[教材](clrs-21-2.md#b0)

<a id="b0"></a>

- 只构造一棵树，因此 A 始终是一棵树。

<a id="b1"></a>

- 从任意选取的“根”r 开始。

<a id="b2"></a>

- 每一步都找出一条连接 A 与某个孤立顶点的轻边。这样的边对 A 必定是安全的。将这条边加入 A。

<a id="b3"></a>

![连接树与孤立顶点的轻边](../../assets/supfig/c099-zh.svg)

<a id="b4"></a>

> ［A 中的边用粗线画出。］

<a id="b5"></a>

如何快速找到轻边？

<a id="b6"></a>

使用优先队列 Q：

<a id="b7"></a>

- 每个对象都是一个尚未加入 A 的顶点。

<a id="b8"></a>

- v.key 是连接 v 与 A 中某个顶点的所有边的最小权重。若不存在这样的边，则 v.key = ∞。

<a id="b9"></a>

- v.π 是 v 在 A 中的父结点。

<a id="b10"></a>

- 用 A = {(v, v.π): v ∈ V − {r} − Q} 隐式维护 A。

<a id="b11"></a>

- 算法结束时，Q 为空，最小生成树为

<a id="b12"></a>

$$
A = \{ (v,\allowbreak  v.\pi ): v \in  V - \{ r\} \} .
$$

<a id="b13"></a>

```
MST-PRIM(G, w, r)
  for each vertex u ∈ G.V
    u.key = ∞
    u.π = NIL
  r.key = 0
  Q = ∅
  for each vertex u ∈ G.V
    INSERT(Q, u)
  while Q ≠ ∅
    u = EXTRACT-MIN(Q)  // 将 u 加入树
    for each vertex v in G.Adj[u]  // 更新 u 的尚未加入树的邻居的键
      if v ∈ Q and w(u, v) < v.key
        v.π = u
        v.key = w(u, v)
        DECREASE-KEY(Q, v, w(u, v))
```

<a id="b14"></a>

> <strong>循环不变式：</strong> 在 <strong>while</strong> 循环的每次迭代开始前，

<a id="b15"></a>

1\. A = {(v, v.π): v ∈ V − {r} − Q}.

<a id="b16"></a>

2\. 已加入最小生成树的顶点恰好是 V − Q 中的顶点。

<a id="b17"></a>

3\. 对所有顶点 v ∈ Q，若 v.π ≠ `NIL`，则 v.key &lt; ∞，且 v.key 是轻边 (v, v.π) 的权重，该边连接 v 与某个已加入最小生成树的顶点。

<a id="b18"></a>

用第 21-1 页的图进行演示。［请一名学生选取根。］

<a id="b19"></a>

### 分析

<a id="b20"></a>

取决于优先队列的实现方式：

<a id="b21"></a>

- 假设 Q 是二叉堆。

<a id="b22"></a>

初始化 Q 及第一个 <strong>for</strong> 循环：O(V lg V)。减小 r 的键：O(lg V)。<strong>while</strong> 循环：|V | 次 `EXTRACT-MIN` 调用 ⇒ O(V lg V) ≤ |E| 次 `DECREASE-KEY` 调用 ⇒ O(E lg V)。合计：O(E lg V)

<a id="b23"></a>

- 假设 `DECREASE-KEY` 的摊还时间可以达到 O(1)。

<a id="b24"></a>

那么，次数 ≤ |E| 的 `DECREASE-KEY` 调用合计耗时 O(E) ⇒ 总时间变为 O(V lg V + E)。

<a id="b25"></a>

事实上，确有办法在 O(1) 摊还时间内执行 `DECREASE-KEY`，即使用第 V 部分引言中提到的斐波那契堆。
