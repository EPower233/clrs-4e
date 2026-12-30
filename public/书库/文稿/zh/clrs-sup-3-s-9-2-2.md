# 练习 9.2-2 解答

原版第 115 页 · [English](../en/clrs-sup-3-s-9-2-2.md) · [目录](../目录.md)

[原题](clrs-9-2.md#b36)

<a id="b0"></a>

```
ITERATIVE-RANDOMIZED-SELECT(A, p, r, i)
  while p < r
    q = RANDOMIZED-PARTITION(A, p, r)
    k = q − p + 1
    if i == k
      return A[q]
    elseif i < k
      r = q − 1
    else p = q + 1
      i = i − k
  return A[p]
```
