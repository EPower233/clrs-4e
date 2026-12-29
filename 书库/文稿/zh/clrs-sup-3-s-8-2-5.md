# 练习 8.2-5 解答

原版第 100–101 页 · [English](../en/clrs-sup-3-s-8-2-5.md) · [目录](../目录.md)

[原题](clrs-8-2.md#b19)

<a id="b0"></a>

统计每个键的出现次数，再按相应的次数将各个键重新填入 A 即可。

<a id="b1"></a>

```
COUNTING-SORT-KEYS-ONLY(A, n, k)
  let C[0 : k] be a new array
  for i = 0 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] 现在包含等于 i 的元素个数。
  j = 1
  for i = 0 to k
    for l = 1 to C[i]
      A[j] = i
      j = j + 1
  return A
```
