# 9.3 Selection in worst-case linear time

Source pages 324–332 · [中文](../zh/clrs-9-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 9.3 最坏情况为线性时间的选择算法 · 第 137 页

<a id="b0"></a>

We’ll now examine a remarkable and theoretically interesting selection algorithm whose running time is Θ(<em>n</em>) in the worst case. Although the RANDOMIZED-SELECT algorithm from [Section 9.2](clrs-9-2.md) achieves linear expected time, we saw that its running time in the worst case was quadratic. The selection algorithm presented in this section achieves linear time in the worst case, but it is not nearly as practical as RANDOMIZED-SELECT. It is mostly of theoretical interest.

<a id="b1"></a>

Like the expected linear-time RANDOMIZED-SELECT, the worst-case linear-time algorithm SELECT finds the desired element by recursively partitioning the input array. Unlike RANDOMIZED-SELECT, however, SELECT <em>guarantees</em> a good split by choosing a provably good pivot when partitioning the array. The cleverness in the algorithm is that it finds the pivot recursively. Thus, there are two invocations of SELECT: one to find a good pivot, and a second to recursively find the desired order statistic.

<a id="b2"></a>

The partitioning algorithm used by SELECT is like the deterministic partitioning algorithm PARTITION from quicksort (see [Section 7.1](clrs-7-1.md)), but modified to take the element to partition around as an additional input parameter. Like PARTITION, the PARTITION-AROUND algorithm returns the index of the pivot. Since it’s so similar to PARTITION, the pseudocode for PARTITION-AROUND is omitted.

<a id="b3"></a>

The SELECT procedure takes as input a subarray <em>A</em>\[<em>p</em> : <em>r</em>\] of <em>n</em> = <em>r</em> – <em>p</em> + 1 elements and an integer <em>i</em> in the range 1 ≤ <em>i</em> ≤ <em>n</em>. It returns the <em>i</em>th smallest element of <em>A</em>. The pseudocode is actually more understandable than it might appear at first.

<a id="b4"></a>

```
SELECT(A, p, r, i)
 1  while (r – p + 1) mod 5 ≠ 0
 2      for j = p + 1 to r   // put the minimum into A[p]
 3          if A[p] > A[j]
 4              exchange A[p] with A[j]
 5      // If we want the minimum of A[p : r], we’re done.
 6      if i == 1
 7          return A[p]
 8      // Otherwise, we want the (i – 1)st element of A[p + 1 : r].
 9      p = p + 1
10      i = i – 1
11  g = (r – p + 1)/5   // number of 5-element groups
12  for j = p to p + g – 1   // sort each group
13      sort 〈A[j], A[j + g], A[j + 2g], A[j + 3g], A[j + 4g]〉 in place
14  // All group medians now lie in the middle fifth of A[p : r].
15  // Find the pivot x recursively as the median of the group medians.
16  x = SELECT(A, p + 2g, p + 3g – 1, ⌈g/2⌉)
17  q = PARTITION-AROUND(A, p, r, x)   // partition around the pivot
18  // The rest is just like lines 3–9 of RANDOMIZED-SELECT.
19  k = q – p + 1
20  if i == k
21      return A[q]   // the pivot value is the answer
22  elseif i < k
23      return SELECT(A, p, q – 1, i)
24  else return SELECT(A, q + 1, r, i – k)
```

<a id="b5"></a>

The pseudocode starts by executing the <strong>while</strong> loop in lines 1–10 to reduce the number <em>r</em> – <em>p</em> + 1 of elements in the subarray until it is divisible by 5. The <strong>while</strong> loop executes 0 to 4 times, each time rearranging the elements of <em>A</em>\[<em>p</em> : <em>r</em>\] so that <em>A</em>\[<em>p</em>\] contains the minimum element. If <em>i</em> = 1, which means that we actually want the minimum element, then the procedure simply returns it in line 7. Otherwise, SELECT eliminates the minimum from the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] and iterates to find the (<em>i</em> – 1)st element in <em>A</em>\[<em>p</em> + 1 : <em>r</em>\]. Lines 9–10 do so by incrementing <em>p</em> and decrementing <em>i</em>. If the <strong>while</strong> loop completes all of its iterations without returning a result, the procedure executes the core of the algorithm in lines 11–24, assured that the number <em>r</em> – <em>p</em> + 1 of elements in <em>A</em>\[<em>p</em> : <em>r</em>\] is evenly divisible by 5.

