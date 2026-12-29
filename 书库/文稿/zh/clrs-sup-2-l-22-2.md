# Bellman–Ford 算法

原版第 551–553 页 · [English](../en/clrs-sup-2-l-22-2.md) · [目录](../目录.md)

[教材](clrs-22-1.md#b0)

<a id="b0"></a>

- 允许存在负权边。

<a id="b1"></a>

- 对所有 v ∈ V 计算 v.d 和 v.π。

<a id="b2"></a>

- 若不存在从 s 可达的负权环，则返回 `TRUE`，否则返回 `FALSE`。

<a id="b3"></a>

```
BELLMAN-FORD(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  for i = 1 to |G.V| − 1
    for each edge (u, v) ∈ G.E
      RELAX(u, v, w)
  for each edge (u, v) ∈ G.E
    if v.d > u.d + w(u, v)
      return FALSE
  return TRUE
```

<a id="b4"></a>

时间为 O(V<sup>2</sup> + VE)。第一个 <strong>for</strong> 循环对所有边扫描 |V | − 1 遍，每遍需要 Θ(V + E) 时间。这里使用 O 而不用 Θ，因为有时所需的扫描遍数 &lt; |V | − 1（见[练习 22.1-3](clrs-22-1.md#b31)）。

<a id="b5"></a>

#### 例

<a id="b6"></a>

![Diagram from The Bellman-Ford algorithm](../../assets/supfig/c104.svg)

<a id="b7"></a>

每遍扫描所得的值和收敛速度都取决于松弛的顺序。

<a id="b8"></a>

但假设不存在负权环，就能保证扫描 |V | − 1 遍后收敛。

<a id="b9"></a>

证明　利用路径松弛性质。

<a id="b10"></a><a id="b11"></a>

设从 s 可以到达 v，且 p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ 是从 s 到 v 的一条最短路径，其中 v<sub>0</sub> = s，v<sub>k</sub> = v。由于 p 不含环，其边数 ≤ |V | − 1，因而 $k \le  |V | - 1$。

<a id="b12"></a>

<strong>for</strong> 循环的每次迭代都对所有边进行松弛。

<a id="b13"></a>

- 第一次迭代对 (v<sub>0</sub>, v<sub>1</sub>) 进行松弛。

<a id="b14"></a>

- 第二次迭代对 (v<sub>1</sub>, v<sub>2</sub>) 进行松弛。

<a id="b15"></a>

- 第 k 次迭代对 (v<sub>k −1</sub>, v<sub>k</sub>) 进行松弛。

<a id="b16"></a>

根据路径松弛性质，有 v.d = v<sub>k</sub>.d = δ(s, v<sub>k</sub>) = δ(s, v)。∎

<a id="b17"></a>

返回值 `TRUE/FALSE` 又如何判断呢？

<a id="b18"></a>

- 假设不存在从 s 可达的负权环。

<a id="b19"></a>

算法终止时，对所有 (u, v) ∈ E 都有

<a id="b20"></a>

$$
v.d = δ(s,\allowbreak  v)
$$

<a id="b21"></a>

$$
\le\delta(s,u)+w(u,v)
$$

（三角不等式）

<a id="b22"></a>

$$
= u.d + w(u,\allowbreak  v).
$$

<a id="b23"></a>

所以 `BELLMAN-FORD` 返回 `TRUE`。

<a id="b24"></a>

- 现在假设存在一个从 s 可达的负权环 c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩，其中 v<sub>0</sub> = v<sub>k</sub>。

<a id="b25"></a>

$$
\text{于是 }\sum_{i=1}^k w(v_{i-1},v_i)<0.
$$

<a id="b26"></a>

用反证法，假设 `BELLMAN-FORD` 返回 `TRUE`。

<a id="b27"></a>

那么，对于 i = 1, 2, …, k，有 v<sub>i</sub>.d ≤ v<sub>i −1</sub>.d + w(v<sub>i −1</sub>, v<sub>i</sub>)。

<a id="b28"></a>

沿环 c 求和。

<a id="b29"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&\le\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i)\end{aligned}
$$

<a id="b30"></a>

在 $\sum^{k}_{i=1}v_{i}.\mathit{d}$ 和 $\sum^{k}_{i=1}v_{i-1}.\mathit{d}\Rightarrow$ 这两个求和式中，每个顶点都各出现一次。

<a id="b31"></a>

$$
0\le\sum^{k}_{i=1}w(v_{i-1},v_{i}).
$$

<a id="b32"></a>

这与 c 是负权环矛盾。∎
