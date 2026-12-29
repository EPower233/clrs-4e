# 思考题 26-2 解答

原版第 670–671 页 · [English](../en/clrs-sup-2-s-26-2.md) · [目录](../目录.md)

[原题](clrs-26-problems.md#b9)

<a id="b0"></a>

```
a. P-MATRIX-MULTIPLY-RECURSIVE′(A, B, C, n)
  if n == 1
    c₁₁ = c₁₁ + a₁₁b₁₁
    return
  partition A, B, and C into n/2 × n/2 submatrices
    A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂; and
    C₁₁, C₁₂, C₂₁, C₂₂; respectively
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₁₁, B₁₁, C₁₁, n/2)
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₁₁, B₁₂, C₁₂, n/2)
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₂₁, B₁₁, C₂₁, n/2)
  P-MATRIX-MULTIPLY-RECURSIVE′(A₂₁, B₁₂, C₂₂, n/2)
  sync
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₁₂, B₂₁, C₁₁, n/2)
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₁₂, B₂₂, C₁₂, n/2)
  spawn P-MATRIX-MULTIPLY-RECURSIVE′(A₂₂, B₂₁, C₂₁, n/2)
  P-MATRIX-MULTIPLY-RECURSIVE′(A₂₂, B₂₂, C₂₂, n/2)
  sync
```

<a id="b1"></a>

b. `P-MATRIX-MULTIPLY-RECURSIVE`′ 的工作量 M′<sub>1</sub>(n) 的递归式右端为 8M′<sub>1</sub>(n/2)+Θ(1)，解得 M′<sub>1</sub>(n) = Θ(n<sup>3</sup>)。因此，T<sub>1</sub>(n) = Θ(n<sup>3</sup>)。

<a id="b2"></a>

`P-MATRIX-MULTIPLY-RECURSIVE`′ 中派生的递归调用分为两组，因此 `P-MATRIX-MULTIPLY-RECURSIVE`′ 的跨度 M′<sub>∞</sub>(n) 满足递归式 M′<sub>∞</sub>(n) = 2M′<sub>∞</sub>(n/2) + Θ(1)，解得 M′<sub>∞</sub>(n) = Θ(n)。由于 `P-MATRIX-MULTIPLY-RECURSIVE`′ 的跨度 Θ(n) 占主导地位，故 T<sub>∞</sub>(n) = Θ(n)。

<a id="b3"></a>

c. `P-MATRIX-MULTIPLY-RECURSIVE`′ 的并行度为 Θ(n<sup>3</sup>/n) = Θ(n<sup>2</sup>)。忽略 Θ 记号中的常数，两个 1000 × 1000 矩阵相乘的并行度为 1000<sup>2</sup> = 10<sup>6</sup>，只比 `P-MATRIX-MULTIPLY-RECURSIVE` 的并行度低 10 倍。尽管新过程的并行度远低于 `P-MATRIX-MULTIPLY-RECURSIVE` 的并行度，这个算法在处理器数量很大时仍有良好的可扩展性。
