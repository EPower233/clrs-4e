# Solution to Problem 2-4

Source pages 42–44 · [中文](../zh/clrs-sup-2-s-2-4.md) · [目录](../目录.md)

[Question](clrs-2-problems.md#b28)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> The inversions are (1, 5), (2, 5), (3, 4), (3, 5), (4, 5). (Remember that inversions are specified by indices rather than by the values in the array.)

<a id="b2"></a>

<strong><em>b.</em></strong> The array with elements drawn from {1, 2, …, n} with the most inversions is ⟨n, n − 1, n − 2, …, 2, 1⟩. For all 1 ≤ i &lt; j ≤ n, there is an inversion (i, j). The number of such inversions is $\binom{n}{2}=n(n-1)/2$.

<a id="b3"></a>

<strong><em>c.</em></strong> Suppose that the array A starts out with an inversion (k, i). Then k &lt; i and A\[k\] &gt; A\[i\]. At the time that the outer <strong>for</strong> loop of lines 1–8 sets key = A\[i\], the value that started in A\[k\] is still somewhere to the left of A\[i\]. That is, it’s in A\[j\], where 1 ≤ j &lt; i, and so the inversion has become (j, i). Some iteration of the <strong>while</strong> loop of lines 5–7 moves A\[j\] one position to the right. Line 8 will eventually drop <em>key</em> to the left of this element, thus eliminating the inversion. Because line 5 moves only elements that are greater than <em>key</em>, it moves only elements that correspond to inversions. In other words, each iteration of the <strong>while</strong> loop of lines 5–7 corresponds to the elimination of one inversion.

<a id="b4"></a>

<strong><em>d.</em></strong> We follow the hint and modify merge sort to count the number of inversions in Θ(n lg n) time.

<a id="b5"></a>

To start, let us define a <strong><em>merge-inversion</em></strong> as a situation within the execution of merge sort in which the `MERGE` procedure, after copying A\[p: q\] to L and A\[q + 1: r\] to R, has values x in L and y in R such that x &gt; y. Consider an inversion (i, j), and let x = A\[i\] and y = A\[j\], so that i &lt; j and x &gt; y. We claim that if we were to run merge sort, there would be exactly one merge-inversion involving x and y. To see why, observe that the only way in which array elements change their positions is within the `MERGE` procedure. Moreover, since `MERGE` keeps elements within L in the same relative order to each other, and correspondingly for R, the only way in which two elements can change their ordering relative to each other is for the greater one to appear in L and the lesser one to appear in R. Thus, there is at least one merge-inversion involving x and y. To see that there is exactly one such merge-inversion, observe that after any call of `MERGE` that involves both x and y, they are in the same sorted subarray and will therefore both appear in L or both appear in R in any given call thereafter. Thus, we have proven the claim.

<a id="b6"></a>

We have shown that every inversion implies one merge-inversion. In fact, the correspondence between inversions and merge-inversions is one-to-one. Suppose we have a merge-inversion involving values x and y, where x originally was A\[i\] and y was originally A\[j\]. Since we have a merge-inversion, x &gt; y. And since x is in L and y is in R, x must be within a subarray preceding the subarray containing y. Therefore x started out in a position i preceding y’s original position j, and so (i, j) is an inversion.

<a id="b7"></a>

Having shown a one-to-one correspondence between inversions and merge-inversions, it suffices for us to count merge-inversions.

<a id="b8"></a>

Consider a merge-inversion involving y in R. Let z be the smallest value in L that is greater than y. At some point during the merging process, z and y will be the “exposed” values in L and R, i.e., we will have z = L\[i\] and y = R\[j\] in line 13 of `MERGE`. At that time, there will be merge-inversions involving y and L\[i\], L\[i + 1\], L\[i + 2\], …, L\[n<sub>L</sub> − 1\], and these n<sub>L</sub> − i merge-inversions will be the only ones involving y. Therefore, we need to detect the first time that z and y become exposed during the `MERGE` procedure and add the value of n<sub>L</sub> − i at that time to the total count of merge-inversions.

<a id="b9"></a>

The following pseudocode, modeled on merge sort, works as we have just described. It also sorts the array A.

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

The initial call is `COUNT-INVERSIONS`(A, 1, n).

<a id="b13"></a>

In `MERGE-INVERSIONS`, whenever R\[j\] is exposed and a value greater than R\[j\] becomes exposed in the L array, we increase <em>inversions</em> by the number of remaining elements in L. Then because R\[j + 1\] becomes exposed, R\[j\] can never be exposed again.

<a id="b14"></a>

Since we have added only a constant amount of additional work to each procedure call and to each iteration of the last <strong>for</strong> loop of the merging procedure, the total running time of the above pseudocode is the same as for merge sort:

<a id="b15"></a>

$$
\Theta (n \lg  n) .
$$
