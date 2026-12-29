# 练习 23.2-2 解答

原版第 343–344 页 · [English](../en/clrs-sup-3-s-23-2-2.md) · [目录](../目录.md)

[原题](clrs-23-2.md#b41)

<a id="b0"></a>

算法不再以矩阵 W 为起点，而是从矩阵 T<sup>(1)</sup> = $\left(t_{ij}^{(1)}\right)$ 开始，该矩阵表示从顶点 i 到顶点 j 是否存在一条至多包含 1 条边的路径。

<a id="b1"></a>

$$
t_{ij}^{(1)}=\begin{cases}0&\text{若 }i\ne j\text{ 且 }(i,j)\notin E,\\1&\text{若 }i=j\text{ 或 }(i,j)\in E,\end{cases}
$$

<a id="b2"></a>

T<sup>(1)</sup> 的各项取值与[第 23.2 节](clrs-23-2.md)中 T<sup>(0)</sup> 的相同。下面是创建 T<sup>(1)</sup> 的过程。

<a id="b3"></a>

```
INITIALIZE-TRANSITIVE-CLOSURE(G, n)
  let T^{(1)}=\left(t_{ij}^{(1)}\right) be a new n × n matrix
  for i = 1 to n
    for j = 1 to n
      if i == j or (i, j) ∈ G.E
        t^{(1)}_{ij} = 1
      else t^{(1)}_{ij} = 0
  return T^{(1)}
```

<a id="b4"></a>

下面给出与 `EXTEND-SHORTEST-PATHS` 类似的过程，用于求传递闭包。它的第二个参数由 W 改为 T(1)。

<a id="b5"></a>

```
EXTEND-TRANSITIVE-CLOSURE(T^{(r −1)}, T^{(1)}, T^{(r)}, n)
  // 假设 T^{(r)} 中的各个元素都已初始化为 0。
  for i = 1 to n
    for j = 1 to n
      for k = 1 to n
        t^{(r)}_{ij} = t^{(r)}_{ij} ∨ (t^{(r −1)}_{ik}  ∧ t^{(1)}_{kj})
```

<a id="b6"></a>

下面是与 `SLOW-APSP` 对应的过程。

<a id="b7"></a>

```
SLOW-TRANSITIVE-CLOSURE(G, n)
  T^{(1)} = INITIALIZE-TRANSITIVE-CLOSURE(G, n)
  let T = (t_{ij}) and M = (m_{ij}) be new n × n matrices
  T = T^{(1)}
  for r = 2 to n − 1
    M = 0
    EXTEND-TRANSITIVE-CLOSURE(T, T^{(1)}, M, n)
    T = M
  return T
```

<a id="b8"></a>

下面是与 `FASTER-APSP` 对应的过程。

<a id="b9"></a>

```
FASTER-TRANSITIVE-CLOSURE(G, n)
  T^{(1)} = INITIALIZE-TRANSITIVE-CLOSURE(G, n)
  let T = (t_{ij}) and M = (m_{ij}) be new n × n matrices
  T = T^{(1)}
  r = 1
  while r < n − 1
    M = 0
    EXTEND-TRANSITIVE-CLOSURE(T, T, M, n)
    r = 2r
    T = M
  return T
```
