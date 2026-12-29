# Solution to Exercise 14.2-2

Source page 349 · [中文](../zh/clrs-sup-2-s-14-2-2.md) · [目录](../目录.md)

[Question](clrs-14-2.md#b52)

<a id="b0"></a>

```
MATRIX-CHAIN-MULTIPLY(A, s, i, j)
  if j > i
    X = MATRIX-CHAIN-MULTIPLY(A, s, i, s[i, j])
    Y = MATRIX-CHAIN-MULTIPLY(A, s, s[i, j] + 1, j)
    return MATRIX-MULTIPLY(X, Y)
  else return A_{i}
```
