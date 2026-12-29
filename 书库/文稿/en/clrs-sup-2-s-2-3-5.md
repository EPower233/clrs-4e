# Solution to Exercise 2.3-5

Source pages 36–37 · [中文](../zh/clrs-sup-2-s-2-3-5.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b59)

<a id="b0"></a>

The pseudocode for a recursive insertion sort is as follows:

<a id="b1"></a>

```
RECURSIVE-INSERTION-SORT(A, n)
  if n > 1
    RECURSIVE-INSERTION-SORT(A, n − 1)
    key = A[n]
    j = n − 1
    while j > 0 and A[j] > key
      A[j + 1] = A[j]
      j = j − 1
    A[j + 1] = key
```

<a id="b2"></a>

Since it takes Θ(n) time in the worst case to insert A\[n\] into the sorted array A\[1: n − 1\], we get the recurrence

<a id="b3"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{if }n=1,\\T(n-1)+\Theta(n)&\text{if }n>1.\end{cases}
$$

<a id="b4"></a>

Although the exercise does not ask you to solve this recurrence, its solution is

<a id="b5"></a>

$$
T(n) = \Theta (n^{2}) .
$$
