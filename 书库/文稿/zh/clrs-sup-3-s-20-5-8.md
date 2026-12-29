# 练习 20.5-8 解答

原版第 299 页 · [English](../en/clrs-sup-3-s-20-5-8.md) · [目录](../目录.md)

[原题](clrs-20-5.md#b37)

<a id="b0"></a>

该算法先找出 G 的强连通分量，再利用[练习 20.5-5](clrs-20-5.md#b34) 计算其分量图 G<sup>SCC</sup>。对于每个分量 C，需要找出一条终点在 C 中且使 Δ 值最大的路径。为此，在 C 中找出标号最大的顶点 C<sub>max</sub>，并在 G 中找出能到达 C<sub>max</sub> 且标号最小的顶点 C<sub>min</sub>。实现 Δl(s, t) 的顶点 s 和 t 就是使差值 l(C<sub>max</sub>) − l(C<sub>min</sub>) 最大的那两个顶点。

<a id="b1"></a>

C<sub>max</sub> 只能取自 C 中的顶点，而 C<sub>min</sub> 则可能来自 C 之外。这种不对称性源于这样一个事实，即终点在 C 中的路径，可以起始于任何一个有路径通往 C 中某个顶点的分量。

<a id="b2"></a>

下面的过程找出使 Δl(s, t) 得以实现的顶点 s 和 t。

<a id="b3"></a>

```
FIND-DELTA(G)
  compute the strongly connected components of G
  compute the component graph G^{SCC}
  topologically sort G^{SCC}
  Δ = −∞
  for each component C in G^{SCC}
    C_{min} = any vertex in C’s component with the minimum label
    C_{max} = any vertex in C’s component with the maximum label
    if l(C_{max}) − l(C_{min}) > Δ
      s = C_{min}
      t = C_{max}
      Δ = l(C_{max}) − l(C_{min})
  for each component C in G^{SCC}, taken in topologically sorted order
    for each edge (C, C′) ∈ E^{SCC}
      if l(C_{min}) < l(C′_{min})
        C′_{min} = C_{min}
        if l(C′_{max}) − l(C′_{min}) > Δ
          s = C′_{min}
          t = C′_{max}
          Δ = l(C′_{max}) − l(C′_{min})
  return s and t
```

<a id="b4"></a>

为说明该算法的运行时间为 O(V + E)，注意找出强连通分量、计算 G<sup>SCC</sup> 并对 G<sup>SCC</sup> 做拓扑排序需要 O(V + E) 时间。第一个 <strong>for</strong> 循环需要 O(V) 时间，嵌套的 <strong>for</strong> 循环共需 O(V + E) 时间。合计为 O(V + E) 时间。
