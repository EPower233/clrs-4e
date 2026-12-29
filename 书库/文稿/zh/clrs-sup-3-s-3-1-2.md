# 练习 3.1-2 解答

原版第 24–25 页 · [English](../en/clrs-sup-3-s-3-1-2.md) · [目录](../目录.md)

[原题](clrs-3-1.md#b24)

<a id="b0"></a>

回顾[练习 2.2-2](clrs-2-2.md#b42) 中选择排序的伪代码。

<a id="b1"></a>

```
SELECTION-SORT(A, n)
  for i = 1 to n − 1
    smallest = i
    for j = i + 1 to n
      if A[j] < A[smallest]
        smallest = j
    exchange A[i] with A[smallest]
```

<a id="b2"></a>

首先证明 `SELECTION-SORT` 的运行时间为 O(n<sup>2</sup>)。无论待排序的值如何，外层循环都迭代 n − 1 次。外层循环每迭代一次，内层循环至多迭代 n − 1 次，因此内层循环总共至多迭代 (n − 1)(n − 1) 次，少于 n<sup>2</sup> 次。内层循环每次迭代至多需要常数时间，因此对某个常数 c，内层循环的总耗时至多为 cn<sup>2</sup>。所以选择排序在所有情况下的运行时间均为 O(n<sup>2</sup>)。

<a id="b3"></a>

接着证明 `SELECTION-SORT` 需要 Ω(n<sup>2</sup>) 时间。考察该过程为填入任意位置 i 所做的工作，其中 i ≤ n/2。它必须检查位置 i 右侧的每个值。由于 i ≤ n/2，即位置 i 在数组的左半部分，因此该过程至少要逐一检查数组右半部分的 n/2 个位置。这样，对于最左边的 n/2 个位置中的每一个，都至少要检查 n/2 个位置，总共至少要检查 n<sup>2</sup>/4 个位置。因此，`SELECTION-SORT` 所用的时间至少与 n<sup>2</sup>/4 成正比，即为 Ω(n<sup>2</sup>)。

<a id="b4"></a>

由于 `SELECTION-SORT` 的运行时间既是 O(n<sup>2</sup>) 又是 Ω(n<sup>2</sup>)，所以它是 Θ(n<sup>2</sup>)。
