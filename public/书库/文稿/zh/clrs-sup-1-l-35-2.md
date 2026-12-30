# 顶点覆盖

原版第 321–322 页 · [English](../en/clrs-sup-1-l-35-2.md) · [目录](../目录.md)

[教材](clrs-35-1.md#b0)

<a id="b0"></a>

<strong>输入：</strong> 无向图 G = (V, E)。

<a id="b1"></a>

<strong>输出：</strong> 一个规模最小的子集 V′ ⊆ V，使得 E 中的每条边都至少与 V′ 中的一个顶点关联。

<a id="b2"></a>

这是一个 NP 完全问题的最优化版本。

<a id="b3"></a>

```
APPROX-VERTEX-COVER(G)
  C = ∅
  E′ = G.E
  while E′ ≠ ∅
    let (u, v) be an arbitrary edge of E′
    C = C ∪ {u, v}
    remove from E′ edge (u, v) and every edge incident on either u or v
  return C
```

<a id="b4"></a>

例：用阴影标出当前考虑的边。每将一个顶点加入顶点覆盖 C，就把它圈起来。每从 E′ 中移除一条边，就把它改画成虚线。

<a id="b5"></a>

![近似顶点覆盖与最优顶点覆盖](../../assets/supfig/c134-zh.svg)

<a id="b6"></a>

运行时间：若用邻接表表示 E′，则为 O(V + E)。

<a id="b7"></a>

#### 定理

<a id="b8"></a>

`APPROX-VERTEX-COVER` 是一个多项式时间 2 近似算法。

<a id="b9"></a>

证明　已经说明算法能在多项式时间内运行完毕。还需证明它产生的是一个顶点覆盖，且所产生的顶点覆盖的规模至多为最优规模的 2 倍。

<a id="b10"></a>

该过程会一直循环，直到 E′ 中的每条边都被 C 中的某个顶点覆盖，因此它产生的是一个顶点覆盖。

<a id="b11"></a>

现在设 C<sup>∗</sup> 为一个最优顶点覆盖。需要证明 |C | ≤ 2 |C<sup>∗</sup>|。令 A 为 <strong>while</strong> 循环中选取的边组成的集合。要覆盖 A 中的边，任意顶点覆盖（包括 C<sup>∗</sup>）都必须至少包含 A 中每条边的一个端点。A 中任意两条边都没有公共端点（因为一旦选定一条边，与它的端点关联的其他所有边都会从 E′ 中移除）。

<a id="b12"></a>

![Diagram from Vertex cover](../../assets/supfig/c135.svg)

<a id="b13"></a>

C<sup>∗</sup> 中的每个顶点至多与 A 中的一条边关联，因此 |C<sup>∗</sup>| ≥ |A|。

<a id="b14"></a>

`APPROX-VERTEX-COVER` 每次选取一条边时，该边的两个端点都不可能已在 C 中。这意味着每选取一条边就会向 C 中加入两个顶点，因此 |C | = 2 |A|。于是，

<a id="b15"></a>

$$
\begin{aligned}|C|&=2|A|\\&\le2|C^\ast |.\qquad\blacksquare\end{aligned}
$$

<a id="b16"></a>

我们甚至不知道最优顶点覆盖的规模，这个证明是怎样完成的呢？我们先得到了最优规模的一个下界（|C<sup>∗</sup>| ≥ |A|），然后找到了近似顶点覆盖规模的一个上界，该上界至多是前述下界的 2 倍。