<a id="b6"></a>

![Figure 9.3 The relationships between elements (shown as circles) immediately after line…](../../assets/clrs/i5433.jpg)

<a id="b7"></a>

<strong>[Figure 9.3](clrs-9-3.md#b6)</strong> The relationships between elements (shown as circles) immediately after line 17 of the selection algorithm SELECT. There are <em>g</em> = (<em>r</em> – <em>p</em> + 1)/5 groups of 5 elements, each of which occupies a column. For example, the leftmost column contains elements <em>A</em>\[<em>p</em>\], <em>A</em>\[<em>p</em> + <em>g</em>\], <em>A</em>\[<em>p</em> + 2<em>g</em>\], <em>A</em>\[<em>p</em> + 3<em>g</em>\], <em>A</em>\[<em>p</em> + 4<em>g</em>\], and the next column contains <em>A</em>\[<em>p</em> + 1\], <em>A</em>\[<em>p</em> + <em>g</em> + 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> + 1\]. The medians of the groups are red, and the pivot <em>x</em> is labeled. Arrows go from smaller elements to larger. The elements on the blue background are all known to be less than or equal to <em>x</em> and cannot fall into the high side of the partition around <em>x</em>. The elements on the yellow background are known to be greater than or equal to <em>x</em> and cannot fall into the low side of the partition around <em>x</em>. The pivot <em>x</em> belongs to both the blue and yellow regions and is shown on a green background. The elements on the white background could lie on either side of the partition.

<a id="b8"></a>

The next part of the algorithm implements the following idea, illustrated in [Figure 9.3](clrs-9-3.md#b6). Divide the elements in <em>A</em>\[<em>p</em> : <em>r</em>\] into <em>g</em> = (<em>r</em> – <em>p</em> + 1)/5 groups of 5 elements each. The first 5-element group is

<a id="b9"></a>

〈<em>A</em>\[<em>p</em>\], <em>A</em>\[<em>p</em> + <em>g</em>\], <em>A</em>\[<em>p</em> + 2<em>g</em>\], <em>A</em>\[<em>p</em> + 3<em>g</em>\], <em>A</em>\[<em>p</em> + 4<em>g</em>\]〉,

<a id="b10"></a>

the second is 〈<em>A</em>\[<em>p</em> + 1\], <em>A</em>\[<em>p</em> + <em>g</em> + 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> + 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> + 1\]〉,

<a id="b11"></a>

and so forth until the last, which is

<a id="b12"></a>

〈<em>A</em>\[<em>p</em> + <em>g</em> – 1\], <em>A</em>\[<em>p</em> + 2<em>g</em> – 1\], <em>A</em>\[<em>p</em> + 3<em>g</em> – 1\], <em>A</em>\[<em>p</em> + 4<em>g</em> – 1\], <em>A</em>\[<em>r</em>\]〉.

<a id="b13"></a>

(Note that <em>r</em> = <em>p</em> + 5<em>g</em> – 1.) Line 13 puts each group in order using, for example, insertion sort ([Section 2.1](clrs-2-1.md)), so that for <em>j</em> = <em>p</em>, <em>p</em> + 1, … , <em>p</em> + <em>g</em> – 1, we have

<a id="b14"></a>

A\[<em>j</em>\] ≤ <em>A</em>\[<em>j</em> + <em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 2<em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 3<em>g</em>\] ≤ <em>A</em>\[<em>j</em> + 4<em>g</em>\].

<a id="b15"></a>

Each vertical column in [Figure 9.3](clrs-9-3.md#b6) depicts a sorted group of 5 elements. The median of each 5-element group is <em>A</em>\[<em>j</em> + 2<em>g</em>\], and thus all the 5-element medians, shown in red, lie in the range <em>A</em>\[<em>p</em> + 2<em>g</em> : <em>p</em> + 3<em>g</em> – 1\].

<a id="b16"></a>

Next, line 16 determines the pivot <em>x</em> by recursively calling SELECT to find the median (specifically, the ⌈<em>g</em>/2⌉th smallest) of the <em>g</em> group medians. Line 17 uses the modified PARTITION-AROUND algorithm to partition the elements of <em>A</em>\[<em>p</em> : <em>r</em>\] around <em>x</em>, returning the index <em>q</em> of <em>x</em>, so that <em>A</em>\[<em>q</em>\] = <em>x</em>, elements in <em>A</em>\[<em>p</em> : <em>q</em>\] are all at most <em>x</em>, and elements in <em>A</em>\[<em>q</em> : <em>r</em>\] are greater than or equal to <em>x</em>.

<a id="b17"></a>

The remainder of the code mirrors that of RANDOMIZED-SELECT. If the pivot <em>x</em> is the <em>i</em>th largest, the procedure returns it. Otherwise, the procedure recursively calls itself on either <em>A</em>\[<em>p</em> : <em>q</em> – 1\] or <em>A</em>\[<em>q</em> + 1 : <em>r</em>\], depending on the value of <em>i</em>.

<a id="b18"></a>

Let’s analyze the running time of SELECT and see how the judicious choice of the pivot <em>x</em> plays into a guarantee on its worst-case running time.

<a id="b19"></a>

> <strong><em>Theorem 9.3</em></strong>

<a id="b20"></a>

The running time of SELECT on an input of <em>n</em> elements is Θ(<em>n</em>).

<a id="b21"></a>

<strong><em>Proof</em></strong> Define <em>T</em> (<em>n</em>) as the worst-case time to run SELECT on any input subarray <em>A</em>\[<em>p</em> : <em>r</em>\] of size at most <em>n</em>, that is, for which <em>r</em> – <em>p</em> + 1 ≤ <em>n</em>. By this definition, <em>T</em> (<em>n</em>) is monotonically increasing.

<a id="b22"></a>

We first determine an upper bound on the time spent outside the recursive calls in lines 16, 23, and 24. The <strong>while</strong> loop in lines 1–10 executes 0 to 4 times, which is <em>O</em>(1) times. Since the dominant time within the loop is the computation of the minimum in lines 2–4, which takes Θ(<em>n</em>) time, lines 1–10 execute in <em>O</em>(1) · Θ(<em>n</em>) = <em>O</em>(<em>n</em>) time. The sorting of the 5-element groups in lines 12–13 takes Θ(<em>n</em>) time because each 5-element group takes Θ(1) time to sort (even using an asymptotically inefficient sorting algorithm such as insertion sort), and there are <em>g</em> elements to sort, where <em>n</em>/5 – 1 &lt; <em>g</em> ≤ <em>n</em>/5. Finally, the time to partition in line 17 is Θ(<em>n</em>), as [Exercise 7.1-3](clrs-7-1.md#b29) on page 187 asks you to show. Because the remaining bookkeeping only costs Θ(1) time, the total amount of time spent outside of the recursive calls is <em>O</em>(<em>n</em>) + Θ(<em>n</em>) + Θ(<em>n</em>) + Θ(1) = Θ(<em>n</em>).

<a id="b23"></a>

Now let’s determine the running time for the recursive calls. The recursive call to find the pivot in line 16 takes <em>T</em> (<em>g</em>) ≤ <em>T</em> (<em>n</em>/5) time, since <em>g</em> ≤ <em>n</em>/5 and <em>T</em> (<em>n</em>) monotonically increases. Of the two recursive calls in lines 23 and 24, at most one is executed. But we’ll see that no matter which of these two recursive calls to SELECT actually executes, the number of elements in the recursive call turns out to be at most 7<em>n</em>/10, and hence the worst-case cost for lines 23 and 24 is at most <em>T</em> (7<em>n</em>/10). Let’s now show that the machinations with group medians and the choice of the pivot <em>x</em> as the median of the group medians guarantees this property.

<a id="b24"></a>

[Figure 9.3](clrs-9-3.md#b6) helps to visualize what’s going on. There are <em>g</em> ≤ <em>n</em>/5 groups of 5 elements, with each group shown as a column sorted from bottom to top. The arrows show the ordering of elements within the columns. The columns are ordered from left to right with groups to the left of <em>x</em>’s group having a group median less than <em>x</em> and those to the right of <em>x</em>’s group having a group median greater than <em>x</em>. Although the relative order within each group matters, the relative order among groups to the left of <em>x</em>’s column doesn’t really matter, and neither does the relative order among groups to the right of <em>x</em>’s column. The important thing is that the groups to the left have group medians less than <em>x</em> (shown by the horizontal arrows entering <em>x</em>), and that the groups to the right have group medians greater than <em>x</em> (shown by the horizontal arrows leaving <em>x</em>). Thus, the yellow region contains elements that we know are greater than or equal to <em>x</em>, and the blue region contains elements that we know are less than or equal to <em>x</em>.

<a id="b25"></a>

These two regions each contain at least 3<em>g</em>/2 elements. The number of group medians in the yellow region is ⌊<em>g</em>/2⌋ + 1, and for each group median, two additional elements are greater than it, making a total of 3(⌊<em>g</em>/2⌋ + 1) ≥ 3<em>g</em>/2 elements. Similarly, the number of group medians in the blue region is ⌈<em>g</em>/2⌉, and for each group median, two additional elements are less than it, making a total of 3 ⌈<em>g</em>/2 ⌉ ≥ 3<em>g</em>/2.

<a id="b26"></a>

The elements in the yellow region cannot fall into the low side of the partition around <em>x</em>, and those in the blue region cannot fall into the high side. The elements in neither region—those lying on a white background—could fall into either side of the partition. But since the low side of the partition excludes the elements in the yellow region, and there are a total of 5<em>g</em> elements, we know that the low side of the partition can contain at most 5<em>g</em> – 3<em>g</em>/2 = 7<em>g</em>/2 ≤ 7<em>n</em>/10 elements. Likewise, the high side of the partition excludes the elements in the blue region, and a similar calculation shows that it also contains at most 7<em>n</em>/10 elements.

<a id="b27"></a>

All of which leads to the following recurrence for the worst-case running time of SELECT:

<a id="b28"></a>

T(n) ≤ T(n/5) + T(7n/10) + Θ(n).  (9.1)

<a id="b29"></a>

We can show that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) by substitution.[<sup>2</sup>](clrs-9-notes.md#b5) More specifically, we’ll prove that <em>T</em> (<em>n</em>) ≤ <em>cn</em> for some suitably large constant <em>c</em> &gt; 0 and all <em>n</em> &gt; 0. Substituting this inductive hypothesis into the right-hand side of recurrence (9.1) and assuming that <em>n</em> ≥ 5 yields

<a id="b30"></a>

<em>T</em> (<em>n</em>) ≤ <em>c</em>(<em>n</em>/5) + <em>c</em>(7<em>n</em>/10) + Θ(<em>n</em>)<br>≤ 9<em>cn</em>/10 + Θ(<em>n</em>)<br>= <em>cn</em> – <em>cn</em>/10 + Θ(<em>n</em>)<br>≤ <em>cn</em>

<a id="b31"></a>

if <em>c</em> is chosen large enough that <em>c</em>/10 dominates the upper-bound constant hidden by the Θ(<em>n</em>). In addition to this constraint, we can pick <em>c</em> large enough that <em>T</em> (<em>n</em>) ≤ <em>cn</em> for all <em>n</em> ≤ 4, which is the base case of the recursion within SELECT. The running time of SELECT is therefore <em>O</em>(<em>n</em>) in the worst case, and because line 13 alone takes Θ(<em>n</em>) time, the total time is Θ(<em>n</em>). ▪

<a id="b32"></a>

As in a comparison sort (see [Section 8.1](clrs-8-1.md)), SELECT and RANDOMIZED-SELECT determine information about the relative order of elements only by comparing elements. Recall from [Chapter 8](clrs-8.md) that sorting requires Ω(<em>n</em> lg <em>n</em>) time in the comparison model, even on average (see [Problem 8-1](clrs-8-problems.md#b0)). The linear-time sorting algorithms in [Chapter 8](clrs-8.md) make assumptions about the type of the input. In contrast, the linear-time selection algorithms in this chapter do not require any assumptions about the input’s type, only that the elements are distinct and can be pairwise compared according to a linear order. The algorithms in this chapter are not subject to the Ω(<em>n</em> lg <em>n</em>) lower bound, because they manage to solve the selection problem without sorting all the elements. Thus, solving the selection problem by sorting and indexing, as presented in the introduction to this chapter, is asymptotically inefficient in the comparison model.

<a id="b33"></a>

### Exercises

<a id="b34"></a>

<strong>9.3-1</strong> In the algorithm SELECT, the input elements are divided into groups of 5. Show that the algorithm works in linear time if the input elements are divided into groups of 7 instead of 5.

[答案](clrs-sup-3-s-9-3-1.md#b0) · [手册](clrs-sup-2-s-9-3-1.md#b0)

<a id="b35"></a>

<strong>9.3-2</strong> Suppose that the preprocessing in lines 1–10 of SELECT is replaced by a base case for <em>n</em> ≥ <em>n</em><sub>0</sub>, where <em>n</em><sub>0</sub> is a suitable constant; that <em>g</em> is chosen as ⌊<em>r</em> – <em>p</em> + 1)/5⌋; and that the elements in <em>A</em>\[5<em>g</em> : <em>n</em>\] belong to no group. Show that although the recurrence for the running time becomes messier, it still solves to Θ(<em>n</em>).

<a id="b36"></a>

<strong>9.3-3</strong> Show how to use SELECT as a subroutine to make quicksort run in <em>O</em>(<em>n</em> lg <em>n</em>) time in the worst case, assuming that all elements are distinct.

[答案](clrs-sup-3-s-9-3-3.md#b0) · [手册](clrs-sup-2-s-9-3-3.md#b0)

<a id="b37"></a>

![Figure 9.4 Professor Olay needs to determine the position of the east-west oil pipeline…](../../assets/clrs/i5453.jpg)

<a id="b38"></a>

<strong>[Figure 9.4](clrs-9-3.md#b37)</strong> Professor Olay needs to determine the position of the east-west oil pipeline that minimizes the total length of the north-south spurs.

<a id="b39"></a>

<strong>★ 9.3-4</strong> Suppose that an algorithm uses only comparisons to find the <em>i</em>th smallest element in a set of <em>n</em> elements. Show that it can also find the <em>i</em> – 1 smaller elements and the <em>n</em> – <em>i</em> larger elements without performing any additional comparisons.

<a id="b40"></a>

<strong>9.3-5</strong> Show how to determine the median of a 5-element set using only 6 comparisons.

<a id="b41"></a>

<strong>9.3-6</strong> You have a “black-box” worst-case linear-time median subroutine. Give a simple, linear-time algorithm that solves the selection problem for an arbitrary order statistic.

[答案](clrs-sup-3-s-9-3-6.md#b0) · [手册](clrs-sup-2-s-9-3-6.md#b0)

<a id="b42"></a>

<strong>9.3-7</strong> Professor Olay is consulting for an oil company, which is planning a large pipeline running east to west through an oil field of <em>n</em> wells. The company wants to connect a spur pipeline from each well directly to the main pipeline along a shortest route (either north or south), as shown in [Figure 9.4](clrs-9-3.md#b37). Given the <em>x</em>- and <em>y</em>-coordinates of the wells, how should the professor pick an optimal location of the main pipeline to minimize the total length of the spurs? Show how to determine an optimal location in linear time.

[答案](clrs-sup-3-s-9-3-7.md#b0) · [手册](clrs-sup-2-s-9-3-7.md#b0)

<a id="b43"></a>

<strong>9.3-8</strong> The <em>k</em>th <strong><em>quantiles</em></strong> of an <em>n</em>-element set are the <em>k</em> – 1 order statistics that divide the sorted set into <em>k</em> equal-sized sets (to within 1). Give an <em>O</em>(<em>n</em> lg <em>k</em>)-time algorithm to list the <em>k</em>th quantiles of a set.

[答案](clrs-sup-3-s-9-3-8.md#b0) · [手册](clrs-sup-2-s-9-3-8.md#b0)

<a id="b44"></a>

<strong>9.3-9</strong> Describe an <em>O</em>(<em>n</em>)-time algorithm that, given a set <em>S</em> of <em>n</em> distinct numbers and a positive integer <em>k</em> ≤ <em>n</em>, determines the <em>k</em> numbers in <em>S</em> that are closest to the median of <em>S</em>.

[答案](clrs-sup-3-s-9-3-9.md#b0) · [手册](clrs-sup-2-s-9-3-9.md#b0)

<a id="b45"></a>

<strong>9.3-10</strong> Let <em>X</em>\[1 : <em>n</em>\] and <em>Y</em> \[1 : <em>n</em>\] be two arrays, each containing <em>n</em> numbers already in sorted order. Give an <em>O</em>(lg <em>n</em>)-time algorithm to find the median of all 2<em>n</em> elements in arrays <em>X</em> and <em>Y</em>. Assume that all 2<em>n</em> numbers are distinct.

[答案](clrs-sup-3-s-9-3-10.md#b0) · [手册](clrs-sup-2-s-9-3-10.md#b0)
