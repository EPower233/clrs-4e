# 思考题 6-3 解答

原版第 148–151 页 · [English](../en/clrs-sup-2-s-6-3.md) · [目录](../目录.md)

[原题](clrs-6-problems.md#b12)

<a id="b0"></a>

a. 将这些元素排成杨氏矩阵的方法很多。下面给出其中三种：

<a id="b1"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 9 | 12 |
| 4 | 8 | 14 | ∞ |
| 5 | ∞ | ∞ | ∞ |
| 16 | ∞ | ∞ | ∞ |

<a id="b2"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 4 | 5 |
| 8 | 9 | ∞ | ∞ |
| 12 | 14 | ∞ | ∞ |
| 16 | ∞ | ∞ | ∞ |

<a id="b3"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 4 | 12 | ∞ |
| 3 | 5 | 16 | ∞ |
| 8 | 14 | ∞ | ∞ |
| 9 | ∞ | ∞ | ∞ |

<a id="b4"></a>

b. 在杨氏矩阵中，每行和每列都按非递减顺序排列。如果某行中的一个元素为 ∞，那么它右边的所有元素也必定为 ∞。同样，如果某列中的一个元素为 ∞，那么它下方的所有元素也必定为 ∞。因此，如果 Y \[1, 1\] = ∞，则第 1 行的其余元素必定都为 ∞。由于第 1 行中从第 1 列到第 n 列的元素都为 ∞，因此每一行中从第 1 列到第 n 列的元素都必须为 ∞。故杨氏矩阵 Y 为空。

<a id="b5"></a>

若 Y \[m, n\] &lt; ∞，则反过来论证。第 m 行的每个元素必定都是有限值。由于第 m 行各列的元素都是有限值，所以每一行每一列的元素也都是有限值，因而杨氏矩阵 Y 已满。

<a id="b6"></a>

c. `MAX-HEAPIFY` 将堆元素与它的孩子比较。如果有孩子大于该元素，就将两个孩子中较大的一个与该元素交换，再对该孩子的位置递归。过程 `SINK` 采用相同的思路，只是将结点的孩子换成了元素 Y \[i, j\] 右方和下方的相邻元素，并选用二者中较小的一个。

<a id="b7"></a>

```
SINK(Y, i, j, m, n)
  if i < m
    below = Y [i + 1, j]
  else below = ∞
  if j < n
    right = Y [i, j + 1]
  else right = ∞
  if min {below, right} < ∞
    if below < right
      exchange Y [i, j] with Y [i + 1, j]
      SINK(A, i + 1, j, m, n)
    else exchange Y [i, j] with Y [i, j + 1]
      SINK(A, i, j + 1, m, n)
```

<a id="b8"></a>

`EXTRACT-MIN` 将 Y \[1, 1\] 中的元素保存在局部变量里，把 ∞ 放入 Y \[1, 1\]，调用 `SINK` 使这个 ∞ 在杨氏矩阵中“下沉”，然后返回保存的值。不过，在做任何修改之前，它会先检查杨氏矩阵是否为空，以免出错。

<a id="b9"></a>

```
EXTRACT-MIN(Y, m, n)
  min = Y [1, 1]
  if min == ∞
    error “Young tableau is empty”
  Y [1, 1] = ∞
  SINK(Y, 1, 1)
  return min
```

<a id="b10"></a>

显然，`EXTRACT-MIN` 的运行时间为 O(1) 加上 `SINK` 的运行时间。要说明 `SINK` 的运行时间为 O(m + n)，只需注意每次递归调用都会向下移动一行或向右移动一列。至多经过 (m − 1) + (n − 1) 次递归调用就必定能到达 Y \[m, n\]。由于每次调用所需时间为 O(1) 加上递归调用的时间，`SINK` 的总时间为 O(m + n)。一般而言，调用 `SINK` (Y, i, j, m, n) 需要 O(m + n − (i + j)) 时间。

<a id="b11"></a>

d. 若杨氏矩阵 Y 未满，则 Y \[m, n\] = ∞。`INSERT` 将新元素 k 插入 Y \[m, n\]，然后让它向上或向左浮动，也可以交替向这两个方向移动。过程 `FLOAT` 与 `SINK` 类似，只是将 ∞ 换成 −∞，向下改为向上，向右改为向左。

<a id="b12"></a>

```
INSERT(Y, k, m, n)
  if Y [m.n] ≠ ∞
    error “Young tableau is full”
  Y [m, n] = k
  FLOAT(Y, m, n)
```

<a id="b13"></a>

```
FLOAT(Y, i, j)
  if i > 1
    above = Y [i − 1, j]
  else above = −∞
  if j > 1
    left = Y [i, j − 1]
  else left = −∞
  if max {above, left} > −∞
    if above > left
      exchange Y [i, j] with Y [i − 1, j]
      FLOAT(Y, i − 1, j)
    else exchange Y [i, j] with Y [i, j − 1]
      FLOAT(Y, i, j − 1)
```

<a id="b14"></a>

与 `SINK` 一样，`FLOAT` 的运行时间也是 O(m + n)，因为每次递归调用都会将 i 或 j 减 1。

<a id="b15"></a>

e. 利用杨氏矩阵在 O(n<sup>3</sup>) 时间内对 n<sup>2</sup> 个数排序：

<a id="b16"></a>

1\. 创建一个空的 n × n 杨氏矩阵。耗时 Θ(n<sup>2</sup>)。

<a id="b17"></a>

2\. 对 n<sup>2</sup> 个数中的每一个调用 `INSERT`。耗时 O(n<sup>3</sup>)。

<a id="b18"></a>

3\. 为输出数组设置下标 l，并将其初始化为 1。耗时 Θ(1)，若还需要创建输出数组，则耗时 O(n)。

<a id="b19"></a>

4\. 调用 `EXTRACT-MIN` 共 n<sup>2</sup> 次，每次将返回的数放入输出数组中下标为 l 的位置，再将 l 加 1。耗时 O(n<sup>3</sup>)。

<a id="b20"></a>

总时间为 O(n<sup>3</sup>)。

<a id="b21"></a>

f. 以下过程返回数 k 在杨氏矩阵 Y 中的位置 (i, j)，若 k 未出现在 Y 中，则返回 `NIL`。

<a id="b22"></a>

```
SEARCH(Y, k, m, n)
  i = 1
  j = n
  while i ≤ m and j ≥ 1
    if k == Y [i, j]
      return (i, j)
    elseif k < Y [i, j]
      j = j − 1
    else i = i + 1
  return NIL
```

<a id="b23"></a>

过程 `SEARCH` 维护以下循环不变式：

<a id="b24"></a>

> <strong>循环不变式：</strong> 在 <strong>while</strong> 循环的每次迭代开始时，对所有满足 i′ &lt; i 或 j′ &gt; j 的下标，都有 Y \[i′, j′\] ≠ k。

<a id="b25"></a>

循环不变式可图示如下：

<a id="b26"></a>

![Diagram from Solution to Problem 6-3](../../assets/supfig/c150.svg)

<a id="b27"></a>

<strong>初始化：</strong> 初始时，i = 1 且 j = n，所以没有小于 i 的行号，也没有大于 j 的列号。也就是说，{Y \[i′, j′\]: i′ &lt; i 且 j′ &gt; j} 是空集。

<a id="b28"></a>

<strong>保持：</strong> 若 k &lt; Y \[i, j\]，则如图所示，对所有 i′ &gt; i 都有 k &lt; Y \[i′, j\]。标有“≥ Y \[i, j\]”的区域只包含大于 k 的数，因此可以排除这个区域。将 j 减 1 即可将其排除，并使下一次迭代仍保持循环不变式。反之，若 k &gt; Y \[i, j\]，则对所有 j′ &lt; j 都有 k &gt; Y \[i, j′\]，因此标有“≤ Y \[i, j\]”的区域只包含小于 k 的数。于是可以排除这个区域。将 i 加 1 即可将其排除，并使下一次迭代仍保持循环不变式。

<a id="b29"></a>

<strong>终止：</strong> 循环会因以下三种原因之一而终止。若 k = Y \[i, j\]，则 `SEARCH` 找到了等于 k 的元素，返回 (i, j)。若 i &gt; m，则已确定所有行都只包含不等于 k 的数。换言之，没有一行包含等于 k 的数。循环终止，过程返回 `NIL`。同样，若 j &lt; 1，则已确定所有列都只包含不等于 k 的数，即没有一列包含等于 k 的数。与 i &gt; m 的情形一样，循环终止，过程返回 `NIL`。由于每次迭代都会将 i 加 1 或将 j 减 1，循环保证会终止。

<a id="b30"></a>

过程 `SEARCH` 的运行时间为 O(m + n)，因为在最坏情况下，<strong>while</strong> 循环对行下标执行递增操作（i m 次），对列下标执行递减操作（j n 次），每次迭代均耗时 O(1)。
