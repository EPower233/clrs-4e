# 思考题 7-2 解答

原版第 165 页 · [English](../en/clrs-sup-2-s-7-2.md) · [目录](../目录.md)

[原题](clrs-7-problems.md#b11)

<a id="b0"></a>

a. 若所有元素都相等，则 `PARTITION` 返回时，q = r，且 A\[p: q − 1\] 中的所有元素都相等。于是得到运行时间的递归式 T(n) = T(n − 1) + Θ(n)，从而 T(n) = Θ(n<sup>2</sup>)。

<a id="b1"></a>

b. 这里的 `PARTITION` ′ 过程将主元从 A\[r\] 改为 A\[p\]：

<a id="b2"></a>

```
PARTITION′(A, p, r)
  x = A[p]
  i = p
  h = p
  for j = p + 1 to r
    // 循环不变式　A[p : i − 1] < x，A[i : h] = x，A[h + 1 : j − 1] > x，A[j : r] 中元素与 x 的大小关系未知。
    if A[j] < x
      y = A[j]
      A[j] = A[h + 1]
      A[h + 1] = A[i]
      A[i] = y
      i = i + 1
      h = h + 1
    elseif A[j] == x
      exchange A[h + 1] with A[j]
      h = h + 1
  return (i, h)
```

<a id="b3"></a>

c. `RANDOMIZED-PARTITION` ′ 与 `RANDOMIZED-PARTITION` 相同，只是将对 `PARTITION` 的调用改为对 `PARTITION` ′ 的调用。

<a id="b4"></a>

```
QUICKSORT′(A, p, r)
  if p < r
    (q, t) = RANDOMIZED-PARTITION′(A, p, r)
    QUICKSORT′(A, p, q − 1)
    QUICKSORT′(A, t + 1, r)
```

<a id="b5"></a>

d. 把与主元相等的元素同主元划入同一部分只会有好处，因为 `QUICKSORT` ′ 不再对等于主元的元素递归。因此，即使存在相等的元素，`QUICKSORT` ′ 产生的子问题规模也不会大于所有元素互异时 `QUICKSORT` 产生的子问题规模。
