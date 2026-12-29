# 练习 7.1-2 解答

原版第 160 页 · [English](../en/clrs-sup-2-s-7-1-2.md) · [目录](../目录.md)

[原题](clrs-7-1.md#b28)

<a id="b0"></a>

若子数组 A\[p: r\] 的所有元素都具有相同的值，则 `PARTITION` 第 4 行的判断结果每次都为真。第 3–6 行的 <strong>for</strong> 循环终止时，除主元外的所有元素都在子数组 A\[p: i\] 中，其中 i = r − 1。第 7 行使主元留在 A\[r\]，第 8 行返回 r 作为主元下标。这就造成了不均衡的划分。

<a id="b1"></a>

当 A\[p: r\] 中的元素全部相等时，要使划分均衡，一种方法是在移动元素之前专门检查这种情况，若所有元素都相等，就直接返回下标 ⌊(p + r)/2⌋。

<a id="b2"></a>

还有一种无须事先检查的方法：维护一个标志，指明与主元相等的元素应划入哪一侧，每当发现一个与主元相等的元素时，就翻转该标志。伪代码如下：

<a id="b3"></a>

```
PARTITION(A, p, r)
  x = A[r]
  i = p − 1
  flag = LEFT
  for j = p to r − 1
    if A[j] < x or (A[j] == x and flag == LEFT)
      if A[j] == x
        flag = RIGHT
      i = i + 1
      exchange A[i] with A[j]
    elseif A[j] == x
      flag = left
  exchange A[i + 1] with A[r]
  return i + 1
```
