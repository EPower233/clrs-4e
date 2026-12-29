# 练习 26.2-3 解答

原版第 667 页 · [English](../en/clrs-sup-2-s-26-2-3.md) · [目录](../目录.md)

[原题](clrs-26-2.md#b27)

<a id="b0"></a>

```
P-FAST-MATRIX-MULTIPLY(A, B, C, n)
  parallel for i = 1 to n
    parallel for j = 1 to n
      c_{ij} = c_{ij} + MATRIX-MULT-SUBLOOP(A, B, i, j, 1, n)
```

<a id="b1"></a>

```
MATRIX-MULT-SUBLOOP(A, B, i, j, k, k′)
  if k == k′
    return a_{ik}b_{kj}
  else mid = ⌊(k + k′)/2⌋
    lower-half = spawn MATRIX-MULT-SUBLOOP(A, B, i, j, k, mid)
    upper-half = MATRIX-MULT-SUBLOOP(A, B, i, j, mid + 1, k′)
    sync
    return lower-half + upper-half
```

<a id="b2"></a>

我们通过计算 `P-FAST-MATRIX-MULTIPLY` 的串行化版本的运行时间，即将并行 for 循环替换为普通的 <strong>for</strong> 循环，来求出其工作量 T<sub>1</sub>(n)。因此，有 T<sub>1</sub>(n) = n<sup>2</sup> T′<sub>1</sub>(n)，其中 T′<sub>1</sub>(n) 表示 `MATRIX-MULT-SUBLOOP` 计算给定的输出项 c<sub>ij</sub> 所需的工作量。`MATRIX-MULT-SUBLOOP` 的工作量由以下递归式给出：

<a id="b3"></a>

$$
T'_{1}(n) = 2T'_{1}\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b4"></a>

应用主定理的情况 1，得到 T′<sub>1</sub>(n) = Θ(n)。因此，

<a id="b5"></a>

$$
T_{1}(n) = \Theta (n^{3}) .
$$

<a id="b6"></a>

为计算跨度，使用

<a id="b7"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max { iter<sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b8"></a>

注意，外层并行 for 循环每次迭代的工作量都相同，都是执行内层并行 for 循环。同样，内层并行 for 循环每次迭代调用过程 `MATRIX-MULT-SUBLOOP` 时，除下标 i 和 j 外，所传的参数都相同。由于 `MATRIX-MULT-SUBLOOP` 递归地将最后两个参数（1 和 n）之间的区间减半，在基本情况下只做常数时间的工作，并派生一个递归调用与另一个递归调用并行执行，因此其跨度为 Θ(lg n)。内层并行 for 循环共有 n 次迭代，每次迭代的跨度为 Θ(lg n)，因此内层并行 for 循环的跨度为 Θ(lg n)。类似地，外层并行 for 循环以及整个过程 `P-FAST-MATRIX-MULTIPLY` 的跨度为 Θ(lg n)，并行度为 Θ(n<sup>3</sup>/ lg n)。
