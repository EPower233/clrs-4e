# Solution to Exercise 7.1-2

Source page 160 · [中文](../zh/clrs-sup-2-s-7-1-2.md) · [目录](../目录.md)

[Question](clrs-7-1.md#b28)

<a id="b0"></a>

If all the elements in subarray A\[p: r\] have the same value, then the test in line 4 of `PARTITION` evaluates to true every time. When the <strong>for</strong> loop of lines 3–6 terminates, all elements other than the pivot will be in the subarray A\[p: i\], where i = r − 1. Line 7 leaves the pivot in A\[r\], and line 8 returns r as the pivot index. The result is unbalanced partitioning.

<a id="b1"></a>

One way to make the partition balanced when all elements in A\[p: r\] are equal is to check specifically for this case before moving elements around, and just return the index ⌊(p + r)/2⌋ if all elements are equal.

<a id="b2"></a>

Another way, which does not require a check beforehand, is to keep a flag saying which partition elements equal to the pivot go into, flipping the value of the flag each time the procedure finds an element equal to the pivot. Here is pseudocode:

<a id="b3"></a>

```
PARTITION(A, p, r)
  x = A[r]
  i = p − 1
  flag = LEFT
  for j = p to r − 1
    if A[j] < x or (A[j] == x and flag == LEFT)
      if A[j] == x
        flag = RIGHT
      i = i + 1
      exchange A[i] with A[j]
    elseif A[j] == x
      flag = left
  exchange A[i + 1] with A[r]
  return i + 1
```
