# Solution to Exercise 9.3-10

Source pages 209–210 · [中文](../zh/clrs-sup-2-s-9-3-10.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b45)

<a id="b0"></a>

Let’s start out by supposing that the median (the lower median, since we know we have an even number of elements) is in X. Let’s call the median value m, and let’s suppose that it’s in X\[k\]. Then k elements of X are less than or equal to m and n − k elements of X are greater than or equal to m. We know that in the two arrays combined, there must be n elements less than or equal to m and n elements greater than or equal to m, and so there must be n − k elements of Y that are less than or equal to m and n − (n − k) = k elements of Y that are greater than or equal to m.

<a id="b1"></a>

Thus, we can check that X\[k\] is the lower median by checking whether Y \[n − k\] ≤ X\[k\] ≤ Y \[n − k + 1\]. A boundary case occurs for k = n. Then n − k = 0, and there is no array entry Y \[0\]; we only need to check that X\[n\] ≤ Y \[1\].

<a id="b2"></a>

Now, if the median is in X but is not in X\[k\], then the above condition will not hold. If the median is in X\[k′\], where k′ &lt; k, then X\[k\] is above the median, and Y \[n − k + 1\] &lt; X\[k\]. Conversely, if the median is in X\[k′′\], where k′′ &gt; k, then X\[k\] is below the median, and X\[k\] &lt; Y \[n − k\].

<a id="b3"></a>

Thus, we can use a binary search to determine whether there is an X\[k\] such that either k &lt; n and Y \[n−k\] ≤ X\[k\] ≤ Y \[n−k +1\] or k = n and X\[k\] ≤ Y \[n−k +1\]; if we find such an X\[k\], then it is the median. Otherwise, we know that the median is in Y, and we use a binary search to find a Y \[k\] such that either k &lt; n and X\[n − k\] ≤ Y \[k\] ≤ X\[n − k + 1\] or k = n and Y \[k\] ≤ X\[n − k + 1\]; such a Y \[k\] is the median. Since each binary search takes O(lg n) time, we spend a total of O(lg n) time.

<a id="b4"></a>

Here’s how we write the algorithm in pseudocode:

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
