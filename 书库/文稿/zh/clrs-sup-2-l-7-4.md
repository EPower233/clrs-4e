# 快速排序的随机化版本

原版第 156–157 页 · [English](../en/clrs-sup-2-l-7-4.md) · [目录](../目录.md)

[教材](clrs-7-3.md#b0)

<a id="b0"></a>

- 我们一直假设所有输入排列出现的可能性都相同。

<a id="b1"></a>

- 这一假设并不总是成立。

<a id="b2"></a>

- 为了解决这个问题，我们在快速排序中引入随机化。

<a id="b3"></a>

- 可以对输入数组进行随机排列。

<a id="b4"></a>

- 这里采用随机抽样，即随机选取一个元素。

<a id="b5"></a>

- 不再总以 A\[r\] 为主元，而是从正在排序的子数组中随机选取一个元素作为主元。

<a id="b6"></a>

```
RANDOMIZED-PARTITION(A, p, r)
  i = RANDOM(p, r)
  exchange A[r] with A[i]
  return PARTITION(A, p, r)
```

<a id="b7"></a>

随机选取主元使得输入数组的划分平均而言相当均衡。

<a id="b8"></a>

```
RANDOMIZED-QUICKSORT(A, p, r)
  if p < r
    q = RANDOMIZED-PARTITION(A, p, r)
    RANDOMIZED-QUICKSORT(A, p, q − 1)
    RANDOMIZED-QUICKSORT(A, q + 1, r)
```

<a id="b9"></a>

将快速排序随机化后，就没有哪一类特定的数组必定导致最坏情况。例如，已排序的数组会使非随机化的 `QUICKSORT` 出现最坏情况，但在 `RANDOMIZED-QUICKSORT` 中导致最坏情况的可能性极小。
