# 练习 2.1-4 解答

原版第 32–33 页 · [English](../en/clrs-sup-2-s-2-1-4.md) · [目录](../目录.md)

[原题](clrs-2-1.md#b49)

<a id="b0"></a>

```
LINEAR-SEARCH(A, n, x)
  i = 1
  while i ≤ n and A[i] ≠ x
    i = i + 1
  if i > n
    return NIL
  else return i
```

<a id="b1"></a>

该过程逐个检查数组元素，直到 i &gt; n 或找到值 x 为止。

<a id="b2"></a>

> <strong>循环不变式：</strong> 在 <strong>while</strong> 循环的每次迭代开始时，值 x 都未出现在子数组 A\[1: i − 1\] 中。

<a id="b3"></a>

<strong>初始化：</strong> 进入第一次迭代时，i = 1。子数组 A\[1: i − 1\] 为空，循环不变式显然成立。

<a id="b4"></a>

<strong>保持：</strong> 在下标为 i 的一次迭代开始时，循环不变式表明 x 没有出现在子数组 A\[1: i − 1\] 中。若 i ≤ n，则要么 A\[i\] = x，要么 A\[i\] ≠ x。在前一种情况下，<strong>for</strong> 循环头部的判断结果为 `FALSE`，不会进行下标为 i + 1 的迭代。在后一种情况下，判断结果为 `TRUE`。由于 A\[i\] ≠ x，且 x 未出现在 A\[1: i − 1\] 中，所以 x 未出现在 A\[1: i\] 中。将 i 加 1 以进入下一次迭代，循环不变式仍然成立。若 i &gt; n，则 <strong>for</strong> 循环头部的判断结果为 `FALSE`，不会进行下标为 i + 1 的迭代。

<a id="b5"></a>

<strong>终止：</strong> <strong>for</strong> 循环的终止有两个可能的原因。若因 i &gt; n 而终止，则此时 i = n + 1。由循环不变式可知，值 x 未出现在子数组 A\[1: i − 1\] 中，而该子数组就是整个数组 A\[1: n\]。此时该过程正确地返回 `NIL`。若因 i ≤ n 且 A\[i\] = x 而终止，则该过程正确地返回下标 i。
