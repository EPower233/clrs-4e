# 练习 23.1-8 解答

原版第 339 页 · [English](../en/clrs-sup-3-s-23-1-8.md) · [目录](../目录.md)

[原题](clrs-23-1.md#b56)

<a id="b0"></a>

思路是每次更新矩阵 L 时都同时更新矩阵 Π。

<a id="b1"></a>

```
SLOW-APSP(W, L^{(0)}, n)
  let L = (l_{ij}), M = (m_{ij}), and Π = (π_{ij}) be new n × n matrices
  L = L^{(0)}
  for r = 1 to n − 1
    M = ∞  // 初始化 M
    EXTEND-SHORTEST-PATHS(L, W, M, Π, n)
    L = M
  return L
```

<a id="b2"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r −1)}, W, L^{(r)}, Π, n)
  // 假设 L^{(r)} 的各元素都已初始化为 ∞。
  for i = 1 to n
    for j = 1 to n
      π_{ij} = NIL
      for k = 1 to n
        if l^{(r −1)}_{ik}  + w_{kj} < l^{(r)}_{ij}
          l^{(r)}_{ij} = l^{(r −1)}_{ik}  + w_{kj}
          π_{ij} = k
```
