# Solution to Problem 6-2

Source pages 146–147 · [中文](../zh/clrs-sup-2-s-6-2.md) · [目录](../目录.md)

[Question](clrs-6-problems.md#b5)

<a id="b0"></a>

<strong><em>a.</em></strong> Represent a d-ary heap in a 1-dimensional array as follows. The root resides in A\[1\], its d children reside in order in A\[2\] through A\[d + 1\], their children reside in order in A\[d + 2\] through A\[d<sup>2</sup> + d + 1\], and so on. Nodes at depth k start at index $\left(\sum_{i=0}^{k-1}d^i\right)+1$ and end at index $\sum^{k}_{i=0}d^{i}$. The following two procedures map a node with index i to its parent and to its j th child (for 1 ≤ j ≤ d), respectively.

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

To convince yourself that these procedures really work, verify that

<a id="b4"></a>

`D-ARY-PARENT`(`D-ARY-CHILD`(i, j)) = i,

<a id="b5"></a>

for any 1 ≤ j ≤ d. Notice that the binary heap procedures are a special case of the above procedures when d = 2.

<a id="b6"></a>

<strong><em>b.</em></strong> Since each node has d children, the height of a d-ary heap with n nodes is

<a id="b7"></a>

$$
\Theta (\log _{d} n) = \Theta \left(\frac{\lg n}{\lg d}\right) .
$$

<a id="b8"></a>

<strong><em>c.</em></strong> The procedure `MAX-HEAP-EXTRACT-MAX` given in the text for binary heaps works fine for d-ary heaps too. The change needed to support d-ary heaps is in `MAX-HEAPIFY`, which must compare the argument node to all d children instead of just 2 children. Here is an updated version of `MAX-HEAPIFY` for a d-ary heap (ignoring the mapping between objects and heap elements). It assumes that the degree d of the d-ary heap is global.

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

The running time of `MAX-HEAP-EXTRACT-MAX` is still the running time for `MAX-HEAPIFY`, but that now takes worst-case time proportional to the product of the height of the heap by the number of children examined at each node (at most d), namely Θ(d log<sub>d</sub> n) = Θ(d lg n/ lg d).

<a id="b11"></a>

<strong><em>d.</em></strong> The procedure `MAX-HEAP-INCREASE-KEY` given in the text for binary heaps works fine for d-ary heaps too, with calls to `PARENT` changed to calls to `D-ARY-PARENT`. The worst-case running time is still Θ(h), where h is the height of the heap. For a d-ary heap, this running time is

<a id="b12"></a>

$$
\Theta(\log_d n)=\Theta\left(\frac{\lg n}{\lg d}\right).
$$

<a id="b13"></a>

<strong><em>e.</em></strong> The `MAX-HEAP-INSERT` procedure needs no changes for a d-ary heap. The worst-case running time is the same as for `MAX-HEAP-INCREASE-KEY`:

<a id="b14"></a>

$$
\Theta (\log _{d} n) = \Theta \left(\frac{\lg n}{\lg d}\right) .
$$
