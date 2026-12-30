# Solution to Exercise 3.1-2

Source pages 24–25 · [中文](../zh/clrs-sup-3-s-3-1-2.md) · [目录](../目录.md)

[Question](clrs-3-1.md#b24)

<a id="b0"></a>

Recall the pseudocode for selection sort, from [Exercise 2.2-2](clrs-2-2.md#b42):

<a id="b1"></a>

```
SELECTION-SORT(A, n)
  for i = 1 to n − 1
    smallest = i
    for j = i + 1 to n
      if A[j] < A[smallest]
        smallest = j
    exchange A[i] with A[smallest]
```

<a id="b2"></a>

First, we show that `SELECTION-SORT`’s running time is O(n<sup>2</sup>). The outer loop iterates n − 1 times, regardless of the values being sorted. The inner loop iterates at most n − 1 times per iteration of the outer loop, and so the inner loop iterates at most (n − 1)(n − 1) times, which is less than n<sup>2</sup> times. Each iteration of the inner loop takes at most constant time, so that the total time spent in the inner loop is at most cn<sup>2</sup> for some constant c. Therefore, selection sort runs in O(n<sup>2</sup>) time in all cases.

<a id="b3"></a>

Next, we show that `SELECTION-SORT` takes Ω(n<sup>2</sup>) time. Consider what the procedure does to fill any position i, where i ≤ n/2. The procedure must examine each value to the right of position i. Since i ≤ n/2, that is, position i is in the leftmost half of the array, the procedure must examine at least every one of the n/2 positions in the rightmost half of the array. Thus, for each of the leftmost n/2 positions, it examines at least n/2 positions, so that at least n<sup>2</sup>/4 positions are examined in total. Therefore, the time taken by `SELECTION-SORT` is at least proportional to n<sup>2</sup>/4, which is Ω(n<sup>2</sup>).

<a id="b4"></a>

Since the running time of `SELECTION-SORT` is both O(n<sup>2</sup>) and Ω(n<sup>2</sup>), it is Θ(n<sup>2</sup>).
