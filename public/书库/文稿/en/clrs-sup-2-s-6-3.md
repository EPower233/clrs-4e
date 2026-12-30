# Solution to Problem 6-3

Source pages 148–151 · [中文](../zh/clrs-sup-2-s-6-3.md) · [目录](../目录.md)

[Question](clrs-6-problems.md#b12)

<a id="b0"></a>

<strong><em>a.</em></strong> There are many ways to arrange these elements in a Young tableau. Here are three of them:

<a id="b1"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 9 | 12 |
| 4 | 8 | 14 | ∞ |
| 5 | ∞ | ∞ | ∞ |
| 16 | ∞ | ∞ | ∞ |

<a id="b2"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 3 | 4 | 5 |
| 8 | 9 | ∞ | ∞ |
| 12 | 14 | ∞ | ∞ |
| 16 | ∞ | ∞ | ∞ |

<a id="b3"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 2 | 4 | 12 | ∞ |
| 3 | 5 | 16 | ∞ |
| 8 | 14 | ∞ | ∞ |
| 9 | ∞ | ∞ | ∞ |

<a id="b4"></a>

<strong><em>b.</em></strong> In a Young tableau, each row and each column is in nondecreasing order. If an entry of a row is ∞, then all entries to its right must also be ∞. Likewise, if an entry of a column is ∞, then all entries below it must also be ∞. Therefore, if Y \[1, 1\] = ∞, then the rest of row 1 must be ∞. Since columns 1 through n in row 1 are ∞, columns 1 through n must be ∞ in all rows. Hence, the Young tableau Y is emmpty.

<a id="b5"></a>

The argument goes the other way if Y \[m, n\] &lt; ∞. Each entry in row m must be finite. Because each entry in every column of row m is finite, each entry in every column of every row is finite, so that Young tableau Y is full.

<a id="b6"></a>

<strong><em>c.</em></strong> `MAX-HEAPIFY` compares a heap element with its children and, if either of the children is greater than the element, swaps the greater of the children with the heap element and recurses on that child’s position. The procedure `SINK` follows the same idea, but instead of children of a node, it looks at the neighboring elements to the right and below of element Y \[i, j\] and uses the smaller of the two.

<a id="b7"></a>

```
SINK(Y, i, j, m, n)
  if i < m
    below = Y [i + 1, j]
  else below = ∞
  if j < n
    right = Y [i, j + 1]
  else right = ∞
  if min {below, right} < ∞
    if below < right
      exchange Y [i, j] with Y [i + 1, j]
      SINK(A, i + 1, j, m, n)
    else exchange Y [i, j] with Y [i, j + 1]
      SINK(A, i, j + 1, m, n)
```

<a id="b8"></a>

`EXTRACT-MIN` saves the element in Y \[1, 1\] in a local variable, places ∞ into Y \[1, 1\], calls `SINK` to let this ∞ “sink down” into the Young tableau, and returns the saved value. Before making any changes, however, it checks for the error condition of an empty Young tableau.

<a id="b9"></a>

```
EXTRACT-MIN(Y, m, n)
  min = Y [1, 1]
  if min == ∞
    error “Young tableau is empty”
  Y [1, 1] = ∞
  SINK(Y, 1, 1)
  return min
```

<a id="b10"></a>

Clearly, `EXTRACT-MIN` runs in O(1) time plus the time for `SINK`. To see that `SINK` runs in O(m + n) time, observe that each recursive call moves either down by one row or to the right by one column. It must get to Y \[m, n\] after at most (m − 1) + (n − 1) recursive calls. Since each call takes O(1) time plus the time for the recursive calls, the total time for `SINK` is O(m + n). In general, the call `SINK`(Y, i, j, m, n) takes O(m + n − (i + j)) time.

<a id="b11"></a>

<strong><em>d.</em></strong> If the Young tableau Y is not full, then Y \[m, n\] = ∞. `INSERT` works by inserting the new element k in Y \[m, n\] and then letting it float up and/or to the left. The procedure `FLOAT` is analogous to `SINK`, replacing ∞ by −∞ and going up instead of down and left instead of right.

<a id="b12"></a>

```
INSERT(Y, k, m, n)
  if Y [m.n] ≠ ∞
    error “Young tableau is full”
  Y [m, n] = k
  FLOAT(Y, m, n)
```

<a id="b13"></a>

```
FLOAT(Y, i, j)
  if i > 1
    above = Y [i − 1, j]
  else above = −∞
  if j > 1
    left = Y [i, j − 1]
  else left = −∞
  if max {above, left} > −∞
    if above > left
      exchange Y [i, j] with Y [i − 1, j]
      FLOAT(Y, i − 1, j)
    else exchange Y [i, j] with Y [i, j − 1]
      FLOAT(Y, i, j − 1)
```

<a id="b14"></a>

Just as `SINK` runs in O(m + n) time, so does `FLOAT`, since each recursive call decrements either i or j.

<a id="b15"></a>

<strong><em>e.</em></strong> To sort n<sup>2</sup> numbers in O(n<sup>3</sup>) with a Young tableau:

<a id="b16"></a>

1\. Create an empty n × n Young tableau. Time: Θ(n<sup>2</sup>).

<a id="b17"></a>

2\. Call `INSERT` for each of the n<sup>2</sup> numbers. Time: O(n<sup>3</sup>).

<a id="b18"></a>

3\. Create an index l into the output array, and initialize it to 1. Time: Θ(1), or O(n) if the output array needs to be created.

<a id="b19"></a>

4\. Call `EXTRACT-MIN` n<sup>2</sup> times, placing each returned number into index l of the output array, then incrementing l. Time: O(n<sup>3</sup>).

<a id="b20"></a>

Total time: O(n<sup>3</sup>).

<a id="b21"></a>

<strong><em>f.</em></strong> The following procedure returns either the position (i, j) of the number k in Young tableau Y, or `NIL` if k does not appear in Y.

<a id="b22"></a>

```
SEARCH(Y, k, m, n)
  i = 1
  j = n
  while i ≤ m and j ≥ 1
    if k == Y [i, j]
      return (i, j)
    elseif k < Y [i, j]
      j = j − 1
    else i = i + 1
  return NIL
```

<a id="b23"></a>

The `SEARCH` procedure maintains the following loop invariant:

<a id="b24"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the <strong>while</strong> loop, Y \[i′, j′\] ≠ k for all i′ &lt; i or j′ &gt; j.

<a id="b25"></a>

Pictorially, the loop invariant looks like this:

<a id="b26"></a>

![Diagram from Solution to Problem 6-3](../../assets/supfig/c150.svg)

<a id="b27"></a>

<strong>Initialization:</strong> Initially, i = 1 and j = n, so that no row numbers are less than i and no column numbers are greater than j. That is, {Y \[i′, j′\]: i′ &lt; i and j′ &gt; j} is an empty set.

<a id="b28"></a>

<strong>Maintenance:</strong> If k &lt; Y \[i, j\], then as the figure shows, k &lt; Y \[i′, j\] for all i′ &gt; i. The section labeled “≥ Y \[i, j\]” contains only numbers that are greater than k. Therefore, this section can be ruled out. Decrementing j does so and maintains the loop invariant for the next iteration. If instead, k &gt; Y \[i, j\], then k &gt; Y \[i, j′\] for all j′ &lt; j, so that the section labeled “≤ Y \[i, j\]” contains only numbers that are less than k. Thus, this section can be ruled out, and incrementing i does so, maintaining the loop invariant for the next iteration.

<a id="b29"></a>

<strong>Termination:</strong> The loop terminates for one of three reasons. If k = Y \[i, j\], then `SEARCH` returns (i, j), having found an element equal to k. If i &gt; m, then all rows have been determined to contain only numbers not equal to k. In other words, no row contains a number equal to k. The loop terminates, and the procedure returns `NIL`. Likewise, if j &lt; 1, then all columns have been determined to contain only numbers not equal to k, i.e., no column contains a number equal to k. As in the case for i &gt; m, the loop terminates, and the procedure returns `NIL`. The loop is guaranteed to terminate, since each iteration either increments i or decrements j.

<a id="b30"></a>

The `SEARCH` procedure runs in O(m + n) time, since in the worst case, the <strong>while</strong> loop increments i m times and decrements j n times, with each iteration taking O(1) time.
