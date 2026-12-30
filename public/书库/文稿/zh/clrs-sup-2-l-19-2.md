# 操作

原版第 465–466 页 · [English](../en/clrs-sup-2-l-19-2.md) · [目录](../目录.md)

[教材](clrs-19-1.md#b0)

<a id="b0"></a>

- `MAKE-SET` (x)：创建一个新集合 S<sub>i</sub> = {x}，再将 S<sub>i</sub> 加入 𝓢。

<a id="b1"></a>

- `UNION` (x, y)：若 x ∈ S<sub>x</sub>, y ∈ S<sub>y</sub>，则 𝓢 = 𝓢 − S<sub>x</sub> − S<sub>y</sub> ∪ {S<sub>x</sub> ∪ S<sub>y</sub>}。

<a id="b2"></a>

- 新集合的代表可以是 S<sub>x</sub> ∪ S<sub>y</sub> 中的任意成员，通常选用 S<sub>x</sub> 和 S<sub>y</sub> 中某个集合原来的代表。

<a id="b3"></a>

- 销毁 S<sub>x</sub> 和 S<sub>y</sub>（因为各集合必须互不相交）。

<a id="b4"></a>

- `FIND-SET` (x)：返回包含 x 的集合的代表。

<a id="b5"></a>

用以下参数进行分析：

<a id="b6"></a>

- n = 元素个数 = `MAKE-SET` 操作的次数，

<a id="b7"></a>

- m = 操作总次数。

<a id="b8"></a>

#### 分析

<a id="b9"></a>

- 由于 `MAKE-SET` 计入操作总次数，因此 m ≥ n。

<a id="b10"></a>

- 至多能执行 n − 1 次 `UNION` 操作，因为执行 n − 1 次 `UNIONs` 后就只剩 1 个集合。

<a id="b11"></a>

- 假设前 n 次操作都是 `MAKE-SET`（这有助于分析，通常并非必需）。

<a id="b12"></a>

#### 应用

<a id="b13"></a>

动态连通分量。

<a id="b14"></a>

对于图 G = (V, E)，顶点 u, v 属于同一个连通分量，当且仅当二者之间有一条路径。

<a id="b15"></a>

- 连通分量将顶点划分为等价类。

<a id="b16"></a>

```
CONNECTED-COMPONENTS(G)
  for each vertex v ∈ G.V
    MAKE-SET(v)
  for each edge (u, v) ∈ G.E
    if FIND-SET(u) ≠ FIND-SET(v)
      UNION(u, v)
```

<a id="b17"></a>

```
SAME-COMPONENT(u, v)
  if FIND-SET(u) == FIND-SET(v)
    return TRUE
  else return FALSE
```

<a id="b18"></a>

#### 注意

<a id="b19"></a>

在实际实现求连通分量的算法时，

<a id="b20"></a>

- 每个顶点都需要一个指向它在不相交集合数据结构中对应对象的句柄，

<a id="b21"></a>

- 不相交集合数据结构中的每个对象也都需要一个指向其对应顶点的句柄。
