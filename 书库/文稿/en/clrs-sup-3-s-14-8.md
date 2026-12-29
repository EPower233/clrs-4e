# Solution to Problem 14-8

Source pages 206–209 · [中文](../zh/clrs-sup-3-s-14-8.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b42)

<a id="b0"></a>

<strong><em>a.</em></strong> Let us set up a recurrence for the number of valid seams as a function of m. Suppose we are in the process of carving out a seam row by row, starting from the first row. Let the last pixel carved out be A\[i, j\]. How many choices do we have for the pixel in row i + 1 such that the pixel continues the seam? If the last pixel A\[i, j\] is in the first or last column (j = 1 or j = n), then there are two choices for the next pixel. When j = 1, the two choices for the next pixel are A\[i + 1, j\] and A\[i + 1, j + 1\]. When j = n, the two choices for the next pixel are A\[i + 1, j − 1\] and A\[i + 1, j\]. Otherwise—when the last pixel is not in the first or last column—there are three choices for the next pixel: A\[i + 1, j − 1\], A\[i + 1, j\], and A\[i + 1, j + 1\]. Thus, for a general pixel A\[i, j\], there are at least two possible choices for a pixel p in the next row such that p continues a seam ending in A\[i, j\]. Let T(i) denote the number of possible seams from row 1 to row i. Then, we have T(1) = n (since the seam can start at any column in row 1) and T(i) ≥ 2T(i − 1) for i &gt; 1.

<a id="b1"></a>

We guess that T(i) ≥ n2<sup>i −1</sup>, which we verify by direct substitution. We have T(1) = n ≥ n ⋅ 2<sup>0</sup>, and for i &gt; 1, we have

<a id="b2"></a>

$$
\begin{aligned}T(i)&\ge2T(i-1)\\&\ge2\cdot n2^{i-2}\\&=n2^{i-1}.\end{aligned}
$$

<a id="b3"></a>

Thus, the total number T(m) of seams is at least n2<sup>m−1</sup>. We conclude that the number of seams grows at least exponentially in m.

<a id="b4"></a>

<strong><em>b.</em></strong> As proved in the previous part, it is infeasible to systematically check every seam, since the number of possible seams grows exponentially.

<a id="b5"></a>

The structure of the problem allows us to build the solution row by row. Consider a pixel A\[i, j\]. We ask the question: “If i were the first row of the picture, what is the minimum disruptive measure of seams that start with the pixel A\[i, j\]?”

<a id="b6"></a>

Let S<sup>∗</sup> be a seam of minimum disruptive measure among all seams that start with pixel A\[i, j\]. Let A\[i + 1, p\], where p ∈ {j − 1, j, j + 1}, be the pixel of S<sup>∗</sup> in the next row. Let S′ be the sub-seam of S<sup>∗</sup> that starts with A\[i + 1, p\]. We claim that S′ has the minimum disruptive measure among seams that start with A\[i + 1, p\]. Why? Suppose there exists another seam S′′ that starts with A\[i + 1, p\] and has disruptive measure less than that of S′. By using S′′ as the sub-seam instead of S′, we can obtain another seam that starts with A\[i, j\] and has a disruptive measure which is less than that of S<sup>∗</sup>. Thus, we obtain a contradiction to our assumption that S<sup>∗</sup> is a seam of minimum disruptive measure.

<a id="b7"></a>

Let <em>disr</em>\[i, j\] be the value of the minimum disruptive measure among all seams that start with pixel A\[i, j\]. For row m, the seam with the minimum disruptive measure consists of just one point. We can now state a recurrence for <em>disr</em>\[i, j\] as follows. In the base case, <em>disr</em>\[m, j\] = d\[m, j\] for j = 1, 2, …, n. In the recursive case, for j = 1, 2, …, n,

<a id="b8"></a>

<em>disr</em>\[i, j\] = d\[i, j\] + min {<em>disr</em>\[i + 1, j + k\]: k ∈ K},

<a id="b9"></a>

where the set K of index offsets is

<a id="b10"></a>

$$
K=\begin{cases}\{0,1\}&\text{if }j=1,\\\{-1,0,1\}&\text{if }1<j<n,\\\{-1,0\}&\text{if }j=n.\end{cases}
$$

<a id="b11"></a>

Since every seam has to start with a pixel of the first row, we simply find the minimum <em>disr</em>\[1, j\] for pixels in the first row to obtain the minimum disruptive measure.

<a id="b12"></a>

```
COMPRESS-IMAGE(d, m, n)
  let disr[1 : m, 1 : n] and next[1 : m, 1 : n] be new tables
  for j = 1 to n
    disr[m, j] = d[m, j]
  for i = m − 1 downto 1
    for j = 1 to n
      if j == 1
        low = 0
      else low = −1
      if j == n
        high = 0
      else high = 1
      min-neighbor-disruption = ∞
      for k = low to high
        if disr[i + 1, j + k] < min-neighbor-disruption
          min-neighbor-disruption = disr[i + 1, j + k]
          next[i, j] = j + k
      disr[i, j] = min-neighbor-disruption + d[i, j]
  min-overall-disruption = ∞
  column = 1
  for j = 1 to n
    if disr[1, j] < min-overall-disruption
      min-overall-disruption = disr[1, j]
      column = j
  print “The minimum value of the disruptive measure is ”
      min-overall-disruption
  for i = 1 to m
    print “cut point at ” (i, column)
    column = next[i, column]
```

<a id="b13"></a>

The procedure `COMPRESS-IMAGE` is simply an implementation of this recurrence in a bottom-up fashion.

<a id="b14"></a>

It first initializes the base cases, which are the cases when row i = m. The minimum disruptive measure for the base cases is simply d\[m, j\] fpr column

<a id="b15"></a>

$$
j = 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  n .
$$

<a id="b16"></a>

The next <strong>for</strong> loop runs down from m − 1 to 1. Thus, <em>disr</em>\[i + 1, j\] is already available before computing <em>disr</em>\[i, j\] for the pixels of row i.

<a id="b17"></a>

The assignments to <em>low</em> and <em>high</em> allow the index offset k to range over the correct set K from above. The code sets <em>low</em> to 0 when j = 1 and to −1 when j &gt; 1, and it sets <em>high</em> to 0 when j = n and to 1 when j &lt; n. The innermost <strong>for</strong> loop finds the minimum value of <em>disr</em>\[i + 1, j + k\] for all k ∈ K. Then the code sets <em>disr</em>\[i, j\] to this minimum value plus the disruption d\[i, j\].

<a id="b18"></a>

The <em>next</em> table is for reconstructing the actual seam. For a given pixel, it records which pixel was used as the next pixel. Specifically, for a pixel A\[i, j\], if next\[i, j\] = p, where p ∈ {j − 1, j, j + 1}, then the next pixel of the seam is A\[i + 1, p\].

<a id="b19"></a>

The next <strong>for</strong> loop finds the minimum overall disruptive measure, which is over pixels in the first row. The procedure prints the minimum overall disruptive measure as the answer.

<a id="b20"></a>

The rest of the code reconstructs the actual seam, using the information stored in the <em>next</em> array.

<a id="b21"></a>

Noting that the innermost <strong>for</strong> loop runs over at most three values of k, we see that the running time of `COMPRESS-IMAGE` is O(mn). The space requirement is also O(mn).
