# 练习 2.3-5 解答

原版第 36–37 页 · [English](../en/clrs-sup-2-s-2-3-5.md) · [目录](../目录.md)

[原题](clrs-2-3.md#b59)

<a id="b0"></a>

递归插入排序的伪代码如下：

<a id="b1"></a>

```
RECURSIVE-INSERTION-SORT(A, n)
  if n > 1
    RECURSIVE-INSERTION-SORT(A, n − 1)
    key = A[n]
    j = n − 1
    while j > 0 and A[j] > key
      A[j + 1] = A[j]
      j = j − 1
    A[j + 1] = key
```

<a id="b2"></a>

由于将 A\[n\] 插入已排序数组 A\[1: n − 1\] 的最坏情况时间为 Θ(n)，得到递归式

<a id="b3"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{若 }n=1,\\T(n-1)+\Theta(n)&\text{若 }n>1.\end{cases}
$$

<a id="b4"></a>

虽然练习没有要求求解这个递归式，但这里仍给出它的解：

<a id="b5"></a>

$$
T(n) = \Theta (n^{2}) .
$$
