# Solution to Exercise 8.2-3

Source pages 179–180 · [中文](../zh/clrs-sup-2-s-8-2-3.md) · [目录](../目录.md)

[Question 8.2-2](clrs-8-2.md#b13) · [Question 8.2-3](clrs-8-2.md#b14)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

> \[The following solution also answers [Exercise 8.2-2](clrs-8-2.md#b13).\]

<a id="b2"></a>

Notice that the correctness argument in the text does not depend on the order in which A is processed. The algorithm is correct whether A is processed front to back or back to front.

<a id="b3"></a>

But the modified algorithm is not stable. As before, in the final <strong>for</strong> loop an element equal to one taken from A earlier is placed before the earlier one (i.e., at a lower index position) in the output arrray B. The original algorithm was stable because an element taken from A later started out with a lower index than one taken earlier. But in the modified algorithm, an element taken from A later started out with a higher index than one taken earlier.

<a id="b4"></a>

In particular, the algorithm still places the elements with value k in positions C\[k − 1\] + 1 through C\[k\], but in the reverse order of their appearance in A.

<a id="b5"></a>

Rewrite of `COUNTING-SORT` that writes elements with the same value into the output array in order of increasing index and is stable:

<a id="b6"></a>

```
COUNTING-SORT(A, n, k)
  let B[1 : n], C[0 : k], and L[0 : k] be new arrays
  for i = 0 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] now contains the number of elements equal to i.
  L[0] = 1
  for i = 1 to k
    L[i] = L[i − 1] + C[i − 1]
  // L[i] now contains the index of the first element of A with value i
  for j = 1 to n
    B[L[A[j]]] = A[j]
    L[A[j]] = L[A[j]] + 1
  return B
```
