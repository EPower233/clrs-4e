# 练习 26.1-7 解答

原版第 382 页 · [English](../en/clrs-sup-3-s-26-1-7.md) · [目录](../目录.md)

[原题](clrs-26-1.md#b133)

<a id="b0"></a>

```
FAST-MAT-VEC(A, x, n)
  let y be a new vector of length n
  parallel for i = 1 to n
    y_{i} = 0
  parallel for i = 1 to n
    y_{i} = MAT-SUB-LOOP(A, x, i, 1, n)
  return y
```

<a id="b1"></a>

```
MAT-SUB-LOOP(A, x, i, j, j′)
  if j == j′
    return a_{ij}x_{j}
  else mid = ⌊(j + j′)/2⌋
    lower-half = spawn MAT-SUB-LOOP(A, x, i, j, mid)
    upper-half = MAT-SUB-LOOP(A, x, i, mid + 1, j′)
    sync
    return lower-half + upper-half
```

<a id="b2"></a>

我们通过计算 `FAST-MAT-VEC` 的串行化版本的运行时间，即将并行 for 循环替换为普通的 <strong>for</strong> 循环，来求出其工作量 T<sub>1</sub>(n)。因此，有 T<sub>1</sub>(n) = n T′<sub>1</sub>(n)，其中 T′<sub>1</sub>(n) 表示 `MAT-SUB-LOOP` 计算给定的输出项 y<sub>i</sub> 所需的工作量。`MAT-SUB-LOOP` 的工作量由以下递归式给出：

<a id="b3"></a>

$$
T'_{1}(n) = 2T'_{1}\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b4"></a>

应用主定理的情况 1，得到 T′<sub>1</sub>(n) = Θ(n)。因此，

<a id="b5"></a>

$$
T_{1}(n) = \Theta (n^{2}) .
$$

<a id="b6"></a>

为计算跨度，使用

<a id="b7"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max { iter<sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b8"></a>

注意，第二个并行 for 循环的每次迭代调用过程 `MAT-SUB-LOOP` 时，除下标 i 外，所传的参数都相同。由于 `MAT-SUB-LOOP` 递归地将最后两个参数（1 和 n）之间的区间减半，在基本情况下只做常数时间的工作，并派生一个递归调用与另一个递归调用并行执行，因此其跨度为 Θ(lg n)。所以，过程 `FAST-MAT-VEC` 的跨度为 Θ(lg n)，并行度为 Θ(n<sup>2</sup>/ lg n)。
