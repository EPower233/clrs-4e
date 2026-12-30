# Solution to Exercise 4.2-2

Source page 82 · [中文](../zh/clrs-sup-2-s-4-2-2.md) · [目录](../目录.md)

[Question](clrs-4-2.md#b40)

<a id="b0"></a>

```
STRASSEN(A, B, C, n)
  if n == 1
    c₁₁ = c₁₁ + a₁₁ ⋅ b₁₁
  else partition A, B, and C as in equations (4.2)
    create n/2 × n/2 matrices S₁, S₂, …, S₁₀ and P₁, P₂, …, P₇
    initialize P₁, P₂, …, P₇ to all zeros
    S₁ = B₁₂ − B₂₂
    S₂ = A₁₁ + A₁₂
    S₃ = A₁₂ + A₂₂
    S₄ = B₂₁ − B₁₁
    S₅ = A₁₁ + A₂₂
    S₆ = B₁₁ + B₂₂
    S₇ = A₁₂ − A₂₂
    S₈ = B₂₁ + B₂₂
    S₉ = A₁₁ − A₂₁
    S₁₀ = B₁₁ + B₁₂
    STRASSEN(A₁₁, S₁, P₁, n/2)
    STRASSEN(S₂, B₂₂, P₂, n/2)
    STRASSEN(S₃, B₁₁, P₃, n/2)
    STRASSEN(A₂₂, S₄, P₄, n/2)
    STRASSEN(S₅, S₆, P₅, n/2)
    STRASSEN(S₇, S₈, P₆, n/2)
    STRASSEN(S₉, S₁₀, P₇, n/2)
    C₁₁ = C₁₁ + P₅ + P₄ − P₂ + P₆
    C₁₂ = C₁₂ + P₁ + P₂
    C₂₁ = C₂₁ + P₃ + P₄
    C₂₂ = C₂₂ + P₅ + P₁ − P₃ − P₇
    combine C₁₁, C₁₂, C₂₁, and C₂₂ into C
```
