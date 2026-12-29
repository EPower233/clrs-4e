# 思考题 8-2 解答

原版第 186–188 页 · [English](../en/clrs-sup-2-s-8-2.md) · [目录](../目录.md)

[原题](clrs-8-problems.md#b9)

<a id="b0"></a>

a. `COUNTING-SORT` 能在 O(n) 时间内对键为 0 和 1 的记录排序，且是稳定的。

<a id="b1"></a>

b. 要在 O(n) 时间内原址排序，可以使用 `PARTITION` 方法的一种变体。要求主元的值为 1，并将第 4 行的判断条件从「<strong>if</strong> A\[j\] ≤ x」改为「<strong>if</strong> A\[j\] &lt; x」，使所有键为 0 的记录都移到左边，所有键为 1 的记录都移到右边。为保证主元等于 1，若数组位置 n 上记录的键不为 1，就用线性查找找到一条键为 0 的记录，并将它与位置 n 上的记录交换。若没有键为 0 的记录，数组就已经排好序。

<a id="b2"></a>

c. `INSERTION-SORT` 是稳定的，而且能原址排序。

<a id="b3"></a>

d. 可以用 `COUNTING-SORT` 作为 `RADIX-SORT` 中的排序方法，使 `RADIX-SORT` 能在 O(bn) 时间内对 n 条键长为 b 位的记录排序。

<a id="b4"></a>

e. 过程 `IN-PLACE-COUNTING-SORT` 在输入数组以外使用 O(k) 的存储空间，在 O(n + k) 时间内完成排序。它之所以可行，是因为排序就是置换，而任意置换都可以表示为若干互不相交的循环置换的并。该过程必须避免再次处理已经在某个循环置换中移动过的元素，因为重复处理同一元素可能彻底打乱数组 C。诀窍在于利用键的取值范围为 1 到 k 这一事实，每处理一个键就将它取负。准备开始一个循环置换时，该过程先检查元素的符号。若为正，就开始循环。若为负，就跳过这个元素。最后，所有元素都已处理过，所以键都为负。再用 Θ(n) 时间扫描一遍所有元素，即可恢复原来的正键值。（若键的取值范围为 0 到 k，则可以从每个键中减去 k + 1 来保证结果为负，最后再加回 k + 1，以此代替取负操作。）

<a id="b5"></a>

```
IN-PLACE-COUNTING-SORT(A, n, k)
  let C[1 : k] be a new array
  for i = 1 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] 现在包含等于 i 的元素个数。
  for i = 2 to k
    C[i] = C[i] + C[i − 1]
  // C[i] 现在包含小于或等于 i 的元素个数。
  for j = n downto 1
    x = A[j]
    if x > 0  // 新元素，开始一个循环
      pos = C[x]
      while pos ≠ j  // 循环一直继续，直到回到 j
        y = A[pos]  // 循环中的下一个元素
        A[pos] = −x  // 将这个元素取负后放到应在的位置
        C[x] = C[x] − 1
        x = y  // 为处理循环中的下一个元素做准备
        pos = C[x]
      A[pos] = −x  // 处理循环中的最后一个元素
      C[x] = C[x] − 1
  for j = 1 to n
    A[j] = |A[j]|  // 恢复为正值
  return A
```

<a id="b6"></a>

这个算法不稳定。如果输入为 ⟨2<sub>1</sub>, 2<sub>2</sub>, 2<sub>3</sub>, 1<sub>1</sub>⟩，其中下标表示相等的键在输入中的先后顺序，那么算法的输出为

<a id="b7"></a>

$$
\langle 1_{1},\allowbreak  2_{2},\allowbreak  2_{3},\allowbreak  2_{1}\rangle .
$$
