# Solution to Problem 7-2

Source page 165 · [中文](../zh/clrs-sup-2-s-7-2.md) · [目录](../目录.md)

[Question](clrs-7-problems.md#b11)

<a id="b0"></a>

<strong><em>a.</em></strong> If all elements are equal, then when `PARTITION` returns, q = r and all elements in A\[p: q − 1\] are equal. We get the recurrence T(n) = T(n − 1) + Θ(n) for the running time, and so T(n) = Θ(n<sup>2</sup>).

<a id="b1"></a>

<strong><em>b.</em></strong> The `PARTITION`′ procedure here chooses A\[p\] as the pivot, instead of A\[r\]:

<a id="b2"></a>

```
PARTITION′(A, p, r)
  x = A[p]
  i = p
  h = p
  for j = p + 1 to r
    // Invariant: A[p : i − 1] < x, A[i : h] = x, A[h + 1 : j − 1] > x, A[j : r] unknown.
    if A[j] < x
      y = A[j]
      A[j] = A[h + 1]
      A[h + 1] = A[i]
      A[i] = y
      i = i + 1
      h = h + 1
    elseif A[j] == x
      exchange A[h + 1] with A[j]
      h = h + 1
  return (i, h)
```

<a id="b3"></a>

<strong><em>c.</em></strong> `RANDOMIZED-PARTITION`′ is the same as `RANDOMIZED-PARTITION`, but with the call to `PARTITION` replaced by a call to `PARTITION`′.

<a id="b4"></a>

```
QUICKSORT′(A, p, r)
  if p < r
    (q, t) = RANDOMIZED-PARTITION′(A, p, r)
    QUICKSORT′(A, p, q − 1)
    QUICKSORT′(A, t + 1, r)
```

<a id="b5"></a>

<strong><em>d.</em></strong> Putting elements equal to the pivot in the same partition as the pivot can only help, because `QUICKSORT`′ does not recurse on elements equal to the pivot. Thus, the subproblem sizes with `QUICKSORT`′, even with equal elements, are no larger than the subproblem sizes with `QUICKSORT` when all elements are distinct.
