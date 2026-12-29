# 最短路径与矩阵乘法

原版第 578–581 页 · [English](../en/clrs-sup-2-l-23-2.md) · [目录](../目录.md)

[教材](clrs-23-1.md#b0)

<a id="b0"></a>

假设 G 以权重邻接矩阵 W = (w<sub>ij</sub>) 给出，顶点编号从 1 到 n。

<a id="b1"></a>

$$
w_{ij}=\begin{cases}0&\text{若 }i=j,\\\text{边 }(i,j)\text{ 的权重}&\text{若 }i\ne j,(i,j)\in E,\\\infty&\text{若 }i\ne j,(i,j)\notin E.\end{cases}
$$

<a id="b2"></a>

这里不考虑前驱问题，详见教材。

<a id="b3"></a>

先使用动态规划。

<a id="b4"></a>

#### 最优子结构

<a id="b5"></a>

回顾：最短路径的子路径也是最短路径。

<a id="b6"></a>

#### 递归解法

<a id="b7"></a>

令 l<sup>(r)</sup><sub>ij</sub> = 在边数 ≤ r 的所有路径 i ⇝ j 中，最短路径的权重。

<a id="b8"></a>

- r = 0 ⇒ 存在边数 ≤ r 的最短路径 i ⇝ j，当且仅当 i = j

<a id="b9"></a>

$$
\Rightarrow l_{ij}^{(0)}=\begin{cases}0&\text{若 }i=j,\\\infty&\text{若 }i\ne j.\end{cases}
$$

<a id="b10"></a>

- r ≥ 1

<a id="b11"></a>

$$
\Rightarrow l_{ij}^{(r)}=\min\left\{l_{ij}^{(r-1)},\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}\right\}
$$

<a id="b12"></a>

（k 取遍 j 的所有可能前驱）

<a id="b13"></a>

$$
\begin{aligned}&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:\;\mathord{1\le k\le n}\right\}\\&\quad \text{（因为对所有 }j\text{ 都有 }w_{jj}=0\text{）。}\end{aligned}
$$

<a id="b14"></a>

- 注意，当 r = 1 时，必有 l<sup>(1)</sup><sub>ij</sub> = w<sub>ij</sub>。

<a id="b15"></a>

直观地看，当路径被限制为至多包含 1 条边时，最短路径 i ⇝ j 的权重必定为 w<sub>ij</sub>。

<a id="b16"></a>

数学推导也能得到这一结果：

<a id="b17"></a>

$$
l_{ij}^{(1)}=\min\left\{l_{ik}^{(0)}+w_{kj}:1\le k\le n\right\}
$$

<a id="b18"></a>

$$
=l_{ii}^{(0)}+w_{ij}
$$

（l<sup>(0)</sup><sub>ii</sub> 是所有 l<sup>(0)</sup><sub>ik</sub> 中唯一不为 ∞ 的项）

<a id="b19"></a>

$$
= w_{ij}.
$$

<a id="b20"></a>

所有简单最短路径的边数均 ≤ n − 1

<a id="b21"></a>

$$
⇒ δ(i,\allowbreak  j) = l^{(n-1)}_{ij}   = l^{(n)}_{ij} = l^{(n+1)}_{ij}   = \cdots
$$

<a id="b22"></a>

#### 自底向上计算一个解

<a id="b23"></a>

计算 L<sup>(1)</sup>, L<sup>(2)</sup>, …, L<sup>(n−1)</sup>。

<a id="b24"></a>

因为 l<sup>(1)</sup><sub>ij</sub> = w<sub>ij</sub>，所以从 L<sup>(1)</sup> = W 开始。

<a id="b25"></a>

由 L<sup>(r −1)</sup> 求 L<sup>(r)</sup>：

