# Chapter notes

原版第 336–338 页 · [中文](../zh/clrs-9-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The worst-case linear-time median-finding algorithm was devised by Blum, Floyd, Pratt, Rivest, and Tarjan [\[62\]](clrs-bibliography-51.md#b11). The fast randomized version is due to Hoare [\[218\]](clrs-bibliography-201.md#b17). Floyd and Rivest [\[147\]](clrs-bibliography-101.md#b46) have developed an improved randomized version that partitions around an element recursively selected from a small sample of the elements.

<a id="b1"></a>

```
SELECT3(A, p, r, i)
 1  while (r – p + 1) mod 9 ≠ 0
 2      for j = p + 1 to r   // put the minimum into A[p]
 3          if A[p] > A[j]
 4              exchange A[p] with A[j]
 5      // If we want the minimum of A[p : r], we’re done.
 6      if i == 1
 7          return A[p]
 8      // Otherwise, we want the (i – 1)st element of A[p + 1 : r].
 9      p = p + 1
10      i = i – 1
11  g = (r – p + 1)/3   // number of 3-element groups
12  for j = p to p + g – 1   // run through the groups
13      sort 〈A[j], A[j + g], A[j + 2g]〉 in place
14  // All group medians now lie in the middle third of A[p : r].
15  g′ = g/3   // number of 3-element subgroups
16  for j = p + g to p + g + g′ – 1   // sort the subgroups
17      sort 〈A[j], A[j + g′], A[j + 2g′]〉 in place
18  // All subgroup medians now lie in the middle ninth of A[p : r].
19  // Find the pivot x recursively as the median of the subgroup medians.
20  x = SELECT3(A, p + 4g′, p + 5g′ – 1, ⌈g′/2⌉)
21  q = PARTITION-AROUND(A, p, r, x)   // partition around the pivot
22  // The rest is just like lines 19–24 of SELECT.
23  k = q – p + 1
24  if i == k
25      return A[q]   // the pivot value is the answer
26  elseif i < k
27      return SELECT3(A, p, q – 1, i)
28  else return SELECT3(A, q + 1, r, i – k)
```

<a id="b2"></a>

It is still unknown exactly how many comparisons are needed to determine the median. Bent and John [\[48\]](clrs-bibliography.md#b47) gave a lower bound of 2<em>n</em> comparisons for median finding, and Schönhage, Paterson, and Pippenger [\[397\]](clrs-bibliography-351.md#b46) gave an upper bound of 3<em>n</em>. Dor and Zwick have improved on both of these bounds. Their upper bound [\[123\]](clrs-bibliography-101.md#b22) is slightly less than 2.95<em>n</em>, and their lower bound [\[124\]](clrs-bibliography-101.md#b23) is (2 + <em>ϵ</em>)<em>n</em>, for a small positive constant <em>ϵ</em>, thereby improving slightly on related work by Dor et al. [\[122\]](clrs-bibliography-101.md#b21). Paterson [\[354\]](clrs-bibliography-351.md#b3) describes some of these results along with other related work.

<a id="b3"></a>

[Problem 9-6](clrs-9-problems.md#b42) was inspired by a paper by Chen and Dumitrescu [\[84\]](clrs-bibliography-51.md#b33).

<a id="b4"></a>

> [<sup>1</sup>](../../original/0.pdf#page=312) As in the footnote on page 182, you can enforce the assumption that the numbers are distinct by converting each input value <em>A</em>\[<em>i</em>\] to an ordered pair (<em>A</em>\[<em>i</em>\], <em>i</em>) with (<em>A</em>\[<em>i</em>\], <em>i</em>) &lt; (<em>A</em>\[<em>j</em>\], <em>j</em>) if either <em>A</em>\[<em>i</em>\] &lt; <em>A</em>\[<em>j</em>\] or <em>A</em>\[<em>i</em>\] = <em>A</em>\[<em>j</em>\] and <em>i</em> &lt; <em>j</em>.

<a id="b5"></a>

> [<sup>2</sup>](../../original/0.pdf#page=329) We could also use the Akra-Bazzi method from [Section 4.7](clrs-4-7.md), which involves calculus, to solve this recurrence. Indeed, a similar recurrence (4.24) on page 117 was used to illustrate that method.
