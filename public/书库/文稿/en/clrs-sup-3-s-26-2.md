# Solution to Problem 26-2

Source pages 387–388 · [中文](../zh/clrs-sup-3-s-26-2.md) · [目录](../目录.md)

[Question](clrs-26-problems.md#b9)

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

<strong><em>b.</em></strong> The recurrence for the work M′<sub>1</sub>(n) of `P-MATRIX-MULTIPLY-RECURSIVE`′ is 8M′<sub>1</sub>(n/2)+Θ(1), which gives us M′<sub>1</sub>(n) = Θ(n<sup>3</sup>). Therefore, T<sub>1</sub>(n) = Θ(n<sup>3</sup>).

<a id="b2"></a>

In `P-MATRIX-MULTIPLY-RECURSIVE`′, there are two groups of spawned recursive calls; therefore, the span M′<sub>∞</sub>(n) of `P-MATRIX-MULTIPLY-RECURSIVE`′ is given by the recurrence M′<sub>∞</sub>(n) = 2M′<sub>∞</sub>(n/2) + Θ(1), which gives us M′<sub>∞</sub>(n) = Θ(n). Because the span Θ(n) of `P-MATRIX-MULTIPLY-RECURSIVE`′ dominates, we have T<sub>∞</sub>(n) = Θ(n).

<a id="b3"></a>

<strong><em>c.</em></strong> The parallelism of `P-MATRIX-MULTIPLY-RECURSIVE`′ is Θ(n<sup>3</sup>/n) = Θ(n<sup>2</sup>). Ignoring the constants in the Θ-notation, the parallelism for multiplying 1000 × 1000 matrices is 1000<sup>2</sup> = 10<sup>6</sup>, which is only a factor of 10 less than that of `P-MATRIX-MULTIPLY-RECURSIVE`. Although the parallelism of the new procedure is much less than that of `P-MATRIX-MULTIPLY-RECURSIVE`, the algorithm still scales well for a large number of processors.
