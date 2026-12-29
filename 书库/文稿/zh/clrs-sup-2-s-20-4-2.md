# 练习 20.4-2 解答

原版第 514–515 页 · [English](../en/clrs-sup-2-s-20-4-2.md) · [目录](../目录.md)

[原题](clrs-20-4.md#b19)

<a id="b0"></a>

要计算有向无环图 G 中从 s 到 t 的简单路径条数，给每个顶点增加一个 count 属性，然后执行以下过程。

<a id="b1"></a>

```
COUNT-PATHS(G, s, t)
  for each vertex v ∈ G.V
    v.count = 0
  t.count = 1
  topologically sort G, and let the topologically sorted order be
    ⟨v₁, v₂, …, v_{n}⟩, where n = |G.V|
  let s = v_{i} and t = v_{j}, where i ≤ j
  for k = j downto i // 按逆拓扑序从 t 到 s 处理顶点
    for each vertex u in G.Adj[v_{k}]
      v_{k}.count = v_{k}.count + u.count
  return v_{i}.count  // v_{i}.count 与 s.count 相同
```

<a id="b2"></a>

我们用下述循环不变式证明 s.count 的值正确：

<a id="b3"></a>

> <strong>循环不变式：</strong> 第二个 <strong>for</strong> 循环（循环头为“<strong>for</strong> k = j <strong>downto</strong> i”）每次迭代后，v<sub>k</sub>.count, v<sub>k +1</sub>.count, …, v<sub>n</sub>.count 中的每个值都记录了从 v<sub>k</sub> 到 t 的简单路径条数。

<a id="b4"></a>

<strong>初始化：</strong> 由于在拓扑排序中，顶点 v<sub>j +1</sub>, v<sub>j +2</sub>, …, v<sub>n</sub> 均排在 v<sub>j</sub> = t 之后，其 count 值始终保持初值 0 不变。这是正确的，因为从拓扑排序中排在 t 之后的顶点出发，不存在到达 t 的路径。<strong>for</strong> 循环的第一次迭代将 t.count 置为 1，这也是正确的，因为从 t 到自身只有一条简单路径，即不含边的路径。

<a id="b5"></a>

<strong>保持：</strong> 处理顶点 v<sub>k</sub> 的迭代将 v<sub>k</sub>.count 置为 v<sub>k</sub> 的所有邻接顶点的 count 值之和。根据循环不变式，这些顶点的 count 值都是正确的。对于 v<sub>k</sub> 的每个邻接顶点 u，从 v<sub>k</sub> 到 t 可以有形如 v<sub>k</sub> → u ⇝ t 的简单路径。对固定的顶点 u，这类路径的条数由 u.count 给出。将 v<sub>k</sub> 的各邻接顶点的 count 值相加，存入 v<sub>k</sub> 的 count 属性，就得到从 v<sub>k</sub> 到 t 的简单路径总数。

<a id="b6"></a>

<strong>终止：</strong> 循环按逆拓扑序从 t 到 s 访问顶点，因此会终止。根据循环不变式，处理 v<sub>k</sub> = v<sub>i</sub> = s 的迭代结束后，v<sub>i</sub>.count = s.count 的值就是从 s 到 t 的简单路径条数。
