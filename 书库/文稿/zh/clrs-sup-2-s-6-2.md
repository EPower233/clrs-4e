# 思考题 6-2 解答

原版第 146–147 页 · [English](../en/clrs-sup-2-s-6-2.md) · [目录](../目录.md)

[原题](clrs-6-problems.md#b5)

<a id="b0"></a>

a. 用 1 维数组表示 d 叉堆的方法如下。根存放在 A\[1\] 中，它的 d 个孩子依次存放在 A\[2\] 至 A\[d + 1\] 中，这些孩子的孩子再依次存放在 A\[d + 2\] 至 A\[d<sup>2</sup> + d + 1\] 中，依此类推。深度为 k 的结点从下标 $\left(\sum_{i=0}^{k-1}d^i\right)+1$ 开始，到下标 $\sum^{k}_{i=0}d^{i}$ 结束。下面两个过程分别将下标为 i 的结点映射到它的父结点和第 j 个孩子（其中 1 ≤ j ≤ d）。

<a id="b1"></a>

```
D-ARY-PARENT(i)
  return ⌊(i − 2)/d⌋ + 1
```

<a id="b2"></a>

```
D-ARY-CHILD(i, j)
  return d(i − 1) + j + 1
```

<a id="b3"></a>

要确认这两个过程确实有效，可以验证

<a id="b4"></a>

`D-ARY-PARENT`(`D-ARY-CHILD`(i, j)) = i,

<a id="b5"></a>

对任意 1 ≤ j ≤ d 成立。注意，二叉堆的相应过程是上述过程在 d = 2 时的特例。

<a id="b6"></a>

b. 由于每个结点有 d 个孩子，含 n 个结点的 d 叉堆的高度为

<a id="b7"></a>

$$
\Theta (\log _{d} n) = \Theta \left(\frac{\lg n}{\lg d}\right) .
$$

<a id="b8"></a>

c. 教材中针对二叉堆给出的过程 `MAX-HEAP-EXTRACT-MAX` 也适用于 d 叉堆。为支持 d 叉堆，需要修改 `MAX-HEAPIFY`，使它将传入的结点与全部 d 个孩子比较，而不只与 2 个孩子比较。以下是适用于 d 叉堆的 `MAX-HEAPIFY` 的修改版本（略去对象与堆元素之间的映射）。它假设 d 叉堆的度 d 是全局变量。

<a id="b9"></a>

```
MAX-HEAPIFY(A, i)
  rightmost-child = min {D-ARY-CHILD(i, d), A.heap-size}
  largest = i
  j = D-ARY-CHILD(i, 1)
  while j ≤ rightmost-child
    if A[j] > A[largest]
      largest = j
    j = j + 1
  if largest ≠ i
    exchange A[i] with A[largest]
    MAX-HEAPIFY(A, largest)
```

<a id="b10"></a>

`MAX-HEAP-EXTRACT-MAX` 的运行时间仍由 `MAX-HEAPIFY` 的运行时间决定，但后者现在的最坏情况运行时间与堆高和每个结点所检查的孩子个数（至多 d 个）的乘积成正比，即 Θ(d log<sub>d</sub> n) = Θ(d lg n/ lg d)。

<a id="b11"></a>

d. 将对 `PARENT` 的调用改为对 `D-ARY-PARENT` 的调用后，教材中针对二叉堆给出的过程 `MAX-HEAP-INCREASE-KEY` 也适用于 d 叉堆。最坏情况运行时间仍为 Θ(h)，其中 h 是堆高。对于 d 叉堆，这一运行时间为

<a id="b12"></a>

$$
\Theta(\log_d n)=\Theta\left(\frac{\lg n}{\lg d}\right).
$$

<a id="b13"></a>

e. 过程 `MAX-HEAP-INSERT` 无须修改就能用于 d 叉堆。其最坏情况运行时间与 `MAX-HEAP-INCREASE-KEY` 相同：

<a id="b14"></a>

$$
\Theta (\log _{d} n) = \Theta \left(\frac{\lg n}{\lg d}\right) .
$$
