# Solution to Exercise 23.2-2

Source pages 592–593 · [中文](../zh/clrs-sup-2-s-23-2-2.md) · [目录](../目录.md)

[Question](clrs-23-2.md#b41)

<a id="b0"></a>

Instead of starting with the matrix W, the algorithm starts with a matrix T<sup>(1)</sup> = $\left(t_{ij}^{(1)}\right)$, indicating whether there is a path with at most 1 edge from vertex i to vertex j:

<a id="b1"></a>

$$
t_{ij}^{(1)}=\begin{cases}0&\text{if }i\ne j\text{ and }(i,j)\notin E,\\1&\text{if }i=j\text{ or }(i,j)\in E,\end{cases}
$$

<a id="b2"></a>

T<sup>(1)</sup> has the same values as T<sup>(0)</sup> in [Section 23.2](clrs-23-2.md). Here is a procedure to create T<sup>(1)</sup>:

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

Here is the analog of the `EXTEND-SHORTEST-PATHS` procedure, but for transitive closure. Instead of taking W as its second parameter, it takes T(1):

<a id="b5"></a>

```
EXTEND-TRANSITIVE-CLOSURE(T^{(r −1)}, T^{(1)}, T^{(r)}, n)
  // Assume that the elements of T^{(r)} are initialized to 0.
  for i = 1 to n
    for j = 1 to n
      for k = 1 to n
        t^{(r)}_{ij} = t^{(r)}_{ij} ∨ (t^{(r −1)}_{ik}  ∧ t^{(1)}_{kj})
```

<a id="b6"></a>

Now the analog of `SLOW-APSP`:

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

And the analog of `FASTER-APSP`:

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
