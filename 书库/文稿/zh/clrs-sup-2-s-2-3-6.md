# 练习 2.3-6 解答

原版第 37 页 · [English](../en/clrs-sup-2-s-2-3-6.md) · [目录](../目录.md)

[原题](clrs-2-3.md#b60)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

过程 `BINARY-SEARCH` 接受以下参数：一个有序数组 A、一个值 x，以及数组中的一个范围

<a id="b2"></a>

> \[low: high\]，在此范围内查找值 x。该过程将 x 与范围中点处的数组元素比较，据此排除一半的查找范围。下面给出迭代和递归两个版本，每个版本都返回一个使 A\[i\] = x 成立的下标 i，若 A\[low: high\] 中没有值为 x 的元素，则返回 `NIL`。初次调用任一版本时，都应传入参数 A, x, 1, n。

<a id="b3"></a>

```
ITERATIVE-BINARY-SEARCH(A, x, low, high)
  while low ≤ high
    mid = ⌊(low + high)/2⌋
    if x == A[mid]
      return mid
    elseif x > A[mid]
      low = mid + 1
    else high = mid − 1
  return NIL
```

<a id="b4"></a>

```
RECURSIVE-BINARY-SEARCH(A, x, low, high)
  if low > high
    return NIL
  mid = ⌊(low + high)/2⌋
  if x == A[mid]
    return mid
  elseif x > A[mid]
    return RECURSIVE-BINARY-SEARCH(A, x, mid + 1, high)
  else return RECURSIVE-BINARY-SEARCH(A, x, low, mid − 1)
```

<a id="b5"></a>

两个过程都会在查找范围为空（即 low &gt; high）时终止并报告查找失败，在找到值 x 时终止并报告查找成功。根据 x 与查找范围中间元素的比较结果，将范围缩小一半后继续查找。因此，这两个过程的递归式为 T(n) = T(n/2) + Θ(1)，其解为 T(n) = Θ(lg n)。
