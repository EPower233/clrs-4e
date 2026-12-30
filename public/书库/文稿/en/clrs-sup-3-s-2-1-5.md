# Solution to Exercise 2.1-5

Source page 12 · [中文](../zh/clrs-sup-3-s-2-1-5.md) · [目录](../目录.md)

[Question](clrs-2-1.md#b53)

<a id="b0"></a>

```
ADD-BINARY-INTEGERS(A, B, n)
  allocate array C[0 : n]
  carry = 0
  for i = 0 to n − 1
    sum = A[i] + B[i] + carry
    C[i] = sum mod 2
    if sum ≤ 1
      carry = 0
    else carry = 1
  C[n] = carry
  return C
```