<a id="b26"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r −1)}, W, L^{(r)}, n)
  // 假设 L^{(r)} 的各元素都已初始化为 ∞。
  for i = 1 to n
    for j = 1 to n
      for k = 1 to n
        l_{ij}^{(r)}=\min\left\{l_{ij}^{(r)},l_{ik}^{(r-1)}+w_{kj}\right\}
```

<a id="b27"></a>

计算每个 L<sup>(r)</sup>：

<a id="b28"></a>

```
SLOW-APSP(W, L^{(0)}, n)
  let L = (l_{ij}) and M = (m_{ij}) be new n × n matrices
  L = L^{(0)}
  for r = 1 to n − 1
    M = ∞  // 初始化 M
    EXTEND-SHORTEST-PATHS(L, W, M, n)
    L = M
  return L
```

<a id="b29"></a>

#### 时间

<a id="b30"></a>

- `EXTEND-SHORTEST-PATHS`: Θ(n<sup>3</sup>).

<a id="b31"></a>

- `SLOW-ALL-APSP`: Θ(n<sup>4</sup>).

<a id="b32"></a>

#### 观察

<a id="b33"></a>

`EXTEND-SHORTEST-PATHS` 与矩阵乘法类似。对下式做如下替换。

$$
\begin{aligned}l_{ij}^{(r)}&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:\;\mathord{1\le k\le n}\right\}\end{aligned}
$$

<a id="b34"></a>

|   |   |   |
| --- | --- | --- |
| l<sup>(r −1)</sup> | → | a |
| w | → | b |
| l<sup>(r)</sup> | → | c |
| min | → | + |
| + | → | ⋅ |

<a id="b35"></a>

得到 $c_{ij}=\sum^{n}_{k=1}a_{ik}\cdot b_{kj}$，这正是矩阵乘法中计算 c<sub>ij</sub> 的公式。

<a id="b36"></a>

对 `EXTEND-SHORTEST-PATHS` 做这些修改，并将 ∞（min 运算的单位元）替换为 0（+ 运算的单位元），就得到了矩阵乘法过程：

<a id="b37"></a>

```
for i = 1 to n
  for j = 1 to n
    for k = 1 to n
      c_{ij} = c_{ij} + a_{ik} ⋅ b_{kj}
```

<a id="b38"></a>

因此，可以把 `EXTEND-SHORTEST-PATHS` 看作一种矩阵乘法！

<a id="b39"></a>

为什么要注意到这一点？

<a id="b40"></a>

因为我们的目标是尽快计算出 L<sup>(n−1)</sup>，无须计算所有中间结果 L<sup>(1)</sup>, L<sup>(2)</sup>, L<sup>(3)</sup>, …, L<sup>(n−2)</sup>。

<a id="b41"></a>

假设给定矩阵 A，要求计算 A<sup>n−1</sup>（相当于调用 `EXTEND-SHORTEST-PATHS` 共 n − 1 次）。

<a id="b42"></a>

可以依次计算 A, A<sup>2</sup>, A<sup>4</sup>, A<sup>8</sup>, …

<a id="b43"></a>

如果已知对所有 r ≥ n − 1 都有 A<sup>r</sup> = A<sup>n−1</sup>，那么只需算到 A<sup>r</sup> 即可，其中 r 是满足 ≥ n − 1 的最小的 2 的幂（r = 2<sup>⌈lg(n−1)⌉</sup>）。

<a id="b44"></a>

```
FASTER-ALL-PAIRS-SHORTEST-PATHS(W, n)
  let L and M be new n × n matrices
  L = W
  r = 1
  while r < n − 1
    M = ∞  // 初始化 M
    EXTEND-SHORTEST-PATHS(L, L, M, n)  // 计算 M = L²
    r = 2r
    L = M  // 为下一次迭代做好准备
  return L
```

<a id="b45"></a>

超过目标次数也无妨，因为从 L<sup>(n−1)</sup> 开始，乘积就不再改变。

<a id="b46"></a>

#### 时间

<a id="b47"></a>

$$
\Theta (n^{3} \lg  n) .
$$
