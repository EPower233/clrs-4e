# Solution to Problem 14-3

Source pages 197–199 · [中文](../zh/clrs-sup-3-s-14-3.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b5)

<a id="b0"></a>

Taking the book’s hint, we sort the points by x-coordinate, left to right, in O(n lg n) time. Let the sorted points be, left to right, ⟨p<sub>1</sub>, p<sub>2</sub>, p<sub>3</sub>, …, p<sub>n</sub>⟩. Therefore, p<sub>1</sub> is the leftmost point and p<sub>n</sub> is the rightmost.

<a id="b1"></a>

We define as our subproblems paths of the following form, which we call bitonic paths. A <strong><em>bitonic path</em></strong> P<sub>i, j</sub>, where i ≤ j, includes all points p<sub>1</sub>, p<sub>2</sub>, …, p<sub>j</sub>; it starts at some point p<sub>i</sub>, goes strictly left to point p<sub>1</sub>, and then goes strictly right to point p<sub>j</sub>. By “going strictly left,” we mean that each point in the path has a lower x-coordinate than the previous point. Looked at another way, the indices of the sorted points form a strictly decreasing sequence. Likewise, “going strictly right” means that the indices of the sorted points form a strictly increasing sequence. Moreover, P<sub>i, j</sub> contains all the points p<sub>1</sub>, p<sub>2</sub>, p<sub>3</sub>, …, p<sub>j</sub>. Note that p<sub>j</sub> is the rightmost point in P<sub>i, j</sub> and is on the rightgoing subpath. The leftgoing subpath may be degenerate, consisting of just p<sub>1</sub>.

<a id="b2"></a>

Let us denote the euclidean distance between any two points p<sub>i</sub> and p<sub>j</sub> by |p<sub>i</sub>p<sub>j</sub>|. And let us denote by b\[i, j\], for 1 ≤ i ≤ j ≤ n, the length of the shortest bitonic path P<sub>i, j</sub>. Since the leftgoing subpath may be degenerate, we can easily compute all values b\[1, j\]. The only value of b\[i, i\] that we will need is b\[n, n\], which is the length of the shortest bitonic tour. We have the following formulation of b\[i, j\] for

<a id="b3"></a>

$$
\begin{aligned}1\le i\le j\le n\mathpunct{:}&\\ b[1,2]&=|p_1p_2|,\\ b[i,j]&=b[i,j-1]+|p_{j-1}p_j|\quad\text{for }i<j-1,\\ b[j-1,j]&=\min\{b[k,j-1]+|p_kp_j|:1\le k<j-1\}.\end{aligned}
$$

<a id="b4"></a>

Why are these formulas correct? Any bitonic path ending at p<sub>2</sub> has p<sub>2</sub> as its rightmost point, so it consists only of p<sub>1</sub> and p<sub>2</sub>. Its length, therefore, is |p<sub>1</sub>p<sub>2</sub>|.

<a id="b5"></a>

Now consider a shortest bitonic path P<sub>i, j</sub>. The point p<sub>j −1</sub> is somewhere on this path. If it is on the rightgoing subpath, then it immediately preceeds p<sub>j</sub> on this subpath. Otherwise, it is on the leftgoing subpath, and it must be the rightmost point on this subpath, so that i = j − 1. In the first case, the subpath from p<sub>i</sub> to p<sub>j −1</sub> must be a shortest bitonic path P<sub>i, j −1</sub>, for otherwise we could use a cut-and-paste argument to come up with a shorter bitonic path than P<sub>i, j</sub>. (This is part of our optimal substructure.) The length of P<sub>i, j</sub>, therefore, is given by b\[i, j − 1\] + |p<sub>j −1</sub>p<sub>j</sub>|. In the second case, p<sub>j</sub> has an immediate predecessor p<sub>k</sub>, where k &lt; j − 1, on the rightgoing subpath. Optimal substructure again applies: the subpath from p<sub>k</sub> to p<sub>j −1</sub> must be a shortest bitonic path P<sub>k, j −1</sub>, for otherwise we could use cut-and-paste to come up with a shorter bitonic path than P<sub>i, j</sub>. (We have implicitly relied on paths having the same length regardless of which direction we traverse them.) Therefore, when k &lt; j − 1, the length of P<sub>i, j</sub> equals min {b\[k, j − 1\] + |p<sub>k</sub>p<sub>j</sub>|: 1 ≤ k &lt; j − 1}.

