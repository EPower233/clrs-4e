# 练习 24.2-11 解答

原版第 359–360 页 · [English](../en/clrs-sup-3-s-24-2-11.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b146)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

对于 G 中任意两个顶点 u 和 v，可将 G 转化为有向图，令 s = u、t = v，所有边的容量均为 1，从而定义流网络 G<sub>uv</sub>。由于流网络不允许有反向平行边，对于 G 中的每条边，都必须增加一个新顶点，将 G<sub>uv</sub> 中对应的两条有向边之一拆成两条边。因此，G<sub>uv</sub> 有 |V | + |E| 个顶点和 3 |E| 条边，即有 O(V + E) 个顶点和 O(E) 条边，符合要求。将 G<sub>uv</sub> 中所有容量都设为 1，使 G 中横跨某个割的边数等于 G<sub>uv</sub> 中该割的容量。设 f<sub>uv</sub> 为 G<sub>uv</sub> 中的一个最大流。

<a id="b2"></a>

我们断言，对任意顶点 u ∈ V，边连通度 k 等于 min {|f<sub>uv</sub>|: v ∈ V − {u}}。下面将证明这一断言。假设断言成立，就可以按如下方法求出 k：

<a id="b3"></a>

```
EDGE-CONNECTIVITY(G)
  k = ∞
  select any vertex u ∈ G.V
  for each vertex v ∈ G.V − {u}
    set up the flow network G_{uv} as described above
    find the maximum flow f_{uv} on G_{uv}
    k = min {k, |f_{uv}|}
  return k
```

<a id="b4"></a>

由最大流最小割定理和容量的选取方法可得上述断言，这种选取方法使割的容量等于横跨该割的边数。我们将分别证明 k 至少等于这一最小值以及 k 至多等于这一最小值，从而证明对任意 u ∈ V 都有 k = min {|f<sub>uv</sub>|: v ∈ V − {u}}。

<a id="b5"></a>

- 证明 k ≥ min {|f<sub>uv</sub>|: v ∈ V − {u}}：

<a id="b6"></a><a id="b7"></a>

令 m = min {|f<sub>uv</sub>|: v ∈ V − {u}}。假设只从 G 中删除 m − 1 条边。对于任意顶点 v，由最大流最小割定理，u 和 v 仍然连通。（从 u 到 v 的最大流的值至少为 m，因此分开 u 和 v 的任何割的容量都至少为 m，这意味着至少有 m 条边横跨任何这样的割。因此，删除 m − 1 条边后，仍至少有一条边横跨该割。）于是每个顶点都与 u 连通，这意味着图仍然连通。所以至少要删除 m 条边才能使图不连通，即 k ≥ min {|f<sub>uv</sub>|: v ∈ V − {u}}。

<a id="b8"></a>

- 证明 k ≤ min {|f<sub>uv</sub>|: v ∈ V − {u}}：

<a id="b9"></a>

考虑使 |f<sub>uv</sub>| 最小的顶点 v。根据最大流最小割定理，存在一个容量为 |f<sub>uv</sub>| 的割将 u 和 v 分开。由于所有边的容量均为 1，恰有 |f<sub>uv</sub>| 条边横跨此割。若删除这些边，就不再有从 u 到 v 的路径，图也就变得不连通。因此，

<a id="b10"></a>

$$
k \le  \min  \{ |f_{uv}|: v \in  V - \{ u\} \} .
$$

<a id="b11"></a>

- 因此，对任意 u ∈ V 都有 k = min {|f<sub>uv</sub>|: v ∈ V − {u}} 这一断言成立。
