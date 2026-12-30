# Solution to Problem 8-2

Source pages 186–188 · [中文](../zh/clrs-sup-2-s-8-2.md) · [目录](../目录.md)

[Question](clrs-8-problems.md#b9)

<a id="b0"></a>

<strong><em>a.</em></strong> `COUNTING-SORT` sorts records with keys 0 and 1 in O(n) time and is stable.

<a id="b1"></a>

<strong><em>b.</em></strong> To sort in O(n) time in place, use a variation of the `PARTITION` method. Require that the pivot value be 1, and change the test in line 4 from “<strong>if</strong> A\[j\] ≤ x” to “‘<strong>if</strong> A\[j\] &lt; x” so that all records with key 0 go left and all records with key 1 go right. To ensure that the pivot equals 1, if the record in position n of the array does not have a key of 1, perform a linear search for a record with key 0 and swap it with the record in position n. If no record has key 0, then the array is already sorted.

<a id="b2"></a>

<strong><em>c.</em></strong> `INSERTION-SORT` is stable and sorts in place.

<a id="b3"></a>

<strong><em>d.</em></strong> `COUNTING-SORT` can be used as the sorting method in `RADIX-SORT` so that `RADIX-SORT` sorts n records with b-bit keys in O(bn) time.

<a id="b4"></a>

<strong><em>e.</em></strong> The procedure `IN-PLACE-COUNTING-SORT` uses O(k) storage outside the input array and sortes in O(n + k) time. It works because sorting is permuting, and any permutation is the union of disjoint cyclic permutations. The procedure must guard against processing an element that it has already moved within a cyclic permutation, as processing an element more than once can wreak havoc with the C array. The trick is to take advantage of the keys being 1 to k and negating each key when it is processed. When looking to start a cyclic permutation, the procedure checks the element’s sign. If positive, it starts the cycle. If negative, it skips over the element. At the end, all elements have been processed and therefore have negative keys. One additional Θ(n)-time pass over the elements restores the original positive key values. (If the keys were 0 to k, then instead of negating, the procedure could subtract k + 1 from each key to ensure negativity and then add back k + 1 at the end.)

<a id="b5"></a>

```
IN-PLACE-COUNTING-SORT(A, n, k)
  let C[1 : k] be a new array
  for i = 1 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] now contains the number of elements equal to i.
  for i = 2 to k
    C[i] = C[i] + C[i − 1]
  // C[i] now contains the number of elements less than or equal to i.
  for j = n downto 1
    x = A[j]
    if x > 0  // new element, start a cycle
      pos = C[x]
      while pos ≠ j  // cycle continues until it comes back to j
        y = A[pos]  // next element in cycle
        A[pos] = −x  // put this element where it belongs, negated
        C[x] = C[x] − 1
        x = y  // prepare for next element in cycle
        pos = C[x]
      A[pos] = −x  // process last element in cycle
      C[x] = C[x] − 1
  for j = 1 to n
    A[j] = |A[j]|  // restore positive values
  return A
```

<a id="b6"></a>

This algorithm is not stable. If the input is ⟨2<sub>1</sub>, 2<sub>2</sub>, 2<sub>3</sub>, 1<sub>1</sub>⟩, where subscripts show the order of equal keys in the input, this algorithm produces the output

<a id="b7"></a>

$$
\langle 1_{1},\allowbreak  2_{2},\allowbreak  2_{3},\allowbreak  2_{1}\rangle .
$$
