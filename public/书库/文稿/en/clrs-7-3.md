# 7.3 A randomized version of quicksort

Source pages 267–268 · [中文](../zh/clrs-7-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-7-4.md#b0) · [Manual](clrs-sup-2-l-7-4.md#b0)

参校 · 中文第 3 版 · 7.3 快速排序的随机化版本 · 第 114 页

<a id="b0"></a>

In exploring the average-case behavior of quicksort, we have assumed that all permutations of the input numbers are equally likely. This assumption does not always hold, however, as, for example, in the situation laid out in the premise for [Exercise 7.2-4](clrs-7-2.md#b29). [Section 5.3](clrs-5-3.md) showed that judicious randomization can sometimes be added to an algorithm to obtain good expected performance over all inputs. For quicksort, randomization yields a fast and practical algorithm. Many software libraries provide a randomized version of quicksort as their algorithm of choice for sorting large data sets.

<a id="b1"></a>

In [Section 5.3](clrs-5-3.md), the RANDOMIZED-HIRE-ASSISTANT procedure explicitly permutes its input and then runs the deterministic HIRE-ASSISTANT procedure. We could do the same for quicksort as well, but a different randomization technique yields a simpler analysis. Instead of always using <em>A</em>\[<em>r</em>\] as the pivot, a randomized version randomly chooses the pivot from the subarray <em>A</em>\[<em>p</em> : <em>r</em>\], where each element in <em>A</em>\[<em>p</em> : <em>r</em>\] has an equal probability of being chosen. It then exchanges that element with <em>A</em>\[<em>r</em>\] before partitioning. Because the pivot is chosen randomly, we expect the split of the input array to be reasonably well balanced on average.

<a id="b2"></a>

The changes to PARTITION and QUICKSORT are small. The new partitioning procedure, RANDOMIZED-PARTITION, simply swaps before performing the partitioning. The new quicksort procedure, RANDOMIZED-QUICKSORT, calls RANDOMIZED-PARTITION instead of PARTITION. We’ll analyze this algorithm in the next section.

<a id="b3"></a>

```
RANDOMIZED-PARTITION(A, p, r)
1  i = RANDOM(p, r)
2  exchange A[r] with A[i]
3  return PARTITION(A, p, r)
```

<a id="b4"></a>

```
RANDOMIZED-QUICKSORT(A, p, r)
1  if p < r
2      q = RANDOMIZED-PARTITION(A, p, r)
3      RANDOMIZED-QUICKSORT(A, p, q – 1)
4      RANDOMIZED-QUICKSORT(A, q + 1, r)
```

<a id="b5"></a>

### Exercises

<a id="b6"></a>

<strong>7.3-1</strong> Why do we analyze the expected running time of a randomized algorithm and not its worst-case running time?

[Solution](clrs-sup-3-s-7-3-1.md#b0) · [Manual](clrs-sup-2-s-7-3-1.md#b0)

<a id="b7"></a>

<strong>7.3-2</strong> When RANDOMIZED-QUICKSORT runs, how many calls are made to the random-number generator RANDOM in the worst case? How about in the best case? Give your answer in terms of Θ-notation.

[Solution](clrs-sup-3-s-7-3-2.md#b0) · [Manual](clrs-sup-2-s-7-3-2.md#b0)
