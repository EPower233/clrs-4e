# Solution to Exercise 23.1-8

Source page 339 · [中文](../zh/clrs-sup-3-s-23-1-8.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b56)

<a id="b0"></a>

The idea is to update the Π matrix whenever the L matrix is updated.

<a id="b1"></a>

```
SLOW-APSP(W, L^{(0)}, n)
  let L = (l_{ij}), M = (m_{ij}), and Π = (π_{ij}) be new n × n matrices
  L = L^{(0)}
  for r = 1 to n − 1
    M = ∞  // initialize M
    EXTEND-SHORTEST-PATHS(L, W, M, Π, n)
    L = M
  return L
```

<a id="b2"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r −1)}, W, L^{(r)}, Π, n)
  // Assume that the elements of L^{(r)} are initialized to ∞.
  for i = 1 to n
    for j = 1 to n
      π_{ij} = NIL
      for k = 1 to n
        if l^{(r −1)}_{ik}  + w_{kj} < l^{(r)}_{ij}
          l^{(r)}_{ij} = l^{(r −1)}_{ik}  + w_{kj}
          π_{ij} = k
```
