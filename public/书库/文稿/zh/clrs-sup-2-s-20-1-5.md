# 练习 20.1-5 解答

原版第 499–500 页 · [English](../en/clrs-sup-2-s-20-1-5.md) · [目录](../目录.md)

[原题](clrs-20-1.md#b23)

<a id="b0"></a>

采用邻接矩阵表示时，计算图的平方类似于求矩阵的平方，但所有表项都保持为 0 或 1。还必须为每个顶点添加自环，因为从每个顶点到它自身都存在一条含 0 条边的路径。

<a id="b1"></a>

```
SQUARE-ADJACENCY-MATRIX(G)
  allocate n × n matrix G² = (g²_{ij}), with all entries initially 0
  for i = 1 to n
    g²_{ii} = 1  // 长度为 0 的路径，i ⇝ i
    for k = 1 to n
      if g_{ik} == 1
        g²_{ik} = 1  // 长度为 1 的路径，i ⇝ k
      for j = 1 to n
        if g_{ik} == 1 and g_{kj} == 1
          g²_{ij} = 1  // 长度为 2 的路径，i ⇝ k ⇝ j
  return G²
```

<a id="b2"></a>

该过程需要 O(V<sup>3</sup>) 时间。

<a id="b3"></a>

采用邻接表表示时，可以遍历每条边 (i, j)，并在 j 的邻接表中找到所有边 (j, k)，再将边 (i, k) 加入 G<sup>2</sup>。不过有一个难点，即必须确保同一条边不会被多次添加。若有边 (i, j)、(j, k)、(i, h) 和 (h, k)，则从 i 到 k 有两条长度为 2 的路径（i ⇝ j ⇝ k 和 i ⇝ h ⇝ k），但边 (i, k) 在 G<sup>2</sup> 中的顶点 i 的邻接表中只应出现一次。我们将构造 G<sup>2</sup> 的邻接矩阵，与 `SQUARE-ADJACENCY-MATRIX` 的输出相同，但构造时遍历的是 G 的邻接表。下面将看到，这需要 O(V<sup>2</sup> + VE) 时间，当 |E| = o(V<sup>2</sup>) 时，优于 `SQUARE-ADJACENCY-MATRIX` 的 O(V<sup>3</sup>) 时间。建好 G<sup>2</sup> 的邻接矩阵后，将其转换为邻接表需要 O(V<sup>2</sup>) 时间，因此总共需要 O(V<sup>2</sup> + VE) 时间。

<a id="b4"></a>

```
SQUARE-ADJACENCY-LISTS(G)
  // 由于 G² 是输出的邻接表表示，另取一个名字
  // 用来表示邻接矩阵。
  allocate n × n matrix M = (m_{ij}), with all entries initially 0
  for each vertex i in G.Adj
    m_{ii} = 1
    for each vertex j in G.Adj[i]
      m_{ij} = 1
      for each vertex k in G.Adj[j]
        m_{ik} = 1
  // M 是 G² 的完整邻接矩阵。将其转换为邻接表。
  allocate G².Adj with |G.V| entries, each an empty linked list
  for each vertex i in G.Adj
    for each vertex j in G.Adj
      if m_{ij} == 1
        add edge (i, j) to the linked list in G².Adj[i]
  return G²
```

<a id="b5"></a>

分配 M 并将 M 转换为邻接表需要 O(V<sup>2</sup>) 时间。第一组三层嵌套的 <strong>for</strong> 循环需要 O(VE) 时间，因为对于中间一层循环所考察的 |E| 条边 (i, j) 中的每一条，j 的邻接表中至多有 |V | 条边。因此，整个过程需要 O(V<sup>2</sup> + VE) 时间。
