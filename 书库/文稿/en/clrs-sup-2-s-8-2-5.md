# Solution to Exercise 8.2-5

Source pages 180–181 · [中文](../zh/clrs-sup-2-s-8-2-5.md) · [目录](../目录.md)

[Question](clrs-8-2.md#b19)

<a id="b0"></a>

Count how many of each key there are and then just refill A with the correct number of each key.

<a id="b1"></a>

```
COUNTING-SORT-KEYS-ONLY(A, n, k)
  let C[0 : k] be a new array
  for i = 0 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] now contains the number of elements equal to i.
  j = 1
  for i = 0 to k
    for l = 1 to C[i]
      A[j] = i
      j = j + 1
  return A
```
