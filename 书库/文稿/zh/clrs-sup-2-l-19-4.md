# 不相交集合森林

原版第 468–470 页 · [English](../en/clrs-sup-2-l-19-4.md) · [目录](../目录.md)

[教材](clrs-19-3.md#b0)

<a id="b0"></a>

由若干棵树组成的森林。

<a id="b1"></a>

- 每个集合用 1 棵树表示，根为代表元。

<a id="b2"></a>

- 每个结点只指向其父结点。

<a id="b3"></a>

![Diagram from Disjoint-set forest](../../assets/supfig/c085.svg)

<a id="b4"></a>

- `MAKE-SET` 创建一棵只有一个结点的树。

<a id="b5"></a>

- `UNION` 让一个根成为另一个根的孩子。

<a id="b6"></a>

- `FIND-SET` 沿指针找到根。

<a id="b7"></a>

效果不太理想，所有结点可能连成一条线性链。

<a id="b8"></a>

### 效果出色的启发式策略

<a id="b9"></a>

- 按秩合并　让较小的树（结点较少）的根成为较大的树的根的孩子。

<a id="b10"></a>

- 实际上并不使用树的规模。

<a id="b11"></a>

- 使用秩，它是结点高度的一个上界。

<a id="b12"></a>

- 让秩较小的根成为秩较大的根的孩子。

<a id="b13"></a>

- 路径压缩　查找路径 = 执行 `FIND-SET` 时沿途向上到达根所访问的结点。让查找路径上的所有结点都成为根的直接孩子。

<a id="b14"></a>

![Diagram from Disjoint-set forest](../../assets/supfig/c086.svg)

<a id="b15"></a>

每个结点有两个属性，即 p（父结点）和 rank（秩）。

<a id="b16"></a>

```
MAKE-SET(x)
  x.p = x
  x.rank = 0
```

<a id="b17"></a>

```
UNION(x, y)
  LINK(FIND-SET(x), FIND-SET(y))
```

<a id="b18"></a>

```
LINK(x, y)
  if x.rank > y.rank
    y.p = x
  else x.p = y
    // 若秩相等，选 y 作为父结点，并将其秩加 1。
    if x.rank == y.rank
      y.rank = y.rank + 1
```

<a id="b19"></a>

```
FIND-SET(x)
  if x ≠ x.p  // 不是根吗？
    x.p = FIND-SET(x.p)  // 让根成为双亲
  return x.p  // 返回根
```

<a id="b20"></a>

`FIND-SET` 先向上走一遍找到根，再在递归返回时向下走一遍，更新查找路径上的每个结点，使其直接指向根。

<a id="b21"></a>

### 运行时间

<a id="b22"></a>

同时采用按秩合并和路径压缩时，所需时间为 O(m α(n))。

<a id="b23"></a>

α(n) 是一个增长极其缓慢的函数。

<a id="b24"></a>

| n | α(n) |
| --- | --- |
| 0–2 | 0 |
| 3 | 1 |
| 4–7 | 2 |
| 8–2047 | 3 |
| 2048–A<sub>4</sub>(1) | 4 |

<a id="b25"></a>

A<sub>4</sub>(1) 是多少？有胆量的话，可以看看[第 19.4 节](clrs-19-4.md)。它 ≫ 10<sup>80</sup> ≈ 可观测宇宙中的原子数。

<a id="b26"></a>

这个界是紧确的，存在一个需要 Ω(m α(n)) 时间的操作序列。
