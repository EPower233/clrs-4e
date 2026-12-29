# Floyd-Warshall 算法

原版第 581–583 页 · [English](../en/clrs-sup-2-l-23-3.md) · [目录](../目录.md)

[教材](clrs-23-2.md#b0)

<a id="b0"></a>

另一种动态规划方法。

<a id="b1"></a><a id="b2"></a>

对于路径 p = ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>l</sub>⟩，所谓中间顶点，就是 p 上除 v<sub>1</sub> 或 v<sub>l</sub> 之外的任意顶点。

<a id="b3"></a>

令 d<sup>(k)</sup><sub>ij</sub> = 在所有中间顶点都属于 {1, 2, …, k} 的路径 i ⇝ j 中，最短路径的权重。

<a id="b4"></a>

考虑一条所有中间顶点都属于 {1, 2, …, k} 的最短路径 i<sup>p</sup>⇝ j：

<a id="b5"></a>

- 如果 k 不是中间顶点，那么 p 的所有中间顶点都属于

<a id="b6"></a>

$$
\{ 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  k - 1\} .
$$

<a id="b7"></a>

- 如果 k 是中间顶点，

<a id="b8"></a>

![路径上的中间顶点](../../assets/supfig/c109-zh.svg)

<a id="b9"></a>

### 递归表述

<a id="b10"></a>

$$
d_{ij}^{(k)}=\begin{cases}w_{ij}&\text{若 }k=0,\\\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}&\text{若 }k\ge1.\end{cases}
$$

<a id="b11"></a>

有 d<sup>(0)</sup><sub>ij</sub> = w<sub>ij</sub>，因为此时不能有中间顶点 ⇒ ≤ 1 条边。

<a id="b12"></a>

我们要求的是 $D^{(n)}=\left(d_{ij}^{(n)}\right)$，因为所有顶点的编号都 ≤ n。

<a id="b13"></a>

### 自底向上计算

<a id="b14"></a>

按 k 递增的顺序计算。

<a id="b15"></a>

```
FLOYD-WARSHALL(W, n)
  D^{(0)} = W
  for k = 1 to n
    let D^{(k)}=\left(d_{ij}^{(k)}\right) be a new n × n matrix
    for i = 1 to n
      for j = 1 to n
        d_{ij}^{(k)}=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}
  return D^{(n)}
```

<a id="b16"></a>

可以省去上标。（见教材[练习 23.2-4](clrs-23-2.md#b43)。）

<a id="b17"></a>

#### 时间

<a id="b18"></a>

$$
\Theta (n^{3}) .
$$

<a id="b19"></a>

### 计算前驱

<a id="b20"></a><a id="b21"></a>

在计算各个 D 矩阵的同时，可以计算前驱矩阵 Π。令 $\Pi^{(k)}=(\pi_{ij}^{(k)})$，其中 $k=0,1,\ldots,n$。

<a id="b22"></a>

递归地定义 π<sup>(k)</sup><sub>ij</sub>。当 k = 0 时，从 i 到 j 的最短路径没有中间顶点。

<a id="b23"></a>

$$
\pi_{ij}^{(0)}=\begin{cases}\mathrm{NIL}&\text{若 }i=j\text{ 或 }w_{ij}=\infty,\\i&\text{若 }i\ne j\text{ 且 }w_{ij}<\infty.\end{cases}
$$

<a id="b24"></a>

对于 k ≥ 1，

<a id="b25"></a><a id="b26"></a>

- 如果从 i 到 j 的最短路径以 k 为中间顶点，那么这条路径的形式为 i ⇝ k ⇝ j，其中 k ≠ j。选取 j 的前驱时，就用 j 在下面这条最短路径上的前驱。这条路径从 k 到 j，所有中间顶点的编号都 &lt; k，即 π<sup>(k)</sup><sub>ij</sub> = π<sup>(k −1)</sup><sub>kj</sub>。

<a id="b27"></a><a id="b28"></a>

- 否则，从 i 到 j 的最短路径不以 k 为中间顶点。此时沿用从 i 到 j 的最短路径上的前驱，该路径的所有中间顶点的编号都 &lt; k，即 π<sup>(k)</sup><sub>ij</sub> = π<sup>(k −1)</sup><sub>ij</sub>。

<a id="b29"></a>

### 传递闭包

<a id="b30"></a>

给定有向图 G = (V, E)。

<a id="b31"></a>

计算 G<sup>∗</sup> = (V, E<sup>∗</sup>)。

<a id="b32"></a>

- E<sup>∗</sup> = {(i, j): 存在路径 i ⇝ j，所在的图为 G}。

<a id="b33"></a>

可以给每条边赋予权重 1，然后运行 `FLOYD-WARSHALL`。

<a id="b34"></a>

- 若 d<sub>ij</sub> &lt; n，则存在路径 i ⇝ j。

<a id="b35"></a>

- 否则，d<sub>ij</sub> = ∞，不存在这样的路径。

<a id="b36"></a>

#### 更简单的方法

<a id="b37"></a>

在 `FLOYD-WARSHALL` 中换用其他值和运算符。

<a id="b38"></a>

- 使用无权邻接矩阵

<a id="b39"></a>

- min → ∨（逻辑或）

<a id="b40"></a>

- + → ∧（逻辑与）

<a id="b41"></a>

$$
\begin{aligned}&\bullet\quad t_{ij}^{(k)}=\begin{cases}1&\text{若存在路径 }i\leadsto j\text{，其所有中间顶点都属于 }\{1,2,\ldots,k\},\\0&\text{其他情况}.\end{cases}\\&\bullet\quad t_{ij}^{(0)}=\begin{cases}0&\text{若 }i\ne j\text{ 且 }(i,j)\notin E,\\1&\text{若 }i=j\text{ 或 }(i,j)\in E.\end{cases}\end{aligned}
$$

<a id="b42"></a>

- $t_{ij}^{(k)}=t_{ij}^{(k-1)}\lor\left(t_{ik}^{(k-1)}\land t_{kj}^{(k-1)}\right)$.

<a id="b43"></a>

```
TRANSITIVE-CLOSURE(G, n)
  let T^{(0)}=\left(t_{ij}^{(0)}\right) be a new n × n matrix
  for i = 1 to n
    for j = 1 to n
      if i == j or (i, j) ∈ G.E
        t^{(0)}_{ij} = 1
      else t^{(0)}_{ij} = 0
  for k = 1 to n
    let T^{(k)}=\left(t_{ij}^{(k)}\right) be a new n × n matrix
    for i = 1 to n
      for j = 1 to n
        t_{ij}^{(k)}=t_{ij}^{(k-1)}\lor\left(t_{ik}^{(k-1)}\land t_{kj}^{(k-1)}\right)
  return T^{(n)}
```

<a id="b44"></a>

#### 时间

<a id="b45"></a>

时间为 Θ(n<sup>3</sup>)，但所做的运算比 `FLOYD-WARSHALL` 更简单。
