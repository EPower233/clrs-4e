# 练习 5.3-1 解答

原版第 118 页 · [English](../en/clrs-sup-2-s-5-3-1.md) · [目录](../目录.md)

[原题](clrs-5-3.md#b31)

<a id="b0"></a>

改写后的过程如下：

<a id="b1"></a>

```
RANDOMLY-PERMUTE(A, n)
  swap A[1] with A[RANDOM(1, n)]
  for i = 2 to n
    swap A[i] with A[RANDOM(i, n)]
```

<a id="b2"></a>

循环不变式变为

<a id="b3"></a>

> <strong>循环不变式：</strong> 对 i = 2, …, n 中的每个值，在 <strong>for</strong> 循环的相应迭代开始之前，对于每一种可能的 (i − 1) 排列，子数组 A\[1: i − 1\] 包含这个 (i − 1) 排列的概率为 (n − i + 1)!/n!。

<a id="b4"></a>

保持和终止部分不变。初始化部分针对子数组 A\[1: 1\]，它包含任意一个 1 排列的概率为

<a id="b5"></a>

$$
\frac{(n - 1)!}{n!} = \frac{1}{n} .
$$