<a id="b6"></a>

We need to compute b\[n, n\]. In an optimal bitonic tour, one of the points adjacent to p<sub>n</sub> must be p<sub>n−1</sub>, giving

<a id="b7"></a>

$$
b[n,\allowbreak  n] = b[n - 1,\allowbreak  n] + |p_{n-1}p_{n}|.
$$

<a id="b8"></a>

To reconstruct the points on the shortest bitonic tour, we define r\[i, j\] to be the index of the immediate predecessor of p<sub>j</sub> on a shortest bitonic path P<sub>i, j</sub>. Because the immediate predecessor of p<sub>2</sub> on P<sub>1, 2</sub> is p<sub>1</sub>, we know that r\[1, 2\] must be 1. The pseudocode below shows how to compute b\[i, j\] and r\[i, j\]. It fills in only entries b\[i, j\] where 1 ≤ i ≤ n − 1 and i + 1 ≤ j ≤ n, or where i = j = n, and only entries r\[i, j\] where 1 ≤ i ≤ n − 2 and i + 2 ≤ j ≤ n.

<a id="b9"></a>

```
EUCLIDEAN-TSP(p, n)
  sort the points so that ⟨p₁, p₂, p₃, …, p_{n}⟩ are in order
      of increasing x-coordinate
  let b[1 : n, 2 : n] and r[1 : n − 1, 3 : n] be new tables
  b[1, 2] = |p₁p₂|
  for j = 3 to n
    for i = 1 to j − 2
      b[i, j] = b[i, j − 1] + |p_{j −1}p_{j}|
      r[i, j] = j − 1
    b[j − 1, j] = ∞
    for k = 1 to j − 2
      q = b[k, j − 1] + |p_{k}p_{j}|
      if q < b[j − 1, j]
        b[j − 1, j] = q
        r[j − 1, j] = k
  b[n, n] = b[n − 1, n] + |p_{n−1}p_{n}|
  return b and r
```

<a id="b10"></a>

To print out the tour found, start at p<sub>n</sub>, then print a leftgoing subpath that includes p<sub>n−1</sub>, from right to left, until arriving at p<sub>1</sub>. Then print right-to-left the remaining subpath, which does not include p<sub>n−1</sub>. For the example in [Figure 14.11](clrs-14-problems.md#b7)(b) on page 408, we wish to print the sequence p<sub>7</sub>, p<sub>6</sub>, p<sub>4</sub>, p<sub>3</sub>, p<sub>1</sub>, p<sub>2</sub>, p<sub>5</sub>. Our code is recursive. The right-to-left subpath is printed as it goes deeper into the recursion, and the left-to-right subpath is printed as it backs out. The initial call is `PRINT-TOUR`(r, p, n).

<a id="b11"></a>

```
PRINT-TOUR(r, p, n)
  print p_{n}
  print p_{n−1}
  k = r[n − 1, n]
  PRINT-PATH(r, p, k, n − 1)
  print p_{k}
```

<a id="b12"></a>

```
PRINT-PATH(r, p, i, j)
  if i < j
    k = r[i, j]
    if k ≠ i
      print p_{k}
    if k > 1
      PRINT-PATH(r, p, i, k)
  else k = r[j, i]
    if k > 1
      PRINT-PATH(r, p, k, j)
      print p_{k}
```

<a id="b13"></a>

The relative values of the parameters i and j in each call of `PRINT-PATH` indicate which subpath it’s working on. If i &lt; j, it’s on the right-to-left subpath, and if i &gt; j, it’s on the left-to-right subpath. The test for k ≠ i prevents it from printing p<sub>1</sub> an extra time, which could occur when it calls `PRINT-PATH`(r, p, 1, 2).

<a id="b14"></a>

The time to run `EUCLIDEAN-TSP` is O(n<sup>2</sup>) since the outer loop on j iterates n − 2 times and the inner loops on i and k each run at most n − 2 times. The sorting step at the beginning takes O(n lg n) time, which the loop times dominate. The time to run `PRINT-TOUR` is O(n), since each point is printed just once.
