# 9.2 Selection in expected linear time

原版第 315–324 页 · [中文](../zh/clrs-9-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 9.2 期望为线性时间的选择算法](../../references/clrs.pdf#page=134)

<a id="b0"></a>

The general selection problem—finding the <em>i</em>th order statistic for any value of <em>i</em>—appears more difficult than the simple problem of finding a minimum. Yet, surprisingly, the asymptotic running time for both problems is the same: Θ(<em>n</em>). This section presents a divide-and-conquer algorithm for the selection problem. The algorithm RANDOMIZED-SELECT is modeled after the quicksort algorithm of [Chapter 7](clrs-7.md). Like quicksort it partitions the input array recursively. But unlike quicksort, which recursively processes both sides of the partition, RANDOMIZED-SELECT works on only one side of the partition. This difference shows up in the analysis: whereas quicksort has an expected running time of Θ(<em>n</em> lg <em>n</em>), the expected running time of RANDOMIZED-SELECT is Θ(<em>n</em>), assuming that the elements are distinct.

<a id="b1"></a>

RANDOMIZED-SELECT uses the procedure RANDOMIZED-PARTITION introduced in [Section 7.3](clrs-7-3.md). Like RANDOMIZED-QUICKSORT, it is a randomized algorithm, since its behavior is determined in part by the output of a random-number generator. The RANDOMIZED-SELECT procedure returns the <em>i</em>th smallest element of the array <em>A</em>\[<em>p</em> : <em>r</em>\], where 1 ≤ <em>i</em> ≤ <em>r</em> – <em>p</em> + 1.

<a id="b2"></a>

```
RANDOMIZED-SELECT(A, p, r, i)
1  if p == r
2      return A[p]   // 1 ≤ i ≤ r – p + 1 when p == r means that i = 1
3  q = RANDOMIZED-PARTITION(A, p, r)
4  k = q – p + 1
5  if i == k
6      return A[q]   // the pivot value is the answer
7  elseif i < k
8      return RANDOMIZED-SELECT(A, p, q – 1, i)
9  else return RANDOMIZED-SELECT(A, q + 1, r, i – k)
```

<a id="b3"></a>

[Figure 9.1](clrs-9-2.md#b4) illustrates how the RANDOMIZED-SELECT procedure works. Line 1 checks for the base case of the recursion, in which the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] consists of just one element. In this case, <em>i</em> must equal 1, and line 2 simply returns <em>A</em>\[<em>p</em>\] as the <em>i</em>th smallest element. Otherwise, the call to RANDOMIZED-PARTITION in line 3 partitions the array <em>A</em>\[<em>p</em> : <em>r</em>\] into two (possibly empty) subarrays <em>A</em>\[<em>p</em> : <em>q</em> – 1\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] such that each element of <em>A</em>\[<em>p</em> : <em>q</em> – 1\] is less than or equal to <em>A</em>\[<em>q</em>\], which in turn is less than each element of <em>A</em>\[<em>q</em> + 1 : <em>r</em>\]. (Although our analysis assumes that the elements are distinct, the procedure still yields the correct result even if equal elements are present.) As in quicksort, we’ll refer to <em>A</em>\[<em>q</em>\] as the <strong><em>pivot</em></strong> element. Line 4 computes the number <em>k</em> of elements in the subarray <em>A</em>\[<em>p</em> : <em>q</em>\], that is, the number of elements in the low side of the partition, plus 1 for the pivot element. Line 5 then checks whether <em>A</em>\[<em>q</em>\] is the <em>i</em>th smallest element. If it is, then line 6 returns <em>A</em>\[<em>q</em>\]. Otherwise, the algorithm determines in which of the two subarrays <em>A</em>\[<em>p</em>: <em>q</em> – 1\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] the <em>i</em>th smallest element lies. If <em>i</em> &lt; <em>k</em>, then the desired element lies on the low side of the partition, and line 8 recursively selects it from the subarray. If <em>i</em> &gt; <em>k</em>, however, then the desired element lies on the high side of the partition. Since we already know <em>k</em> values that are smaller than the <em>i</em>th smallest element of <em>A</em>\[<em>p</em> : <em>r</em>\]—namely, the elements of <em>A</em>\[<em>p</em> : <em>q</em>\]—the desired element is the (<em>i</em> – <em>k</em>)th smallest element of <em>A</em>\[<em>q</em> + 1 : <em>r</em>\], which line 9 finds recursively. The code appears to allow recursive calls to subarrays with 0 elements, but [Exercise 9.2-1](clrs-9-2.md#b35) asks you to show that this situation cannot happen.

<a id="b4"></a>

<table><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th></tr></thead><tbody><tr><td><span>A<sup>(0)</sup></span></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">19</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>14</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">15</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">13</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td></tr><tr><td><span>A<sup>(1)</sup></span></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>4</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">13</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(2)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>13</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(3)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">10</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>7</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">11</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">12</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">5</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(4)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);"><mark>5</mark></td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">8</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">11</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">9</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">10</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr><tr><td><span>A<sup>(5)</sup></span></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">8</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">11</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">9</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">12</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">10</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">13</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">14</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">19</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">15</td></tr></tbody></table>



|   | p | r | i | partitioning | helpful? |
| --- | --- | --- | --- | --- | --- |
| A<sup>(0)</sup> | 1 | 15 | 5 |   |   |
| A<sup>(1)</sup> | 1 | 12 | 5 | 1 | no |
| A<sup>(2)</sup> | 4 | 12 | 2 | 2 | yes |
| A<sup>(3)</sup> | 4 | 11 | 2 | 3 | no |
| A<sup>(4)</sup> | 4 | 5 | 2 | 4 | yes |
| A<sup>(5)</sup> | 5 | 5 | 1 | 5 | yes |

<a id="b5"></a>

<strong>[Figure 9.1](clrs-9-2.md#b4)</strong> The action of RANDOMIZED-SELECT as successive partitionings narrow the subarray <em>A</em>\[<em>p</em>: <em>r</em>\], showing the values of the parameters <em>p</em>, <em>r</em>, and <em>i</em> at each recursive call. The subarray <em>A</em>\[<em>p</em> : <em>r</em>\] in each recursive step is shown in tan, with the dark tan element selected as the pivot for the next partitioning. Blue elements are outside <em>A</em>\[<em>p</em> : <em>r</em>\]. The answer is the tan element in the bottom array, where <em>p</em> = <em>r</em> = 5 and <em>i</em> = 1. The array designations <em>A</em><sup>(0)</sup>, <em>A</em><sup>(1)</sup>, … , <em>A</em><sup>(5)</sup>, the partitioning numbers, and whether the partitioning is helpful are explained on the following page.

<a id="b6"></a>

The worst-case running time for RANDOMIZED-SELECT is Θ(<em>n</em><sup>2</sup>), even to find the minimum, because it could be extremely unlucky and always partition around the largest remaining element before identifying the <em>i</em>th smallest when only one element remains. In this worst case, each recursive step removes only the pivot from consideration. Because partitioning <em>n</em> elements takes Θ(<em>n</em>) time, the recurrence for the worst-case running time is the same as for QUICKSORT: <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + Θ(<em>n</em>), with the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>). We’ll see that the algorithm has a linear expected running time, however, and because it is randomized, no particular input elicits the worst-case behavior.

<a id="b7"></a>

To see the intuition behind the linear expected running time, suppose that each time the algorithm randomly selects a pivot element, the pivot lies somewhere within the second and third quartiles—the “middle half”—of the remaining elements in sorted order. If the <em>i</em>th smallest element is less than the pivot, then all the elements greater than the pivot are ignored in all future recursive calls. These ignored elements include at least the uppermost quartile, and possibly more. Likewise, if the <em>i</em>th smallest element is greater than the pivot, then all the elements less than the pivot—at least the first quartile—are ignored in all future recursive calls. Either way, therefore, at least 1/4 of the remaining elements are ignored in all future recursive calls, leaving at most 3/4 of the remaining elements <strong><em>in play</em></strong>: residing in the subarray <em>A</em>\[<em>p</em> : <em>r</em>\]. Since RANDOMIZED-PARTITION takes Θ(<em>n</em>) time on a subarray of <em>n</em> elements, the recurrence for the worst-case running time is <em>T</em> (<em>n</em>) = <em>T</em> (3<em>n</em>/4) + Θ(<em>n</em>). By case 3 of the master method ([Theorem 4.1](clrs-4-5.md#b8) on page 102), this recurrence has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em>).

<a id="b8"></a>

Of course, the pivot does not necessarily fall into the middle half every time. Since the pivot is selected at random, the probability that it falls into the middle half is about 1/2 each time. We can view the process of selecting the pivot as a Bernoulli trial (see [Section C.4](clrs-c-4.md)) with success equating to the pivot residing in the middle half. Thus the expected number of trials needed for success is given by a geometric distribution: just two trials on average (equation (C.36) on page 1197). In other words, we expect that half of the partitionings reduce the number of elements still in play by at least 3/4 and that half of the partitionings do not help as much. Consequently, the expected number of partitionings at most doubles from the case when the pivot always falls into the middle half. The cost of each extra partitioning is less than the one that preceded it, so that the expected running time is still Θ(<em>n</em>).

> 校注　原文写作“至少减少 3/4”。按上段的四分位数分析，主元落在中间一半时，排除的元素至少占 1/4，仍需考虑的元素至多占 3/4。

<a id="b9"></a>

To make the above argument rigorous, we start by defining the random variable <em>A</em><sup>(<em>j</em>)</sup> as the set of elements of <em>A</em> that are still in play after <em>j</em> partitionings (that is, within the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] after <em>j</em> calls of RANDOMIZED-SELECT), so that <em>A</em><sup>(0)</sup> consists of all the elements in <em>A</em>. Since each partitioning removes at least one element—the pivot—from being in play, the sequence |<em>A</em><sup>(0)</sup>|, |<em>A</em><sup>(1)</sup>|, |<em>A</em><sup>(2)</sup>|, … strictly decreases. Set <em>A</em><sup>(<em>j</em>–1)</sup> is in play before the <em>j</em> th partitioning, and set <em>A</em><sup>(<em>j</em>)</sup> remains in play afterward. For convenience, assume that the initial set <em>A</em><sup>(0)</sup> is the result of a 0th “dummy” partitioning.

<a id="b10"></a>

Let’s call the <em>j</em> th partitioning [<strong><em>helpful</em></strong>](../../original/0.pdf#page=317) if |<em>A</em><sup>(<em>j</em>)</sup>| ≤ (3/4)|<em>A</em><sup>(<em>j</em>–1)</sup>|. [Figure 9.1](clrs-9-2.md#b4) shows the sets <em>A</em><sup>(<em>j</em>)</sup> and whether partitionings are helpful for an example array. A helpful partitioning corresponds to a successful Bernoulli trial. The following lemma shows that a partitioning is at least as likely to be helpful as not.

<a id="b11"></a>

> <strong><em>Lemma 9.1</em></strong>

<a id="b12"></a>

A partitioning is helpful with probability at least 1/2.

<a id="b13"></a>

<strong><em>Proof</em></strong> Whether a partitioning is helpful depends on the randomly chosen pivot. We discussed the “middle half” in the informal argument above. Let’s more precisely define the middle half of an <em>n</em>-element subarray as all but the smallest ⌈<em>n</em>/4⌉ – 1 and greatest ⌈<em>n</em>/4⌉ – 1 elements (that is, all but the first ⌈<em>n</em>/4⌉ – 1 and last ⌈<em>n</em>/4⌉ – 1 elements if the subarray were sorted). We’ll prove that if the pivot falls into the middle half, then the pivot leads to a helpful partitioning, and we’ll also prove that the probability of the pivot falling into the middle half is at least 1/2.

<a id="b14"></a>

Regardless of where the pivot falls, either all the elements greater than it or all the elements less than it, along with the pivot itself, will no longer be in play after partitioning. If the pivot falls into the middle half, therefore, at least ⌈<em>n</em>/4⌉ – 1 elements less than the pivot or ⌈<em>n</em>/4⌉ – 1 elements greater than the pivot, plus the pivot, will no longer be in play after partitioning. That is, at least ⌈<em>n</em>/4⌉ elements will no longer be in play. The number of elements remaining in play will be at most <em>n</em> – ⌈<em>n</em>/4⌉, which equals ⌊3<em>n</em>/4⌋ by [Exercise 3.3-2](clrs-3-3.md#b106) on page 70. Since ⌊3<em>n</em>/4⌋ ≤ 3<em>n</em>/4, the partitioning is helpful.

<a id="b15"></a>

To determine a lower bound on the probability that a randomly chosen pivot falls into the middle half, we determine an upper bound on the probability that it does not. That probability is

<a id="b16"></a>

$$
\begin{aligned}\frac{2(\lceil n/4\rceil-1)}n&\le\frac{2((n/4+1)-1)}n&&\text{(by inequality (3.2) on page 64)}\\&=\frac{n/2}n\\&=1/2\,.\end{aligned}
$$

<a id="b17"></a>

Thus, the pivot has a probability of at least 1/2 of falling into the middle half, and so the probability is at least 1/2 that a partitioning is helpful. ▪

<a id="b18"></a>

We can now bound the expected running time of RANDOMIZED-SELECT.

<a id="b19"></a>

> <strong><em>Theorem 9.2</em></strong>

<a id="b20"></a>

The procedure RANDOMIZED-SELECT on an input array of <em>n</em> distinct elements has an expected running time of Θ(<em>n</em>).

<a id="b21"></a>

<strong><em>Proof</em></strong> Since not every partitioning is necessarily helpful, let’s give each partitioning an index starting at 0 and denote by 〈<em>h</em><sub>0</sub>, <em>h</em><sub>1</sub>, <em>h</em><sub>2</sub>, … , <em>h</em><sub><em>m</em></sub>〉 the sequence of partitionings that are helpful, so that the <em>h</em><sub><em>k</em></sub>th partitioning is helpful for <em>k</em> = 0, 1, 2, … , <em>m</em>. Although the number <em>m</em> of helpful partitionings is a random variable, we can bound it, since after at most ⌈log<sub>4/3</sub> <em>n</em>⌉ helpful partitionings, only one element remains in play. Consider the dummy 0th partitioning as helpful, so that <em>h</em><sub>0</sub> = 0. Denote |A<sup>(h<sub>k</sub>)</sup>| by <em>n</em><sub><em>k</em></sub>, where <em>n</em><sub>0</sub> = |<em>A</em><sup>(0)</sup>| is the original problem size. Since the <em>h</em><sub><em>k</em></sub>th partitioning is helpful and the sizes of the sets <em>A</em><sup>(<em>j</em>)</sup> strictly decrease, we have n<sub>k</sub> = |A<sup>(h<sub>k</sub>)</sup>| ≤ (3/4)|A<sup>(h<sub>k−1</sub>)</sup>| = (3/4)n<sub>k−1</sub> for <em>k</em> = 1, 2, …, <em>m</em>. By iterating <em>n</em><sub><em>k</em></sub> ≤ (3/4) <em>n</em><sub><em>k</em>–1</sub>, we have that <em>n</em><sub><em>k</em></sub> ≤ (3/4)<sup><em>k</em></sup><em>n</em><sub>0</sub> for <em>k</em> = 0, 1, 2, … , <em>m</em>.

<a id="b22"></a>

![Figure 9.2 The sets within each generation in the proof of Theorem 9.2. Vertical lines …](../../assets/clrs/i5407.jpg)

<a id="b23"></a>

<strong>[Figure 9.2](clrs-9-2.md#b22)</strong> The sets within each generation in the proof of [Theorem 9.2](clrs-9-2.md#b19). Vertical lines represent the sets, with the height of each line indicating the size of the set, which equals the number of elements in play. Each generation starts with a set A<sup>(h<sub>k</sub>)</sup>, which is the result of a helpful partitioning. These sets are drawn in black and are at most 3/4 the size of the sets to their immediate left. Sets drawn in orange are not the first within a generation. A generation may contain just one set. The sets in generation <em>k</em> are A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k+1</sub>−1)</sup>. The sets A<sup>(h<sub>k</sub>)</sup> are defined so that |A<sup>(h<sub>k</sub>)</sup>| ≤ (3/4)|A<sup>(h<sub>k−1</sub>)</sup>|. If the partitioning gets all the way to generation <em>h</em><sub><em>m</em></sub>, set A<sup>(h<sub>m</sub>)</sup> has at most one element in play.

> 校注　图 9.2 的图注在列举第 k 代的集合时，把首项 A^(hₖ) 连印了两次。按图下第一段的定义，首项只列一次，下一项是 A^(hₖ + 1)。

<a id="b24"></a>

As [Figure 9.2](clrs-9-2.md#b22) depicts, we break up the sequence of sets <em>A</em><sup>(<em>j</em>)</sup> into <em>m</em> <strong><em>generations</em></strong> consisting of consecutively partitioned sets, starting with the result A<sup>(h<sub>k</sub>)</sup> of a helpful partitioning and ending with the last set A<sup>(h<sub>k+1</sub>−1)</sup> before the next helpful partitioning, so that the sets in generation <em>k</em> are A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k+1</sub>−1)</sup>. Then for each set of elements <em>A</em><sup>(<em>j</em>)</sup> in the <em>k</em>th generation, we have that |A<sup>(j)</sup>| ≤ |A<sup>(h<sub>k</sub>)</sup>| = n<sub>k</sub> ≤ (3/4)<sup>k</sup>n<sub>0</sub>.

<a id="b25"></a>

Next, we define the random variable

<a id="b26"></a>

<em>X</em><sub><em>k</em></sub> = <em>h</em><sub><em>k</em> + 1</sub> – <em>h</em><sub><em>k</em></sub>

<a id="b27"></a>

for <em>k</em> = 0, 1, 2, … , <em>m</em> – 1. That is, <em>X</em><sub><em>k</em></sub> is the number of sets in the <em>k</em>th generation, so that the sets in the <em>k</em>th generation are A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>)</sup>, A<sup>(h<sub>k</sub>+1)</sup>, …, A<sup>(h<sub>k</sub>+X<sub>k</sub>−1)</sup>.

> 校注　本段列举第 k 代的集合时也重印了首项 A^(hₖ)。由上式可知，这一代共有 Xₖ 个集合，编号从 hₖ 到 hₖ + Xₖ − 1，首项只计一次。

<a id="b28"></a>

By [Lemma 9.1](clrs-9-2.md#b11), the probability that a partitioning is helpful is at least 1/2. The probability is actually even higher, since a partitioning is helpful even if the pivot does not fall into the middle half but the <em>i</em>th smallest element happens to lie in the smaller side of the partitioning. We’ll just use the lower bound of 1/2, however, and then equation (C.36) gives that E \[<em>X</em><sub><em>k</em></sub>\] ≤ 2 for <em>k</em> = 0, 1, 2, … , <em>m</em> – 1.

<a id="b29"></a>

Let’s derive an upper bound on how many comparisons are made altogether during partitioning, since the running time is dominated by the comparisons. Since we are calculating an upper bound, assume that the recursion goes all the way until only one element remains in play. The <em>j</em> th partitioning takes the set <em>A</em><sup>(<em>j</em>–1)</sup> of elements in play, and it compares the randomly chosen pivot with all the other |<em>A</em><sup>(<em>j</em>–1)</sup>| – 1 elements, so that the <em>j</em>th partitioning makes fewer than |<em>A</em><sup>(<em>j</em>–1)</sup>| comparisons. The sets in the <em>k</em>th generation have sizes |A<sup>(h<sub>k</sub>)</sup>|, |A<sup>(h<sub>k</sub>+1)</sup>|, …, |A<sup>(h<sub>k</sub>+X<sub>k</sub>−1)</sup>|. Thus, the total number of comparisons during partitioning is less than

<a id="b30"></a>

$$
\begin{aligned}\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}|A^{(j)}|&\le\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}|A^{(h_k)}|\\&=\sum_{k=0}^{m-1}X_k|A^{(h_k)}|\\&\le\sum_{k=0}^{m-1}X_k\left(\frac34\right)^kn_0\,.\end{aligned}
$$

<a id="b31"></a>

Since E \[<em>X</em><sub><em>k</em></sub>\] ≤ 2, we have that the expected total number of comparisons during partitioning is less than

<a id="b32"></a>

$$
\begin{aligned}\mathrm E\left[\sum_{k=0}^{m-1}X_k\left(\frac34\right)^k n_0\right]&=\sum_{k=0}^{m-1}\mathrm E\left[X_k\left(\frac34\right)^k n_0\right]&&\text{(by linearity of expectation)}\\&=n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\mathrm E[X_k]\\&\le2n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\\&<2n_0\sum_{k=0}^\infty\left(\frac34\right)^k\\&=8n_0&&\text{(by equation (A.7) on page 1142)}\,.\end{aligned}
$$

<a id="b33"></a>

Since <em>n</em><sub>0</sub> is the size of the original array <em>A</em>, we conclude that the expected number of comparisons, and thus the expected running time, for RANDOMIZED-SELECT is <em>O</em>(<em>n</em>). All <em>n</em> elements are examined in the first call of RANDOMIZED-PARTITION, giving a lower bound of Ω(<em>n</em>). Hence the expected running time is Θ(<em>n</em>). ▪

<a id="b34"></a>

### Exercises

<a id="b35"></a>

<strong>9.2-1</strong> Show that RANDOMIZED-SELECT never makes a recursive call to a 0-length array.

[答案](clrs-sup-3-s-9-2-1.md#b0) · [手册](clrs-sup-2-s-9-2-1.md#b0)

<a id="b36"></a>

<strong>9.2-2</strong> Write an iterative version of RANDOMIZED-SELECT.

[答案](clrs-sup-3-s-9-2-2.md#b0) · [手册](clrs-sup-2-s-9-2-2.md#b0)

<a id="b37"></a>

<strong>9.2-3</strong> Suppose that RANDOMIZED-SELECT is used to select the minimum element of the array <em>A</em> = 〈2, 3, 0, 5, 7, 9, 1, 8, 6, 4〉. Describe a sequence of partitions that results in a worst-case performance of RANDOMIZED-SELECT.

<a id="b38"></a>

<strong>9.2-4</strong> Argue that the expected running time of RANDOMIZED-SELECT does not depend on the order of the elements in its input array <em>A</em>\[<em>p</em> : <em>r</em>\]. That is, the expected running time is the same for any permutation of the input array <em>A</em>\[<em>p</em> : <em>r</em>\]. (<em>Hint:</em> Argue by induction on the length <em>n</em> of the input array.)

[答案](clrs-sup-3-s-9-2-4.md#b0) · [手册](clrs-sup-2-s-9-2-4.md#b0)
