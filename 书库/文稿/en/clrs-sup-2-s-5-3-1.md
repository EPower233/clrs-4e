# Solution to Exercise 5.3-1

Source page 118 · [中文](../zh/clrs-sup-2-s-5-3-1.md) · [目录](../目录.md)

[Question](clrs-5-3.md#b31)

<a id="b0"></a>

Here’s the rewritten procedure:

<a id="b1"></a>

```
RANDOMLY-PERMUTE(A, n)
  swap A[1] with A[RANDOM(1, n)]
  for i = 2 to n
    swap A[i] with A[RANDOM(i, n)]
```

<a id="b2"></a>

The loop invariant becomes

<a id="b3"></a>

> <strong>Loop invariant:</strong> Just prior to the iteration of the <strong>for</strong> loop for each value of i = 2, …, n, for each possible (i − 1)-permutation, the subarray A\[1: i − 1\] contains this (i − 1)-permutation with probability (n − i + 1)!/n!.

<a id="b4"></a>

The maintenance and termination parts remain the same. The initialization part is for the subarray A\[1: 1\], which contains any 1-permutation with probability

<a id="b5"></a>

$$
\frac{(n - 1)!}{n!} = \frac{1}{n} .
$$
