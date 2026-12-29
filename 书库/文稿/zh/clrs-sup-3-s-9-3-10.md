# 练习 9.3-10 解答

原版第 119–120 页 · [English](../en/clrs-sup-3-s-9-3-10.md) · [目录](../目录.md)

[原题](clrs-9-3.md#b45)

<a id="b0"></a>

首先假设中位数在 X 中（已知元素总数为偶数，所以取下中位数）。设中位数的值为 m，位于 X\[k\]。这样，X 中有 k 个元素小于或等于 m，X 中有 n − k 个元素大于或等于 m。我们知道，两个数组合起来一定有 n 个元素小于或等于 m，n 个元素大于或等于 m。因此，Y 中必有 n − k 个元素小于或等于 m，Y 中必有 n − (n − k) = k 个元素大于或等于 m。

<a id="b1"></a>

因此，只需检查是否有 Y \[n − k\] ≤ X\[k\] ≤ Y \[n − k + 1\]，就能确定 X\[k\] 是不是下中位数。当 k = n 时会出现边界情况。此时 n − k = 0，数组中不存在 Y \[0\] 这一项，只需检查是否有 X\[n\] ≤ Y \[1\]。

<a id="b2"></a>

现在，若中位数在 X 中但不在 X\[k\] 中，则上述条件不成立。若中位数在 X\[k′\] 中，其中 k′ &lt; k，则 X\[k\] 大于中位数，并且 Y \[n − k + 1\] &lt; X\[k\]。反之，若中位数在 X\[k′′\] 中，其中 k′′ &gt; k，则 X\[k\] 小于中位数，并且 X\[k\] &lt; Y \[n − k\]。

<a id="b3"></a>

因此，可以用二分查找来确定是否存在这样的 X\[k\]，使得 k &lt; n 且 Y \[n−k\] ≤ X\[k\] ≤ Y \[n−k +1\]，或者 k = n 且 X\[k\] ≤ Y \[n−k +1\]。若找到这样的 X\[k\]，它就是中位数。否则，已知中位数在 Y 中，就用二分查找找出这样的 Y \[k\]，使得 k &lt; n 且 X\[n − k\] ≤ Y \[k\] ≤ X\[n − k + 1\]，或者 k = n 且 Y \[k\] ≤ X\[n − k + 1\]。这样的 Y \[k\] 就是中位数。由于每次二分查找需要 O(lg n) 时间，总共花费 O(lg n) 时间。

<a id="b4"></a>

该算法的伪代码如下。

<a id="b5"></a>

```
TWO-ARRAY-MEDIAN(X, Y, n)
  median = FIND-MEDIAN(X, Y, n, 1, n)
  if median == NOT-FOUND
    median = FIND-MEDIAN(Y, X, n, 1, n)
  return median
```

<a id="b6"></a>

```
FIND-MEDIAN(A, B, n, low, high)
  if low > high
    return NOT-FOUND
  else k = ⌊(low + high)/2⌋
    if k == n and A[n] ≤ B[1]
      return A[n]
    elseif k < n and B[n − k] ≤ A[k] ≤ B[n − k + 1]
      return A[k]
    elseif A[k] > B[n − k + 1]
      return FIND-MEDIAN(A, B, n, low, k − 1)
    else return FIND-MEDIAN(A, B, n, k + 1, high)
```
