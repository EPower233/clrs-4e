# 19.1 不相交集合的操作

原版第 683–687 页 · [English](../en/clrs-19-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-19-2.md#b0) · [手册](clrs-sup-2-l-19-2.md#b0)

参校 · 中文第 3 版 · 21.1 不相交集合的操作 · 第 338 页

<a id="b0"></a>

不相交集合数据结构维护一族互不相交的动态集合 𝒮 = {<em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub><em>k</em></sub>}。为了标识每个集合，从中选出一个成员作为代表。在一些应用中，选择哪个成员作为代表并不重要。重要的是，如果两次查询同一动态集合的代表，且在两次查询之间没有修改该集合，那么两次必须得到相同的答案。另一些应用可能要求按预先指定的规则选择代表，例如选择集合中最小的成员（对于元素可排序的集合而言）。

<a id="b1"></a>

与我们研究过的其他动态集合实现一样，集合中的每个元素都用一个对象表示。用 <em>x</em> 表示一个对象，下面来看如何支持以下操作。

<a id="b2"></a>

MAKE-SET(<em>x</em>) 创建一个新集合，其唯一的成员（因而也是代表）为 <em>x</em>，前提是 <em>x</em> 尚不属于任何其他集合。

<a id="b3"></a>

UNION(<em>x</em>, <em>y</em>) 将分别包含 <em>x</em> 和 <em>y</em> 的两个不相交的动态集合（记为 <em>S</em><sub><em>x</em></sub> 和 <em>S</em><sub><em>y</em></sub>）合并成一个新集合，即这两个集合的并集。所得集合的代表可以是 <em>S</em><sub><em>x</em></sub> ∪ <em>S</em><sub><em>y</em></sub> 中的任意成员，不过 UNION 的许多实现都特意选择 <em>S</em><sub><em>x</em></sub> 或 <em>S</em><sub><em>y</em></sub> 的代表作为新的代表。由于这一族集合必须始终互不相交，UNION 操作会销毁集合 <em>S</em><sub><em>x</em></sub> 和 <em>S</em><sub><em>y</em></sub>，将它们从集合族 𝒮 中移除。在实践中，实现时常将其中一个集合的元素并入另一个集合。

<a id="b4"></a>

FIND-SET(<em>x</em>) 返回一个指针，指向包含 <em>x</em> 的唯一集合的代表。

<a id="b5"></a>

本章始终用两个参数来分析不相交集合数据结构的运行时间。<em>n</em> 表示 MAKE-SET 操作的次数，<em>m</em> 表示 MAKE-SET、UNION 和 FIND-SET 操作的总次数。由于操作总次数 <em>m</em> 包含 <em>n</em> 次 MAKE-SET 操作，因此 <em>m</em> ≥ <em>n</em>。前 <em>n</em> 次操作总是 MAKE-SET 操作，所以前 <em>n</em> 次操作结束后，集合族由 <em>n</em> 个单元素集合组成。由于各集合始终互不相交，每次 UNION 操作都会使集合数减少 1。因此，经过 <em>n</em> − 1 次 UNION 操作后，就只剩下一个集合，所以至多能执行 <em>n</em> − 1 次 UNION 操作。

<a id="b6"></a>

### 不相交集合数据结构的一个应用

<a id="b7"></a>

不相交集合数据结构有许多应用，其中之一是确定无向图的连通分量（见[第 B.4 节](clrs-b-4.md)）。例如，[图 19.1](clrs-19-1.md#b10)(a) 展示了一个有四个连通分量的图。

<a id="b8"></a>

过程 [CONNECTED-COMPONENTS](clrs-19-1.md#b12) 使用不相交集合操作计算图的连通分量。过程 CONNECTED-COMPONENTS 对图进行预处理后，过程 SAME-COMPONENT 就能回答两个顶点是否属于同一个连通分量的查询。在伪代码中，用 <em>G</em>.<em>V</em> 表示图 <em>G</em> 的顶点集，用 <em>G</em>.<em>E</em> 表示其边集。

<a id="b9"></a>

过程 CONNECTED-COMPONENTS 最初将每个顶点 <em>v</em> 单独放入一个集合。然后，对于每条边 (<em>u</em>, <em>v</em>)，合并分别包含 <em>u</em> 和 <em>v</em> 的集合。由[练习 19.1-2](clrs-19-1.md#b18) 可知，处理完所有边后，两个顶点属于同一个连通分量，当且仅当与这两个顶点对应的对象属于同一个集合。因此，利用 CONNECTED-COMPONENTS 计算出的集合，过程 SAME-COMPONENT 就可以判断两个顶点是否在同一个连通分量中。[图 19.1](clrs-19-1.md#b10)(b) 展示了 CONNECTED-COMPONENTS 计算不相交集合的过程。

<a id="b10"></a>

![19.1 (a) · 四个连通分量](../../assets/art4/components-zh.svg)

(b)

| 已处理的边 | 不相交集合族 |
| --- | --- |
| 初始集合 | {a} {b} {c} {d} {e} {f} {g} {h} {i} {j} |
| (b, d) | {a} {b, d} {c} {e} {f} {g} {h} {i} {j} |
| (e, f) | {a} {b, d} {c} {e, f} {g} {h} {i} {j} |
| (a, c) | {a, c} {b, d} {e, f} {g} {h} {i} {j} |
| (h, i) | {a, c} {b, d} {e, f} {g} {h, i} {j} |
| (a, b) | {a, b, c, d} {e, f} {g} {h, i} {j} |
| (f, g) | {a, b, c, d} {e, f, g} {h, i} {j} |
| (b, c) | {a, b, c, d} {e, f, g} {h, i} {j} |

<a id="b11"></a>

[图 19.1](clrs-19-1.md#b10)　(a) 一个有四个连通分量的图，这些连通分量是 {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>}, {<em>e</em>, <em>f</em>, <em>g</em>}, {<em>h</em>, <em>i</em>} 和 {<em>j</em> }。(b) 每处理完一条边后得到的不相交集合族。

<a id="b12"></a>

```
CONNECTED-COMPONENTS(G)
1  for each vertex v ∈ G.V
2      MAKE-SET(v)
3  for each edge (u, v) ∈ G.E
4      if FIND-SET(u) ≠ FIND-SET(v)
5          UNION(u, v)
```

<a id="b13"></a>

```
SAME-COMPONENT(u, v)
1  if FIND-SET(u) == FIND-SET(v)
2      return TRUE
3  else return FALSE
```

<a id="b14"></a>

实际实现这个求连通分量的算法时，图的表示与不相交集合数据结构需要相互引用。也就是说，表示顶点的对象应包含一个指向相应的不相交集合对象的指针，反之亦然。由于这些编程细节取决于实现所用的语言，这里不再赘述。

<a id="b15"></a>

当图的边是静态的，即不随时间变化时，深度优先搜索可以更快地算出连通分量（见第 572 页的[练习 20.3-12](clrs-20-3.md#b72)）。但有时边是动态添加的，每增加一条边，都要更新连通分量。这时，这里给出的实现可能比每增加一条边就重新进行一次深度优先搜索更高效。

<a id="b16"></a>

### 练习

<a id="b17"></a>

<strong>19.1-1</strong> 在无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上运行过程 CONNECTED-COMPONENTS，其中 <em>V</em> = {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>, <em>e</em>, <em>f</em>, <em>g</em>, <em>h</em>, <em>i</em>, <em>j</em>, <em>k</em>}，按顺序 (<em>d</em>, <em>i</em>), (<em>f</em>, <em>k</em>), (<em>g</em>, <em>i</em>), (<em>b</em>, <em>g</em>), (<em>a</em>, <em>h</em>), (<em>i</em>, <em>j</em>), (<em>d</em>, <em>k</em>), (<em>b</em>, <em>j</em>), (<em>d</em>, <em>f</em>), (<em>g</em>, <em>j</em>), (<em>a</em>, <em>e</em>) 处理 <em>E</em> 中的边。列出第 3～5 行每次迭代后各连通分量中的顶点。

<a id="b18"></a>

<strong>19.1-2</strong> 证明 CONNECTED-COMPONENTS 处理完所有边后，两个顶点属于同一个连通分量当且仅当它们属于同一个集合。

[答案](clrs-sup-3-s-19-1-2.md#b0) · [手册](clrs-sup-2-s-19-1-2.md#b0)

<a id="b19"></a>

<strong>19.1-3</strong> 在有 <em>k</em> 个连通分量的无向图 <em>G</em> = (<em>V</em>, <em>E</em>) 上执行 CONNECTED-COMPONENTS 时，会调用多少次 FIND-SET？会调用多少次 UNION？用 |<em>V</em>|、|<em>E</em>| 和 <em>k</em> 表示答案。

[答案](clrs-sup-3-s-19-1-3.md#b0) · [手册](clrs-sup-2-s-19-1-3.md#b0)
