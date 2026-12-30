# 思考题 2-4 解答

原版第 21–23 页 · [English](../en/clrs-sup-3-s-2-4.md) · [目录](../目录.md)

[原题](clrs-2-problems.md#b28)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

a. 逆序对为 (1, 5), (2, 5), (3, 4), (3, 5), (4, 5)。（请记住，逆序对用下标表示，而非用数组中的值表示。）

<a id="b2"></a>

b. 在元素取自 {1, 2, …, n} 的数组中，逆序对最多的是 ⟨n, n − 1, n − 2, …, 2, 1⟩。对所有满足 1 ≤ i &lt; j ≤ n 的下标，都有一个逆序对 (i, j)。这样的逆序对共有 $\binom{n}{2}=n(n-1)/2$ 个。

<a id="b3"></a>

c. 假设数组 A 最初有一个逆序对 (k, i)。那么 k &lt; i 且 A\[k\] &gt; A\[i\]。当第 1–8 行的外层 <strong>for</strong> 循环执行赋值 key = A\[i\] 时，原先在 A\[k\] 中的值仍在 A\[i\] 左侧的某个位置。也就是说，它位于 A\[j\] 中，其中 1 ≤ j &lt; i，因此这个逆序对现在变成了 (j, i)。第 5–7 行的 <strong>while</strong> 循环会在某次迭代中将 A\[j\] 向右移一位。第 8 行最终会将 key 放在这个元素的左边，从而消除这个逆序对。由于第 5 行只移动大于 key 的元素，因此它只移动对应于逆序对的元素。换句话说，第 5–7 行的 <strong>while</strong> 循环的每次迭代都对应着一个逆序对的消除。

<a id="b4"></a>

d. 按照提示，修改归并排序，使其在 Θ(n lg n) 时间内统计逆序对的个数。

<a id="b5"></a>

首先，定义合并逆序对为归并排序执行过程中出现的如下情形。`MERGE` 过程将 A\[p: q\] 复制到 L、将 A\[q + 1: r\] 复制到 R 之后，L 中有值 x，R 中有值 y，且 x &gt; y。考虑逆序对 (i, j)，令 x = A\[i\] 且 y = A\[j\]，于是 i &lt; j 且 x &gt; y。我们断言，如果运行归并排序，恰好会有一个合并逆序对涉及 x 和 y。要理解其中的原因，注意数组元素只会在 `MERGE` 过程中改变位置。此外，由于 `MERGE` 保持 L 中各元素的相对顺序，对 R 也一样，因此两个元素要改变彼此的相对顺序，唯一的可能是较大的元素出现在 L 中，较小的元素出现在 R 中。所以至少有一个合并逆序对涉及 x 和 y。要说明这样的合并逆序对恰好有一个，只需注意，在任何一次同时涉及 x 和 y 的 `MERGE` 调用之后，二者就处于同一个已排序的子数组中。因此在以后的任意一次相关调用中，二者要么都出现在 L 中，要么都出现在 R 中。断言得证。

<a id="b6"></a>

我们已经证明，每个逆序对都对应一个合并逆序对。实际上，逆序对与合并逆序对之间存在一一对应关系。假设有一个合并逆序对涉及值 x 和 y，其中 x 原为 A\[i\]，y 原为 A\[j\]。因为这是一个合并逆序对，所以 x &gt; y。又因为 x 在 L 中，y 在 R 中，所以 x 所在的子数组一定排在包含 y 的子数组之前。因此，x 的原始位置 i 在 y 的原始位置 j 之前，从而 (i, j) 是一个逆序对。

<a id="b7"></a>

既然已经证明了逆序对与合并逆序对之间存在一一对应关系，就只需统计合并逆序对的个数。

<a id="b8"></a>

考察一个涉及 R 中的 y 的合并逆序对。设 z 是 L 中大于 y 的最小值。在合并过程中的某一时刻，z 和 y 会分别成为 L 和 R 中「露出」的值，即在 `MERGE` 的第 13 行中有 z = L\[i\] 且 y = R\[j\]。此时，y 与 L\[i\], L\[i + 1\], L\[i + 2\], …, L\[n<sub>L</sub> − 1\] 分别构成合并逆序对，并且涉及 y 的合并逆序对只有这 n<sub>L</sub> − i 个。因此，需要在 `MERGE` 过程中检测 z 和 y 首次同时露出的时刻，并将当时 n<sub>L</sub> − i 的值加到合并逆序对总数中。

<a id="b9"></a>

下面的伪代码仿照归并排序，按刚才介绍的方法工作。它还会对数组 A 排序。

<a id="b10"></a>

```
MERGE-INVERSIONS(A, p, q, r)
  n_{L} = q − p + 1
  n_{R} = r − q
  let L[0 : n_{L} − 1] and R[0 : n_{R} − 1] be new arrays
  for i = 0 to n_{L} − 1
    L[i] = A[p + i − 1]
  for j = 0 to n_{R} − 1
    R[j] = A[q + j]
  i = 0
  j = 0
  k = p
  inversions = 0
  while i < n_{L} and j < n_{R}
    if L[i] ≤ R[j]
      inversions = inversions + n_{L} − i
      A[k] = L[i]
      i = i + 1
    else A[k] = R[j]
      j = j + 1
    k = k + 1
  while i < n_{L}
    A[k] = L[i]
    i = i + 1
    k = k + 1
  while j < n_{R}
    A[k] = R[j]
    j = j + 1
    k = k + 1
  return inversions
```

<a id="b11"></a>

```
COUNT-INVERSIONS(A, p, r)
  inversions = 0
  if p < r
    q = ⌊(p + r)/2⌋
    inversions = inversions + COUNT-INVERSIONS(A, p, q)
    inversions = inversions + COUNT-INVERSIONS(A, q + 1, r)
    inversions = inversions + MERGE-INVERSIONS(A, p, q, r)
  return inversions
```

<a id="b12"></a>

初始调用为 `COUNT-INVERSIONS`(A, 1, n)。

<a id="b13"></a>

在 `MERGE-INVERSIONS` 中，每当 R\[j\] 已经露出，且数组 L 中有一个大于 R\[j\] 的值露出时，就把 L 中剩余的元素个数加到 inversions 上。随后，由于 R\[j + 1\] 露出，R\[j\] 就再也不会露出了。

<a id="b14"></a>

每次过程调用和合并过程最后一个 <strong>for</strong> 循环的每次迭代都只增加了常数的工作量，所以上述伪代码的总运行时间与归并排序相同，均为

<a id="b15"></a>

$$
\Theta (n \lg  n) .
$$
